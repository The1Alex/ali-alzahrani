var jx=Object.defineProperty;var Ts=(n,e)=>{for(var t in e)jx(n,t,{get:e[t],enumerable:!0})};var au="187";var Km=0,Jf=1,Qm=2;var vo=1,jm=2,va=3,Br=0,bi=1,vn=2,ti=0,_a=1,Li=2,Kf=3,Qf=4,lu=5;var ps=100,eg=101,tg=102,ng=103,ig=104,_o=200,sg=201,rg=202,og=203,jf=204,e0=205,Kl=206,ag=207,Ql=208,lg=209,cg=210,hg=211,ug=212,dg=213,fg=214,Rh=0,Ch=1,Ph=2,oa=3,Ih=4,Lh=5,Dh=6,Nh=7,cu=0,pg=1,mg=2,Zs=0,jl=1,ec=2,tc=3,nc=4,ic=5,sc=6,Mo=7,kf="attached",gg="detached",t0=300,bo=301,Ma=302,hu=303,uu=304,qi=1e3,Vs=1001,Uh=1002,Zn=1003,xg=1004;var rc=1005;var oi=1006,du=1007;var Ls=1008;var fi=1009,n0=1010,i0=1011,ba=1012,fu=1013,Ds=1014,ts=1015,zn=1016,pu=1017,mu=1018,_r=1020,s0=35902,r0=35899,o0=1021,a0=1022,pi=1023,xr=1026,Ns=1027,gu=1028,xu=1029,Hr=1030,yu=1031;var vu=1033,oc=33776,ac=33777,lc=33778,cc=33779,_u=35840,Mu=35841,bu=35842,Su=35843,Eu=36196,Tu=37492,wu=37496,Au=37488,Ru=37489,hc=37490,Cu=37491,Pu=37808,Iu=37809,Lu=37810,Du=37811,Nu=37812,Uu=37813,Ou=37814,Fu=37815,ku=37816,Bu=37817,Hu=37818,zu=37819,Vu=37820,Gu=37821,Wu=36492,qu=36494,Xu=36495,Yu=36283,$u=36284,uc=36285,Zu=36286;var yl=2300,Oh=2301,Th=2302,Bf=2303,Hf=2400,zf=2401,Vf=2402;var yg=3200;var Sa=0,vg=1,ns="",an="srgb",vl="srgb-linear",_l="linear",cn="srgb";var wh=7680;var _g=519,Mg=512,bg=513,Sg=514,l0=515,Eg=516,Tg=517,c0=518,h0=519,u0=35044,d0=35048;var f0="300 es",cs=2e3,aa=2001;function ey(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ty(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wg(){let n=la("canvas");return n.style.display="block",n}var hm={},ca=null;function Ml(...n){let e="THREE."+n.shift();ca?ca("log",e,...n):console.log(e,...n)}function Ag(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ct(...n){n=Ag(n);let e="THREE."+n.shift();if(ca)ca("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ft(...n){n=Ag(n);let e="THREE."+n.shift();if(ca)ca("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function lo(...n){let e=n.join(" ");e in hm||(hm[e]=!0,Ct(...n))}function Rg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cg={[Rh]:Rh,[Ph]:Dh,[Ih]:Ih,[oa]:Lh,[Ch]:Ch,[Dh]:Ph,[Nh]:Nh,[Lh]:oa},Ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],um=1234567,pl=Math.PI/180,ha=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ri[n&255]+Ri[n>>8&255]+Ri[n>>16&255]+Ri[n>>24&255]+"-"+Ri[e&255]+Ri[e>>8&255]+"-"+Ri[e>>16&15|64]+Ri[e>>24&255]+"-"+Ri[t&63|128]+Ri[t>>8&255]+"-"+Ri[t>>16&255]+Ri[t>>24&255]+Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function p0(n,e){return(n%e+e)%e}function ny(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function iy(n,e,t){return n!==e?(t-n)/(e-n):0}function ml(n,e,t){return(1-t)*n+t*e}function sy(n,e,t,i){return ml(n,e,1-Math.exp(-t*i))}function ry(n,e=1){return e-Math.abs(p0(n,e*2)-e)}function oy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ay(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ly(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cy(n,e){return n+Math.random()*(e-n)}function hy(n){return n*(.5-Math.random())}function uy(n){n!==void 0&&(um=n);let e=um+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dy(n){return n*pl}function fy(n){return n*ha}function py(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function my(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function m0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ju(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g0(n,e){if(e.constructor===Float32Array)return n;let t=Ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function x0(n,e){if(e.constructor===Float32Array)return n;let t=Ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ku={DEG2RAD:pl,RAD2DEG:ha,generateUUID:Js,clamp:Yt,euclideanModulo:p0,mapLinear:ny,inverseLerp:iy,lerp:ml,damp:sy,pingpong:ry,smoothstep:oy,smootherstep:ay,randInt:ly,randFloat:cy,randFloatSpread:hy,seededRandom:uy,degToRad:dy,radToDeg:fy,isPowerOfTwo:py,ceilPowerOfTwo:my,floorPowerOfTwo:m0,setQuaternionFromProperEuler:gy,normalize:x0,denormalize:g0},S0=class S0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};S0.prototype.isVector2=!0;var ye=S0,Wt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),b=Math.sin(x);g=Math.sin(g*x)/b,a=Math.sin(a*x)/b,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+y*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E0=class E0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};E0.prototype.isVector3=!0;var w=E0,df=new w,dm=new Wt,T0=class T0{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],x=s[1],b=s[4],M=s[7],_=s[2],S=s[5],v=s[8];return r[0]=o*y+a*x+l*_,r[3]=o*m+a*b+l*S,r[6]=o*g+a*M+l*v,r[1]=c*y+h*x+u*_,r[4]=c*m+h*b+u*S,r[7]=c*g+h*M+u*v,r[2]=f*y+d*x+p*_,r[5]=f*m+d*b+p*S,r[8]=f*g+d*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ff.makeScale(e,t)),this}rotate(e){return lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ff.makeRotation(-e)),this}translate(e,t){return lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ff.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};T0.prototype.isMatrix3=!0;var Ht=T0,ff=new Ht,fm=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pm=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xy(){let n={enabled:!0,workingColorSpace:vl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?_l:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vl]:{primaries:e,whitePoint:i,transfer:_l,toXYZ:fm,fromXYZ:pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:fm,fromXYZ:pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var Jt=xy();function gr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ho,Fh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ho===void 0&&(Ho=la("canvas")),Ho.width=e.width,Ho.height=e.height;let s=Ho.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gr(t[i]/255)*255):t[i]=gr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yy=0,ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pf(s[o].image)):r.push(pf(s[o]))}else r=pf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var vy=0,mf=new w,Ii=class n extends Ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vs,s=Vs,r=oi,o=Ls,a=pi,l=fi,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Js(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Vs:e.x=e.x<0?0:1;break;case Uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Vs:e.y=e.y<0?0:1;break;case Uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=t0;Ii.DEFAULT_ANISOTROPY=1;var w0=class w0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,_=(g+1)/2,S=(h+f)/4,v=(u+y)/4,E=(p+m)/4;return b>M&&b>_?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=v/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=E/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=v/r,s=E/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this.w=Yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this.w=Yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};w0.prototype.isVector4=!0;var fn=w0,kh=class extends Ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ii({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends kh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bl=class extends Ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends Ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ou=class ou{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ou().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/zo.setFromMatrixColumn(e,0).length(),r=1/zo.setFromMatrixColumn(e,1).length(),o=1/zo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_y,e,My)}lookAt(e,t,i){let s=this.elements;return Ki.subVectors(e,t),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Rr.crossVectors(i,Ki),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Rr.crossVectors(i,Ki)),Rr.normalize(),Qc.crossVectors(Ki,Rr),s[0]=Rr.x,s[4]=Qc.x,s[8]=Ki.x,s[1]=Rr.y,s[5]=Qc.y,s[9]=Ki.y,s[2]=Rr.z,s[6]=Qc.z,s[10]=Ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],b=i[7],M=i[11],_=i[15],S=s[0],v=s[4],E=s[8],C=s[12],R=s[1],L=s[5],k=s[9],V=s[13],D=s[2],W=s[6],$=s[10],Y=s[14],he=s[3],F=s[7],te=s[11],re=s[15];return r[0]=o*S+a*R+l*D+c*he,r[4]=o*v+a*L+l*W+c*F,r[8]=o*E+a*k+l*$+c*te,r[12]=o*C+a*V+l*Y+c*re,r[1]=h*S+u*R+f*D+d*he,r[5]=h*v+u*L+f*W+d*F,r[9]=h*E+u*k+f*$+d*te,r[13]=h*C+u*V+f*Y+d*re,r[2]=p*S+y*R+m*D+g*he,r[6]=p*v+y*L+m*W+g*F,r[10]=p*E+y*k+m*$+g*te,r[14]=p*C+y*V+m*Y+g*re,r[3]=x*S+b*R+M*D+_*he,r[7]=x*v+b*L+M*W+_*F,r[11]=x*E+b*k+M*$+_*te,r[15]=x*C+b*V+M*Y+_*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],x=l*d-c*f,b=a*d-c*u,M=a*f-l*u,_=o*d-c*h,S=o*f-l*h,v=o*u-a*h;return t*(y*x-m*b+g*M)-i*(p*x-m*_+g*S)+s*(p*b-y*_+g*v)-r*(p*M-y*S+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],x=t*a-i*o,b=t*l-s*o,M=t*c-r*o,_=i*l-s*a,S=i*c-r*a,v=s*c-r*l,E=h*y-u*p,C=h*m-f*p,R=h*g-d*p,L=u*m-f*y,k=u*g-d*y,V=f*g-d*m,D=x*V-b*k+M*L+_*R-S*C+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(a*V-l*k+c*L)*W,e[1]=(s*k-i*V-r*L)*W,e[2]=(y*v-m*S+g*_)*W,e[3]=(f*S-u*v-d*_)*W,e[4]=(l*R-o*V-c*C)*W,e[5]=(t*V-s*R+r*C)*W,e[6]=(m*M-p*v-g*b)*W,e[7]=(h*v-f*M+d*b)*W,e[8]=(o*k-a*R+c*E)*W,e[9]=(i*R-t*k-r*E)*W,e[10]=(p*S-y*M+g*x)*W,e[11]=(u*M-h*S-d*x)*W,e[12]=(a*C-o*L-l*E)*W,e[13]=(t*L-i*C+s*E)*W,e[14]=(y*b-p*_-m*x)*W,e[15]=(h*_-u*b+f*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,m=o*u,g=a*u,x=l*c,b=l*h,M=l*u,_=i.x,S=i.y,v=i.z;return s[0]=(1-(y+g))*_,s[1]=(d+M)*_,s[2]=(p-b)*_,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(p+b)*v,s[9]=(m-x)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=zo.set(s[0],s[1],s[2]).length(),a=zo.set(s[4],s[5],s[6]).length(),l=zo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ws.copy(this);let c=1/o,h=1/a,u=1/l;return ws.elements[0]*=c,ws.elements[1]*=c,ws.elements[2]*=c,ws.elements[4]*=h,ws.elements[5]*=h,ws.elements[6]*=h,ws.elements[8]*=u,ws.elements[9]*=u,ws.elements[10]*=u,t.setFromRotationMatrix(ws),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=cs,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===cs)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===aa)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=cs,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===cs)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===aa)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ou.prototype.isMatrix4=!0;var Lt=ou,zo=new w,ws=new Lt,_y=new w(0,0,0),My=new w(1,1,1),Rr=new w,Qc=new w,Ki=new w,mm=new Lt,gm=new Wt,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gm.setFromEuler(this),this.setFromQuaternion(gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},by=0,xm=new w,Vo=new Wt,hr=new Lt,jc=new w,il=new w,Sy=new w,Ey=new Wt,ym=new w(1,0,0),vm=new w(0,1,0),_m=new w(0,0,1),Mm={type:"added"},Ty={type:"removed"},Go={type:"childadded",child:null},gf={type:"childremoved",child:null},ei=class n extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new On,i=new Wt,s=new w(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ht}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.premultiply(Vo),this}rotateX(e){return this.rotateOnAxis(ym,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(_m,e)}translateOnAxis(e,t){return xm.copy(e).applyQuaternion(this.quaternion),this.position.add(xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ym,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(_m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jc.copy(e):jc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(il,jc,this.up):hr.lookAt(jc,il,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(hr),this.quaternion.premultiply(Vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mm),Go.child=e,this.dispatchEvent(Go),Go.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ty),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mm),Go.child=e,this.dispatchEvent(Go),Go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,Sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,Ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new w(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new me;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},eh={h:0,s:0,l:0};function xf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Jt.workingColorSpace){if(e=p0(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xf(o,r,e+1/3),this.g=xf(o,r,e),this.b=xf(o,r,e-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=Pg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Jt.workingToColorSpace(Ci.copy(this),e),Math.round(Yt(Ci.r*255,0,255))*65536+Math.round(Yt(Ci.g*255,0,255))*256+Math.round(Yt(Ci.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(Ci.copy(this),t);let i=Ci.r,s=Ci.g,r=Ci.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=an){Jt.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,i=Ci.g,s=Ci.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(eh);let i=ml(Cr.h,eh.h,t),s=ml(Cr.s,eh.s,t),r=ml(Cr.l,eh.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new ut;ut.NAMES=Pg;var El=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},co=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=new w,ur=new w,yf=new w,dr=new w,Wo=new w,qo=new w,bm=new w,vf=new w,_f=new w,Mf=new w,bf=new fn,Sf=new fn,Ef=new fn,mr=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),As.subVectors(e,t),s.cross(As);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){As.subVectors(s,t),ur.subVectors(i,t),yf.subVectors(e,t);let o=As.dot(As),a=As.dot(ur),l=As.dot(yf),c=ur.dot(ur),h=ur.dot(yf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dr.x),l.addScaledVector(o,dr.y),l.addScaledVector(a,dr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return bf.setScalar(0),Sf.setScalar(0),Ef.setScalar(0),bf.fromBufferAttribute(e,t),Sf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bf,r.x),o.addScaledVector(Sf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(e,t,i,s){return As.subVectors(i,t),ur.subVectors(e,t),As.cross(ur).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return As.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),As.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Wo.subVectors(s,i),qo.subVectors(r,i),vf.subVectors(e,i);let l=Wo.dot(vf),c=qo.dot(vf);if(l<=0&&c<=0)return t.copy(i);_f.subVectors(e,s);let h=Wo.dot(_f),u=qo.dot(_f);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Wo,o);Mf.subVectors(e,r);let d=Wo.dot(Mf),p=qo.dot(Mf);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(qo,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return bm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(bm,a);let g=1/(m+y+f);return o=y*g,a=f*g,t.copy(i).addScaledVector(Wo,o).addScaledVector(qo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cs=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rs):Rs.fromBufferAttribute(r,o),Rs.applyMatrix4(e.matrixWorld),this.expandByPoint(Rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),th.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),th.copy(i.boundingBox)),th.applyMatrix4(e.matrixWorld),this.union(th)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rs),Rs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sl),nh.subVectors(this.max,sl),Xo.subVectors(e.a,sl),Yo.subVectors(e.b,sl),$o.subVectors(e.c,sl),Pr.subVectors(Yo,Xo),Ir.subVectors($o,Yo),so.subVectors(Xo,$o);let t=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-so.z,so.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,so.z,0,-so.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-so.y,so.x,0];return!Tf(t,Xo,Yo,$o,nh)||(t=[1,0,0,0,1,0,0,0,1],!Tf(t,Xo,Yo,$o,nh))?!1:(ih.crossVectors(Pr,Ir),t=[ih.x,ih.y,ih.z],Tf(t,Xo,Yo,$o,nh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new w,new w,new w,new w,new w,new w,new w,new w],Rs=new w,th=new Cs,Xo=new w,Yo=new w,$o=new w,Pr=new w,Ir=new w,so=new w,sl=new w,nh=new w,ih=new w,ro=new w;function Tf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ro.fromArray(n,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),l=e.dot(ro),c=t.dot(ro),h=i.dot(ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jn=new w,sh=new ye,Ay=0,ri=class extends Ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ay++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=u0,this.updateRanges=[],this.gpuType=ts,this.version=0,this._normalizationScale=e!==void 0?Ju(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sh.fromBufferAttribute(this,t),sh.applyMatrix3(e),this.setXY(t,sh.x,sh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix3(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):g0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):x0(e,this.array)}};var ho=class extends ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends ri{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ry=new Cs,rl=new w,wf=new w,qs=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ry.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(rl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(wf)),this.expandByPoint(rl.copy(e.center).sub(wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cy=0,ls=new Lt,Af=new ei,Zo=new w,Qi=new Cs,ol=new Cs,di=new w,un=class n extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?Tl:ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ls.makeRotationFromQuaternion(e),this.applyMatrix4(ls),this}rotateX(e){return ls.makeRotationX(e),this.applyMatrix4(ls),this}rotateY(e){return ls.makeRotationY(e),this.applyMatrix4(ls),this}rotateZ(e){return ls.makeRotationZ(e),this.applyMatrix4(ls),this}translate(e,t,i){return ls.makeTranslation(e,t,i),this.applyMatrix4(ls),this}scale(e,t,i){return ls.makeScale(e,t,i),this.applyMatrix4(ls),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,Qi.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(Qi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(di.addVectors(Qi.min,ol.min),Qi.expandByPoint(di),di.addVectors(Qi.max,ol.max),Qi.expandByPoint(di)):(Qi.expandByPoint(ol.min),Qi.expandByPoint(ol.max))}Qi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)di.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(di));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(e,c),di.add(Zo)),s=Math.max(s,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new w,l[C]=new w;let h=new w,u=new w,f=new w,d=new ye,p=new ye,y=new ye,m=new w,g=new w;function x(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),a[C].add(m),a[R].add(m),a[L].add(m),l[C].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,R=b.length;C<R;++C){let L=b[C],k=L.start,V=L.count;for(let D=k,W=k+V;D<W;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new w,_=new w,S=new w,v=new w;function E(C){S.fromBufferAttribute(s,C),v.copy(S);let R=a[C];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),_.crossVectors(v,R);let k=_.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ri(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ri(f,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=u0,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Bi=new w,wl=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ju(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bi.fromBufferAttribute(this,t),Bi.applyMatrix4(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bi.fromBufferAttribute(this,t),Bi.applyNormalMatrix(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bi.fromBufferAttribute(this,t),Bi.transformDirection(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ri(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):g0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):x0(e,this.data.array)}},Rf=new w,Py=new w,Iy=new Ht,Hn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rf.subVectors(i,t).cross(Py.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Iy.getNormalMatrix(e),s=this.coplanarPoint(Rf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ly=0,hs=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=_a,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=e0,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wh,this.stencilZFail=wh,this.stencilZPass=wh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},us=class extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jo,al=new w,Ko=new w,Qo=new w,jo=new ye,ll=new ye,Ig=new Lt,rh=new w,cl=new w,oh=new w,Em=new ye,Cf=new ye,Tm=new ye,Ps=class extends ei{constructor(e=new us){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new un;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hh(t,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new wl(i,3,0,!1)),Jo.setAttribute("uv",new wl(i,2,3,!1))}this.geometry=Jo,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ko.setFromMatrixScale(this.matrixWorld),Ig.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ko.multiplyScalar(-Qo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ah(rh.set(-.5,-.5,0),Qo,o,Ko,s,r),ah(cl.set(.5,-.5,0),Qo,o,Ko,s,r),ah(oh.set(.5,.5,0),Qo,o,Ko,s,r),Em.set(0,0),Cf.set(1,0),Tm.set(1,1);let a=e.ray.intersectTriangle(rh,cl,oh,!1,al);if(a===null&&(ah(cl.set(-.5,.5,0),Qo,o,Ko,s,r),Cf.set(0,1),a=e.ray.intersectTriangle(rh,oh,cl,!1,al),a===null))return;let l=e.ray.origin.distanceTo(al);l<e.near||l>e.far||t.push({distance:l,point:al.clone(),uv:mr.getInterpolation(al,rh,cl,oh,Em,Cf,Tm,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ah(n,e,t,i,s,r){jo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ll.x=r*jo.x-s*jo.y,ll.y=s*jo.x+r*jo.y):ll.copy(jo),n.copy(e),n.x+=ll.x,n.y+=ll.y,n.applyMatrix4(Ig)}var pr=new w,Pf=new w,lh=new w,ch=new w,Al=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pf.copy(e).add(t).multiplyScalar(.5),lh.copy(t).sub(e).normalize(),ch.copy(this.origin).sub(Pf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lh),a=ch.dot(this.direction),l=-ch.dot(lh),c=ch.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pf).addScaledVector(lh,f),d}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),s=pr.dot(pr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=i.x-o.x,x=i.y-o.y,b=i.z-o.z,M=Math.abs(l),_=Math.abs(c),S=Math.abs(h),v,E,C,R,L,k,V,D,W,$,Y,he;if(M>=_&&M>=S?(C=l,k=u,W=p,he=g,l>=0?(v=c,E=h,R=f,L=d,V=y,D=m,$=x,Y=b):(v=h,E=c,R=d,L=f,V=m,D=y,$=b,Y=x)):_>=S?(C=c,k=f,W=y,he=x,c>=0?(v=h,E=l,R=d,L=u,V=m,D=p,$=b,Y=g):(v=l,E=h,R=u,L=d,V=p,D=m,$=g,Y=b)):(C=h,k=d,W=m,he=b,h>=0?(v=l,E=c,R=u,L=f,V=p,D=y,$=g,Y=x):(v=c,E=l,R=f,L=u,V=y,D=p,$=x,Y=g)),C===0)return null;let F=v/C,te=E/C,re=1/C,Ee=R-F*k,Ge=L-te*k,oe=V-F*W,Oe=D-te*W,Q=$-F*he,ue=Y-te*he,I=Q*Oe-ue*oe,ve=Ee*ue-Ge*Q,qe=oe*Ge-Oe*Ee;if(s){if(I<0||ve<0||qe<0)return null}else if((I<0||ve<0||qe<0)&&(I>0||ve>0||qe>0))return null;let Pe=I+ve+qe;if(Pe===0)return null;let Xe=re*(I*k+ve*W+qe*he);return(Pe>0?Xe<0:Xe>0)?null:this.at(Xe/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wm=new Lt,oo=new Al,hh=new qs,Am=new w,uh=new w,dh=new w,fh=new w,If=new w,ph=new w,Rm=new w,mh=new w,we=class extends ei{constructor(e=new un,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ph.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(If.fromBufferAttribute(u,e),o?ph.addScaledVector(If,h):ph.addScaledVector(If.sub(t),h))}t.add(ph)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hh.copy(i.boundingSphere),hh.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(hh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(hh,Am)===null||oo.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(wm.copy(r).invert(),oo.copy(e.ray).applyMatrix4(wm),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,_=b;M<_;M+=3){let S=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=gh(this,g,e,i,c,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=gh(this,o,e,i,c,h,u,x,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,_=b;M<_;M+=3){let S=M,v=M+1,E=M+2;s=gh(this,g,e,i,c,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,b=m+1,M=m+2;s=gh(this,o,e,i,c,h,u,x,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dy(n,e,t,i,s,r,o,a){let l;if(e.side===bi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Br,a),l===null)return null;mh.copy(a),mh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mh);return c<t.near||c>t.far?null:{distance:c,point:mh.clone(),object:n}}function gh(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,uh),n.getVertexPosition(l,dh),n.getVertexPosition(c,fh);let h=Dy(n,e,t,i,uh,dh,fh,Rm);if(h){let u=new w;mr.getBarycoord(Rm,uh,dh,fh,u),s&&(h.uv=mr.getInterpolatedAttribute(s,a,l,c,u,new ye)),r&&(h.uv1=mr.getInterpolatedAttribute(r,a,l,c,u,new ye)),o&&(h.normal=mr.getInterpolatedAttribute(o,a,l,c,u,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new w,materialIndex:0};mr.getNormal(uh,dh,fh,f.normal),h.face=f,h.barycoord=u}return h}var hl=new fn,Cm=new fn,Pm=new fn,Ny=new fn,Im=new Lt,xh=new w,Lf=new qs,Lm=new Lt,Df=new Al,uo=class extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kf,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cs),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xh),this.boundingBox.expandByPoint(xh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qs),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xh),this.boundingSphere.expandByPoint(xh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lf.copy(this.boundingSphere),Lf.applyMatrix4(s),e.ray.intersectsSphere(Lf)!==!1&&(Lm.copy(s).invert(),Df.copy(e.ray).applyMatrix4(Lm),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fn,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Cm.fromBufferAttribute(s.attributes.skinIndex,e),Pm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(hl.copy(t),t.set(0,0,0,0)):(hl.set(t.x,t.y,t.z,1),t.set(0,0,0)),hl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Pm.getComponent(r);if(o!==0){let a=Cm.getComponent(r);Im.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Ny.copy(hl).applyMatrix4(Im),o)}}return t.isVector4&&(t.w=hl.w),t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends ei{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xi=class extends Ii{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Zn,h=Zn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dm=new Lt,Uy=new Lt,Rl=class n{constructor(e=[],t=[]){this.uuid=Js(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Lt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Uy;Dm.multiplyMatrices(a,t[r]),Dm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xi(t,e,e,pi,ts);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ct("Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new Lt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Cl=class extends ri{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new Lt,Nm=new Lt,yh=[],Um=new Cs,Oy=new Lt,ul=new we,dl=new qs,fo=class extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),Um.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(Um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),dl.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ul.geometry=this.geometry,ul.material=this.material,ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(i),e.ray.intersectsSphere(dl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),Nm.multiplyMatrices(i,ea),ul.matrixWorld=Nm,ul.raycast(e,yh);for(let o=0,a=yh.length;o<a;o++){let l=yh[o];l.instanceId=r,l.object=this,t.push(l)}yh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(s*this.count),s,this.count,gu,ts));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ao=new qs,Fy=new ye(.5,.5),vh=new w,Nr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=cs,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],x=r[12],b=r[13],M=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,g-p,_-x).normalize(),s[1].setComponents(c+o,d+h,g+p,_+x).normalize(),s[2].setComponents(c+a,d+u,g+y,_+b).normalize(),s[3].setComponents(c-a,d-u,g-y,_-b).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,_-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,_-M).normalize(),t===cs)s[5].setComponents(c+l,d+f,g+m,_+M).normalize();else if(t===aa)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=Fy.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vh.x=s.normal.x>0?e.max.x:e.min.x,vh.y=s.normal.y>0?e.max.y:e.min.y,vh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Om=new Lt,zh=class n{constructor(){this.coordinateSystem=cs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Nr),i[s].setFromProjectionMatrix(Om,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Pl=class extends Ii{constructor(e=[],t=bo,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fn=class extends Ii{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Is=class extends Ii{constructor(e,t,i=Ds,s,r,o,a=Zn,l=Zn,c,h=xr,u=1){if(h!==xr&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Il=class extends Is{constructor(e,t=Ds,i=bo,s,r,o=Zn,a=Zn,l,c=xr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ll=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class n extends un{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function p(y,m,g,x,b,M,_,S,v,E,C){let R=M/v,L=_/E,k=M/2,V=_/2,D=S/2,W=v+1,$=E+1,Y=0,he=0,F=new w;for(let te=0;te<$;te++){let re=te*L-V;for(let Ee=0;Ee<W;Ee++){let Ge=Ee*R-k;F[y]=Ge*x,F[m]=re*b,F[g]=D,c.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[g]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(Ee/v),u.push(1-te/E),Y+=1}}for(let te=0;te<E;te++)for(let re=0;re<v;re++){let Ee=f+re+W*te,Ge=f+re+W*(te+1),oe=f+(re+1)+W*(te+1),Oe=f+(re+1)+W*te;l.push(Ee,Ge,Oe),l.push(Ge,oe,Oe),he+=6}a.addGroup(d,he,C),d+=he,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pn=class n extends un{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new w,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ds=class n extends un{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=i/2,g=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function x(){let M=new w,_=new w,S=0,v=(t-e)/i;for(let E=0;E<=r;E++){let C=[],R=E/r,L=R*(t-e)+e;for(let k=0;k<=s;k++){let V=k/s,D=V*l+a,W=Math.sin(D),$=Math.cos(D);_.x=L*W,_.y=-R*i+m,_.z=L*$,u.push(_.x,_.y,_.z),M.set(W,v,$).normalize(),f.push(M.x,M.y,M.z),d.push(V,1-R),C.push(p++)}y.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let R=y[C][E],L=y[C+1][E],k=y[C+1][E+1],V=y[C][E+1];(e>0||C!==0)&&(h.push(R,L,V),S+=3),(t>0||C!==r-1)&&(h.push(L,k,V),S+=3)}c.addGroup(g,S,0),g+=S}function b(M){let _=p,S=new ye,v=new w,E=0,C=M===!0?e:t,R=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let L=p;for(let k=0;k<=s;k++){let D=k/s*l+a,W=Math.cos(D),$=Math.sin(D);v.x=C*$,v.y=m*R,v.z=C*W,u.push(v.x,v.y,v.z),f.push(0,R,0),S.x=W*.5+.5,S.y=$*.5*R+.5,d.push(S.x,S.y),p++}for(let k=0;k<s;k++){let V=_+k,D=L+k;M===!0?h.push(D,D+1,V):h.push(D+1,D,V),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dl=class n extends ds{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vh=class n extends un{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new w,M=new w,_=new w;for(let S=0;S<t.length;S+=3)d(t[S+0],b),d(t[S+1],M),d(t[S+2],_),l(b,M,_,x)}function l(x,b,M,_){let S=_+1,v=[];for(let E=0;E<=S;E++){v[E]=[];let C=x.clone().lerp(M,E/S),R=b.clone().lerp(M,E/S),L=S-E;for(let k=0;k<=L;k++)k===0&&E===S?v[E][k]=C:v[E][k]=C.clone().lerp(R,k/L)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let R=Math.floor(C/2);C%2===0?(f(v[E][R+1]),f(v[E+1][R]),f(v[E][R])):(f(v[E][R+1]),f(v[E+1][R+1]),f(v[E+1][R]))}}function c(x){let b=new w;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new w;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=m(x)/2/Math.PI+.5,_=g(x)/Math.PI+.5;o.push(M,1-_)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let b=o[x+0],M=o[x+2],_=o[x+4],S=Math.max(b,M,_),v=Math.min(b,M,_);S>.9&&v<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),_<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,b){let M=x*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let x=new w,b=new w,M=new w,_=new w,S=new ye,v=new ye,E=new ye;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),_.copy(x).add(b).add(M).divideScalar(3);let L=m(_);y(S,R+0,x,L),y(v,R+2,b,L),y(E,R+4,M,L)}}function y(x,b,M,_){_<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=_/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new w,s=[],r=[],o=[],a=new w,l=new Lt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends ji{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gh=class extends fa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function y0(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Fm=new w,km=new w,Nf=new y0,Uf=new y0,Of=new y0,Mi=class extends ji{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new w){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(km.subVectors(s[0],s[1]).add(s[0]),c=km);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Nf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),Uf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),Of.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Of.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Nf.calc(l),Uf.calc(l),Of.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function ky(n,e){let t=1-n;return t*t*e}function By(n,e){return 2*(1-n)*n*e}function Hy(n,e){return n*n*e}function gl(n,e,t,i){return ky(n,e)+By(n,t)+Hy(n,i)}function zy(n,e){let t=1-n;return t*t*t*e}function Vy(n,e){let t=1-n;return 3*t*t*n*e}function Gy(n,e){return 3*(1-n)*n*n*e}function Wy(n,e){return n*n*n*e}function xl(n,e,t,i,s){return zy(n,e)+Vy(n,t)+Gy(n,i)+Wy(n,s)}var Nl=class extends ji{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends ji{constructor(e=new w,t=new w,i=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y),xl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends ji{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends ji{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends ji{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends ji{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y),gl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bm(a,l.x,c.x,h.x,u.x),Bm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Mi,CubicBezierCurve:Nl,CubicBezierCurve3:Ur,EllipseCurve:fa,LineCurve:Ul,LineCurve3:Wh,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:Fl,SplineCurve:yr}),Xh=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vr=class extends Xh{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ul(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ol(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Nl(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new yr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new fa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rn=class extends vr{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new vr().fromJSON(s))}return this}};function qy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Jy(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return kl(r,o,t,a,l,c,0),o}function Lg(n,e,t,i,s){let r;if(s===av(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Hm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Hm(o/i|0,n[o],n[o+1],r);return r&&pa(r,r.next)&&(Hl(r),r=r.next),r}function po(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pa(t,t.next)||Un(t.prev,t,t.next)===0)){if(Hl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function kl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&tv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Yy(n,i,s,r):Xy(n)){e.push(l.i,n.i,c.i),Hl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$y(po(n),e),kl(n,e,t,i,s,r,2)):o===2&&Zy(n,e,t,i,s,r):kl(po(n),e,t,i,s,r,1);break}}}function Xy(n){let e=n.prev,t=n,i=n.next;if(Un(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&fl(s,a,r,l,o,c,p.x,p.y)&&Un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),g=Gf(d,p,e,t,i),x=Gf(y,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=x;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&fl(a,h,l,u,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&fl(a,h,l,u,c,f,M.x,M.y)&&Un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&fl(a,h,l,u,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&fl(a,h,l,u,c,f,M.x,M.y)&&Un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $y(n,e){let t=n;do{let i=t.prev,s=t.next.next;!pa(i,s)&&Ng(i,t,t.next,s)&&Bl(i,s)&&Bl(s,i)&&(e.push(i.i,t.i,s.i),Hl(t),Hl(t.next),t=n=s),t=t.next}while(t!==n);return po(t)}function Zy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sv(o,a)){let l=Ug(o,a);o=po(o,o.next),l=po(l,l.next),kl(o,e,t,i,s,r,0),kl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Jy(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Lg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(iv(c))}s.sort(Ky);for(let r=0;r<s.length;r++)t=Qy(s[r],t);return t}function Ky(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Qy(n,e){let t=jy(n,e);if(!t)return e;let i=Ug(t,n);return po(i,i.next),po(t,t.next)}function jy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(pa(n,t))return t;do{if(pa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Dg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Bl(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ev(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ev(n,e){return Un(n.prev,n,e.prev)<0&&Un(e.next,n,n.next)<0}function tv(n,e,t,i){let s=n;do s.z===0&&(s.z=Gf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nv(s)}function nv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Gf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function iv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dg(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function fl(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Dg(n,e,t,i,s,r,o,a)}function sv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rv(n,e)&&(Bl(n,e)&&Bl(e,n)&&ov(n,e)&&(Un(n.prev,n,e.prev)||Un(n,e.prev,e))||pa(n,e)&&Un(n.prev,n,n.next)>0&&Un(e.prev,e,e.next)>0)}function Un(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pa(n,e){return n.x===e.x&&n.y===e.y}function Ng(n,e,t,i){let s=Mh(Un(n,e,t)),r=Mh(Un(n,e,i)),o=Mh(Un(t,i,n)),a=Mh(Un(t,i,e));return!!(s!==r&&o!==a||s===0&&_h(n,t,e)||r===0&&_h(n,i,e)||o===0&&_h(t,n,i)||a===0&&_h(t,e,i))}function _h(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mh(n){return n>0?1:n<0?-1:0}function rv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ng(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Bl(n,e){return Un(n.prev,n,n.next)<0?Un(n,e,n.next)>=0&&Un(n,n.prev,e)>=0:Un(n,e,n.prev)<0||Un(n,n.next,e)<0}function ov(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ug(n,e){let t=Wf(n.i,n.x,n.y),i=Wf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hm(n,e,t,i){let s=Wf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function av(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qf=class{static triangulate(e,t,i=2){return qy(e,t,i)}},Gs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zm(e),Vm(i,e);let o=e.length;t.forEach(zm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vm(i,t[l]);let a=qf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ys=class n extends un{constructor(e=new Rn([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lv,b,M=!1,_,S,v,E;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let O=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(h,O),S=new w,v=new w,E=new w}f||(m=0,d=0,p=0,y=0);let C=a.extractPoints(c),R=C.shape,L=C.holes;if(!Gs.isClockWise(R)){R=R.reverse();for(let O=0,Z=L.length;O<Z;O++){let J=L[O];Gs.isClockWise(J)&&(L[O]=J.reverse())}}function V(O){let J=10000000000000001e-36,Ae=O[0];for(let de=1;de<=O.length;de++){let be=de%O.length,fe=O[be],G=fe.x-Ae.x,Se=fe.y-Ae.y,ke=G*G+Se*Se,U=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(Ae.x),Math.abs(Ae.y)),ht=J*U*U;if(ke<=ht){O.splice(be,1),de--;continue}Ae=fe}}V(R),L.forEach(V);let D=L.length,W=R;for(let O=0;O<D;O++){let Z=L[O];R=R.concat(Z)}function $(O,Z,J){return Z||Ft("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(Z,J)}let Y=R.length;function he(O,Z,J){let Ae,de,be,fe=O.x-Z.x,G=O.y-Z.y,Se=J.x-O.x,ke=J.y-O.y,U=fe*fe+G*G,ht=fe*ke-G*Se;if(Math.abs(ht)>Number.EPSILON){let Be=Math.sqrt(U),et=Math.sqrt(Se*Se+ke*ke),_e=Z.x-G/Be,rt=Z.y+fe/Be,Ze=J.x-ke/et,$e=J.y+Se/et,P=((Ze-_e)*ke-($e-rt)*Se)/(fe*ke-G*Se);Ae=_e+fe*P-O.x,de=rt+G*P-O.y;let T=Ae*Ae+de*de;if(T<=2)return new ye(Ae,de);be=Math.sqrt(T/2)}else{let Be=!1;fe>Number.EPSILON?Se>Number.EPSILON&&(Be=!0):fe<-Number.EPSILON?Se<-Number.EPSILON&&(Be=!0):Math.sign(G)===Math.sign(ke)&&(Be=!0),Be?(Ae=-G,de=fe,be=Math.sqrt(U)):(Ae=fe,de=G,be=Math.sqrt(U/2))}return new ye(Ae/be,de/be)}let F=[];for(let O=0,Z=W.length,J=Z-1,Ae=O+1;O<Z;O++,J++,Ae++)J===Z&&(J=0),Ae===Z&&(Ae=0),F[O]=he(W[O],W[J],W[Ae]);let te=[],re,Ee=F.concat();for(let O=0,Z=D;O<Z;O++){let J=L[O];re=[];for(let Ae=0,de=J.length,be=de-1,fe=Ae+1;Ae<de;Ae++,be++,fe++)be===de&&(be=0),fe===de&&(fe=0),re[Ae]=he(J[Ae],J[be],J[fe]);te.push(re),Ee=Ee.concat(re)}let Ge;if(m===0)Ge=Gs.triangulateShape(W,L);else{let O=[],Z=[];for(let J=0;J<m;J++){let Ae=J/m,de=d*Math.cos(Ae*Math.PI/2),be=p*Math.sin(Ae*Math.PI/2)+y;for(let fe=0,G=W.length;fe<G;fe++){let Se=$(W[fe],F[fe],be);ve(Se.x,Se.y,-de),Ae===0&&O.push(Se)}for(let fe=0,G=D;fe<G;fe++){let Se=L[fe];re=te[fe];let ke=[];for(let U=0,ht=Se.length;U<ht;U++){let Be=$(Se[U],re[U],be);ve(Be.x,Be.y,-de),Ae===0&&ke.push(Be)}Ae===0&&Z.push(ke)}}Ge=Gs.triangulateShape(O,Z)}let oe=Ge.length,Oe=p+y;for(let O=0;O<Y;O++){let Z=f?$(R[O],Ee[O],Oe):R[O];M?(v.copy(_.normals[0]).multiplyScalar(Z.x),S.copy(_.binormals[0]).multiplyScalar(Z.y),E.copy(b[0]).add(v).add(S),ve(E.x,E.y,E.z)):ve(Z.x,Z.y,0)}for(let O=1;O<=h;O++)for(let Z=0;Z<Y;Z++){let J=f?$(R[Z],Ee[Z],Oe):R[Z];M?(v.copy(_.normals[O]).multiplyScalar(J.x),S.copy(_.binormals[O]).multiplyScalar(J.y),E.copy(b[O]).add(v).add(S),ve(E.x,E.y,E.z)):ve(J.x,J.y,u/h*O)}for(let O=m-1;O>=0;O--){let Z=O/m,J=d*Math.cos(Z*Math.PI/2),Ae=p*Math.sin(Z*Math.PI/2)+y;for(let de=0,be=W.length;de<be;de++){let fe=$(W[de],F[de],Ae);ve(fe.x,fe.y,u+J)}for(let de=0,be=L.length;de<be;de++){let fe=L[de];re=te[de];for(let G=0,Se=fe.length;G<Se;G++){let ke=$(fe[G],re[G],Ae);M?ve(ke.x,ke.y+b[h-1].y,b[h-1].x+J):ve(ke.x,ke.y,u+J)}}}Q(),ue();function Q(){let O=s.length/3;if(f){let Z=0,J=Y*Z;for(let Ae=0;Ae<oe;Ae++){let de=Ge[Ae];qe(de[2]+J,de[1]+J,de[0]+J)}Z=h+m*2,J=Y*Z;for(let Ae=0;Ae<oe;Ae++){let de=Ge[Ae];qe(de[0]+J,de[1]+J,de[2]+J)}}else{for(let Z=0;Z<oe;Z++){let J=Ge[Z];qe(J[2],J[1],J[0])}for(let Z=0;Z<oe;Z++){let J=Ge[Z];qe(J[0]+Y*h,J[1]+Y*h,J[2]+Y*h)}}i.addGroup(O,s.length/3-O,0)}function ue(){let O=s.length/3,Z=0;I(W,Z),Z+=W.length;for(let J=0,Ae=L.length;J<Ae;J++){let de=L[J];I(de,Z),Z+=de.length}i.addGroup(O,s.length/3-O,1)}function I(O,Z){let J=O.length;for(;--J>=0;){let Ae=J,de=J-1;de<0&&(de=O.length-1);for(let be=0,fe=h+m*2;be<fe;be++){let G=Y*be,Se=Y*(be+1),ke=Z+Ae+G,U=Z+de+G,ht=Z+de+Se,Be=Z+Ae+Se;Pe(ke,U,ht,Be)}}}function ve(O,Z,J){l.push(O),l.push(Z),l.push(J)}function qe(O,Z,J){Xe(O),Xe(Z),Xe(J);let Ae=s.length/3,de=x.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);Fe(de[0]),Fe(de[1]),Fe(de[2])}function Pe(O,Z,J,Ae){Xe(O),Xe(Z),Xe(Ae),Xe(Z),Xe(J),Xe(Ae);let de=s.length/3,be=x.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);Fe(be[0]),Fe(be[1]),Fe(be[3]),Fe(be[1]),Fe(be[2]),Fe(be[3])}function Xe(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function Fe(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return cv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qh[s.type]().fromJSON(s)),new n(i,e.options)}},lv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(f,1-p),new ye(y,1-g)]:[new ye(a,1-l),new ye(h,1-u),new ye(d,1-p),new ye(m,1-g)]}};function cv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mo=class n extends Vh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Hi=class n extends un{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new w,f=new ye,d=new w,p=new w,y=new w,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=t;x++){let b=i+x*h*s,M=Math.sin(b),_=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*_,o.push(u.x,u.y,u.z),f.x=x/t,f.y=S/(e.length-1),a.push(f.x,f.y);let v=l[3*S+0]*M,E=l[3*S+1],C=l[3*S+0]*_;c.push(v,E,C)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let M=b+x*e.length,_=M,S=M+e.length,v=M+e.length+1,E=M+1;r.push(_,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class n extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-x,0),y.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let b=x+c*g,M=x+c*(g+1),_=x+1+c*(g+1),S=x+1+c*g;d.push(b,M,S),d.push(M,_,S)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(y,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yi=class n extends un{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new w,p=new ye;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let x=g+m,b=x,M=x+i+1,_=x+i+2,S=x+1;a.push(b,M,S),a.push(M,_,S)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zl=class n extends un{constructor(e=new Rn([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Gs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Gs.isClockWise(x)===!0&&(p[m]=x.reverse())}let y=Gs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],b=x[0]+u,M=x[1]+u,_=x[2]+u;i.push(b,M,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function hv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var zi=class n extends un{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new w,f=new w,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let x=[],b=g/i,M=o+b*a,_=e*Math.cos(M),S=Math.sqrt(e*e-_*_),v=0;g===0&&o===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let C=E/t,R=s+C*r;u.x=-S*Math.cos(R),u.y=_,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(C+v,1-b),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let b=h[g][x+1],M=h[g][x],_=h[g+1][x],S=h[g+1][x+1];(g!==0||o>0)&&d.push(b,M,S),(g!==i-1||l<Math.PI)&&d.push(M,_,S)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(y,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $s=class n extends un{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new w,d=new w,p=new w;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,b=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(g,x,M),l.push(x,b,M)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fs=class n extends un{constructor(e=new Fl(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new ye,h=new w,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),x(),g()}function m(b){h=e.getPointAt(b/t,h);let M=o.normals[b],_=o.binormals[b];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,E=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+E*_.x,l.y=C*M.y+E*_.y,l.z=C*M.z+E*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let _=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),v=(s+1)*b+M,E=(s+1)*(b-1)+M;p.push(_,S,E),p.push(S,v,E)}}function x(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new qh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Vl=class extends hs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ut(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function So(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gm(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Di(n){let e={};for(let t=0;t<n.length;t++){let i=So(n[t]);for(let s in i)e[s]=i[s]}return e}function Gm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function v0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}var Si={clone:So,merge:Di},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=uv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new w().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ma=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gl=class extends hs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Wl=class extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=cu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yh=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zh=class extends Or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hf,endingEnd:Hf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=e,a=2*t-i;break;case Vf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,l=2*i-t;break;case Vf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*y+.5*p,M=d*m-d*y;for(let _=0;_!==a;++_)r[_]=g*o[h+_]+x*o[c+_]+b*o[l+_]+M*o[u+_];return r}},Jh=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Kh=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qh=class extends Or{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=d*f+p*2,x=u[g],b=u[g+1],M=e*f+p*2,_=h[M],S=h[M+1],v=mv(i,t,x,_,s);r[p]=Og(v,y,b,S,m)}return r}};function Og(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function pv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Og(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=pv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var es=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bh(e.settings)&&(i.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yl:t=this.InterpolantFactoryMethodDiscrete;break;case Oh:t=this.InterpolantFactoryMethodLinear;break;case Th:t=this.InterpolantFactoryMethodSmooth;break;case Bf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yl;case this.InterpolantFactoryMethodLinear:return Oh;case this.InterpolantFactoryMethodSmooth:return Th;case this.InterpolantFactoryMethodBezier:return Bf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;bh(this.settings)&&(Wm(this.settings.inTangents,e),Wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bh(this.settings)&&(qm(this.settings.inTangents,e),qm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ty(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Th,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function qm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}es.prototype.ValueTypeName="";es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=Oh;var Fr=class extends es{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=yl;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends es{constructor(e,t,i,s){super(e,t,i,s)}};jh.prototype.ValueTypeName="color";var eu=class extends es{constructor(e,t,i,s){super(e,t,i,s)}};eu.prototype.ValueTypeName="number";var tu=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ql=class extends es{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}};ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends es{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=yl;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends es{constructor(e,t,i,s){super(e,t,i,s)}};nu.prototype.ValueTypeName="vector";var Ah={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Xm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Xm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Xm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var iu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fg=new iu,ga=class{constructor(e){this.manager=e!==void 0?e:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=new WeakMap,su=class extends ga{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ah.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=na.get(o);u===void 0&&(u=[],na.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=la("img");function l(){h(),t&&t(this);let u=na.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}na.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ah.remove(`image:${e}`);let f=na.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}na.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ah.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Xl=class extends ga{constructor(e){super(e)}load(e,t,i,s){let r=new Ii,o=new su(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},xa=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yl=class extends xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ff=new Lt,Ym=new w,$m=new w,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ym),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=new w,Eh=new Wt,zs=new w,Zl=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=cs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,Eh,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Eh,zs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sh,Eh,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Eh,zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Lr=new w,Zm=new ye,Jm=new ye,Pi=class extends Zl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,Zm,Jm),t.subVectors(Jm,Zm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xf=class extends $l{constructor(){super(new Pi(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends xa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xo=class extends Zl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yf=class extends $l{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ia=-90,sa=1,ya=class extends ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pi(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new Pi(ia,sa,e,t);r.layers=this.layers,this.add(r);let o=new Pi(ia,sa,e,t);o.layers=this.layers,this.add(o);let a=new Pi(ia,sa,e,t);a.layers=this.layers,this.add(a);let l=new Pi(ia,sa,e,t);l.layers=this.layers,this.add(l);let c=new Pi(ia,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===cs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ru=class extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Jl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gv(){this._document.hidden===!1&&this.reset()}var _0="\\[\\]\\.:\\/",xv=new RegExp("["+_0+"]","g"),M0="[^"+_0+"]",yv="[^"+_0.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",M0),_v=/(WCOD+)?/.source.replace("WCOD",yv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",M0),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",M0),Sv=new RegExp("^"+vv+_v+Mv+bv+"$"),Ev=["material","materials","bones","map"],$f=class{constructor(e,t,i){let s=i||Tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=Sv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=$f;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VT=new Float32Array(1);var A0=class A0{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};A0.prototype.isMatrix2=!0;var Zf=A0;function b0(n,e,t,i){let s=Tv(i);switch(t){case o0:return n*e;case gu:return n*e/s.components*s.byteLength;case xu:return n*e/s.components*s.byteLength;case Hr:return n*e*2/s.components*s.byteLength;case yu:return n*e*2/s.components*s.byteLength;case a0:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case vu:return n*e*4/s.components*s.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:case Su:return Math.max(n,16)*Math.max(e,8)/4;case _u:case bu:return Math.max(n,8)*Math.max(e,8)/2;case Eu:case Tu:case Au:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wu:case hc:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wu:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uc:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tv(n){switch(n){case fi:case n0:return{byteLength:1,components:1};case ba:case i0:case zn:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Ds:case fu:case ts:return{byteLength:4,components:1};case s0:case r0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);function r1(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Av(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kv=`#define PI 3.141592653589793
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
} // validated`,Qv=`vec3 transformedNormal = objectNormal;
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
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v_=`#ifdef USE_ENVMAP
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,T_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dM=`float getShadowMask() {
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
}`,fM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,xM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`uniform float backgroundBlurriness;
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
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
}`,NM=`#if DEPTH_PACKING == 3200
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
}`,UM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`uniform float scale;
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
}`,HM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,VM=`uniform vec3 diffuse;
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
}`,GM=`#define LAMBERT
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
}`,WM=`#define LAMBERT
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
}`,qM=`#define MATCAP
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
}`,XM=`#define MATCAP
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
}`,YM=`#define NORMAL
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
}`,$M=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,JM=`#define PHONG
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
}`,KM=`#define STANDARD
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
}`,QM=`#define STANDARD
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
}`,jM=`#define TOON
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
}`,e2=`#define TOON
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
}`,t2=`uniform float size;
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#include <common>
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
}`,s2=`uniform vec3 color;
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
}`,r2=`uniform float rotation;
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
}`,o2=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Rv,alphahash_pars_fragment:Cv,alphamap_fragment:Pv,alphamap_pars_fragment:Iv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Nv,aomap_pars_fragment:Uv,batching_pars_vertex:Ov,batching_vertex:Fv,begin_vertex:kv,beginnormal_vertex:Bv,bsdfs:Hv,iridescence_fragment:zv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Xv,color_fragment:Yv,color_pars_fragment:$v,color_pars_vertex:Zv,color_vertex:Jv,common:Kv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:jv,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:r_,envmap_common_pars_fragment:o_,envmap_pars_fragment:a_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:v_,envmap_vertex:c_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:d_,fog_pars_fragment:f_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:x_,lights_pars_begin:y_,lights_toon_fragment:__,lights_toon_pars_fragment:M_,lights_phong_fragment:b_,lights_phong_pars_fragment:S_,lights_physical_fragment:E_,lights_physical_pars_fragment:T_,lights_fragment_begin:w_,lights_fragment_maps:A_,lights_fragment_end:R_,lightprobes_pars_fragment:C_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:N_,map_pars_fragment:U_,map_particle_fragment:O_,map_particle_pars_fragment:F_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:B_,morphinstance_vertex:H_,morphcolor_vertex:z_,morphnormal_vertex:V_,morphtarget_pars_vertex:G_,morphtarget_vertex:W_,normal_fragment_begin:q_,normal_fragment_maps:X_,normal_pars_fragment:Y_,normal_pars_vertex:$_,normal_vertex:Z_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:Q_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:eM,opaque_fragment:tM,packing:nM,premultiplied_alpha_fragment:iM,project_vertex:sM,dithering_fragment:rM,dithering_pars_fragment:oM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:lM,shadowmap_pars_fragment:cM,shadowmap_pars_vertex:hM,shadowmap_vertex:uM,shadowmask_pars_fragment:dM,skinbase_vertex:fM,skinning_pars_vertex:pM,skinning_vertex:mM,skinnormal_vertex:gM,specularmap_fragment:xM,specularmap_pars_fragment:yM,tonemapping_fragment:vM,tonemapping_pars_fragment:_M,transmission_fragment:MM,transmission_pars_fragment:bM,uv_pars_fragment:SM,uv_pars_vertex:EM,uv_vertex:TM,worldpos_vertex:wM,background_vert:AM,background_frag:RM,backgroundCube_vert:CM,backgroundCube_frag:PM,cube_vert:IM,cube_frag:LM,depth_vert:DM,depth_frag:NM,distance_vert:UM,distance_frag:OM,equirect_vert:FM,equirect_frag:kM,linedashed_vert:BM,linedashed_frag:HM,meshbasic_vert:zM,meshbasic_frag:VM,meshlambert_vert:GM,meshlambert_frag:WM,meshmatcap_vert:qM,meshmatcap_frag:XM,meshnormal_vert:YM,meshnormal_frag:$M,meshphong_vert:ZM,meshphong_frag:JM,meshphysical_vert:KM,meshphysical_frag:QM,meshtoon_vert:jM,meshtoon_frag:e2,points_vert:t2,points_frag:n2,shadow_vert:i2,shadow_frag:s2,sprite_vert:r2,sprite_frag:o2},ct={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Qs={basic:{uniforms:Di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Di([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Di([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ut(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Di([ct.points,ct.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Di([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Di([ct.common,ct.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Di([ct.sprite,ct.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Di([ct.common,ct.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Di([ct.lights,ct.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Qs.physical={uniforms:Di([Qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Qu={r:0,b:0,g:0},a2=new Lt,o1=new Ht;o1.set(-1,0,0,0,1,0,0,0,1);function l2(n,e,t,i,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let M=x.backgroundBlurriness>0;b=e.get(b,M)}return b}function p(x){let b=!1,M=d(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,b){let M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new we(new Xs(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:So(Qs.backgroundCube.uniforms),vertexShader:Qs.backgroundCube.vertexShader,fragmentShader:Qs.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o1),c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==cn,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new we(new Ut(2,2),new dn({name:"BackgroundMaterial",uniforms:So(Qs.background.uniforms),vertexShader:Qs.background.vertexShader,fragmentShader:Qs.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Qu,v0(n)),t.buffers.color.setClear(Qu.r,Qu.g,Qu.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:y,dispose:g}}function c2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(L,k,V,D,W){let $=!1,Y=u(L,D,V,k);r!==Y&&(r=Y,c(r.object)),$=d(L,D,V,W),$&&p(L,D,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(L,k,V,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,k,V,D){let W=D.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let Y=L.isInstancedMesh===!0?L.id:0,he=$[Y];he===void 0&&(he={},$[Y]=he);let F=he[V.id];F===void 0&&(F={},he[V.id]=F);let te=F[W];return te===void 0&&(te=f(l()),F[W]=te),te}function f(L){let k=[],V=[],D=[];for(let W=0;W<t;W++)k[W]=0,V[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,k,V,D){let W=r.attributes,$=k.attributes,Y=0,he=V.getAttributes();for(let F in he)if(he[F].location>=0){let re=W[F],Ee=$[F];if(Ee===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),re===void 0||re.attribute!==Ee||Ee&&re.data!==Ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function p(L,k,V,D){let W={},$=k.attributes,Y=0,he=V.getAttributes();for(let F in he)if(he[F].location>=0){let re=$[F];re===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let Ee={};Ee.attribute=re,re&&re.data&&(Ee.data=re.data),W[F]=Ee,Y++}r.attributes=W,r.attributesNum=Y,r.index=D}function y(){let L=r.newAttributes;for(let k=0,V=L.length;k<V;k++)L[k]=0}function m(L){g(L,0)}function g(L,k){let V=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;V[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),W[L]!==k&&(n.vertexAttribDivisor(L,k),W[L]=k)}function x(){let L=r.newAttributes,k=r.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==L[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function b(L,k,V,D,W,$,Y){Y===!0?n.vertexAttribIPointer(L,k,V,W,$):n.vertexAttribPointer(L,k,V,D,W,$)}function M(L,k,V,D){y();let W=D.attributes,$=V.getAttributes(),Y=k.defaultAttributeValues;for(let he in $){let F=$[he];if(F.location>=0){let te=W[he];if(te===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){let re=te.normalized,Ee=te.itemSize,Ge=e.get(te);if(Ge===void 0)continue;let oe=Ge.buffer,Oe=Ge.type,Q=Ge.bytesPerElement,ue=Oe===n.INT||Oe===n.UNSIGNED_INT||te.gpuType===fu;if(te.isInterleavedBufferAttribute){let I=te.data,ve=I.isInterleavedBuffer===!0?I.stride:I.itemSize,qe=te.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let Pe=0;Pe<F.locationSize;Pe++)g(F.location+Pe,I.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Pe=0;Pe<F.locationSize;Pe++)m(F.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Pe=0;Pe<F.locationSize;Pe++)b(F.location+Pe,Ee/F.locationSize,Oe,re,ve*Q,(qe+Ee/F.locationSize*Pe)*Q,ue)}else{if(te.isInstancedBufferAttribute){for(let I=0;I<F.locationSize;I++)g(F.location+I,te.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let I=0;I<F.locationSize;I++)m(F.location+I);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let I=0;I<F.locationSize;I++)b(F.location+I,Ee/F.locationSize,Oe,re,Ee*Q,Ee/F.locationSize*I*Q,ue)}}else if(Y!==void 0){let re=Y[he];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(F.location,re);break;case 3:n.vertexAttrib3fv(F.location,re);break;case 4:n.vertexAttrib4fv(F.location,re);break;default:n.vertexAttrib1fv(F.location,re)}}}}x()}function _(){C();for(let L in i){let k=i[L];for(let V in k){let D=k[V];for(let W in D){let $=D[W];for(let Y in $)h($[Y].object),delete $[Y];delete D[W]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let V in k){let D=k[V];for(let W in D){let $=D[W];for(let Y in $)h($[Y].object),delete $[Y];delete D[W]}}delete i[L.id]}function v(L){for(let k in i){let V=i[k];for(let D in V){let W=V[D];if(W[L.id]===void 0)continue;let $=W[L.id];for(let Y in $)h($[Y].object),delete $[Y];delete W[L.id]}}}function E(L){for(let k in i){let V=i[k],D=L.isInstancedMesh===!0?L.id:0,W=V[D];if(W!==void 0){for(let $ in W){let Y=W[$];for(let he in Y)h(Y[he].object),delete Y[he];delete W[$]}delete V[D],Object.keys(V).length===0&&delete i[k]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function h2(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==fi&&v!==ts&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:_,samples:S}}function d2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,b=x*4,M=g.clippingState||null;l.value=M,M=h(p,f,b,d);for(let _=0;_!==b;++_)M[_]=t[_];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==y;++b,M+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var pc=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:ti});r.uniforms.tEquirect.value=t;let o=new we(s,r),a=t.minFilter;return t.minFilter===Ls&&(t.minFilter=oi),new ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},kg=256,f2=3,p2=20,a1=256,l1=16,m2=3,g2=new w,x2=new ut,Ta=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ya(1,10,null),this._boxMesh=new we(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=g2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(x2));let m=new ya(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kg,m0(e))}_fromTexture(e,t){e.mapping===bo||e.mapping===Ma?this._setSize(e.image.length===0?kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bg(e,!1,!1),i=Math.log2(e)-f2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bo||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y2(),this._integrationMaterial=v2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/l1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-m2)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(a1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Bg(n,e,t){return new pc(n,{minFilter:Ls,generateMipmaps:e,type:zn,colorSpace:vl,depthBuffer:t})}function mc(n,e,t){return new dn({name:n,uniforms:e,vertexShader:Gt.cube_vert,fragmentShader:t,side:bi,blending:ti,depthTest:!1,depthWrite:!1})}function y2(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a1}u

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
	`)}function v2(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l1}},`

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
	`)}function _2(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p2}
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
	`)}function Hg(){return mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zg(){return mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===hu||d===uu)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new pc(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===hu||d===uu,y=d===bo||d===Ma;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ta(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Ta(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===hu?f.mapping=bo:d===uu&&(f.mapping=Ma),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function b2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&lo("WebGLRenderer: "+i+" extension not supported."),s}}}function S2(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,b=m.count>=65535?Tl:ho,M=new b(Math.ceil(x/3)*6,1),_=M.array;if(y!==null){let v=y.array;g=y.version;for(let E=0,C=0;E<x;E+=3){let R=v[E+0],L=v[E+1],k=v[E+2];_[C++]=R,_[C++]=L,_[C++]=L,_[C++]=k,_[C++]=k,_[C++]=R}}else{g=m.version;for(let v=0,E=0;v<x;v+=3){let C=v+0,R=v+1,L=v+2;_[E++]=C,_[E++]=R,_[E++]=R,_[E++]=L,_[E++]=L,_[E++]=C}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function E2(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function T2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w2(n,e,t){let i=new WeakMap,s=new fn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let M=a.attributes.position.count*b,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*_*4*u),v=new bl(S,M,_,u);v.type=ts,v.needsUpdate=!0;let E=b*4;for(let R=0;R<u;R++){let L=m[R],k=g[R],V=x[R],D=M*_*4*R;for(let W=0;W<L.count;W++){let $=W*E;d===!0&&(s.fromBufferAttribute(L,W),S[D+$+0]=s.x,S[D+$+1]=s.y,S[D+$+2]=s.z,S[D+$+3]=0),p===!0&&(s.fromBufferAttribute(k,W),S[D+$+4]=s.x,S[D+$+5]=s.y,S[D+$+6]=s.z,S[D+$+7]=0),y===!0&&(s.fromBufferAttribute(V,W),S[D+$+8]=s.x,S[D+$+9]=s.y,S[D+$+10]=s.z,S[D+$+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ye(M,_)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function A2(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var R2={[jl]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[Mo]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function C2(n,e,t,i,s,r){let o=new wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let u=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),d=new xo(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,x=null,b=[],M=!1;this.setSize=function(_,S){o.setSize(_,S),a!==null&&a.setSize(_,S),l!==null&&l.setSize(_,S);for(let v=0;v<b.length;v++){let E=b[v];E.setSize&&E.setSize(_,S)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let S=o.width,v=o.height;b.length>0&&a===null&&(a=new wn(S,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(S,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Is(S,v),r===!0&&(c.format=Ns,c.type=_r)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(S,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,S){if(m||_.toneMapping===Zs&&b.length===0)return!1;if(x=S,S!==null){let v=S.width,E=S.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Zs,!0},this.hasRenderPass=function(){return M},this.end=function(_,S){_.toneMapping=g,m=!0;let v=o,E=a;for(let C=0;C<b.length;C++){let R=b[C];R.enabled!==!1&&(R.render(_,E,v,S),R.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,u.defines={},Jt.getTransfer(p)===cn&&(u.defines.SRGB_TRANSFER="");let C=R2[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var c1=new Ii,h1=new Is(1,1),u1=new Il(1),d1=new bl,f1=new Bh,p1=new Pl,Vg=[],Gg=[],Wg=new Float32Array(16),qg=new Float32Array(9),Xg=new Float32Array(4);function wa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vg[s];if(r===void 0&&(r=new Float32Array(s),Vg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ai(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function li(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function td(n,e){let t=Gg[e];t===void 0&&(t=new Int32Array(e),Gg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function P2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2fv(this.addr,e),li(t,e)}}function L2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;n.uniform3fv(this.addr,e),li(t,e)}}function D2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4fv(this.addr,e),li(t,e)}}function N2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;Xg.set(i),n.uniformMatrix2fv(this.addr,!1,Xg),li(t,i)}}function U2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;qg.set(i),n.uniformMatrix3fv(this.addr,!1,qg),li(t,i)}}function O2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;Wg.set(i),n.uniformMatrix4fv(this.addr,!1,Wg),li(t,i)}}function F2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2iv(this.addr,e),li(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3iv(this.addr,e),li(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4iv(this.addr,e),li(t,e)}}function z2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2uiv(this.addr,e),li(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3uiv(this.addr,e),li(t,e)}}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4uiv(this.addr,e),li(t,e)}}function nd(n){return n.version===0&&(n.compareFunction=h0,n.needsUpdate=!0),n}function q2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nd(h1):r=c1,t.setTexture2D(e||r,s)}function X2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||f1,s)}function Y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nd(u1):r=p1,t.setTextureCube(e||r,s)}function $2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||d1,s)}function Z2(n){switch(n){case 5126:return P2;case 35664:return I2;case 35665:return L2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return O2;case 5124:case 35670:return F2;case 35667:case 35671:return k2;case 35668:case 35672:return B2;case 35669:case 35673:return H2;case 5125:return z2;case 36294:return V2;case 36295:return G2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return $2}}function J2(n,e){n.uniform1fv(this.addr,e)}function K2(n,e){let t=wa(e,this.size,2);n.uniform2fv(this.addr,t)}function Q2(n,e){let t=wa(e,this.size,3);n.uniform3fv(this.addr,t)}function j2(n,e){let t=wa(e,this.size,4);n.uniform4fv(this.addr,t)}function eb(n,e){let t=wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tb(n,e){let t=wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nb(n,e){let t=wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ib(n,e){n.uniform1iv(this.addr,e)}function sb(n,e){n.uniform2iv(this.addr,e)}function rb(n,e){n.uniform3iv(this.addr,e)}function ob(n,e){n.uniform4iv(this.addr,e)}function ab(n,e){n.uniform1uiv(this.addr,e)}function lb(n,e){n.uniform2uiv(this.addr,e)}function cb(n,e){n.uniform3uiv(this.addr,e)}function hb(n,e){n.uniform4uiv(this.addr,e)}function ub(n,e,t){let i=this.cache,s=e.length,r=td(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nd(h1):o=c1;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function db(n,e,t){let i=this.cache,s=e.length,r=td(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||f1,r[o])}function fb(n,e,t){let i=this.cache,s=e.length,r=td(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nd(u1):o=p1;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function pb(n,e,t){let i=this.cache,s=e.length,r=td(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||d1,r[o])}function mb(n){switch(n){case 5126:return J2;case 35664:return K2;case 35665:return Q2;case 35666:return j2;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ob;case 5125:return ab;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}var P0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z2(t.type)}},I0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mb(t.type)}},L0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},R0=/(\w+)(\])?(\[|\.)?/g;function Yg(n,e){n.seq.push(e),n.map[e.id]=e}function gb(n,e,t){let i=n.name,s=i.length;for(R0.lastIndex=0;;){let r=R0.exec(i),o=R0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yg(t,c===void 0?new P0(a,n,e):new I0(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new L0(a),Yg(t,u)),t=u}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);gb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function $g(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xb=37297,yb=0;function vb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Zg=new Ht;function _b(n){Jt._getMatrix(Zg,Jt.workingColorSpace,n);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case _l:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vb(n.getShaderSource(e),a)}else return r}function Mb(n,e){let t=_b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bb={[jl]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[nc]:"ACESFilmic",[sc]:"AgX",[Mo]:"Neutral",[ic]:"Custom"};function Sb(n,e){let t=bb[e];return t===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new w;function Eb(){Jt.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function wb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ab(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fc(n){return n!==""}function Kg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function D0(n){return n.replace(Rb,Cb)}function Cb(n,e){let t=Gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return D0(t)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(n){return n.replace(Pb,Ib)}function Ib(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Lb={[vo]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function Db(n){return Lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nb={[Ma]:"ENVMAP_MODE_REFRACTION"};function Ub(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Nb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ob={[cu]:"ENVMAP_BLENDING_MULTIPLY",[pg]:"ENVMAP_BLENDING_MIX",[mg]:"ENVMAP_BLENDING_ADD"};function Fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ob[n.combine]||"ENVMAP_BLENDING_NONE"}function kb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Db(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ub(t),u=Fb(t),f=Tb(t),d=wb(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fc).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fc).join(`
`),m.length>0&&(m+=`
`)):(y=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),m=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zs?"#define TONE_MAPPING":"",t.toneMapping!==Zs?Gt.tonemapping_pars_fragment:"",t.toneMapping!==Zs?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Mb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),o=D0(o),o=Kg(o,t),o=Qg(o,t),a=D0(a),a=Kg(a,t),a=Qg(a,t),o=jg(o),a=jg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+o,b=g+m+a,M=$g(s,s.VERTEX_SHADER,x),_=$g(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(_)||"",D=L.trim(),W=k.trim(),$=V.trim(),Y=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,_);else{let F=Jg(s,M,"vertex"),te=Jg(s,_,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+F+`
`+te)}else D!==""?Ct("WebGLProgram: Program Info Log:",D):(W===""||$==="")&&(he=!1);he&&(R.diagnostics={runnable:Y,programLog:D,vertexShader:{log:W,prefix:y},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(_),v=new Ea(s,p),E=Ab(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,xb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=_,this}var Bb=0,N0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new U0(e),t.set(e,i)),i}},U0=class{constructor(e){this.id=Bb++,this.code=e,this.usedTimes=0}};function Hb(n){return n===Hr||n===hc||n===uc}function zb(n,e,t,i,s,r){let o=new Sl,a=new N0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,C,R,L,k){let V=R.fog,D=L.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||W,$),he=f[v.type],F=i.precision;v.precision!==null&&(F=i.getMaxPrecision(v.precision),F!==v.precision&&Ct("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,re=te!==void 0?te.length:0,Ee=0;D.morphAttributes.position!==void 0&&(Ee=1),D.morphAttributes.normal!==void 0&&(Ee=2),D.morphAttributes.color!==void 0&&(Ee=3);let Ge,oe,Oe,Q;if(he){let it=Qs[he];Ge=it.vertexShader,oe=it.fragmentShader}else{Ge=v.vertexShader,oe=v.fragmentShader;let it=a.getVertexShaderStage(v),Nt=a.getFragmentShaderStage(v);a.update(v,it,Nt),Oe=it.id,Q=Nt.id}let ue=n.getRenderTarget(),I=n.state.buffers.depth.getReversed(),ve=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,Pe=!!v.map,Xe=!!v.matcap,Fe=!!Y,O=Fe&&Y.isPMREMTexture===!0,Z=!!v.aoMap,J=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,be=!!v.displacementMap,fe=!!v.emissiveMap,G=!!v.metalnessMap,Se=!!v.roughnessMap,ke=v.anisotropy>0,U=v.clearcoat>0,ht=v.diffuseRoughness>0,Be=v.dispersion>0,et=v.retroreflectivity>0,_e=v.iridescence>0,rt=v.sheen>0,Ze=v.transmission>0,$e=ke&&!!v.anisotropyMap,P=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,X=U&&!!v.clearcoatRoughnessMap,Te=ht&&!!v.diffuseRoughnessMap,z=_e&&!!v.iridescenceMap,le=_e&&!!v.iridescenceThicknessMap,xe=rt&&!!v.sheenColorMap,ne=rt&&!!v.sheenRoughnessMap,se=!!v.specularMap,Ue=!!v.specularColorMap,B=!!v.specularIntensityMap,ge=Ze&&!!v.transmissionMap,ce=Ze&&!!v.thicknessMap,Ye=!!v.gradientMap,Ie=!!v.alphaMap,He=v.alphaTest>0,ot=!!v.alphaHash,Rt=!!v.extensions,We=Zs;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(We=n.toneMapping);let mt=O?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Pt={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:oe,defines:v.defines,customVertexShaderID:Oe,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:ve,instancingColor:ve&&L.instanceColor!==null,instancingMorph:ve&&L.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:Xe,envMap:Fe,envMapMode:Fe&&Y.mapping,envMapPMREM:O,envMapMaxLod:O?mt.length-1:null,envMapSize:O?mt[0].width:null,aoMap:Z,lightMap:J,bumpMap:Ae,normalMap:de,displacementMap:be,emissiveMap:fe,normalMapObjectSpace:de&&v.normalMapType===vg,normalMapTangentSpace:de&&v.normalMapType===Sa,packedNormalMap:de&&v.normalMapType===Sa&&Hb(v.normalMap.format),metalnessMap:G,roughnessMap:Se,anisotropy:ke,anisotropyMap:$e,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ht,diffuseRoughnessMap:Te,dispersion:Be,retroreflection:et,iridescence:_e,iridescenceMap:z,iridescenceThicknessMap:le,sheen:rt,sheenColorMap:xe,sheenRoughnessMap:ne,specularMap:se,specularColorMap:Ue,specularIntensityMap:B,transmission:Ze,transmissionMap:ge,thicknessMap:ce,gradientMap:Ye,opaque:v.transparent===!1&&v.blending===_a&&v.alphaToCoverage===!1,alphaMap:Ie,alphaTest:He,alphaHash:ot,combine:v.combine,mapUv:Pe&&d(v.map.channel),aoMapUv:Z&&d(v.aoMap.channel),lightMapUv:J&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:de&&d(v.normalMap.channel),displacementMapUv:be&&d(v.displacementMap.channel),emissiveMapUv:fe&&d(v.emissiveMap.channel),metalnessMapUv:G&&d(v.metalnessMap.channel),roughnessMapUv:Se&&d(v.roughnessMap.channel),anisotropyMapUv:$e&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:z&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(v.sheenRoughnessMap.channel),specularMapUv:se&&d(v.specularMap.channel),specularColorMapUv:Ue&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:ge&&d(v.transmissionMap.channel),thicknessMapUv:ce&&d(v.thicknessMap.channel),alphaMapUv:Ie&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||ke),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Pe||Ie),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:I,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(it=>it.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&Jt.getTransfer(v.map.colorSpace)===cn,decodeVideoTextureEmissive:fe&&v.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(v.emissiveMap.colorSpace)===cn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===bi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Rt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&v.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let E=f[v.type],C;if(E){let R=Qs[E];C=Si.clone(R.uniforms)}else C=v.uniforms;return C}function b(v,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new kb(n,E,v,s),c.push(C),h.set(E,C)),C}function M(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function _(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:_,programs:c,dispose:S}}function Vb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function t1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,d,p,y,m,g,x){x.reversedDepth===!0&&(m=-m);let b=a(f,d,p,y,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,y,m,g){let x=a(f,d,p,y,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||Gb),i.length>1&&i.sort(d||t1),s.length>1&&s.sort(d||t1)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Wb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new n1,n.set(i,[o])):s>=r.length?(o=new n1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new ut};break;case"SpotLight":t={position:new w,direction:new w,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new w,halfWidth:new w,halfHeight:new w};break}return n[e.id]=t,t}}}function Xb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Yb=0;function $b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zb(n){let e=new qb,t=Xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new w);let s=new w,r=new Lt,o=new Lt;function a(c){let h=0,u=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,x=0,b=0,M=0,_=0,S=0,v=0,E=0,C=0,R=0;c.sort($b);for(let k=0,V=c.length;k<V;k++){let D=c[k],W=D.color,$=D.intensity,Y=D.distance,he=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hr?he=D.shadow.map.texture:he=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*$,u+=W.g*$,f+=W.b*$;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],$);R++}else if(D.isSunLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,re=t.get(D);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=he;let Ee=te.getViewportCount();for(let Ge=0;Ge<Ee;Ge++)i.sunShadowMatrix[y+Ge]=te.getMatrix(Ge),i.sunShadowCascade[y+Ge]=te._cascadeData[Ge];y+=Ee,p++}i.sun[d]=F,d++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,re=t.get(D);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=he,i.directionalShadowMatrix[m]=D.shadow.matrix,_++}i.directional[m]=F,m++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(W).multiplyScalar($),F.distance=Y,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[x]=F;let te=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,te.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[x]=te.matrix,D.castShadow){let re=t.get(D);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.spotShadow[x]=re,i.spotShadowMap[x]=he,v++}x++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(W).multiplyScalar($),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=F,b++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let te=D.shadow,re=t.get(D);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,re.shadowCameraNear=te.camera.near,re.shadowCameraFar=te.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=he,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=F,g++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar($),F.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=F,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==_||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=_,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=E,L.numLightProbes=R,i.version=Yb++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let _=i.sun[u];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let _=i.rectArea[y];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function i1(n){let e=new Zb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new i1(n),e.set(s,[a])):r>=o.length?(a=new i1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`,jb=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],eS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],s1=new Lt,dc=new w,C0=new w;function tS(n,e,t){let i=new Nr,s=new ye,r=new ye,o=new fn,a=new Yh,l=new $h,c={},h=t.maxTextureSize,u={[Br]:bi,[bi]:Br,[vn]:vn},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Kb,fragmentShader:Qb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new un;p.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new we(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let g=this.type;this.render=function(S,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===jm&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ti),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=S.length;D<W;D++){let $=S[D],Y=$.shadow;if(Y===void 0){Ct("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let he=Y.getFrameExtents();s.multiply(he),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,Y.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=F,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===va){if($.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new wn(s.x,s.y,{format:Hr,type:zn,minFilter:oi,magFilter:oi,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new Is(s.x,s.y,ts),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=xr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Zn,Y.map.depthTexture.magFilter=Zn}else $.isPointLight?(Y.map=new pc(s.x),Y.map.depthTexture=new Il(s.x,Ds)):(Y.map=new wn(s.x,s.y),Y.map.depthTexture=new Is(s.x,s.y,Ds)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=xr,this.type===vo?(Y.map.depthTexture.compareFunction=F?c0:l0,Y.map.depthTexture.minFilter=oi,Y.map.depthTexture.magFilter=oi):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Zn,Y.map.depthTexture.magFilter=Zn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let te=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,E);let re=Y.camera.layers.mask&4294967294?Y.camera.layers:E.layers;for(let Ee=0;Ee<te;Ee++){let Ge=Y.getCamera(Ee);if($.isPointLight){let oe=Y.camera,Oe=Y.matrix,Q=$.distance||oe.far;Q!==oe.far&&(oe.far=Q,oe.updateProjectionMatrix()),dc.setFromMatrixPosition($.matrixWorld),oe.position.copy(dc),C0.copy(oe.position),C0.add(jb[Ee]),oe.up.copy(eS[Ee]),oe.lookAt(C0),oe.updateMatrixWorld(),Oe.makeTranslation(-dc.x,-dc.y,-dc.z),s1.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(s1,oe.coordinateSystem,oe.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(Y.map),n.clear());let oe=Y.getViewport(Ee);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),k.viewport(o)}i=Y.getFrustum(Ee),M(v,E,Ge,$,re,this.type)}Y.isPointLightShadow!==!0&&this.type===va&&x(Y,E),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,L)};function x(S,v){let E=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:Hr,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,E,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,E,d,y,null)}function b(S,v,E,C){let R=null,L=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=R.uuid,V=v.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let W=D[V];W===void 0&&(W=R.clone(),D[V]=W,v.addEventListener("dispose",_)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,C===va?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=E}return R}function M(S,v,E,C,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===va)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=e.update(S),W=S.material;if(Array.isArray(W)){let $=D.groups;for(let Y=0,he=$.length;Y<he;Y++){let F=$[Y],te=W[F.materialIndex];if(te&&te.visible){let re=b(S,te,C,L);S.onBeforeShadow(n,S,v,E,D,re,F),n.renderBufferDirect(E,null,D,re,S,F),S.onAfterShadow(n,S,v,E,D,re,F)}}}else if(W.visible){let $=b(S,W,C,L);S.onBeforeShadow(n,S,v,E,D,$,null),n.renderBufferDirect(E,null,D,$,S,null),S.onAfterShadow(n,S,v,E,D,$,null)}}let V=S.children;for(let D=0,W=V.length;D<W;D++)M(V[D],v,E,C,R,L)}function _(S){S.target.removeEventListener("dispose",_);for(let E in c){let C=c[E],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function nS(n,e){function t(){let B=!1,ge=new fn,ce=null,Ye=new fn(0,0,0,0);return{setMask:function(Ie){ce!==Ie&&!B&&(n.colorMask(Ie,Ie,Ie,Ie),ce=Ie)},setLocked:function(Ie){B=Ie},setClear:function(Ie,He,ot,Rt,We){We===!0&&(Ie*=Rt,He*=Rt,ot*=Rt),ge.set(Ie,He,ot,Rt),Ye.equals(ge)===!1&&(n.clearColor(Ie,He,ot,Rt),Ye.copy(ge))},reset:function(){B=!1,ce=null,Ye.set(-1,0,0,0)}}}function i(){let B=!1,ge=!1,ce=null,Ye=null,Ie=null;return{setReversed:function(He){if(ge!==He){let ot=e.get("EXT_clip_control");He?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ge=He;let Rt=Ie;Ie=null,this.setClear(Rt)}},getReversed:function(){return ge},setTest:function(He){He?I(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(He){ce!==He&&!B&&(n.depthMask(He),ce=He)},setFunc:function(He){if(ge&&(He=Cg[He]),Ye!==He){switch(He){case Rh:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Ph:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case Ih:n.depthFunc(n.EQUAL);break;case Lh:n.depthFunc(n.GEQUAL);break;case Dh:n.depthFunc(n.GREATER);break;case Nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=He}},setLocked:function(He){B=He},setClear:function(He){Ie!==He&&(Ie=He,ge&&(He=1-He),n.clearDepth(He))},reset:function(){B=!1,ce=null,Ye=null,Ie=null,ge=!1}}}function s(){let B=!1,ge=null,ce=null,Ye=null,Ie=null,He=null,ot=null,Rt=null,We=null;return{setTest:function(mt){B||(mt?I(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(mt){ge!==mt&&!B&&(n.stencilMask(mt),ge=mt)},setFunc:function(mt,Pt,it){(ce!==mt||Ye!==Pt||Ie!==it)&&(n.stencilFunc(mt,Pt,it),ce=mt,Ye=Pt,Ie=it)},setOp:function(mt,Pt,it){(He!==mt||ot!==Pt||Rt!==it)&&(n.stencilOp(mt,Pt,it),He=mt,ot=Pt,Rt=it)},setLocked:function(mt){B=mt},setClear:function(mt){We!==mt&&(n.clearStencil(mt),We=mt)},reset:function(){B=!1,ge=null,ce=null,Ye=null,Ie=null,He=null,ot=null,Rt=null,We=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,b=null,M=null,_=null,S=null,v=null,E=new ut(0,0,0),C=0,R=!1,L=null,k=null,V=null,D=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,he=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(F)[1]),Y=he>=1):F.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),Y=he>=2);let te=null,re={},Ee=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),oe=new fn().fromArray(Ee),Oe=new fn().fromArray(Ge);function Q(B,ge,ce,Ye){let Ie=new Uint8Array(4),He=n.createTexture();n.bindTexture(B,He),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<ce;ot++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(ge+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return He}let ue={};ue[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(n.DEPTH_TEST),o.setFunc(oa),Ae(!1),de(Jf),I(n.CULL_FACE),Z(ti);function I(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ve(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function qe(B,ge){return f[B]!==ge?(n.bindFramebuffer(B,ge),f[B]=ge,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Pe(B,ge){let ce=p,Ye=!1;if(B){ce=d.get(ge),ce===void 0&&(ce=[],d.set(ge,ce));let Ie=B.textures;if(ce.length!==Ie.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let He=0,ot=Ie.length;He<ot;He++)ce[He]=n.COLOR_ATTACHMENT0+He;ce.length=Ie.length,Ye=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(ce)}function Xe(B){return y!==B?(n.useProgram(B),y=B,!0):!1}let Fe={[ps]:n.FUNC_ADD,[eg]:n.FUNC_SUBTRACT,[tg]:n.FUNC_REVERSE_SUBTRACT};Fe[ng]=n.MIN,Fe[ig]=n.MAX;let O={[_o]:n.ZERO,[sg]:n.ONE,[rg]:n.SRC_COLOR,[jf]:n.SRC_ALPHA,[cg]:n.SRC_ALPHA_SATURATE,[Ql]:n.DST_COLOR,[Kl]:n.DST_ALPHA,[og]:n.ONE_MINUS_SRC_COLOR,[e0]:n.ONE_MINUS_SRC_ALPHA,[lg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[hg]:n.CONSTANT_COLOR,[ug]:n.ONE_MINUS_CONSTANT_COLOR,[dg]:n.CONSTANT_ALPHA,[fg]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(B,ge,ce,Ye,Ie,He,ot,Rt,We,mt){if(B===ti){m===!0&&(ve(n.BLEND),m=!1);return}if(m===!1&&(I(n.BLEND),m=!0),B!==lu){if(B!==g||mt!==R){if((x!==ps||_!==ps)&&(n.blendEquation(n.FUNC_ADD),x=ps,_=ps),mt)switch(B){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",B);break}else switch(B){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kf:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",B);break}b=null,M=null,S=null,v=null,E.set(0,0,0),C=0,g=B,R=mt}return}Ie=Ie||ge,He=He||ce,ot=ot||Ye,(ge!==x||Ie!==_)&&(n.blendEquationSeparate(Fe[ge],Fe[Ie]),x=ge,_=Ie),(ce!==b||Ye!==M||He!==S||ot!==v)&&(n.blendFuncSeparate(O[ce],O[Ye],O[He],O[ot]),b=ce,M=Ye,S=He,v=ot),(Rt.equals(E)===!1||We!==C)&&(n.blendColor(Rt.r,Rt.g,Rt.b,We),E.copy(Rt),C=We),g=B,R=!1}function J(B,ge){B.side===vn?ve(n.CULL_FACE):I(n.CULL_FACE);let ce=B.side===bi;ge&&(ce=!ce),Ae(ce),B.blending===_a&&B.transparent===!1?Z(ti):Z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ye=B.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?I(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(B){L!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),L=B)}function de(B){B!==Km?(I(n.CULL_FACE),B!==k&&(B===Jf?n.cullFace(n.BACK):B===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),k=B}function be(B){B!==V&&(Y&&n.lineWidth(B),V=B)}function fe(B,ge,ce){B?(I(n.POLYGON_OFFSET_FILL),(D!==ge||W!==ce)&&(D=ge,W=ce,o.getReversed()&&(ge=-ge,ce=-ce),n.polygonOffset(ge,ce))):ve(n.POLYGON_OFFSET_FILL)}function G(B){B?I(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Se(B){B===void 0&&(B=n.TEXTURE0+$-1),te!==B&&(n.activeTexture(B),te=B)}function ke(B,ge,ce){ce===void 0&&(te===null?ce=n.TEXTURE0+$-1:ce=te);let Ye=re[ce];Ye===void 0&&(Ye={type:void 0,texture:void 0},re[ce]=Ye),(Ye.type!==B||Ye.texture!==ge)&&(te!==ce&&(n.activeTexture(ce),te=ce),n.bindTexture(B,ge||ue[B]),Ye.type=B,Ye.texture=ge)}function U(){let B=re[te];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(B){Ft("WebGLState:",B)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(B){Ft("WebGLState:",B)}}function et(){try{n.texSubImage2D(...arguments)}catch(B){Ft("WebGLState:",B)}}function _e(){try{n.texSubImage3D(...arguments)}catch(B){Ft("WebGLState:",B)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Ft("WebGLState:",B)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Ft("WebGLState:",B)}}function $e(){try{n.texStorage2D(...arguments)}catch(B){Ft("WebGLState:",B)}}function P(){try{n.texStorage3D(...arguments)}catch(B){Ft("WebGLState:",B)}}function T(){try{n.texImage2D(...arguments)}catch(B){Ft("WebGLState:",B)}}function X(){try{n.texImage3D(...arguments)}catch(B){Ft("WebGLState:",B)}}function Te(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function z(B,ge){u[B]!==ge&&(n.pixelStorei(B,ge),u[B]=ge)}function le(B){oe.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),oe.copy(B))}function xe(B){Oe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Oe.copy(B))}function ne(B,ge){let ce=c.get(ge);ce===void 0&&(ce=new WeakMap,c.set(ge,ce));let Ye=ce.get(B);Ye===void 0&&(Ye=n.getUniformBlockIndex(ge,B.name),n.uniformBlockBinding(ge,Ye,Ye),ce.set(B,Ye))}function se(B,ge,ce){let Ie=c.get(ge).get(B);l[Ie]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ie,ce),l[Ie]=ce)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,re={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,x=null,b=null,M=null,_=null,S=null,v=null,E=new ut(0,0,0),C=0,R=!1,L=null,k=null,V=null,D=null,W=null,oe.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:ve,bindFramebuffer:qe,drawBuffers:Pe,useProgram:Xe,setBlending:Z,setMaterial:J,setFlipSided:Ae,setCullFace:de,setLineWidth:be,setPolygonOffset:fe,setScissorTest:G,activeTexture:Se,bindTexture:ke,unbindTexture:U,compressedTexImage2D:ht,compressedTexImage3D:Be,texImage2D:T,texImage3D:X,pixelStorei:z,getParameter:Te,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:$e,texStorage3D:P,texSubImage2D:et,texSubImage3D:_e,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ze,scissor:le,viewport:xe,reset:Ue}}function iS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):la("canvas")}function x(P,T,X){let Te=1,z=$e(P);if((z.width>X||z.height>X)&&(Te=X/Math.max(z.width,z.height)),Te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(Te*z.width),xe=Math.floor(Te*z.height);f===void 0&&(f=g(le,xe));let ne=T?g(le,xe):f;return ne.width=le,ne.height=xe,ne.getContext("2d").drawImage(P,0,0,le,xe),Ct("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+le+"x"+xe+")."),ne}else return"data"in P&&Ct("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),P;return P}function b(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,T,X,Te,z,le=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;Te&&(xe=e.get("EXT_texture_norm16"),xe||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===n.RED&&(X===n.FLOAT&&(ne=n.R32F),X===n.HALF_FLOAT&&(ne=n.R16F),X===n.UNSIGNED_BYTE&&(ne=n.R8),X===n.UNSIGNED_SHORT&&xe&&(ne=xe.R16_EXT),X===n.SHORT&&xe&&(ne=xe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.R8UI),X===n.UNSIGNED_SHORT&&(ne=n.R16UI),X===n.UNSIGNED_INT&&(ne=n.R32UI),X===n.BYTE&&(ne=n.R8I),X===n.SHORT&&(ne=n.R16I),X===n.INT&&(ne=n.R32I)),T===n.RG&&(X===n.FLOAT&&(ne=n.RG32F),X===n.HALF_FLOAT&&(ne=n.RG16F),X===n.UNSIGNED_BYTE&&(ne=n.RG8),X===n.UNSIGNED_SHORT&&xe&&(ne=xe.RG16_EXT),X===n.SHORT&&xe&&(ne=xe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RG8UI),X===n.UNSIGNED_SHORT&&(ne=n.RG16UI),X===n.UNSIGNED_INT&&(ne=n.RG32UI),X===n.BYTE&&(ne=n.RG8I),X===n.SHORT&&(ne=n.RG16I),X===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),X===n.UNSIGNED_INT&&(ne=n.RGB32UI),X===n.BYTE&&(ne=n.RGB8I),X===n.SHORT&&(ne=n.RGB16I),X===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),X===n.UNSIGNED_INT&&(ne=n.RGBA32UI),X===n.BYTE&&(ne=n.RGBA8I),X===n.SHORT&&(ne=n.RGBA16I),X===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&xe&&(ne=xe.RGB16_EXT),X===n.SHORT&&xe&&(ne=xe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),T===n.RGBA){let se=le?_l:Jt.getTransfer(z);X===n.FLOAT&&(ne=n.RGBA32F),X===n.HALF_FLOAT&&(ne=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ne=se===cn?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xe&&(ne=xe.RGBA16_EXT),X===n.SHORT&&xe&&(ne=xe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(P,T){let X;return P?T===null||T===Ds||T===_r?X=n.DEPTH24_STENCIL8:T===ts?X=n.DEPTH32F_STENCIL8:T===ba&&(X=n.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ds||T===_r?X=n.DEPTH_COMPONENT24:T===ts?X=n.DEPTH_COMPONENT32F:T===ba&&(X=n.DEPTH_COMPONENT16),X}function E(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zn&&P.minFilter!==oi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),y.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function L(P){V(P.target)}function k(P){D(P.target)}function V(P){P.removeEventListener("dispose",L),R(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",k),R(P),he(P)}function W(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):V(T))}p.clear(),u.clear()}function $(P){let T=i.get(P);if(T.__webglInit===void 0)return;let X=P.source,Te=d.get(X);if(Te){let z=Te[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&Y(P),Object.keys(Te).length===0&&d.delete(X)}i.remove(P)}function Y(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let X=P.source,Te=d.get(X);delete Te[T.__cacheKey],o.memory.textures--}function he(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&V(X),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let le=0;le<T.__webglFramebuffer[z].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[z][le]);else n.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)n.deleteFramebuffer(T.__webglFramebuffer[z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Te=P.textures;for(let z=0,le=Te.length;z<le;z++){let xe=i.get(Te[z]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(Te[z])}i.remove(P)}let F=0;function te(){F=0}function re(){return F}function Ee(P){F=P}function Ge(){let P=F;return P>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function oe(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Oe(P,T){let X=i.get(P);if(P.isVideoTexture&&rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let Te=P.image;if(Te===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,P,T);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Q(P,T){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){J(X,P,T);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function ue(P,T){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){J(X,P,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function I(P,T){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Ae(X,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let ve={[qi]:n.REPEAT,[Vs]:n.CLAMP_TO_EDGE,[Uh]:n.MIRRORED_REPEAT},qe={[Zn]:n.NEAREST,[xg]:n.NEAREST_MIPMAP_NEAREST,[rc]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[du]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Pe={[Mg]:n.NEVER,[h0]:n.ALWAYS,[bg]:n.LESS,[l0]:n.LEQUAL,[Sg]:n.EQUAL,[c0]:n.GEQUAL,[Eg]:n.GREATER,[Tg]:n.NOTEQUAL};function Xe(P,T){if(T.type===ts&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===oi||T.magFilter===du||T.magFilter===rc||T.magFilter===Ls||T.minFilter===oi||T.minFilter===du||T.minFilter===rc||T.minFilter===Ls)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ve[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ve[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ve[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,qe[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,qe[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zn||T.minFilter!==rc&&T.minFilter!==Ls||T.type===ts&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),C(T));let Te=T.source,z=d.get(Te);z===void 0&&(z={},d.set(Te,z));let le=oe(T);if(le!==P.__cacheKey){z[le]===void 0&&(z[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),z[le].usedTimes++;let xe=z[P.__cacheKey];xe!==void 0&&(z[P.__cacheKey].usedTimes--,xe.usedTimes===0&&Y(T)),P.__cacheKey=le,P.__webglTexture=z[le].texture}return X}function O(P,T,X){return Math.floor(Math.floor(P/X)/T)}function Z(P,T,X,Te){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,Te,T.data);else{le.sort((B,ge)=>B.start-ge.start);let xe=0;for(let B=1;B<le.length;B++){let ge=le[xe],ce=le[B],Ye=ge.start+ge.count,Ie=O(ce.start,T.width,4),He=O(ge.start,T.width,4);ce.start<=Ye+1&&Ie===He&&O(ce.start+ce.count-1,T.width,4)===Ie?ge.count=Math.max(ge.count,ce.start+ce.count-ge.start):(++xe,le[xe]=ce)}le.length=xe+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let B=0,ge=le.length;B<ge;B++){let ce=le[B],Ye=Math.floor(ce.start/4),Ie=Math.ceil(ce.count/4),He=Ye%T.width,ot=Math.floor(Ye/T.width),Rt=Ie,We=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,He),t.pixelStorei(n.UNPACK_SKIP_ROWS,ot),t.texSubImage2D(n.TEXTURE_2D,0,He,ot,Rt,We,X,Te,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function J(P,T,X){let Te=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=n.TEXTURE_3D);let z=Fe(P,T),le=T.source;t.bindTexture(Te,P.__webglTexture,n.TEXTURE0+X);let xe=i.get(le);if(le.version!==xe.__version||z===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let We=Jt.getPrimaries(Jt.workingColorSpace),mt=T.colorSpace===ns?null:Jt.getPrimaries(T.colorSpace),Pt=T.colorSpace===ns||We===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=x(T.image,!1,s.maxTextureSize);se=Ze(T,se);let Ue=r.convert(T.format,T.colorSpace),B=r.convert(T.type),ge=S(T.internalFormat,Ue,B,T.normalized,T.colorSpace,T.isVideoTexture);Xe(Te,T);let ce,Ye=T.mipmaps,Ie=T.isVideoTexture!==!0,He=xe.__version===void 0||z===!0,ot=le.dataReady,Rt=E(T,se);if(T.isDepthTexture)ge=v(T.format===Ns,T.type),He&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,ge,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ge,se.width,se.height,0,Ue,B,null));else if(T.isDataTexture)if(Ye.length>0){Ie&&He&&t.texStorage2D(n.TEXTURE_2D,Rt,ge,Ye[0].width,Ye[0].height);for(let We=0,mt=Ye.length;We<mt;We++)ce=Ye[We],Ie?ot&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,ce.width,ce.height,Ue,B,ce.data):t.texImage2D(n.TEXTURE_2D,We,ge,ce.width,ce.height,0,Ue,B,ce.data);T.generateMipmaps=!1}else Ie?(He&&t.texStorage2D(n.TEXTURE_2D,Rt,ge,se.width,se.height),ot&&Z(T,se,Ue,B)):t.texImage2D(n.TEXTURE_2D,0,ge,se.width,se.height,0,Ue,B,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ge,Ye[0].width,Ye[0].height,se.depth);for(let We=0,mt=Ye.length;We<mt;We++)if(ce=Ye[We],T.format!==pi)if(Ue!==null)if(Ie){if(ot)if(T.layerUpdates.size>0){let Pt=b0(ce.width,ce.height,T.format,T.type);for(let it of T.layerUpdates){let Nt=ce.data.subarray(it*Pt/ce.data.BYTES_PER_ELEMENT,(it+1)*Pt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,it,ce.width,ce.height,1,Ue,Nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,ce.width,ce.height,se.depth,Ue,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,We,ge,ce.width,ce.height,se.depth,0,ce.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?ot&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,ce.width,ce.height,se.depth,Ue,B,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,We,ge,ce.width,ce.height,se.depth,0,Ue,B,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ie&&He&&t.texStorage2D(n.TEXTURE_2D,Rt,ge,Ye[0].width,Ye[0].height);for(let We=0,mt=Ye.length;We<mt;We++)ce=Ye[We],T.format!==pi?Ue!==null?Ie?ot&&t.compressedTexSubImage2D(n.TEXTURE_2D,We,0,0,ce.width,ce.height,Ue,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,We,ge,ce.width,ce.height,0,ce.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?ot&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,ce.width,ce.height,Ue,B,ce.data):t.texImage2D(n.TEXTURE_2D,We,ge,ce.width,ce.height,0,Ue,B,ce.data)}else if(T.isDataArrayTexture)if(Ie){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ge,se.width,se.height,se.depth),ot)if(T.layerUpdates.size>0){let We=b0(se.width,se.height,T.format,T.type);for(let mt of T.layerUpdates){let Pt=se.data.subarray(mt*We/se.data.BYTES_PER_ELEMENT,(mt+1)*We/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,se.width,se.height,1,Ue,B,Pt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ue,B,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,se.width,se.height,se.depth,0,Ue,B,se.data);else if(T.isData3DTexture)Ie?(He&&t.texStorage3D(n.TEXTURE_3D,Rt,ge,se.width,se.height,se.depth),ot&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ue,B,se.data)):t.texImage3D(n.TEXTURE_3D,0,ge,se.width,se.height,se.depth,0,Ue,B,se.data);else if(T.isFramebufferTexture){if(He)if(Ie)t.texStorage2D(n.TEXTURE_2D,Rt,ge,se.width,se.height);else{let We=se.width,mt=se.height;for(let Pt=0;Pt<Rt;Pt++)t.texImage2D(n.TEXTURE_2D,Pt,ge,We,mt,0,Ue,B,null),We>>=1,mt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let We=n.canvas;if(We.hasAttribute("layoutsubtree")||We.setAttribute("layoutsubtree","true"),se.parentNode!==We){We.appendChild(se),u.add(T),We.onpaint=mt=>{let Pt=mt.changedElements;for(let it of u)Pt.includes(it.image)&&(it.needsUpdate=!0)},We.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let Pt=n.RGBA,it=n.RGBA,Nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pt,it,Nt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ye.length>0){if(Ie&&He){let We=$e(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Rt,ge,We.width,We.height)}for(let We=0,mt=Ye.length;We<mt;We++)ce=Ye[We],Ie?ot&&t.texSubImage2D(n.TEXTURE_2D,We,0,0,Ue,B,ce):t.texImage2D(n.TEXTURE_2D,We,ge,Ue,B,ce);T.generateMipmaps=!1}else if(Ie){if(He){let We=$e(se);t.texStorage2D(n.TEXTURE_2D,Rt,ge,We.width,We.height)}ot&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,B,se)}else t.texImage2D(n.TEXTURE_2D,0,ge,Ue,B,se);b(T)&&T.mipmapsAutoUpdate===!0&&M(Te),xe.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ae(P,T,X){if(T.image.length!==6)return;let Te=Fe(P,T),z=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let le=i.get(z);if(z.version!==le.__version||Te===!0){t.activeTexture(n.TEXTURE0+X);let xe=Jt.getPrimaries(Jt.workingColorSpace),ne=T.colorSpace===ns?null:Jt.getPrimaries(T.colorSpace),se=T.colorSpace===ns||xe===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let it=0;it<6;it++)!Ue&&!B?ge[it]=x(T.image[it],!0,s.maxCubemapSize):ge[it]=B?T.image[it].image:T.image[it],ge[it]=Ze(T,ge[it]);let ce=ge[0],Ye=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),He=S(T.internalFormat,Ye,Ie,T.normalized,T.colorSpace),ot=T.isVideoTexture!==!0,Rt=le.__version===void 0||Te===!0,We=z.dataReady,mt=E(T,ce);Xe(n.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(He=v(T.format===Ns,T.type),Rt)if(ot)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,He,ce.width,ce.height);else for(let it=0;it<6;it++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,He,ce.width,ce.height,0,Ye,Ie,null)}else if(Ue){ot&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,He,ce.width,ce.height);for(let it=0;it<6;it++){Pt=ge[it].mipmaps;for(let Nt=0;Nt<Pt.length;Nt++){let _t=Pt[Nt];T.format!==pi?Ye!==null?ot?We&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,_t.width,_t.height,Ye,_t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,He,_t.width,_t.height,0,_t.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,_t.width,_t.height,Ye,Ie,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,He,_t.width,_t.height,0,Ye,Ie,_t.data)}}}else{if(Pt=T.mipmaps,ot&&Rt){Pt.length>0&&mt++;let it=$e(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,He,it.width,it.height)}for(let it=0;it<6;it++)if(B){ot?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ge[it].width,ge[it].height,Ye,Ie,ge[it].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,He,ge[it].width,ge[it].height,0,Ye,Ie,ge[it].data);for(let Nt=0;Nt<Pt.length;Nt++){let ae=Pt[Nt].image[it].image;ot?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,ae.width,ae.height,Ye,Ie,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,He,ae.width,ae.height,0,Ye,Ie,ae.data)}}else{ot?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ye,Ie,ge[it]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,He,Ye,Ie,ge[it]);for(let Nt=0;Nt<Pt.length;Nt++){let _t=Pt[Nt];ot?We&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,Ye,Ie,_t.image[it]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,He,Ye,Ie,_t.image[it])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function de(P,T,X,Te,z,le){let xe=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),se=S(X.internalFormat,xe,ne,X.normalized,X.colorSpace),Ue=i.get(T),B=i.get(X);if(B.__renderTarget=T,!Ue.__hasExternalTextures){let ge=Math.max(1,T.width>>le),ce=Math.max(1,T.height>>le);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,le,se,ge,ce,T.depth,0,xe,ne,null):t.texImage2D(z,le,se,ge,ce,0,xe,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,z,B.__webglTexture,0,et(T)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Te,z,B.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(P,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let Te=T.depthTexture,z=Te&&Te.isDepthTexture?Te.type:null,le=v(T.stencilBuffer,z),xe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),le,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,P)}else{let Te=T.textures;for(let z=0;z<Te.length;z++){let le=Te[z],xe=r.convert(le.format,le.colorSpace),ne=r.convert(le.type),se=S(le.internalFormat,xe,ne,le.normalized,le.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),se,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(P,T,X){let Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(T.depthTexture);z.__renderTarget=T;let le=Te?T.depthTexture.image[0]:T.depthTexture.image;(!z.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),Te?I(T.depthTexture,0):Oe(T.depthTexture,0);let xe=z.__webglTexture,ne=et(T),se=Te?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Ue=T.depthTexture.format===Ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===xr)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,se,xe,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,se,xe,0);else if(T.depthTexture.format===Ns)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,se,xe,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(P){let T=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Te=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",z)};Te.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=Te}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let Te=0;Te<6;Te++)fe(T.__webglFramebuffer[Te],P,Te);else P.texture.mipmaps.length>0?fe(T.__webglFramebuffer[0],P,0):fe(T.__webglFramebuffer,P,0);else if(X){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=n.createRenderbuffer(),be(T.__webglDepthbuffer[Te],P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[Te];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),be(T.__webglDepthbuffer,P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(P,T,X){let Te=i.get(P);T!==void 0&&de(Te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&G(P)}function ke(P){let T=P.texture,X=i.get(P),Te=i.get(T);P.addEventListener("dispose",k),C(P);let z=P.textures,le=P.isWebGLCubeRenderTarget===!0,xe=z.length>1;if(xe||(Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture()),Te.__version=T.version,o.memory.textures++),le){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)X.__webglFramebuffer[ne][se]=n.createFramebuffer()}else X.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)X.__webglFramebuffer[ne]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ne=0,se=z.length;ne<se;ne++){let Ue=i.get(z[ne]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&_e(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<z.length;ne++){let se=z[ne];X.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let Ue=r.convert(se.format,se.colorSpace),B=r.convert(se.type),ge=S(se.internalFormat,Ue,B,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),ce=et(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,ge,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),be(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,Te.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)de(X.__webglFramebuffer[ne][se],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else de(X.__webglFramebuffer[ne],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ne=0,se=z.length;ne<se;ne++){let Ue=z[ne],B=i.get(Ue),ge=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,B.__webglTexture),Xe(ge,Ue),de(X.__webglFramebuffer,P,Ue,n.COLOR_ATTACHMENT0+ne,ge,0),b(Ue)&&M(ge)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,Te.__webglTexture),Xe(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)de(X.__webglFramebuffer[se],P,T,n.COLOR_ATTACHMENT0,ne,se);else de(X.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ne,0);b(T)?M(ne):T.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&G(P)}function U(P){let T=P.textures;for(let X=0,Te=T.length;X<Te;X++){let z=T[X];if(b(z)&&z.mipmapsAutoUpdate===!0){let le=_(P),xe=i.get(z).__webglTexture;t.bindTexture(le,xe),M(le),t.unbindTexture()}}}let ht=[];function Be(P){if(P.samples>0){if(_e(P)===!1){let T=P.textures,X=P.width,Te=P.height,z=n.COLOR_BUFFER_BIT,le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(P),ne=T.length>1;if(ne)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Ue]);let B=i.get(T[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,X,Te,0,0,X,Te,z,n.NEAREST),l===!0&&(ht.length=0,ht.push(n.COLOR_ATTACHMENT0+Ue),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ht.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Ue]);let B=i.get(T[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function et(P){return Math.min(s.maxSamples,P.samples)}function _e(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ze(P,T){let X=P.colorSpace,Te=P.format,z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==vl&&X!==ns&&(Jt.getTransfer(X)===cn?(Te!==pi||z!==fi)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",X)),T}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=te,this.getTextureUnits=re,this.setTextureUnits=Ee,this.setTexture2D=Oe,this.setTexture2DArray=Q,this.setTexture3D=ue,this.setTextureCube=I,this.rebindTextures=Se,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=W}function sS(n,e){function t(i,s=ns){let r,o=Jt.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===s0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===r0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===n0)return n.BYTE;if(i===i0)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===ts)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===o0)return n.ALPHA;if(i===a0)return n.RGB;if(i===pi)return n.RGBA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===gu)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Hr)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===Mu||i===bu||i===Su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eu||i===Tu||i===wu||i===Au||i===Ru||i===hc||i===Cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eu||i===Tu)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Au)return r.COMPRESSED_R11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return r.COMPRESSED_RG11_EAC;if(i===Cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Iu||i===Lu||i===Du||i===Nu||i===Uu||i===Ou||i===Fu||i===ku||i===Bu||i===Hu||i===zu||i===Vu||i===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Iu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ou)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wu||i===qu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wu)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===$u||i===uc||i===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`,O0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:rS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new Ut(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends Ws{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new O0,g={},x=t.getContextAttributes(),b=null,M=null,_=[],S=[],v=new ye,E=null,C=null,R=new Pi;R.viewport=new fn;let L=new Pi;L.viewport=new fn;let k=[R,L],V=new ru,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new da,_[oe]=Oe),Oe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new da,_[oe]=Oe),Oe.getGripSpace()},this.getHand=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new da,_[oe]=Oe),Oe.getHandSpace()};function $(oe){let Oe=S.indexOf(oe.inputSource);if(Oe===-1)return;let Q=_[Oe];Q!==void 0&&(Q.update(oe.inputSource,oe.frame,c||o),Q.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",he);for(let oe=0;oe<_.length;oe++){let Oe=S[oe];Oe!==null&&(S[oe]=null,_[oe].disconnect(Oe))}D=null,W=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),C!==null){let oe=C.camera;oe.fov=C.fov,oe.zoom=C.zoom,oe.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",he),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ue=null,I=null;x.depth&&(I=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Ns:xr,ue=x.stencil?_r:Ds);let ve={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new wn(f.textureWidth,f.textureHeight,{format:pi,type:fi,depthTexture:new Is(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new wn(d.framebufferWidth,d.framebufferHeight,{format:pi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(oe){for(let Oe=0;Oe<oe.removed.length;Oe++){let Q=oe.removed[Oe],ue=S.indexOf(Q);ue>=0&&(S[ue]=null,_[ue].disconnect(Q))}for(let Oe=0;Oe<oe.added.length;Oe++){let Q=oe.added[Oe],ue=S.indexOf(Q);if(ue===-1){for(let ve=0;ve<_.length;ve++)if(ve>=S.length){S.push(Q),ue=ve;break}else if(S[ve]===null){S[ve]=Q,ue=ve;break}if(ue===-1)break}let I=_[ue];I&&I.connect(Q)}}function F(oe,Oe){Oe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Oe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Oe=oe.near,Q=oe.far;m.texture!==null&&(m.depthNear>0&&(Oe=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),V.near=L.near=R.near=Oe,V.far=L.far=R.far=Q,(D!==V.near||W!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,W=V.far),V.layers.mask=oe.layers.mask|6,R.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let ue=oe.parent,I=V.cameras;F(V,ue);for(let ve=0;ve<I.length;ve++)F(I[ve],ue);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&oe.isPerspectiveCamera&&(C={camera:oe,fov:oe.fov,zoom:oe.zoom}),te(oe,V,ue)};function te(oe,Oe,Q){Q===null?oe.matrix.copy(Oe.matrixWorld):(oe.matrix.copy(Q.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Oe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Oe.projectionMatrix),oe.projectionMatrixInverse.copy(Oe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ha*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(oe){return g[oe]};let re=null;function Ee(oe,Oe){if(h=Oe.getViewerPose(c||o),p=Oe,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ue=!1;Q.length!==V.cameras.length&&(V.cameras.length=0,ue=!0);for(let Pe=0;Pe<Q.length;Pe++){let Xe=Q[Pe],Fe=null;if(d!==null)Fe=d.getViewport(Xe);else{let Z=u.getViewSubImage(f,Xe);Fe=Z.viewport,Pe===0&&(e.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(M))}let O=k[Pe];O===void 0&&(O=new Pi,O.layers.enable(Pe),O.viewport=new fn,k[Pe]=O),O.matrix.fromArray(Xe.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Xe.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Pe===0&&(V.matrix.copy(O.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ue===!0&&V.cameras.push(O)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Pe=u.getDepthInformation(Q[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(I&&I.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Pe=0;Pe<Q.length;Pe++){let Xe=Q[Pe].camera;if(Xe){let Fe=g[Xe];Fe||(Fe=new Ll,g[Xe]=Fe);let O=u.getCameraImage(Xe);Fe.sourceTexture=O}}}}for(let Q=0;Q<_.length;Q++){let ue=S[Q],I=_[Q];ue!==null&&I!==void 0&&I.update(ue,Oe,c||o)}re&&re(oe,Oe),Oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Oe}),p=null}let Ge=new r1;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(oe){re=oe},this.dispose=function(){}}},aS=new Lt,m1=new Ht;m1.set(-1,0,0,0,1,0,0,0,1);function lS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,v0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),b=x.envMap,M=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cS(n,e,t,i){let s={},r={};function o(x,b){let M=b.program;i.uniformBlockBinding(x,M,s[x.id])}function a(x,b){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let _=b.program;i.updateUBOMapping(x,_);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let b=n.createBuffer(),M=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let E=M[S];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)h(E[C],S,C,_);else h(E,S,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,b,M,_){if(f(x,b,M,_)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){let R=v[C],L=y(R,!0);u(R,x.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function u(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function f(x,b,M,_){let S=x.value,v=b+"_"+M;if(Array.isArray(S)){_[v]===void 0&&(_[v]=[]);let E=_[v],C=!1;for(let R=0;R<S.length;R++)d(S[R],E,R)===!0&&(C=!0);return C}return d(S,_,v)}function d(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let _=b[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function p(x){let b=x.uniforms,M=0,_=16;for(let v=0,E=b.length;v<E;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,L=C.length;R<L;R++){let k=C[R],V=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(b[v])||Array.isArray(k.value),W=M;for(let Y=0,he=V.length;Y<he;Y++){let F=V[Y],te=y(F,D),re=M%_,Ee=re%te.boundary,Ge=re+Ee;M+=Ee,Ge!==0&&_-Ge<te.storage&&(M+=_-Ge),Y===0&&(W=M),M+=te.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=M%_;return S>0&&(M+=_-S),x.__size=M,x.__cache={},this}function y(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let b=x.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var hS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ks=null;function uS(){return Ks===null&&(Ks=new Xi(hS,16,16,Hr,zn),Ks.name="DFG_LUT",Ks.minFilter=oi,Ks.magFilter=oi,Ks.wrapS=Vs,Ks.wrapT=Vs,Ks.generateMipmaps=!1,Ks.needsUpdate=!0),Ks}var ed=class{constructor(e={}){let{canvas:t=wg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=fi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=d,m=new Set([vu,yu,xu]),g=new Set([fi,Ds,ba,_r,pu,mu]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},_=null,S=null,v=[],E=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,V=null,D=null,W=null;this._outputColorSpace=an;let $=0,Y=0,he=null,F=-1,te=null,re=new fn,Ee=new fn,Ge=null,oe=new ut(0),Oe=0,Q=t.width,ue=t.height,I=1,ve=null,qe=null,Pe=new fn(0,0,Q,ue),Xe=new fn(0,0,Q,ue),Fe=!1,O=new Nr,Z=new zh,J=!1,Ae=!1,de=new Lt,be=new w,fe=new fn,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function ke(){return he===null?I:1}let U=i;function ht(A,H){return t.getContext(A,H)}let Be,et,_e,rt,Ze,$e,P,T,X,Te,z,le,xe,ne,se,Ue,B,ge,ce,Ye,Ie,He,ot;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${au}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",it,!1),U===null){let H="webgl2";if(U=ht(H,A),U===null)throw ht(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(A){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",it,!1),Ft("WebGLRenderer: "+A.message),A}function Rt(){Be=new b2(U),Be.init(),Ie=new sS(U,Be),et=new u2(U,Be,e,Ie),_e=new nS(U,Be),et.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),V=U.createFramebuffer(),D=U.createFramebuffer(),W=U.createFramebuffer(),rt=new T2(U),Ze=new Vb,$e=new iS(U,Be,_e,Ze,et,Ie,rt),P=new M2(R),T=new Av(U),He=new c2(U,T),X=new S2(U,T,rt,He),Te=new A2(U,X,T,He,rt),ge=new w2(U,et,$e),se=new d2(Ze),z=new zb(R,P,Be,et,He,se),le=new lS(R,Ze),xe=new Wb,ne=new Jb(Be),B=new l2(R,P,_e,Te,p,l),Ue=new tS(R,Te,et),ot=new cS(U,rt,et,_e),ce=new h2(U,Be,rt),Ye=new E2(U,Be,rt),rt.programs=z.programs,R.capabilities=et,R.extensions=Be,R.properties=Ze,R.renderLists=xe,R.shadowMap=Ue,R.state=_e,R.info=rt}y!==fi&&(C=new C2(y,t.width,t.height,a,s,r));let We=new F0(R,U);this.xr=We,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(Q,ue,!1))},this.getSize=function(A){return A.set(Q,ue)},this.setSize=function(A,H,ie=!0){if(We.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,ue=H,t.width=Math.floor(A*I),t.height=Math.floor(H*I),ie===!0&&(t.style.width=A+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Q*I,ue*I).floor()},this.setDrawingBufferSize=function(A,H,ie){Q=A,ue=H,I=ie,t.width=Math.floor(A*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(y===fi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,H,ie,j){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,H,ie,j),_e.viewport(re.copy(Pe).multiplyScalar(ke()).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,H,ie,j){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,H,ie,j),_e.scissor(Ee.copy(Xe).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){_e.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ie=!0){let j=0;if(A){let K=!1;if(he!==null){let Ve=he.texture.format;K=m.has(Ve)}if(K){let Ve=he.texture.type,N=g.has(Ve),q=B.getClearColor(),pe=B.getClearAlpha(),De=q.r,lt=q.g,ft=q.b;N?(x[0]=De,x[1]=lt,x[2]=ft,x[3]=pe,U.clearBufferuiv(U.COLOR,0,x)):(b[0]=De,b[1]=lt,b[2]=ft,b[3]=pe,U.clearBufferiv(U.COLOR,0,b))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",it,!1),B.dispose(),xe.dispose(),ne.dispose(),$e.dispose(),Ze.dispose(),P.dispose(),Te.dispose(),X.dispose(),He.dispose(),ot.dispose(),z.dispose(),We.dispose(),We.removeEventListener("sessionstart",Bt),We.removeEventListener("sessionend",en),qt.stop()};function mt(A){A.preventDefault(),Ml("WebGLRenderer: Context Lost."),L=!0}function Pt(){Ml("WebGLRenderer: Context Restored."),L=!1;let A=rt.autoReset,H=Ue.enabled,ie=Ue.autoUpdate,j=Ue.needsUpdate,K=Ue.type;Rt(),rt.autoReset=A,Ue.enabled=H,Ue.autoUpdate=ie,Ue.needsUpdate=j,Ue.type=K}function it(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){let H=A.target;H.removeEventListener("dispose",Nt),_t(H)}function _t(A){ae(A),Ze.remove(A)}function ae(A){let H=Ze.get(A).programs;H!==void 0&&(H.forEach(function(ie){z.releaseProgram(ie)}),A.isShaderMaterial&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ie,j,K,Ve){H===null&&(H=G);let N=K.isMesh&&K.matrixWorld.determinantAffine()<0,q=wi(A,H,ie,j,K);_e.setMaterial(j,N);let pe=ie.index,De=1;if(j.wireframe===!0){if(pe=X.getWireframeAttribute(ie),pe===void 0)return;De=2}let lt=ie.drawRange,ft=ie.attributes.position,tt=lt.start*De,kt=(lt.start+lt.count)*De;Ve!==null&&(tt=Math.max(tt,Ve.start*De),kt=Math.min(kt,(Ve.start+Ve.count)*De)),pe!==null?(tt=Math.max(tt,0),kt=Math.min(kt,pe.count)):ft!=null&&(tt=Math.max(tt,0),kt=Math.min(kt,ft.count));let on=kt-tt;if(on<0||on===1/0)return;He.setup(K,j,q,ie,pe);let tn,nn=ce;if(pe!==null&&(tn=T.get(pe),nn=Ye,nn.setIndex(tn)),K.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*ke()),nn.setMode(U.LINES)):nn.setMode(U.TRIANGLES);else if(K.isLine){let Nn=j.linewidth;Nn===void 0&&(Nn=1),_e.setLineWidth(Nn*ke()),K.isLineSegments?nn.setMode(U.LINES):K.isLineLoop?nn.setMode(U.LINE_LOOP):nn.setMode(U.LINE_STRIP)}else K.isPoints?nn.setMode(U.POINTS):K.isSprite&&nn.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))nn.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Nn=K._multiDrawStarts,pt=K._multiDrawCounts,Pn=K._multiDrawCount,$t=pe?T.get(pe).bytesPerElement:1,Es=Ze.get(j).currentProgram.getUniforms();for(let Bn=0;Bn<Pn;Bn++)Es.setValue(U,"_gl_DrawID",Bn),nn.render(Nn[Bn]/$t,pt[Bn])}else if(K.isInstancedMesh)nn.renderInstances(tt,on,K.count);else if(ie.isInstancedBufferGeometry){let Nn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,pt=Math.min(ie.instanceCount,Nn);nn.renderInstances(tt,on,pt)}else nn.render(tt,on)};function Qe(A,H,ie,j){k!==null&&A.isNodeMaterial&&k.setObject(j,A),J===!0&&se.setState(A,ie,!1),A.transparent===!0&&A.side===vn&&A.forceSinglePass===!1?(A.side=bi,A.needsUpdate=!0,Sn(A,H,j),A.side=Br,A.needsUpdate=!0,Sn(A,H,j),A.side=vn):Sn(A,H,j)}this.compile=function(A,H,ie=null){ie===null&&(ie=A),k!==null&&k.renderStart(A,H,ie),S=ne.get(ie),S.init(H),E.push(S),ie.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),A!==ie&&A.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Ae=this.localClippingEnabled,J=se.init(this.clippingPlanes,Ae),J===!0&&se.setGlobalState(this.clippingPlanes,H),k!==null&&Ue.render(S.state.shadowsArray,ie,H);let j=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ve=K.material;if(Ve)if(Array.isArray(Ve))for(let N=0;N<Ve.length;N++){let q=Ve[N];Qe(q,ie,H,K),j.add(q)}else Qe(Ve,ie,H,K),j.add(Ve)}),S=E.pop(),k!==null&&k.renderEnd(),j},this.compileAsync=function(A,H,ie=null){let j=this.compile(A,H,ie);return new Promise(K=>{function Ve(){if(j.forEach(function(N){let pe=Ze.get(N).currentProgram;(pe===void 0||pe.isReady())&&j.delete(N)}),j.size===0){K(A);return}setTimeout(Ve,10)}Be.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let dt=null;function Et(A){dt&&dt(A)}function Bt(){qt.stop()}function en(){qt.start()}let qt=new r1;qt.setAnimationLoop(Et),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){dt=A,We.setAnimationLoop(A),A===null?qt.stop():qt.start()},We.addEventListener("sessionstart",Bt),We.addEventListener("sessionend",en),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(A,H);let ie=We.enabled===!0&&We.isPresenting===!0,j=C!==null&&(he===null||ie)&&C.begin(R,he);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(H),H=We.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,he),S=ne.get(A,E.length),S.init(H),S.state.textureUnits=$e.getTextureUnits(),E.push(S),de.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Z.setFromArrayCamera(H):O.setFromProjectionMatrix(de,cs,H.reversedDepth),Ae=this.localClippingEnabled,J=se.init(this.clippingPlanes,Ae),_=xe.get(A,v.length),_.init(),v.push(_),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let N=R.xr.getDepthSensingMesh();N!==null&&rn(N,H,-1/0,R.sortObjects)}rn(A,H,0,R.sortObjects),_.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&_.sort(ve,qe),Se=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Se&&B.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),J===!0&&se.beginShadows();let K=S.state.shadowsArray;if(Ue.render(K,A,H),J===!0&&se.endShadows(),(j&&C.hasRenderPass())===!1){let N=_.opaque,q=_.transmissive;if(S.setupLights(),H.isArrayCamera){let pe=H.cameras;if(q.length>0)for(let De=0,lt=pe.length;De<lt;De++){let ft=pe[De];vi(N,q,A,ft)}Se&&B.render(A);for(let De=0,lt=pe.length;De<lt;De++){let ft=pe[De];Qn(_,A,ft,ft.viewport)}}else q.length>0&&vi(N,q,A,H),Se&&B.render(A),Qn(_,A,H)}he!==null&&Y===0&&($e.updateMultisampleRenderTarget(he),$e.updateRenderTargetMipmap(he)),j&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),He.resetDefaultState(),F=-1,te=null,E.pop(),E.length>0?(S=E[E.length-1],$e.setTextureUnits(S.state.textureUnits),J===!0&&se.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,k!==null&&k.renderEnd()};function rn(A,H,ie,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let N=H.isArrayCamera?Z:O;if(!A.frustumCulled||A.intersectsFrustum(N)){j&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let q=Te.update(A),pe=A.material;pe.visible&&_.push(A,q,pe,ie,fe.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let N=H.isArrayCamera?Z:O;if(!A.frustumCulled||A.intersectsFrustum(N)){let q=Te.update(A),pe=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),fe.copy(q.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(pe)){let De=q.groups;for(let lt=0,ft=De.length;lt<ft;lt++){let tt=De[lt],kt=pe[tt.materialIndex];kt&&kt.visible&&_.push(A,q,kt,ie,fe.z,tt,H)}}else pe.visible&&_.push(A,q,pe,ie,fe.z,null,H)}}}let Ve=A.children;for(let N=0,q=Ve.length;N<q;N++)rn(Ve[N],H,ie,j)}function Qn(A,H,ie,j){let{opaque:K,transmissive:Ve,transparent:N}=A;S.setupLightsView(ie),J===!0&&se.setGlobalState(R.clippingPlanes,ie),j&&_e.viewport(re.copy(j)),K.length>0&&ki(K,H,ie),Ve.length>0&&ki(Ve,H,ie),N.length>0&&ki(N,H,ie),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function vi(A,H,ie,j){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let tt=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new wn(1,1,{generateMipmaps:!0,type:tt?zn:fi,minFilter:Ls,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let Ve=S.state.transmissionRenderTarget[j.id],N=j.viewport||re;Ve.setSize(N.z*R.transmissionResolutionScale,N.w*R.transmissionResolutionScale);let q=R.getRenderTarget(),pe=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Ve),R.getClearColor(oe),Oe=R.getClearAlpha(),Oe<1&&R.setClearColor(16777215,.5),R.clear(),Se&&B.render(ie);let lt=R.toneMapping;R.toneMapping=Zs;let ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),J===!0&&se.setGlobalState(R.clippingPlanes,j),ki(A,ie,j),$e.updateMultisampleRenderTarget(Ve),$e.updateRenderTargetMipmap(Ve),Be.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let kt=0,on=H.length;kt<on;kt++){let tn=H[kt],{object:nn,geometry:Nn,material:pt,group:Pn}=tn;if(pt.side===vn&&nn.layers.test(j.layers)){let $t=pt.side;pt.side=bi,pt.needsUpdate=!0,_i(nn,ie,j,Nn,pt,Pn),pt.side=$t,pt.needsUpdate=!0,tt=!0}}tt===!0&&($e.updateMultisampleRenderTarget(Ve),$e.updateRenderTargetMipmap(Ve))}R.setRenderTarget(q,pe,De),R.setClearColor(oe,Oe),ft!==void 0&&(j.viewport=ft),R.toneMapping=lt}function ki(A,H,ie){let j=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ve=A.length;K<Ve;K++){let N=A[K],{object:q,geometry:pe,group:De}=N,lt=N.material;lt.allowOverride===!0&&j!==null&&(lt=j),q.layers.test(ie.layers)&&_i(q,H,ie,pe,lt,De)}}function _i(A,H,ie,j,K,Ve){k!==null&&K.isNodeMaterial&&k.setObject(A,K),A.onBeforeRender(R,H,ie,j,K,Ve),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,H,ie,j,A,Ve),K.transparent===!0&&K.side===vn&&K.forceSinglePass===!1?(K.side=bi,K.needsUpdate=!0,R.renderBufferDirect(ie,H,j,K,A,Ve),K.side=Br,K.needsUpdate=!0,R.renderBufferDirect(ie,H,j,K,A,Ve),K.side=vn):R.renderBufferDirect(ie,H,j,K,A,Ve),A.onAfterRender(R,H,ie,j,K,Ve)}function Dn(A){let H=0;for(let ie of A)ie.texture!==null&&H++;return H}function Sn(A,H,ie){H.isScene!==!0&&(H=G);let j=Ze.get(A),K=S.state.lights,Ve=S.state.shadowsArray,N=K.state.version,q=z.getParameters(A,K.state,Ve,H,ie,S.state.lightProbeGridArray),pe=z.getProgramCacheKey(q),De=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=P.get(A.envMap||j.environment,lt),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Nt),De=new Map,j.programs=De,j.programVariants=new Map);let ft=De.get(pe);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===N)return En(A,q),ft}else q.uniforms=z.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,ie,q),A.onBeforeCompile(q,R),ft=z.acquireProgram(q,pe),De.set(pe,ft),j.uniforms=q.uniforms;let tt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(tt.clippingPlanes=se.uniform),En(A,q),j.needsLights=Je(A),j.lightsStateVersion=N,j.needsLights&&(tt.ambientLightColor.value=K.state.ambient,tt.lightProbe.value=K.state.probe,tt.sunLights.value=K.state.sun,tt.sunLightShadows.value=K.state.sunShadow,tt.directionalLights.value=K.state.directional,tt.directionalLightShadows.value=K.state.directionalShadow,tt.spotLights.value=K.state.spot,tt.spotLightShadows.value=K.state.spotShadow,tt.rectAreaLights.value=K.state.rectArea,tt.ltc_1.value=K.state.rectAreaLTC1,tt.ltc_2.value=K.state.rectAreaLTC2,tt.pointLights.value=K.state.point,tt.pointLightShadows.value=K.state.pointShadow,tt.hemisphereLights.value=K.state.hemi,tt.sunShadowMatrix.value=K.state.sunShadowMatrix,tt.sunShadowCascade.value=K.state.sunShadowCascade,tt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,tt.spotLightMatrix.value=K.state.spotLightMatrix,tt.spotLightMap.value=K.state.spotLightMap,tt.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=Dn(S.state.lightProbeGridArray),j.currentProgram=ft,j.uniformsList=null,ft}function Gi(A,H,ie,j,K){let Ve=Ze.get(A),N=Ve.currentProgram.id+","+j+","+K,q=Ve.programVariants.get(N);return q===void 0?(q=Sn(A,H,ie),Ve.programVariants.set(N,q)):(Ve.currentProgram=q,Ve.uniformsList=null,Ve.outputColorSpace=j,Ve.toneMapping=K),q}function yn(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Ea.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function En(A,H){let ie=Ze.get(A);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function wi(A,H,ie,j,K){H.isScene!==!0&&(H=G),$e.resetTextureUnits();let Ve=H.fog,N=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,q=he===null?R.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Jt.workingColorSpace,pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,De=P.get(j.envMap||N,pe),lt=j.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ft=!!ie.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),tt=!!ie.morphAttributes.position,kt=!!ie.morphAttributes.normal,on=!!ie.morphAttributes.color,tn=Zs;j.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(tn=R.toneMapping);let nn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Nn=nn!==void 0?nn.length:0,pt=Ze.get(j),Pn=S.state.lights;if(J===!0&&(Ae===!0||A!==te)){let st=A===te&&j.id===F;se.setState(j,A,st)}let $t=!1,Es=!1;j.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Pn.state.version||K.isBatchedMesh&&pt.batching===!1||!K.isBatchedMesh&&pt.batching===!0||K.isBatchedMesh&&pt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&pt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&pt.instancing===!1||!K.isInstancedMesh&&pt.instancing===!0||K.isSkinnedMesh&&pt.skinning===!1||!K.isSkinnedMesh&&pt.skinning===!0||K.isInstancedMesh&&pt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&pt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&pt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&pt.instancingMorph===!1&&K.morphTexture!==null||pt.envMap!==De||j.fog===!0&&pt.fog!==Ve||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==se.numPlanes||pt.numIntersection!==se.numIntersection)||pt.vertexAlphas!==lt||pt.vertexTangents!==ft||pt.morphTargets!==tt||pt.morphNormals!==kt||pt.morphColors!==on||pt.morphTargetsCount!==Nn||pt.numLightProbeGrids!==Dn(S.state.lightProbeGridArray)?$t=!0:(pt.outputColorSpace!==q||pt.toneMapping!==tn)&&(Es=!0):($t=!0,pt.__version=j.version);let Bn=pt.currentProgram;($t===!0||Es===!0)&&(Bn=Es===!0?Gi(j,H,K,q,tn):Sn(j,H,K),k&&j.isNodeMaterial&&k.onUpdateProgram(j,Bn,pt));let si=!1,Wi=!1,ui=!1,Ot=Bn.getUniforms(),ln=pt.uniforms;if(_e.useProgram(Bn.program)&&(si=!0,Wi=!0,ui=!0),j.id!==F&&(F=j.id,Wi=!0),si||te!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ot.setValue(U,"projectionMatrix",A.projectionMatrix),Ot.setValue(U,"viewMatrix",A.matrixWorldInverse);let Xt=Ot.map.cameraPosition;Xt!==void 0&&Xt.setValue(U,be.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&Ot.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ot.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Wi=!0,ui=!0)}if(pt.needsLights&&(Pn.state.sunShadowMap.length>0&&Ot.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,$e),Pn.state.directionalShadowMap.length>0&&Ot.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,$e),Pn.state.spotShadowMap.length>0&&Ot.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,$e),Pn.state.pointShadowMap.length>0&&Ot.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,$e)),K.isSkinnedMesh){Ot.setOptional(U,K,"bindMatrix"),Ot.setOptional(U,K,"bindMatrixInverse");let st=K.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Ot.setValue(U,"boneTexture",st.boneTexture,$e))}K.isBatchedMesh&&(Ot.setOptional(U,K,"batchingTexture"),Ot.setValue(U,"batchingTexture",K._matricesTexture,$e),Ot.setOptional(U,K,"batchingIdTexture"),Ot.setValue(U,"batchingIdTexture",K._indirectTexture,$e),Ot.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Ot.setValue(U,"batchingColorTexture",K._colorsTexture,$e));let ze=ie.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&ge.update(K,ie,Bn),(Wi||pt.receiveShadow!==K.receiveShadow)&&(pt.receiveShadow=K.receiveShadow,Ot.setValue(U,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=uS()),Wi){if(Ot.setValue(U,"toneMappingExposure",R.toneMappingExposure),pt.needsLights&&ee(ln,ui),Ve&&j.fog===!0&&le.refreshFogUniforms(ln,Ve),le.refreshMaterialUniforms(ln,j,I,ue,S.state.transmissionRenderTarget[A.id]),pt.needsLights&&pt.numLightProbeGrids>0){let st=M,Xt=0;for(let bn of S.state.lightProbeGridArray)bn.texture!==null&&(st.textures[Xt]=bn.texture,st.min[Xt]=bn.boundingBox.min,st.max[Xt]=bn.boundingBox.max,st.resolution[Xt]=bn.resolution,Xt++);for(let bn in st)st[bn].length=Xt;ln.probesSH.value=st.textures,ln.probesMin.value=st.min,ln.probesMax.value=st.max,ln.probesResolution.value=st.resolution}Ea.upload(U,yn(pt),ln,$e)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ea.upload(U,yn(pt),ln,$e),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ot.setValue(U,"center",K.center),Ot.setValue(U,"modelViewMatrix",K.modelViewMatrix),Ot.setValue(U,"normalMatrix",K.normalMatrix),Ot.setValue(U,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let st=j.uniformsGroups;for(let Xt=0,bn=st.length;Xt<bn;Xt++){let Ai=st[Xt];ot.update(Ai,Bn),ot.bind(Ai,Bn)}}return Bn}function ee(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Je(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(A,H,ie){let j=Ze.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ze.get(A.texture).__webglTexture=H,Ze.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ie,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let ie=Ze.get(A);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ie=0){he=A,$=H,Y=ie;let j=null,K=!1,Ve=!1;if(A){let q=Ze.get(A);if(q.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,q.__webglFramebuffer),re.copy(A.viewport),Ee.copy(A.scissor),Ge=A.scissorTest,_e.viewport(re),_e.scissor(Ee),_e.setScissorTest(Ge),F=-1;return}else if(q.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(q.__hasExternalTextures)$e.rebindTextures(A,Ze.get(A.texture).__webglTexture,Ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(q.__boundDepthTexture!==lt){if(lt!==null&&Ze.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let pe=A.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(Ve=!0);let De=Ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[H])?j=De[H][ie]:j=De[H],K=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?j=Ze.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?j=De[ie]:j=De,re.copy(A.viewport),Ee.copy(A.scissor),Ge=A.scissorTest}else re.copy(Pe).multiplyScalar(I).floor(),Ee.copy(Xe).multiplyScalar(I).floor(),Ge=Fe;if(ie!==0&&(j=V),_e.bindFramebuffer(U.FRAMEBUFFER,j)&&_e.drawBuffers(A,j),_e.viewport(re),_e.scissor(Ee),_e.setScissorTest(Ge),K){let q=Ze.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,q.__webglTexture,ie)}else if(Ve){let q=H;for(let pe=0;pe<A.textures.length;pe++){let De=Ze.get(A.textures[pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+pe,De.__webglTexture,ie,q)}}else if(A!==null&&ie!==0){let q=Ze.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,q.__webglTexture,ie)}F=-1};function at(A){let H=Ze.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=et.textureFormatReadable(A.format),H.__typeReadable=et.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ie,j,K,Ve,N,q=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&N!==void 0&&(pe=pe[N],Array.isArray(pe)&&(pe=pe[0])),pe){_e.bindFramebuffer(U.FRAMEBUFFER,pe);try{let De=A.textures[q],lt=De.format,ft=De.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+q);let tt=at(De);if(tt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&ie>=0&&ie<=A.height-K&&U.readPixels(H,ie,j,K,Ie.convert(lt),Ie.convert(ft),Ve)}finally{let De=he!==null?Ze.get(he).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,H,ie,j,K,Ve,N,q=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&N!==void 0&&(pe=pe[N],Array.isArray(pe)&&(pe=pe[0])),pe)if(H>=0&&H<=A.width-j&&ie>=0&&ie<=A.height-K){_e.bindFramebuffer(U.FRAMEBUFFER,pe);let De=A.textures[q],lt=De.format,ft=De.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+q);let tt=at(De);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,Ve.byteLength,U.STREAM_READ),U.readPixels(H,ie,j,K,Ie.convert(lt),Ie.convert(ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let on=he!==null?Ze.get(he).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,on);let tn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rg(U,tn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(kt),U.deleteSync(tn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ie=0){let j=Math.pow(2,-ie),K=Math.floor(A.image.width*j),Ve=Math.floor(A.image.height*j),N=H!==null?H.x:0,q=H!==null?H.y:0;$e.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,ie,0,0,N,q,K,Ve),_e.unbindTexture()},this.copyTextureToTexture=function(A,H,ie=null,j=null,K=0,Ve=0){let N,q,pe,De,lt,ft,tt,kt,on,tn=A.isCompressedTexture?A.mipmaps[Ve]:A.image;if(ie!==null)N=ie.max.x-ie.min.x,q=ie.max.y-ie.min.y,pe=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,lt=ie.min.y,ft=ie.isBox3?ie.min.z:0;else{let Ot=Math.pow(2,-K);N=Math.floor(tn.width*Ot),q=Math.floor(tn.height*Ot),A.isDataArrayTexture?pe=tn.depth:A.isData3DTexture?pe=Math.floor(tn.depth*Ot):pe=1,De=0,lt=0,ft=0}j!==null?(tt=j.x,kt=j.y,on=j.z):(tt=0,kt=0,on=0);let nn=Ie.convert(H.format),Nn=Ie.convert(H.type),pt;H.isData3DTexture?($e.setTexture3D(H,0),pt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?($e.setTexture2DArray(H,0),pt=U.TEXTURE_2D_ARRAY):($e.setTexture2D(H,0),pt=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Pn=_e.getParameter(U.UNPACK_ROW_LENGTH),$t=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),Es=_e.getParameter(U.UNPACK_SKIP_PIXELS),Bn=_e.getParameter(U.UNPACK_SKIP_ROWS),si=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,tn.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tn.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,De),_e.pixelStorei(U.UNPACK_SKIP_ROWS,lt),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let Wi=A.isDataArrayTexture||A.isData3DTexture,ui=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Ot=Ze.get(A),ln=Ze.get(H),ze=Ze.get(Ot.__renderTarget),st=Ze.get(ln.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,ze.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Xt=0;Xt<pe;Xt++)Wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(A).__webglTexture,K,ft+Xt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,Ve,on+Xt)),U.blitFramebuffer(De,lt,De+N,lt+q,tt,kt,tt+N,kt+q,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Ze.has(A)){let Ot=Ze.get(A),ln=Ze.get(H);_e.bindFramebuffer(U.READ_FRAMEBUFFER,D),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let ze=0;ze<pe;ze++)Wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,K,ft+ze):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,K),ui?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,Ve,on+ze):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,Ve),K!==0?U.blitFramebuffer(De,lt,De+N,lt+q,tt,kt,tt+N,kt+q,U.COLOR_BUFFER_BIT,U.NEAREST):ui?U.copyTexSubImage3D(pt,Ve,tt,kt,on+ze,De,lt,N,q):U.copyTexSubImage2D(pt,Ve,tt,kt,De,lt,N,q);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ui?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(pt,Ve,tt,kt,on,N,q,pe,nn,Nn,tn.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,Ve,tt,kt,on,N,q,pe,nn,tn.data):U.texSubImage3D(pt,Ve,tt,kt,on,N,q,pe,nn,Nn,tn):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ve,tt,kt,N,q,nn,Nn,tn.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ve,tt,kt,tn.width,tn.height,nn,tn.data):U.texSubImage2D(U.TEXTURE_2D,Ve,tt,kt,N,q,nn,Nn,tn);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Es),_e.pixelStorei(U.UNPACK_SKIP_ROWS,Bn),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,si),Ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(pt),_e.unbindTexture()},this.initRenderTarget=function(A){Ze.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){$=0,Y=0,he=null,_e.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}};var js={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dS=new xo(-1,1,1,-1,0,1),k0=class extends un{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},fS=new k0,er=class{constructor(e){this._mesh=new we(fS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var id=class extends Vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Si.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new er(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gc=class extends Vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sd=class extends Vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ye);this._width=i.width,this._height=i.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new id(js),this.copyPass.material.blending=ti,this.timer=new Jl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}gc!==void 0&&(o instanceof gc?i=!0:o instanceof sd&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var od=class extends Vi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var xc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ye},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Lt},cameraProjectionMatrixInverse:{value:new Lt},cameraWorldMatrix:{value:new Lt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},yc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ad={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function g1(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=pS(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new w(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Xi(s,e,e);return r.wrapS=qi,r.wrapT=qi,r.needsUpdate=!0,r}function pS(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var vc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:B0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ye},cameraProjectionMatrixInverse:{value:new Lt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function B0(n,e,t){let i=mS(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function mS(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new w(Math.cos(r),Math.sin(r),o))}return i}var ld=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,y=t-d,m,g;p>y?(m=1,g=0):(m=0,g=1);let x=p-m+h,b=y-g+h,M=p-1+2*h,_=y-1+2*h,S=l&255,v=c&255,E=this.perm[S+this.perm[v]]%12,C=this.perm[S+m+this.perm[v+g]]%12,R=this.perm[S+1+this.perm[v+1]]%12,L=.5-p*p-y*y;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[E],p,y));let k=.5-x*x-b*b;k<0?s=0:(k*=k,s=k*k*this._dot(this.grad3[C],x,b));let V=.5-M*M-_*_;return V<0?r=0:(V*=V,r=V*V*this._dot(this.grad3[R],M,_)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(i+c),d=1/6,p=(h+u+f)*d,y=h-p,m=u-p,g=f-p,x=e-y,b=t-m,M=i-g,_,S,v,E,C,R;x>=b?b>=M?(_=1,S=0,v=0,E=1,C=1,R=0):x>=M?(_=1,S=0,v=0,E=1,C=0,R=1):(_=0,S=0,v=1,E=1,C=0,R=1):b<M?(_=0,S=0,v=1,E=0,C=1,R=1):x<M?(_=0,S=1,v=0,E=0,C=1,R=1):(_=0,S=1,v=0,E=1,C=1,R=0);let L=x-_+d,k=b-S+d,V=M-v+d,D=x-E+2*d,W=b-C+2*d,$=M-R+2*d,Y=x-1+3*d,he=b-1+3*d,F=M-1+3*d,te=h&255,re=u&255,Ee=f&255,Ge=this.perm[te+this.perm[re+this.perm[Ee]]]%12,oe=this.perm[te+_+this.perm[re+S+this.perm[Ee+v]]]%12,Oe=this.perm[te+E+this.perm[re+C+this.perm[Ee+R]]]%12,Q=this.perm[te+1+this.perm[re+1+this.perm[Ee+1]]]%12,ue=.6-x*x-b*b-M*M;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[Ge],x,b,M));let I=.6-L*L-k*k-V*V;I<0?r=0:(I*=I,r=I*I*this._dot3(this.grad3[oe],L,k,V));let ve=.6-D*D-W*W-$*$;ve<0?o=0:(ve*=ve,o=ve*ve*this._dot3(this.grad3[Oe],D,W,$));let qe=.6-Y*Y-he*he-F*F;return qe<0?a=0:(qe*=qe,a=qe*qe*this._dot3(this.grad3[Q],Y,he,F)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,y=(e+t+i+s)*l,m=Math.floor(e+y),g=Math.floor(t+y),x=Math.floor(i+y),b=Math.floor(s+y),M=(m+g+x+b)*c,_=m-M,S=g-M,v=x-M,E=b-M,C=e-_,R=t-S,L=i-v,k=s-E,V=C>R?32:0,D=C>L?16:0,W=R>L?8:0,$=C>k?4:0,Y=R>k?2:0,he=L>k?1:0,F=V+D+W+$+Y+he,te=o[F][0]>=3?1:0,re=o[F][1]>=3?1:0,Ee=o[F][2]>=3?1:0,Ge=o[F][3]>=3?1:0,oe=o[F][0]>=2?1:0,Oe=o[F][1]>=2?1:0,Q=o[F][2]>=2?1:0,ue=o[F][3]>=2?1:0,I=o[F][0]>=1?1:0,ve=o[F][1]>=1?1:0,qe=o[F][2]>=1?1:0,Pe=o[F][3]>=1?1:0,Xe=C-te+c,Fe=R-re+c,O=L-Ee+c,Z=k-Ge+c,J=C-oe+2*c,Ae=R-Oe+2*c,de=L-Q+2*c,be=k-ue+2*c,fe=C-I+3*c,G=R-ve+3*c,Se=L-qe+3*c,ke=k-Pe+3*c,U=C-1+4*c,ht=R-1+4*c,Be=L-1+4*c,et=k-1+4*c,_e=m&255,rt=g&255,Ze=x&255,$e=b&255,P=a[_e+a[rt+a[Ze+a[$e]]]]%32,T=a[_e+te+a[rt+re+a[Ze+Ee+a[$e+Ge]]]]%32,X=a[_e+oe+a[rt+Oe+a[Ze+Q+a[$e+ue]]]]%32,Te=a[_e+I+a[rt+ve+a[Ze+qe+a[$e+Pe]]]]%32,z=a[_e+1+a[rt+1+a[Ze+1+a[$e+1]]]]%32,le=.6-C*C-R*R-L*L-k*k;le<0?h=0:(le*=le,h=le*le*this._dot4(r[P],C,R,L,k));let xe=.6-Xe*Xe-Fe*Fe-O*O-Z*Z;xe<0?u=0:(xe*=xe,u=xe*xe*this._dot4(r[T],Xe,Fe,O,Z));let ne=.6-J*J-Ae*Ae-de*de-be*be;ne<0?f=0:(ne*=ne,f=ne*ne*this._dot4(r[X],J,Ae,de,be));let se=.6-fe*fe-G*G-Se*Se-ke*ke;se<0?d=0:(se*=se,d=se*se*this._dot4(r[Te],fe,G,Se,ke));let Ue=.6-U*U-ht*ht-Be*Be-et*et;return Ue<0?p=0:(Ue*=Ue,p=Ue*Ue*this._dot4(r[z],U,ht,Be,et)),27*(h+u+f+d+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var tr=class n extends Vi{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=g1(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new wn(this.width,this.height,{type:zn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new dn({defines:Object.assign({},xc.defines),uniforms:Si.clone(xc.uniforms),vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Gl,this.normalMaterial.blending=ti,this.pdMaterial=new dn({defines:Object.assign({},vc.defines),uniforms:Si.clone(vc.uniforms),vertexShader:vc.vertexShader,fragmentShader:vc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new dn({defines:Object.assign({},yc.defines),uniforms:Si.clone(yc.uniforms),vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader,blending:ti}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new dn({uniforms:Si.clone(js.uniforms),vertexShader:js.vertexShader,fragmentShader:js.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ql,blendDst:_o,blendEquation:ps,blendSrcAlpha:Kl,blendDstAlpha:_o,blendEquationAlpha:ps}),this.blendMaterial=new dn({uniforms:Si.clone(ad.uniforms),vertexShader:ad.vertexShader,fragmentShader:ad.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lu,blendSrc:Ql,blendDst:_o,blendEquation:ps,blendSrcAlpha:Kl,blendDstAlpha:_o,blendEquationAlpha:ps}),this._fsQuad=new er(null),this._originalClearColor=new ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Is;s.format=Ns,s.type=_r,this.normalRenderTarget=new wn(this.width,this.height,{minFilter:Zn,magFilter:Zn,type:zn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=B0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ti,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ti,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ti,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ti,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ti,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new ld,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Xi(s,e,e,pi,fi);return r.wrapS=qi,r.wrapT=qi,r.needsUpdate=!0,r}};tr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var x1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Aa=class n extends Vi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new wn(r,o,{type:zn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new wn(r,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=x1;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(js.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:js.vertexShader,fragmentShader:js.fragmentShader,premultipliedAlpha:!0,blending:Li,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new An,this._fsQuad=new er(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Aa.BlurDirectionX=new ye(1,0);Aa.BlurDirectionY=new ye(0,1);var _c={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cd=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Si.clone(_c.uniforms),this.material=new ma({name:_c.name,uniforms:this.uniforms,vertexShader:_c.vertexShader,fragmentShader:_c.fragmentShader}),this._fsQuad=new er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===cn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ec?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ic&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hd=class extends co{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Xs;e.deleteAttribute("uv");let t=new bt({side:bi}),i=new bt,s=new go(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new fo(e,i,6),a=new ei;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new we(e,Ra(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new we(e,Ra(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new we(e,Ra(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new we(e,Ra(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new we(e,Ra(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new we(e,Ra(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ra(n){return new Wl({color:0,emissive:16777215,emissiveIntensity:n})}function gS(){let n=navigator.userAgent||"";return/iPhone|iPad|iPod/.test(n)||/Macintosh/.test(n)&&navigator.maxTouchPoints>1?"ios":/Android/i.test(n)?"android":"desktop"}var Mc=null;function xS(){if(Mc!==null)return Mc;try{let n=document.createElement("canvas"),e=n.getContext("webgl2")||n.getContext("webgl"),t=e&&e.getExtension("WEBGL_debug_renderer_info");Mc=e?String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)):"",e?.getExtension("WEBGL_lose_context")?.loseContext()}catch{Mc=""}return Mc}function yS(n=xS()){let e=n.toLowerCase(),t=e.match(/adreno[^0-9]*(\d{3})/);return t?+t[1]>=730?"strong":+t[1]>=640?"unknown":"weak":/immortalis|xclipse|mali-g7[1-9]\d|mali-g6[2-9]\d|mali-g9\d\d/.test(e)?"strong":/mali-g(5\d|6\d|7[0-8])\b|mali-t|powervr|sgx/.test(e)?"weak":"unknown"}function H0(){let n=gS(),e=!!navigator.connection?.saveData;if(n==="ios")return{platform:n,tier:e?"low":"mid",maxDpr:e?1.5:2,samples:4,cap30ok:!0};if(n==="android"){let t=yS();return e||t==="weak"?{platform:n,gpu:t,tier:"low",maxDpr:1.5,samples:2,cap30ok:!0}:{platform:n,gpu:t,tier:"mid",maxDpr:t==="strong"?1.75:1.5,samples:4,cap30ok:!0}}return{platform:n,tier:null,maxDpr:null,samples:null,cap30ok:!1}}var y1=15722198;function M1(){let n=new URLSearchParams(location.search).get("q");if(n==="high"||n==="mid"||n==="low")return n;let e=H0();if(e.tier)return e.tier;let t=matchMedia("(pointer: coarse)").matches,i=Math.min(screen.width,screen.height)<760;return t||i?"mid":"high"}var v1=0;function vS(n){if(v1||!n)return;let e=Gt.shadowmap_pars_fragment,t=e.indexOf("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;"),i=t<0?-1:e.indexOf(") * 0.2;",t);if(t<0||i<0)return;let s=[];for(let o=0;o<n;o++){let a=Math.sqrt((o+.5)/n),l=o*2.399963229728653;s.push(`vec2( ${(Math.cos(l)*a).toFixed(6)}, ${(Math.sin(l)*a).toFixed(6)} )`)}let r=`const vec2 shadowDisc[ ${n} ] = vec2[ ${n} ]( ${s.join(", ")} );
				float shadowSum = 0.0;
				for ( int i = 0; i < ${n}; i ++ ) {
					shadowSum += texture( shadowMap, vec3( shadowCoord.xy + shadowDisc[ i ] * radius, shadowCoord.z ) );
				}
				shadow = shadowSum / ${n}.0;`;Gt.shadowmap_pars_fragment=e.slice(0,t)+r+e.slice(i+8),v1=n}var _1=!1;function _S(){if(_1)return;_1=!0;let n=Gt;n.color_pars_vertex=n.color_pars_vertex.replace("varying vec4 vColor;","centroid varying vec4 vColor;"),n.color_pars_fragment=n.color_pars_fragment.replace("varying vec4 vColor;","centroid varying vec4 vColor;"),n.color_fragment=n.color_fragment.replace("diffuseColor *= vColor;","diffuseColor *= clamp( vColor, 0.0, 1.0 );")}function MS(n){let e=n.material,t=e.fragmentShader,i=t.indexOf("void main()"),s=t.lastIndexOf("}");i<0||s<0||(e.fragmentShader=t.slice(0,i)+`float ditherHash( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }

		`+t.slice(i,s)+`	gl_FragColor.rgb += ( ditherHash( gl_FragCoord.xy ) + ditherHash( gl_FragCoord.xy + 59.0 ) - 1.0 ) / 255.0;

		`+t.slice(s),e.needsUpdate=!0)}function b1(n,{tier:e="high"}={}){vS(e==="high"?16:e==="mid"?8:0),_S();let t=new ed({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),i=H0(),s=i.maxDpr??(e==="high"?2:e==="mid"?1.75:1.25);t.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),t.shadowMap.enabled=!0,t.shadowMap.type=vo,t.toneMapping=Mo,t.toneMappingExposure=.96,t.localClippingEnabled=!0;let r=new co;r.background=new ut(y1),r.fog=new El(y1,60,120);let o=new Ta(t);r.environment=o.fromScene(new hd,.04).texture,r.environmentIntensity=.22,o.dispose();let a=new me;r.add(a);let l=new Yl(14674175,15390390,1.25);r.add(l);let c=new yo(16771535,3);c.position.set(-3.4,7,4.6),c.castShadow=!0;let h=e==="high"?4096:2048;c.shadow.mapSize.set(h,h);let u=c.shadow.camera;u.left=-7.5,u.right=7.5,u.top=7.5,u.bottom=-7.5,u.near=.5,u.far=26,c.shadow.bias=-35e-5,c.shadow.normalBias=.018,c.shadow.radius=e==="high"?5:3,a.add(c,c.target);let f=new yo(15134719,2.2);f.position.set(4.5,4.2,-6.5),a.add(f,f.target);let d=new yo(16771012,.5);d.position.set(.5,-2,3),a.add(d,d.target);let p=[0,1,2].map(()=>{let ue=new go(16777215,0,2.6,2);return r.add(ue),ue});function y(ue=[]){p.forEach((I,ve)=>{let qe=ue[ve];if(!qe){I.intensity=0;return}I.position.copy(qe.pos),I.color.set(qe.color),I.intensity=qe.intensity,I.distance=qe.distance??2.6})}let m=new we(new Ut(600,600),new Vl({color:5981744,opacity:.3}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,m.renderOrder=-1,m.material.depthWrite=!1,r.add(m);let g=new Pi(30,1,.1,200),x=new ye;t.getDrawingBufferSize(x);let b=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),M=new wn(x.x,x.y,{type:b?zn:fi,samples:i.samples??(e==="low"?0:4)}),_=new rd(t,M);_.addPass(new od(r,g));let S=null;if(e==="high"){S=new tr(r,g,x.x,x.y),S.blendIntensity=.9,S.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:1.2,distanceFallOff:1,scale:1,samples:16}),S.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});let ue=S._overrideVisibility.bind(S);S._overrideVisibility=function(){ue(),this.scene.traverse(Xe=>{if(!Xe.visible)return;let Fe=Xe.material;(Xe.isSprite||Xe.userData.noAO||Fe&&Fe.transparent)&&(Xe.visible=!1,this._visibilityCache.push(Xe))})};let I=S.pdRenderTarget.clone(),ve=S.setSize.bind(S);S.setSize=function(Xe,Fe){ve(Xe,Fe),I.setSize(Xe,Fe)};let qe=S.render.bind(S);S.render=function(Xe,Fe,O){if(this.output!==tr.OUTPUT.Default){qe(Xe,Fe,O);return}let Z=this.pdMaterial.uniforms,J=Z.tDiffuse.value;this.output=tr.OUTPUT.Off,qe(Xe,Fe,O),this.output=tr.OUTPUT.Default,Z.tDiffuse.value=this.pdRenderTarget.texture,Z.index.value=1,this._renderPass(Xe,this.pdMaterial,I,16777215,1),Z.tDiffuse.value=J,Z.index.value=0,this.copyMaterial.uniforms.tDiffuse.value=O.texture,this.copyMaterial.blending=ti,this._renderPass(Xe,this.copyMaterial,this.renderToScreen?null:Fe),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=I.texture,this._renderPass(Xe,this.blendMaterial,this.renderToScreen?null:Fe)},_.addPass(S);let Pe=new URLSearchParams(location.search).get("ao");Pe&&(S.output=tr.OUTPUT[Pe]??tr.OUTPUT.AO)}let v=new Aa(new ye(x.x,x.y),.6,.5,2);_.addPass(v);let E=new cd;MS(E),_.addPass(E),new URLSearchParams(location.search).get("lights")==="key"&&(l.intensity=0,f.intensity=0,d.intensity=0,r.environmentIntensity=0);function R(ue,I){t.setSize(ue,I,!1),_.setPixelRatio(t.getPixelRatio()),_.setSize(ue,I),g.aspect=ue/I}function L(ue){t.setPixelRatio(ue)}function k(){S&&(S.enabled=!1)}let V=c.position.clone().normalize(),D=new w(0,1,0).cross(V).normalize(),W=V.clone().cross(D),$=(u.right-u.left)/h;c.target.position.set(0,0,0),f.target.position.set(0,.6,0),d.target.position.set(0,.6,0);function Y(ue){a.position.set(ue.x,0,ue.z);let I=a.position.dot(D),ve=a.position.dot(W);a.position.addScaledVector(D,Math.round(I/$)*$-I).addScaledVector(W,Math.round(ve/$)*$-ve),a.updateMatrixWorld(!0)}function he(){_.render()}function F(ue,I){r.fog.near=ue,r.fog.far=I}function te(ue,I){let ve=t.getRenderTarget(),qe=null;try{t.setRenderTarget(_.readBuffer),I?qe=t.compileAsync(ue,g,r):t.compile(ue,g,r)}catch{}return t.setRenderTarget(ve),qe?Promise.race([qe,new Promise(Pe=>setTimeout(Pe,6e3))]).catch(()=>{}):Promise.resolve()}let re=null,Ee=null;function Ge(){let ue=t.getRenderTarget();re||(re=new wn(96,64,{type:M.texture.type,samples:M.samples}),S&&(Ee=S.normalRenderTarget.clone(),Ee.setSize(96,64)));try{t.setRenderTarget(re),t.render(r,g),S&&S.enabled&&(S._overrideVisibility(),S._renderOverride(t,S.normalMaterial,Ee,7829503,1),S._restoreVisibility())}finally{t.setRenderTarget(ue)}}function oe(){re&&re.dispose(),Ee&&Ee.dispose(),re=Ee=null}function Oe(ue=h){c.shadow.mapSize.set(ue,ue),c.shadow.map&&(c.shadow.map.dispose(),c.shadow.map=null)}function Q(ue=4e3){let I=t.getContext();return new Promise(ve=>{let qe=null;try{qe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0),I.flush()}catch{qe=null}if(!qe){ve();return}let Pe=performance.now(),Xe=()=>{let Fe=I.WAIT_FAILED;try{Fe=I.clientWaitSync(qe,0,0)}catch{}if(Fe===I.TIMEOUT_EXPIRED&&performance.now()-Pe<ue){setTimeout(Xe,12);return}try{I.deleteSync(qe)}catch{}ve()};setTimeout(Xe,0)})}return{renderer:t,scene:r,camera:g,composer:_,gtao:S,bloom:v,key:c,rim:f,hemi:l,floor:m,setSize:R,setPixelRatio:L,dropAO:k,maxDpr:s,follow:Y,render:he,setAccents:y,setFog:F,prepare:te,warmDraw:Ge,warmDone:oe,shadowSize:Oe,settled:Q,tier:e,profile:i}}var At={cream:16051681,paper:16513266,card:15327181,sand:14272941,ink:2367774,charcoal:3816256,slate:6053734,grey:10130830,mist:13223100,yellow:16702251,gold:15906844,blue:3108840,sky:9418495,red:14436922,wood:12158810},z0=new Map;function G0(n,e){return z0.has(n)||z0.set(n,e()),z0.get(n)}function Ne(n,e={}){let t=`p${n}_${e.rough??""}_${e.coat??""}`;return e.unique?new jt({color:n,roughness:e.rough??.34,metalness:0,clearcoat:e.coat??.6,clearcoatRoughness:.2}):G0(t,()=>new jt({color:n,roughness:e.rough??.34,metalness:0,clearcoat:e.coat??.6,clearcoatRoughness:.2}))}function gn(n,e={}){return e.unique?new bt({color:n,roughness:e.rough??.8,metalness:0}):G0(`m${n}_${e.rough??""}`,()=>new bt({color:n,roughness:e.rough??.8,metalness:0}))}function ci(n=13159635,e={}){return G0(`mt${n}_${e.rough??""}`,()=>new bt({color:n,roughness:e.rough??.3,metalness:1}))}function bc(n,e=4.5){return new bt({color:0,emissive:n,emissiveIntensity:e,roughness:1})}function sn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Fn(i);return s.colorSpace=an,s.anisotropy=8,s.generateMipmaps=!0,s}function Sc(n,e=256){let t=new Uint8Array(e*e*4),i=(e-1)/2;for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=Math.hypot(o-i,r-i)/(e/2),l=(r*e+o)*4;t[l]=t[l+1]=t[l+2]=255,t[l+3]=a>=1?0:Math.round(255*Math.min(1,Math.max(0,n(a))))}let s=new Xi(t,e,e,pi);return s.colorSpace=an,s.magFilter=oi,s.minFilter=Ls,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Ec=(n,e,t=.2,i=2)=>s=>n*Math.exp(-((s/t)**2))+e*(1-s*s)**i,V0=null;function W0(){return V0||(V0=Sc(Ec(.45,.55,.2,1.5))),V0}function mi(n,e=.5,t=0){let i=new Ps(new us({map:W0(),color:n,transparent:!0,opacity:t,depthWrite:!1,blending:Li,fog:!1}));return i.scale.setScalar(e),i.renderOrder=10,i.userData.glowFx=!0,i}var Eo=1.65,Cn=.16,S1=16,ud=[[0,.33],[.005,.45],[.012,.57],[.02,.65],[.028,.68],[.033,.7],[.043,.76],[.059,.81],[.084,.88],[.1,.94],[.11,.97],[.115,1]],Ca=null,q0=null;function bS(){if(Ca)return Ca;let n=[],e=Eo,t=Cn,i=.045;n.push(new ye(0,t)),n.push(new ye(e-i*1.6,t));for(let a=0;a<=8;a++){let l=a/8*(Math.PI/2);n.push(new ye(e-i+Math.sin(l)*i,t-i+Math.cos(l)*i))}let s=.028;for(let a=1;a<S1;a++)n.push(new ye(e,t-i+(s-(t-i))*(a/S1)));for(let a=0;a<=6;a++){let l=a/6*(Math.PI/2);n.push(new ye(e-s+s*Math.cos(l),s-s*Math.sin(l)))}n.push(new ye(0,0)),Ca=new Hi(n.reverse(),160);let r=Ca.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){let l=r.getY(a),c=1;for(let h=1;h<ud.length;h++){let[u,f]=ud[h-1],[d,p]=ud[h];if(l<=d||h===ud.length-1){c=f+(p-f)*Math.min(1,Math.max(0,(l-u)/(d-u)));break}}o[a*3]=o[a*3+1]=o[a*3+2]=c}return Ca.setAttribute("color",new ri(o,3)),Ca}var pd=Eo-.028,dd=pd-.05,fd=pd+.115,Pa=null,Tc=null;function SS(){if(!Pa){let t=new Uint8Array(1024),i=fd-dd;for(let l=0;l<256;l++){let c=dd+l/255*i,h=Math.max(0,c-pd),u=fd-pd,f=(1-Math.min(1,h/u)**2)**2,d=(.44*Math.exp(-((h/.012)**2))+.56*Math.exp(-h/.06))*f;t[l*4]=t[l*4+1]=t[l*4+2]=255,t[l*4+3]=Math.round(255*d)}Tc=new Xi(t,256,1,pi),Tc.magFilter=Tc.minFilter=oi,Tc.needsUpdate=!0;let s=160,r=[],o=[],a=[];for(let l=0;l<=s;l++){let c=l/s*Math.PI*2,h=Math.cos(c),u=Math.sin(c);if(r.push(h*dd,0,u*dd,h*fd,0,u*fd),o.push(0,.5,1,.5),l<s){let f=l*2;a.push(f,f+2,f+1,f+1,f+2,f+3)}}Pa=new un,Pa.setAttribute("position",new Dt(r,3)),Pa.setAttribute("uv",new Dt(o,2)),Pa.setIndex(a)}let n=new we(Pa,new An({color:5981744,map:Tc,transparent:!0,opacity:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return n.position.y=.0015,n.renderOrder=0,n.userData.noAO=!0,n.userData.decal=!0,n}function ES(n=1){return sn(1024,1024,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle="rgba(30,27,24,0.92)",e.lineCap="round",e.lineJoin="round";let i=n*9301,s=()=>(i=(i*9301+49297)%233280,i/233280);for(let r=0;r<2;r++){e.lineWidth=r?6:8,e.beginPath();let o=s()*Math.PI*2,a=Math.PI*2*(1.04+.03*r),l=220,c=s()*6,h=s()*6;for(let u=0;u<=l;u++){let f=o+u/l*a,d=470+6*Math.sin(f*2+c)+3*Math.sin(f*5+h)-r*5+u/l*4,p=t/2+Math.cos(f)*d,y=t/2+Math.sin(f)*d;u===0?e.moveTo(p,y):e.lineTo(p,y)}e.stroke()}})}function Vn(n={}){let e=new me,t=new bt({color:n.color??15919836,roughness:.78,metalness:0,vertexColors:!0}),i=new we(bS(),t);i.castShadow=!0,i.receiveShadow=!0,e.add(i),e.add(SS()),q0||(q0=ES(3));let s=new we(new pn(Eo*.985,96),new An({map:q0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return s.rotation.x=-Math.PI/2,s.position.y=Cn+.0015,s.renderOrder=1,s.userData.noAO=!0,s.userData.decal=!0,e.add(s),e.userData.top=Cn,e}var To=.42,TS=Eo*2,wS=2.7;function Ia(n,e){return e>n*1.05}function X0(n,e){if(!Ia(n,e)||n>=600)return{shrink:1,up:0};let t=e/n,i=o=>Math.min(1,Math.max(0,o)),s=i((2.05-t)/.35),r=i((1.7-t)/.3);return{shrink:(1-.14*s)*(1-.14*r),up:.04*s+.03*r}}function md(n,e,t){let i=Ia(e,t),s=2*Math.tan(Ku.degToRad(n.fov/2)),r=X0(e,t).shrink,o=i?[.84*r,.4*r]:[.37,.58];return Math.max(TS/(o[0]*s*(e/t)),wS/(o[1]*s))}function E1(n,e,t,i={}){if(i.none){n.clearViewOffset();return}Ia(e,t)?n.setViewOffset(e,t,0,t*(.14+X0(e,t).up),e,t):n.setViewOffset(e,t,-e*.155,-t*.02,e,t)}function T1(n,e,t,i,s,r,o){if(!Ia(e,t))return i;let a=t/2/Math.tan(Ku.degToRad(n.fov/2)),l=md(n,e,t),c=Math.sin(To),h=Math.cos(To),u=t/2-t*(.14+X0(e,t).up),f=o-u,d=u-r,p=(f*(l-Eo*h)-Eo*c*a)/(h*a-f*c),y=s-d*l/(a*h+d*c);return p>-4&&p<4&&y>-4&&y<4?y>p?p+(y-p)*.3:Math.min(p,Math.max(y,i)):i}var AS=new w;function Y0(n,e,t,i,s=To){n.position.set(e.x+Math.sin(i)*Math.cos(s)*t,e.y+Math.sin(s)*t,e.z+Math.cos(i)*Math.cos(s)*t),n.lookAt(AS.copy(e))}var w1=11,A1=()=>(w1=w1*16807%2147483647)/2147483647;function $0(n,e,t){let i=[(n[0]+e[0])/2+t[0],(n[1]+e[1])/2+t[1]],s=[];for(let F=0;F<=60;F++){let te=F/60,re=1-te;s.push([re*re*n[0]+2*re*te*i[0]+te*te*e[0],re*re*n[1]+2*re*te*i[1]+te*te*e[1]])}let r=.5,o=Math.min(...s.map(F=>F[0]))-r,a=Math.max(...s.map(F=>F[0]))+r,l=Math.min(...s.map(F=>F[1]))-r,c=Math.max(...s.map(F=>F[1]))+r,h=a-o,u=c-l,f=150,d=Math.min(2048,Math.ceil(h*f)),p=Math.min(2048,Math.ceil(u*f)),y=d/h,m=p/u,g=document.createElement("canvas");g.width=d,g.height=p;let x=g.getContext("2d");x.strokeStyle="rgba(28,25,22,0.95)",x.lineCap="round",x.lineJoin="round";let b=F=>[(F[0]-o)*y,(F[1]-l)*m],M=A1()*6,_=A1()*6;x.lineWidth=7,x.beginPath(),s.forEach((F,te)=>{let re=te/60,Ee=[-(s[Math.min(60,te+1)][1]-s[Math.max(0,te-1)][1]),s[Math.min(60,te+1)][0]-s[Math.max(0,te-1)][0]],Ge=Math.hypot(Ee[0],Ee[1])||1,oe=.025*Math.sin(re*7+M)+.015*Math.sin(re*17+_),Oe=b([F[0]+Ee[0]/Ge*oe,F[1]+Ee[1]/Ge*oe]);te===0?x.moveTo(Oe[0],Oe[1]):x.lineTo(Oe[0],Oe[1])}),x.stroke();let S=s[60],v=s[56],E=S[0]-v[0],C=S[1]-v[1],R=Math.hypot(E,C),L=E/R,k=C/R,V=.32,D=[S[0]-L*V-k*V*.62,S[1]-k*V+L*V*.62],W=[S[0]-L*V+k*V*.62,S[1]-k*V-L*V*.62];x.lineWidth=7.5,x.beginPath();let $=b(D);x.moveTo($[0],$[1]),$=b(S),x.lineTo($[0],$[1]),$=b(W),x.lineTo($[0],$[1]),x.stroke();let Y=new Fn(g);Y.colorSpace=an,Y.anisotropy=8;let he=new we(new Ut(h,u),new An({map:Y,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return he.rotation.x=-Math.PI/2,he.position.set(o+h/2,.003,l+u/2),he.renderOrder=1,he.userData.noAO=!0,he}var R1="https://www.linkedin.com/in/ali-alzahrani-one",wc="",hi=[{id:"first-prompt",scene:"start",glyph:"spark",title:"My first AI prompt",year:"2022",tag:"My first AI prompt \xB7 2022",hero:["I direct machines.","Here's what we've built."],text:["In 2022 I typed my first AI prompt."],quiet:"24,000+ prompts later, AI is what I live for.",alt:"A toy laptop wakes up, types a prompt by itself and sends a small yellow spark into the air, where it becomes a field of sparks."},{id:"rfq-master",scene:"rfq",title:"RFQ Master",year:"2023 to now",tag:"Project 01 \xB7 2023 to now",text:["My live procurement platform connecting factories with industrial suppliers: best-match supplier ranking, spreadsheet import, approvals and savings reports."],quiet:"AI coding agents build, test and release it under my direction, and it runs on Azure.",cta:{label:"Visit rfqmaster.com",href:"https://rfqmaster.com"},alt:"The yellow RFQ Master stair logo picks up a spreadsheet and throws it into a glowing portal; three supplier factories rise and send quotes; the best one gets a tick and savings bars grow."},{id:"vallourec-agents",scene:"vallourec",title:"Vallourec AI agents",year:"2026",tag:"Project 02 \xB7 2026",text:["AI helpers I built that colleagues use at work: an IT support agent in Microsoft Teams and an IT inventory agent that registers, updates and removes assets by chat, both in Copilot Studio."],quiet:"Plus a purchasing data helper on Microsoft Fabric that answers delivery questions.",alt:"Three glowing chat-bubble agents at work: one revives a broken laptop, one tags a new laptop and sends an old monitor to the bin, one marks a late delivery on a calendar."},{id:"investment-team",scene:"invest",title:"Investment research team",year:"2026",tag:"Project 03 \xB7 2026",text:["A team of AI agents I designed for my own investment research. Specialists follow the news, market direction, seasonal effects and trends, and a lead agent combines their views into one direction."],quiet:"Now starting a paper-trading test.",alt:"Four agent bubbles around a round table send their cards to a lead agent, which turns them into one card with one arrow and files it in a notebook marked Paper trading."},{id:"nourish",scene:"nourish",title:"Nourish",year:"2026",tag:"Project 04 \xB7 2026",text:["An Android app I built that estimates the calories in a meal from a photo and tracks your day, in Arabic and English."],quiet:"It runs on OpenAI vision models, with model choice and a spending cap built in.",alt:"A phone hops to a breakfast plate, scans it, and calorie tags float up from the food into the phone, filling a ring."},{id:"image-generation",scene:"imagegen",title:"Local image generation",year:"2026",tag:"Project 05 \xB7 2026",text:["I run AI image models on my own RTX 5090 through ComfyUI workflows: private, fast and with no cloud service needed."],alt:"A big graphics card spins up its fans, a prompt runs through a chain of workflow boxes, and a picture clears from noise step by step, then flies onto a small gallery wall."},{id:"pixel-zone",scene:"pixelzone",title:"Pixel Zone",year:"2026",tag:"Project 06 \xB7 2026",text:["My AI Arabic newsroom. Every 10 minutes it gathers news from the web and writes each story with OpenAI into a 4K vertical card."],quiet:"An editor reviews every card, and the system learns from what gets skipped.",alt:"An alarm clock rings, news sheets fly into a little newsroom machine, and it prints tall story cards; a blue pencil ticks one, which flies away as a paper plane, and shakes its head at another, which hops back into the machine so it can learn."},{id:"digital-twin",scene:"twin",title:"Alexron, my digital twin",year:"2026",tag:"Project 07 \xB7 2026",text:["A working personal AI system on my own Linux workstation with an RTX 5090. I talk to it, it remembers, and it runs Llama and Qwen locally, routing work between them, ChatGPT and Claude."],quiet:"I designed it in a 50-page spec with 51 acceptance tests.",alt:"A person and a see-through blue digital twin mirror each other across a glass pane and touch palms with a glow."},{id:"ai-films",scene:"films",title:"AI films",year:"2026",tag:"Project 08 \xB7 2026",text:["I direct cinematic short films made entirely with AI tools such as Higgsfield, Kling, Seedance and ElevenLabs, from the idea to the final cut."],cta:{label:"Watch on YouTube",href:"https://www.youtube.com/playlist?list=PLBSVL6v3qAuc"},alt:"A clapperboard hops off a director's chair and claps, red curtains open, a film projector throws its beam, and on screen sand rises from a dune and becomes stars."},{id:"together",scene:"next",glyph:"empty",title:"Next: what we build together",year:"",tag:"Next",nav:"What we build together",text:[],end:!0,alt:"An empty pedestal with a hand-drawn circle and one small yellow spark waiting."}],Ei=[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2],[5,2],[6,2],[6,3]];var Ce=n=>Math.min(1,Math.max(0,n)),Mt=(n,e,t)=>n+(e-n)*t,je=(n,e,t)=>{let i=Ce((t-n)/(e-n));return i*i*(3-2*i)};var Tt=(n,e,t)=>Math.sin(Math.PI*Ce((n-e)/t)),xd=1.70158,gd=xd*1.525,C1=xd+1,Re={lin:n=>n,in2:n=>n*n,out2:n=>1-(1-n)*(1-n),io2:n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,in3:n=>n*n*n,out3:n=>1-Math.pow(1-n,3),io3:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,io5:n=>n*n*n*(n*(n*6-15)+10),sine:n=>.5-.5*Math.cos(Math.PI*n),outBack:n=>1+C1*Math.pow(n-1,3)+xd*Math.pow(n-1,2),inBack:n=>C1*n*n*n-xd*n*n,ioBack:n=>n<.5?Math.pow(2*n,2)*((gd+1)*2*n-gd)/2:(Math.pow(2*n-2,2)*((gd+1)*(n*2-2)+gd)+2)/2,outElastic:n=>n===0||n===1?n:Math.pow(2,-9*n)*Math.sin((n*10-.75)*(2*Math.PI/3.2))+1,hold:n=>n<1?0:1};function nr(n){return e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let i=n[t];if(e<=i[0]){let s=n[t-1],r=(e-s[0])/(i[0]-s[0]||1),o=(Re[i[2]]||Re.io3)(r),a=s[1],l=i[1];return Array.isArray(a)?a.map((c,h)=>c+(l[h]-c)*o):a+(l-a)*o}}return n[n.length-1][1]}}function Zt(n,e,t=3,i=5){let s=n-e;return s<0?0:Math.exp(-i*s)*Math.sin(2*Math.PI*t*s)}function Qt(n,e,t,i,s={}){let r=s.ant??.18,o=s.crouch??.22,a=s.stretch??.14,l=s.land??.2,c=s.settle??.5,h={y:0,sq:1,u:-1};if(n<e-r||n>e+t+c)return h;if(n<e)return h.sq=1-o*Re.out2((n-e+r)/r),h;if(n<=e+t){let p=(n-e)/t;h.u=p,h.y=4*i*p*(1-p);let y=1+a*Math.pow(1-2*p,2);return h.sq=Mt(1-o,y,je(0,.16,p)),h}let u=n-e-t,f=.045;if(u<f)return h.sq=Mt(1+a,1-l,Re.out2(u/f)),h;let d=u-f;return h.sq=1-l*Math.exp(-d*9)*Math.cos(d*21),h}var P1=new Lt,RS=new Wt;function yd(n,e,t){return e.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!1),t.applyMatrix4(e.matrixWorld).applyMatrix4(P1.copy(n.matrixWorld).invert())}function I1(n,e,t){return e.getWorldQuaternion(t),t.premultiply(n.getWorldQuaternion(RS).invert())}function L1(n,e){n.quaternion.setFromRotationMatrix(P1.lookAt(e,n.position,n.up))}var Z0=new w;function vd(n,e,t,i,s){n.updateWorldMatrix(!0,!0);let r=1/0,o=e.matrixWorld;for(let l of t)Z0.copy(l).applyMatrix4(o),Z0.y<r&&(r=Z0.y);let a=n.parent?n.parent.matrixWorld.elements[13]:0;n.position.y+=s+a-(r-i),n.updateWorldMatrix(!1,!0)}function _d(n,e=.3){let t=n.geometry;t.computeBoundingBox();let i=t.boundingBox.min.y,s=i+(t.boundingBox.max.y-i)*e,r=t.attributes.position,o=[],a=new Set;for(let l=0;l<r.count;l++){let c=r.getY(l);if(c>s)continue;let h=`${r.getX(l).toFixed(4)},${c.toFixed(4)},${r.getZ(l).toFixed(4)}`;a.has(h)||(a.add(h),o.push(new w(r.getX(l),c,r.getZ(l))))}return o}var CS="http://www.w3.org/2000/svg",J0="#171512",zr="#f6cf2e",K0="#2f6fe8",D1="#dc4a3a",wo="#fbf7ef",PS={start:[["path",{d:"M0,-14 L3.4,-3.6 L14,0 L3.4,3.6 L0,14 L-3.4,3.6 L-14,0 L-3.4,-3.6 Z",fill:zr}]],rfq:[["rect",{x:-12.5,y:4,width:25,height:7.5,rx:1.8,fill:zr}],["rect",{x:-5.5,y:-3.5,width:18,height:7.5,rx:1.8,fill:zr}],["rect",{x:1.5,y:-11,width:11,height:7.5,rx:1.8,fill:zr}]],vallourec:[["path",{d:"M-12,-10.5 H12 Q14,-10.5 14,-8.5 V4 Q14,6 12,6 H-3 L-9,11.5 L-8.2,6 H-12 Q-14,6 -14,4 V-8.5 Q-14,-10.5 -12,-10.5 Z",fill:"#cfdcf7"}],["circle",{cx:-6,cy:-2.3,r:1.7,fill:J0,stroke:"none"}],["circle",{cx:0,cy:-2.3,r:1.7,fill:J0,stroke:"none"}],["circle",{cx:6,cy:-2.3,r:1.7,fill:K0,stroke:"none"}]],invest:[["path",{d:"M-13,12 H13",fill:"none"}],["path",{d:"M-11,7 L-4,0 L1,4 L10,-8",fill:"none"}],["path",{d:"M4.5,-8.6 L10.4,-8.6 L10.4,-2.8",fill:"none"}],["circle",{cx:-4,cy:0,r:2.1,fill:zr}],["circle",{cx:1,cy:4,r:2.1,fill:zr}]],nourish:[["circle",{cx:0,cy:0,r:12.5,fill:wo}],["circle",{cx:0,cy:0,r:8,fill:"none"}],["circle",{cx:-2.4,cy:.6,r:3.2,fill:zr}],["circle",{cx:3.6,cy:-2.6,r:1.9,fill:D1}]],imagegen:[["rect",{x:-13,y:-10.5,width:26,height:21,rx:1.6,fill:wo}],["path",{d:"M-9.5,7 L-3,-0.5 L1.2,3.6 L5,-1.2 L9.5,7 Z",fill:"#cfdcf7"}],["circle",{cx:5.4,cy:-5.2,r:2.4,fill:zr}]],pixelzone:[["path",{d:"M-13,1.5 L13,-10.5 L4.5,12 L0.5,4.2 Z",fill:wo}],["path",{d:"M13,-10.5 L0.5,4.2 L-1.5,10.5 L2.6,6.6",fill:"none"}]],twin:[["path",{d:"M0,-13 V13",fill:"none","stroke-dasharray":"2.2 2.6"}],["circle",{cx:-7.5,cy:-5,r:3.6,fill:wo}],["path",{d:"M-13.5,9 Q-13.5,1.2 -7.5,1.2 Q-1.5,1.2 -1.5,9",fill:wo}],["circle",{cx:7.5,cy:-5,r:3.6,fill:"#cfdcf7",stroke:K0}],["path",{d:"M1.5,9 Q1.5,1.2 7.5,1.2 Q13.5,1.2 13.5,9",fill:"#cfdcf7",stroke:K0}]],films:[["rect",{x:-12.5,y:-2.5,width:25,height:14.5,rx:1.4,fill:wo}],["path",{d:"M-12.5,-2.5 L-11.2,-9.6 L12.4,-12.8 L12.2,-5.8 Z",fill:J0}],["path",{d:"M-5.2,-10.5 L-6.6,-3.6 M2.6,-11.6 L1.2,-4.6",fill:"none",stroke:wo,"stroke-width":2.2}],["circle",{cx:0,cy:5,r:2.2,fill:D1,stroke:"none"}]]};function Mr(n,e,t){let i=document.createElementNS(CS,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i}var j0=7,Ac=()=>(j0=j0*16807%2147483647)/2147483647;function IS(n,e,t){let i=Ac()*6.28,s=72,r=Ac()*6,o=Ac()*6,a="";for(let l=0;l<=s;l++){let c=i+l/s*Math.PI*2.08,h=1.2*Math.sin(c*3+r)+.8*Math.sin(c*5+o)+l/s*2.2;a+=(l?"L":"M")+(n+Math.cos(c)*(t+h)).toFixed(1)+","+(e+Math.sin(c)*(t+h)).toFixed(1)}return a}function Q0(n,e,t,i,s){let r=(n+t)/2+s[0],o=(e+i)/2+s[1],a=t-r,l=i-o,c=Math.hypot(a,l),h=a/c,u=l/c,f=9;return[`M${n.toFixed(1)},${e.toFixed(1)} Q${r.toFixed(1)},${o.toFixed(1)} ${t.toFixed(1)},${i.toFixed(1)}`,`M${(t-h*f-u*f*.6).toFixed(1)},${(i-u*f+h*f*.6).toFixed(1)} L${t.toFixed(1)},${i.toFixed(1)} L${(t-h*f+u*f*.6).toFixed(1)},${(i-u*f-h*f*.6).toFixed(1)}`]}function LS(n,e){let t=[],i="";for(let s of n.split(" "))(i+" "+s).trim().length>e&&i?(t.push(i),i=s):i=(i+" "+s).trim();return t.push(i),t}function N1(n,e,t,i,s){for(;n.firstChild;)n.removeChild(n.firstChild);j0=7;let r=n.parentNode,o=r?getComputedStyle(r):null,a=Math.max(280,r?r.clientWidth-parseFloat(o.paddingLeft)-parseFloat(o.paddingRight):1e3),l=a<760,c=l?31:40,h;if(l)h=e.map((p,y)=>[c+14,46+y*112]);else{let p=n.getBoundingClientRect().top+(n.closest("#home")?.scrollTop||0),y=innerHeight-p-24,m=Math.min(172,Math.max(158,(y-52-92)/3)),g=Math.min(184,(a-150)/6.4),x=Math.max(c+34,(a-g*6)/2);h=t.map(([b,M])=>[x+b*g,52+M*m])}let u=h[h.length-1][1]+(l?70:96);n.setAttribute("viewBox",`0 0 ${a} ${u}`);let f=1;if(!l){let p=n.getBoundingClientRect().top+(n.closest("#home")?.scrollTop||0);f=Math.max(.8,Math.min(1,(innerHeight-p-14)/u))}n.style.height=u*f+"px",n.style.width=a*f+"px",n.style.margin="0 auto";let d=Mr("g",{class:"arrows","aria-hidden":"true"},n);for(let p=0;p<h.length-1;p++){let[y,m]=h[p],[g,x]=h[p+1],b;l?b=Q0(y+2,m+c+9,g+1,x-c-11,[9+Ac()*5,0]):Math.abs(x-m)<1?b=Q0(y+c+9,m-2,g-c-11,x-2,[0,-10-Ac()*6]):b=Q0(y+c+6,m+12,g+c*.76+8,x-c*.7-7,[58,4]);for(let M of b)Mr("path",{d:M,class:"arr"},d)}e.forEach((p,y)=>{let[m,g]=h[y],x=Mr("a",{href:`#${p.id}`,class:"stop"+(p.end?" end":""),"aria-label":`${p.title}${p.year?", "+p.year:""}${i.has(p.id)?", visited":""}`},n);x.addEventListener("click",E=>{E.preventDefault(),s(y)}),Mr("path",{d:IS(m,g,c),class:"ring"},x);let b=PS[p.scene];if(b){let E=Mr("g",{class:"icon",transform:`translate(${m},${g}) scale(${(c/40).toFixed(3)})`},x);for(let[C,R]of b)Mr(C,R,E)}i.has(p.id)&&!p.end&&Mr("path",{d:`M${m+c*.58},${g-c*.96} c3,2 5,4 6.5,6.5 c3.5,-6 7,-10.5 11.5,-14.5`,class:"tickmark"},x);let M=l?m+c+20:m,_=l?g-3:g+c+25,S=l?"start":"middle",v=LS(p.title,l?30:17);if(v.forEach((E,C)=>{let R=Mr("text",{x:M,y:_+C*18,"text-anchor":S,class:"title"},x);R.textContent=E,x.append(" ")}),p.year){let E=Mr("text",{x:M,y:_+v.length*18+1,"text-anchor":S,class:"year"},x);E.textContent=p.year,x.append(" ")}})}var ep={"rfq-master":{title:"RFQ Master",lede:"A live platform on Microsoft Azure: one container image running as three apps inside a private network, a database that is never public, and outside services joined by APIs.",levels:[[{id:"users",label:"Buyers and suppliers",sub:"in the browser",icon:"users",kind:"user"}],[{id:"site",label:"rfqmaster.com",sub:"Azure DNS, managed HTTPS",icon:"globe",group:"door"},{id:"captcha",label:"Google reCAPTCHA",sub:"guards sign-up and login",icon:"shield",kind:"svc",group:"door"}],[{id:"web",label:"Web",sub:"Laravel 12, Vue 3; 2 to 4 copies",icon:"server",kind:"app",group:"aca"},{id:"queue",label:"Queue worker",sub:"emails, SMS, spreadsheet imports",icon:"queue",kind:"app",group:"aca"},{id:"sched",label:"Scheduler",sub:"renewals, closing expired RFQs",icon:"clock",kind:"app",group:"aca"}],[{id:"pay",label:"PayTabs",sub:"card payments, renewals",icon:"card",kind:"svc",group:"api"},{id:"sms",label:"Taqnyat",sub:"SMS verification codes",icon:"sms",kind:"svc",group:"api"},{id:"mail",label:"Microsoft 365",sub:"email through Microsoft Graph",icon:"mail",kind:"svc",group:"api"},{id:"db",label:"MySQL 8.4",sub:"private endpoint only",icon:"db",kind:"data",group:"data"},{id:"blob",label:"Blob Storage",sub:"RFQ documents, company files",icon:"folder",kind:"data",group:"data"},{id:"vault",label:"Key Vault",sub:"protected settings",icon:"key",kind:"data",group:"data"}]],groups:{door:"The way in",aca:"Azure Container Apps, private network",api:"Outside services",data:"Azure data"},edges:[["users","door"],["door","aca"],["aca","api","APIs"],["aca","data"]],strips:[{label:"How it ships",chain:[{t:"Code on GitHub",icon:"code"},{t:"14 automated workflows: tests, security scan, release checks",icon:"check"},{t:"One image in Azure Container Registry",icon:"archive"},{t:"Staged, then controlled release",icon:"containers"}]},{label:"Who builds it",chain:[{t:"My direction",icon:"compass"},{t:"Claude or Codex builds",icon:"spark"},{t:"The other one checks it independently",icon:"check"},{t:"Released under my review",icon:"containers"}]},{label:"Security",chips:[{t:"Private network and endpoints",icon:"shield"},{t:"Managed identities: no passwords in code",icon:"key"},{t:"Network security groups",icon:"lock"},{t:"Azure-managed certificates",icon:"lock"}]},{label:"Watching it",chips:[{t:"Log Analytics and Azure Monitor",icon:"gauge"},{t:"Database alerts to the owner",icon:"bolt"}]},{label:"Then and now",chain:[{t:"2023: two servers behind a load balancer",icon:"lb"},{t:"2026: three container apps and MySQL 8.4",icon:"containers"},{t:"Old servers retired",icon:"check"}]}],note:"Best-match supplier ranking is rule-based. A general view: no internal names, keys or addresses are shown."},"vallourec-agents":{title:"Vallourec AI agents",lede:"AI helpers that colleagues use at work, built with Microsoft tools.",levels:[[{id:"staff",label:"Colleagues",sub:"ask by chat",icon:"chat",kind:"user"},{id:"buyers",label:"Purchasing team",sub:"delivery questions",icon:"users",kind:"user"}],[{id:"support",label:"IT support agent",sub:"in Microsoft Teams",icon:"spark",kind:"ai",group:"cs"},{id:"inventory",label:"IT inventory agent",sub:"works by chat",icon:"spark",kind:"ai",group:"cs"},{id:"fabric",label:"Purchasing data helper",sub:"answers delivery questions",icon:"spark",kind:"ai",group:"fab"}],[{id:"help",label:"IT help",sub:"answers in the chat",icon:"check"},{id:"assets",label:"IT inventory",sub:"register, update, remove",icon:"db",kind:"data"},{id:"records",label:"Purchasing records",sub:"orders and deliveries",icon:"db",kind:"data"}]],groups:{cs:"Copilot Studio",fab:"Microsoft Fabric"},edges:[["staff","support"],["staff","inventory"],["buyers","fabric"],["support","help"],["inventory","assets","","both"],["fabric","records"]],note:"A general view only: no company data, systems or numbers are shown."},"investment-team":{title:"Investment research team",lede:"A team of AI agents I designed with ChatGPT for my own investment research.",levels:[[{id:"news",label:"News",sub:"reads the headlines",icon:"news",kind:"ai",group:"spec"},{id:"market",label:"Market direction",sub:"rising or falling",icon:"updown",kind:"ai",group:"spec"},{id:"season",label:"Seasonal effects",sub:"holidays and the calendar",icon:"calendar",kind:"ai",group:"spec"},{id:"trends",label:"Trends",sub:"the bigger picture",icon:"telescope",kind:"ai",group:"spec"}],[{id:"lead",label:"Lead agent",sub:"combines the four views",icon:"spark",kind:"ai"}],[{id:"view",label:"One direction",sub:"a single, combined view",icon:"compass"}],[{id:"paper",label:"Paper-trading test",sub:"starting now, no real money",icon:"book",kind:"data"}]],groups:{spec:"Specialist agents"},edges:[["news","lead"],["market","lead"],["season","lead"],["trends","lead"],["lead","view"],["view","paper"]],note:"Built for research and scenario analysis."},nourish:{title:"Nourish",lede:"An Android app I built: log a meal by photo, voice or text, and OpenAI estimates its nutrition. It tracks calories, water and weight, in Arabic and English.",levels:[[{id:"photo",label:"Photo",sub:"camera or gallery",icon:"camera",kind:"user",group:"log"},{id:"voice",label:"Voice",sub:"Arabic or English speech",icon:"mic",kind:"user",group:"log"},{id:"text",label:"Text",sub:"typed in",icon:"pen",kind:"user",group:"log"}],[{id:"app",label:"Nourish app",sub:"Kotlin, Jetpack Compose",icon:"phone",kind:"app"}],[{id:"worker",label:"AI worker",sub:"WorkManager, retries with backoff",icon:"queue",kind:"app",group:"bg"},{id:"cap",label:"Spending cap",sub:"checked before every call",icon:"gauge",kind:"app",group:"bg"}],[{id:"ai",label:"OpenAI",sub:"nutrition as structured JSON",icon:"spark",kind:"ai"}],[{id:"room",label:"Room database",sub:"meals, weight, AI costs",icon:"db",kind:"data",group:"store"},{id:"prefs",label:"Settings",sub:"DataStore",icon:"sliders",kind:"data",group:"store"}]],groups:{log:"Log a meal",bg:"In the background",store:"Kept on the phone"},edges:[["log","app"],["app","bg"],["bg","ai","API"],["ai","store"]],strips:[{label:"Model choice",chips:[{t:"Economy",icon:"sliders"},{t:"Balanced (default)",icon:"sliders"},{t:"Best",icon:"sliders"},{t:"Monthly cap; every call logged",icon:"gauge"}]},{label:"Security",chips:[{t:"API key encrypted in the Android Keystore",icon:"key"},{t:"App backups switched off",icon:"lock"},{t:"Release code shrunk and obfuscated",icon:"shield"}]},{label:"Under the hood",chips:[{t:"Screens: Today, History, Insights, Weight"},{t:"24 Kotlin files"},{t:"Arabic and English, right to left"},{t:"Android 9 and up"}]},{label:"Then and now",chain:[{t:"First version on the Claude API",icon:"spark"},{t:"Now on the OpenAI Responses API",icon:"spark"}]}]},"image-generation":{title:"Local image generation",lede:"AI image models running on my own RTX 5090 through ComfyUI. I wired the text-to-image workflow myself, node by node.",frame:"All on my own PC",levels:[[{id:"pos",label:"My prompt",sub:"what I want to see",icon:"pen",kind:"user",group:"words"},{id:"neg",label:"Negative prompt",sub:"what to leave out",icon:"pen",kind:"user",group:"words"}],[{id:"ckpt",label:"Model loader",sub:"SDXL checkpoint",icon:"box",kind:"ai",group:"graph"},{id:"clip",label:"Text encoder",sub:"CLIP turns both prompts into guidance",icon:"layers",kind:"ai",group:"graph"},{id:"latent",label:"Empty latent",sub:"a 1024 \xD7 1024 starting canvas",icon:"grain",group:"graph"}],[{id:"ks",label:"Sampler",sub:"starts from noise and clears it step by step",icon:"chip",kind:"ai"}],[{id:"vae",label:"Decoder",sub:"VAE turns the result into pixels",icon:"image",kind:"ai"}],[{id:"pics",label:"Finished pictures",sub:"saved on my PC",icon:"folder",kind:"data"}]],groups:{words:"I write",graph:"ComfyUI workflow"},edges:[["words","clip"],["graph","ks"],["ks","vae"],["vae","pics"]],strips:[{label:"First run settings",chips:[{t:"25 steps",icon:"sliders"},{t:"Guidance scale 7",icon:"gauge"},{t:"Euler sampler",icon:"flow"}]},{label:"Why local",chips:[{t:"Private",icon:"lock"},{t:"No cloud service",icon:"cloudoff"},{t:"No per-image fees",icon:"check"},{t:"Runs on the RTX 5090",icon:"chip"}]}]},"pixel-zone":{title:"Pixel Zone",lede:"My AI Arabic newsroom for games, tech, AI and film news. A Python engine on my PC gathers news every 10 minutes, writes each story with OpenAI and renders 4K vertical cards; an editor reviews them in my Android app.",levels:[[{id:"rss",label:"RSS feeds",sub:"tried first",icon:"rss",group:"col"},{id:"sites",label:"News websites",sub:"read directly",icon:"globe",group:"col"},{id:"browser",label:"Headless browser",sub:"Playwright, for harder pages",icon:"browser",group:"col"}],[{id:"extract",label:"Article text",sub:"Trafilatura",icon:"news",kind:"app",group:"prep"},{id:"dedupe",label:"Duplicate check",sub:"SQLite, fuzzy matching",icon:"db",kind:"data",group:"prep"}],[{id:"ai",label:"OpenAI",sub:"writes and scores each story",icon:"spark",kind:"ai"}],[{id:"media",label:"Picture finder",sub:"article image first",icon:"image",kind:"app",group:"make"},{id:"cards",label:"4K vertical cards",sub:"HTML templates, Playwright",icon:"layers",kind:"app",group:"make"}],[{id:"app",label:"Publisher app",sub:"Android: approve or skip",icon:"phone",kind:"user",group:"pub"},{id:"snap",label:"Snapchat",sub:"via Snap Creative Kit",icon:"send",group:"pub"}]],groups:{col:"Collector, every 10 min",prep:"Clean up",make:"Card maker",pub:"Editor's phone"},edges:[["col","prep"],["prep","ai","API"],["ai","make"],["make","pub"],["pub","prep","learns from skips"]],strips:[{label:"Under the hood",chips:[{t:"Python 3.11: about 4,000 lines in 12 modules"},{t:"Android app in Java: about 3,000 lines"},{t:"86 automated tests"},{t:"Starts on its own when the PC boots"},{t:"OpenAI Responses API, output checked by Pydantic"}]},{label:"Editorial rules",chips:[{t:"Only stories scoring 60 of 100 or more",icon:"gauge"},{t:"Near-duplicates dropped",icon:"layers"},{t:"3 similar skips block a topic",icon:"check"},{t:"Breaking and official news is never blocked",icon:"news"}]},{label:"Security",chips:[{t:"Token-protected bridge to the phone",icon:"key"},{t:"One-time pairing codes",icon:"lock"},{t:"Phone reaches the PC by Cloudflare Tunnel or Tailscale",icon:"shield"},{t:"No keys in code or logs",icon:"lock"}]},{label:"Next version, in design",chain:[{t:"n8n runs the flow",icon:"flow"},{t:"FastAPI core: scores and confidence labels",icon:"server"},{t:"Remotion renders video",icon:"film"},{t:"Postgres with pgvector, in Docker",icon:"db"}]}]},"digital-twin":{title:"Alexron, my digital twin",lede:"A working personal AI system on my own Linux workstation. I talk to it, it remembers, and it sends each job to the right model.",levels:[[{id:"voice",label:"My voice",sub:"one voice in, one voice out",icon:"mic",kind:"user",group:"me"},{id:"desk",label:"Custom desktop",sub:"changes on command",icon:"monitor",kind:"user",group:"me"}],[{id:"coord",label:"Coordinator",sub:"OpenClaw with a Hermes agent",icon:"route",kind:"app"}],[{id:"archive",label:"Original archive",sub:"every talk and file, never overwritten",icon:"archive",kind:"data",group:"mem"},{id:"notes",label:"Dated notes",sub:"what it learns, with the source",icon:"book",kind:"data",group:"mem"},{id:"index",label:"Search and link map",sub:"rebuilt from the archive",icon:"search",kind:"data",group:"mem"}],[{id:"local",label:"Local models",sub:"Llama and Qwen, also offline",icon:"chip",kind:"ai",group:"models"},{id:"gpt",label:"ChatGPT",sub:"in the cloud",icon:"spark",kind:"ai",group:"models"},{id:"claude",label:"Claude",sub:"in the cloud",icon:"spark",kind:"ai",group:"models"}],[{id:"reply",label:"Answer",sub:"spoken and on screen",icon:"speaker",kind:"user",group:"out"},{id:"act",label:"Actions",sub:"desktop, apps and local images",icon:"bolt",group:"out"}]],groups:{me:"I talk to it",mem:"Its own memory",models:"Thinks with",out:"Then"},edges:[["me","coord"],["coord","mem","","both"],["mem","models"],["models","out"]],strips:[{label:"How it picks a model",chips:[{t:"Kind of job",icon:"flow"},{t:"Speed needed",icon:"bolt"},{t:"Cost",icon:"gauge"},{t:"Private topics stay on the PC",icon:"lock"},{t:"No internet: works locally",icon:"cloudoff"}]},{label:"Memory rules in my spec",chain:[{t:"The original is never overwritten",icon:"archive"},{t:"New conclusions are added with a date and a source",icon:"book"},{t:"Indexes can be rebuilt from the archive",icon:"search"},{t:"Encrypted backup in Google Drive",icon:"lock"}]},{label:"The machine",chips:[{t:"Pop!_OS Linux",icon:"monitor"},{t:"RTX 5090, 32 GB",icon:"chip"},{t:"64 GB RAM",icon:"ram"},{t:"Encrypted disk",icon:"lock"}]}],note:"Designed in a 50-page spec with 27 requirements and 51 acceptance tests, so any model can be swapped without losing a memory. Claude and ChatGPT help me test and improve the local models\u2019 answers."},"ai-films":{title:"AI films",lede:"Short cinematic films made entirely with AI. I direct each one from the idea to the final cut: image models set the look, video models make the shots, and the edit is built in code.",levels:[[{id:"idea",label:"Idea and story",sub:"mine",icon:"bulb",kind:"user",group:"pre"},{id:"keys",label:"Keyframes",sub:"best of 6 image models",icon:"image",kind:"ai",group:"pre"}],[{id:"shots",label:"Video shots",sub:"Kling, Seedance, MAGI-2",icon:"film",kind:"ai",group:"hf"},{id:"sound",label:"Music and voice",sub:"ElevenLabs score and voice-over",icon:"wave",kind:"ai",group:"hf"}],[{id:"review",label:"Shot review",sub:"I check every take",icon:"check",kind:"user"}],[{id:"comp",label:"Compositor",sub:"Python: ramps, dissolves, grain",icon:"layers",kind:"app",group:"code"},{id:"titles",label:"Titles",sub:"HTML drawn frame by frame",icon:"browser",kind:"app",group:"code"},{id:"ff",label:"ffmpeg",sub:"1080p masters",icon:"scissors",kind:"app",group:"code"}],[{id:"yt",label:"YouTube",sub:"the finished films",icon:"play",kind:"data"}]],groups:{pre:"Pre-production",hf:"Made on Higgsfield",code:"Edit built in code"},edges:[["pre","hf"],["hf","review"],["review","hf","retake"],["review","code"],["code","yt"]],strips:[{label:"Who builds it",chain:[{t:"My direction",icon:"compass"},{t:"An AI coding agent assembles the edit",icon:"spark"},{t:"I review every cut",icon:"check"}]},{label:"One film in numbers",chips:[{t:"42 video takes, 36 in the final cut",icon:"film"},{t:"6 image models compared",icon:"image"},{t:"39 edit drafts, 3 masters",icon:"scissors"}]},{label:"Under the hood",chips:[{t:"Frames piped from Python into ffmpeg"},{t:"Titles rendered by Playwright"},{t:"Sound decoded and compared with the source"}]}]}};var U1={users:'<circle cx="9" cy="8.2" r="3.1"/><path d="M3.6 19c.7-3.3 2.8-5.1 5.4-5.1s4.7 1.8 5.4 5.1"/><circle cx="16.6" cy="9.2" r="2.5"/><path d="M15.9 14.1c2.4-.2 4.1 1.4 4.6 4.4"/>',globe:'<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.5 2.4 3.7 5.3 3.7 8.6s-1.2 6.2-3.7 8.6c-2.5-2.4-3.7-5.3-3.7-8.6s1.2-6.2 3.7-8.6z"/>',server:'<rect x="4" y="4.2" width="16" height="6.6" rx="2"/><rect x="4" y="13.2" width="16" height="6.6" rx="2"/><path d="M7.6 7.5h1.2M7.6 16.5h1.2M12 7.5h4.4M12 16.5h4.4"/>',queue:'<rect x="3.6" y="4.4" width="11.4" height="4" rx="1.4"/><rect x="3.6" y="10" width="11.4" height="4" rx="1.4"/><rect x="3.6" y="15.6" width="11.4" height="4" rx="1.4"/><path d="M18.6 5.4v12.4M16.4 15.6l2.2 2.4 2.2-2.4"/>',clock:'<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 2.1"/>',card:'<rect x="3" y="5.8" width="18" height="12.6" rx="2.2"/><path d="M3 9.8h18M6.6 14.8h4.2"/>',sms:'<path d="M4 6.4c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-7l-4.1 3.4v-3.4H6c-1.1 0-2-.9-2-2z"/><path d="M8.4 10.4h.1M12 10.4h.1M15.6 10.4h.1"/>',mail:'<rect x="3" y="5.4" width="18" height="13.2" rx="2.2"/><path d="M3.8 7.2 12 13.1l8.2-5.9"/>',db:'<ellipse cx="12" cy="6.2" rx="7" ry="2.8"/><path d="M5 6.2v11.6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.2M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8"/>',folder:'<path d="M3.5 7.4c0-1.1.9-2 2-2h3.9l2.1 2.3h7c1.1 0 2 .9 2 2v7.9c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2z"/>',code:'<path d="M8.4 7.6 4.2 12l4.2 4.4M15.6 7.6l4.2 4.4-4.2 4.4M13.4 5.2l-2.8 13.6"/>',box:'<path d="M12 3.4l8 4.3v8.6l-8 4.3-8-4.3V7.7z"/><path d="M4.2 7.8 12 12l7.8-4.2M12 12v8.4"/>',archive:'<rect x="3.4" y="4" width="17.2" height="4.6" rx="1.3"/><path d="M5 8.6v9.4c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V8.6M10 12.6h4"/>',containers:'<rect x="2.8" y="8.6" width="5.2" height="10.2" rx="1.3"/><rect x="9.4" y="5.2" width="5.2" height="13.6" rx="1.3"/><rect x="16" y="8.6" width="5.2" height="10.2" rx="1.3"/><path d="M5.4 12h.1M12 9h.1M18.6 12h.1"/>',lb:'<circle cx="12" cy="5.6" r="2.4"/><path d="M12 8v3.2M12 11.2 6 15.6M12 11.2l6 4.4"/><rect x="3" y="15.6" width="6" height="4.4" rx="1.2"/><rect x="15" y="15.6" width="6" height="4.4" rx="1.2"/>',shield:'<path d="M12 3.4l7 2.6v5.6c0 4.3-2.9 7.8-7 9-4.1-1.2-7-4.7-7-9V6z"/><path d="M9 12.2l2.1 2.1 4-4.1"/>',lock:'<rect x="5" y="10.4" width="14" height="10" rx="2.2"/><path d="M8 10.4V8a4 4 0 0 1 8 0v2.4M12 14.4v2"/>',key:'<circle cx="8" cy="14.6" r="4"/><path d="M10.9 11.8 19.4 3.6M16.4 6.4l2.4 2.4M14.2 8.6l1.8 1.8"/>',chat:'<path d="M3.6 5.6c0-1 .8-1.8 1.8-1.8h9.4c1 0 1.8.8 1.8 1.8v6c0 1-.8 1.8-1.8 1.8H9.2l-3.6 3v-3h-.2c-1 0-1.8-.8-1.8-1.8z"/><path d="M19.2 8.6c.8 0 1.4.6 1.4 1.4v5.8c0 .9-.7 1.5-1.5 1.5h-.8v2.8l-3.3-2.8h-3.5"/>',spark:'<path d="M12 3.2c.6 4.5 2.6 7 7.4 8.8-4.8 1.8-6.8 4.3-7.4 8.8-.6-4.5-2.6-7-7.4-8.8 4.8-1.8 6.8-4.3 7.4-8.8z"/>',check:'<circle cx="12" cy="12" r="8.6"/><path d="M8 12.4l2.8 2.8 5.4-5.8"/>',news:'<rect x="3.4" y="4.4" width="14" height="15.2" rx="1.8"/><path d="M17.4 8.4h2.2c.6 0 1 .4 1 1v8.2c0 1.1-.9 2-2 2h-1.2M6.8 8.4h7.2M6.8 12h7.2M6.8 15.6h4.4"/>',updown:'<path d="M8 19.4V4.8M4.6 8.2 8 4.8l3.4 3.4M16 4.6v14.6M12.6 15.8l3.4 3.4 3.4-3.4"/>',calendar:'<rect x="3.4" y="5" width="17.2" height="15.2" rx="2.2"/><path d="M3.4 9.6h17.2M8 3v3.8M16 3v3.8M7.6 13.4h.1M12 13.4h.1M16.4 13.4h.1M7.6 17h.1M12 17h.1"/>',telescope:'<path d="M3.8 12.6l10.6-5 1.9 4-10.6 5z"/><path d="M14.4 7.6l3.6-1.7 1.9 4-3.6 1.7"/><path d="M10.4 15.2 8 20.6M10.4 15.2l2.4 5.4"/>',compass:'<circle cx="12" cy="12" r="8.6"/><path d="M15.6 8.4 13.4 13.4 8.4 15.6l2.2-5z"/>',book:'<path d="M5 4.6h11.4c1.1 0 2 .9 2 2v12.8c0 .3-.2.5-.5.5H7c-1.1 0-2-.9-2-2z"/><path d="M5 17.9c0-1.1.9-2 2-2h11.4M9 8.6h6"/>',camera:'<path d="M4 8.6c0-1.1.9-2 2-2h2l1.5-2.1h5L16 6.6h2c1.1 0 2 .9 2 2v8.6c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2z"/><circle cx="12" cy="12.6" r="3.5"/>',phone:'<rect x="6.6" y="2.8" width="10.8" height="18.4" rx="2.4"/><path d="M10.6 18h2.8"/>',ring:'<circle cx="12" cy="12" r="8.2"/><path d="M12 3.8a8.2 8.2 0 0 1 7.9 10.4" stroke-width="3.2"/>',sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.1"/><circle cx="9" cy="17" r="2.1"/>',gauge:'<path d="M4.4 17.4a8.6 8.6 0 1 1 15.2 0"/><path d="M12 13.4l4-4.6"/><circle cx="12" cy="14" r="1.3"/>',pen:'<path d="M4.2 19.8l1-4.4L15.4 5.2a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M13.6 7l3.4 3.4"/>',flow:'<rect x="3" y="4" width="7" height="5" rx="1.5"/><rect x="14" y="9.6" width="7" height="5" rx="1.5"/><rect x="3" y="15" width="7" height="5" rx="1.5"/><path d="M10 6.5h1.6c1.1 0 2 .9 2 2v1.1M10 17.5h1.6c1.1 0 2-.9 2-2v-.9"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.4" y="9.4" width="5.2" height="5.2" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',image:'<rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.2"/><circle cx="9" cy="9.6" r="1.8"/><path d="M4 17.2l5-4.6 3.6 3 3-2.6 4.6 4.2"/>',rss:'<path d="M5 4.6a14.4 14.4 0 0 1 14.4 14.4M5 10.4a8.6 8.6 0 0 1 8.6 8.6"/><circle cx="6.2" cy="17.8" r="1.4"/>',browser:'<rect x="3" y="4.4" width="18" height="15.2" rx="2.2"/><path d="M3 9h18M6.2 6.7h.1M8.6 6.7h.1M8 14.2l2.2-2 2.2 2M13.4 15.4h3"/>',send:'<path d="M20.6 3.4 3.4 10.4l7 2.6 2.6 7z"/><path d="M20.6 3.4l-10.2 9.6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21M9 21h6"/>',route:'<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="5.4" r="1.8"/><circle cx="19" cy="5.4" r="1.8"/><circle cx="5" cy="18.6" r="1.8"/><circle cx="19" cy="18.6" r="1.8"/><path d="M6.4 6.7l3.7 3.5M17.6 6.7l-3.7 3.5M6.4 17.3l3.7-3.5M17.6 17.3l-3.7-3.5"/>',layers:'<path d="M12 3.6l8.4 4.4-8.4 4.4L3.6 8z"/><path d="M3.6 12l8.4 4.4 8.4-4.4M3.6 16l8.4 4.4 8.4-4.4"/>',speaker:'<path d="M4 9.4h3.4L12 5.4v13.2l-4.6-4H4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a7.8 7.8 0 0 1 0 11.2"/>',bulb:'<path d="M8.4 14.6a6 6 0 1 1 7.2 0c-.8.6-1.2 1.4-1.2 2.3V18H9.6v-1.1c0-.9-.4-1.7-1.2-2.3z"/><path d="M9.8 21h4.4"/>',film:'<rect x="3.4" y="4" width="17.2" height="16" rx="2"/><path d="M7.6 4v16M16.4 4v16M3.4 8.2h4.2M3.4 12h4.2M3.4 15.8h4.2M16.4 8.2h4.2M16.4 12h4.2M16.4 15.8h4.2"/>',wave:'<path d="M3.4 12h1.6M7 8.4v7.2M10.4 5.4v13.2M13.8 8.8v6.4M17.2 6.8v10.4M20.6 10.8v2.4"/>',scissors:'<circle cx="6.4" cy="7" r="2.6"/><circle cx="6.4" cy="17" r="2.6"/><path d="M8.6 8.4 20 16.6M8.6 15.6 20 7.4"/>',play:'<rect x="3" y="5.4" width="18" height="13.2" rx="3.6"/><path d="M10.2 9.2v5.6l4.8-2.8z"/>',monitor:'<rect x="3" y="4" width="18" height="12.4" rx="2"/><path d="M9 20.4h6M12 16.4v4"/>',ram:'<rect x="3" y="7.4" width="18" height="8.6" rx="1.6"/><path d="M7 16v3M11 16v3M15 16v3M7 10.6v2M11 10.6v2M15 10.6v2"/>',bolt:'<path d="M13.4 3 5.6 13.4h5.8L10.6 21l7.8-10.4h-5.8z"/>',cloudoff:'<path d="M7.2 18.4h9.6a4 4 0 0 0 1.1-7.8 6 6 0 0 0-11.2-1.4A4.6 4.6 0 0 0 7.2 18.4z"/><path d="M4 4l16 16"/>',dot:'<circle cx="12" cy="12" r="3"/>',search:'<circle cx="10.4" cy="10.4" r="6.2"/><path d="M15 15l5.4 5.4"/>',link:'<path d="M10.4 13.6a3.6 3.6 0 0 0 5.1 0l3-3a3.6 3.6 0 0 0-5.1-5.1l-1.2 1.2"/><path d="M13.6 10.4a3.6 3.6 0 0 0-5.1 0l-3 3a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2"/>',grain:'<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.4"/><path d="M8 8.2h.1M12.2 7.4h.1M16 8.8h.1M7.6 12.4h.1M11.4 11.8h.1M15.8 12.8h.1M8.6 16.2h.1M12.6 16h.1M16.2 16.6h.1"/>'},Cc=(n,e="ic")=>`<svg class="${e}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${U1[n]||U1.dot}</svg>`,Ni=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]).replace(/RTX 5090/g,"RTX&nbsp;5090"),O1={ai:"AI model or agent",data:"Data",svc:"Outside service",app:"App or code"},z1=n=>!!ep[n],V1=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Gn=null,Vr=null,Sd=null,Da=null,Ed=null,F1=0,G1=0;function DS(){Gn||(Gn=document.createElement("dialog"),Gn.id="tech",Gn.setAttribute("aria-labelledby","tech-title"),Gn.innerHTML=`<button class="tech-close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 6.6c4 3.4 7.6 7 11.4 11"/><path d="M17.8 6.2c-3.8 3.8-7.6 7.6-11.4 11.4"/></svg></button>
    <div class="tech-sheet"></div>`,document.body.appendChild(Gn),Vr=Gn.querySelector(".tech-sheet"),Vr.addEventListener("scroll",()=>Gn.classList.toggle("scrolled",Vr.scrollTop>6),{passive:!0}),Gn.querySelector(".tech-close").addEventListener("click",Rc),Gn.addEventListener("cancel",n=>{n.preventDefault(),Rc()}),Gn.addEventListener("click",n=>{n.target===Gn&&Rc()}),Ed=new ResizeObserver(()=>tp()))}function k1(n,e){return`<div class="tn${n.kind?` k-${n.kind}`:""}" data-id="${Ni(n.id)}" style="--i:${e}"><span class="tn-ic">${Cc(n.icon)}</span><span class="tn-tx"><b>${Ni(n.label)}</b>${n.sub?`<small>${Ni(n.sub)}</small>`:""}</span></div>`}function NS(n,e,t){let i=`<div class="tl" data-l="${e}" style="--i:${e}">`;for(let s=0;s<n.length;s++){let r=n[s];if(!r.group){i+=k1(r,e);continue}if(!(s>0&&n[s-1].group===r.group)){i+=`<div class="tg" data-id="${Ni(r.group)}" style="--i:${e}"><span class="tg-label">${Ni(t.groups[r.group])}</span><div class="tg-body">`;for(let o=s;o<n.length&&n[o].group===r.group;o++)i+=k1(n[o],e);i+="</div></div>"}}return i+"</div>"}function US(n,e){let t='<span class="ch-arr" aria-hidden="true"><svg viewBox="0 0 30 12"><path d="M1 6.6c8-1.6 17-1.8 26-.6"/><path d="M22.4 1.8 27.6 6l-5.4 4.2"/></svg></span>';return n.map((i,s)=>`<li class="ch-item">${e&&s?t:""}<span class="chip">${i.icon?Cc(i.icon):""}<span>${Ni(i.t)}</span></span></li>`).join("")}var B1=(n,e)=>n.groups?.[e]||n.levels.flat().find(t=>t.id===e)?.label||e;function OS(n){let e=new Set(n.levels.flat().map(s=>s.kind).filter(s=>O1[s])),t=n.edges.map(([s,r,o])=>`${B1(n,s)} to ${B1(n,r)}${o?` (${o})`:""}`).join("; "),i=`<header class="tech-head">
      <div class="tag tech-tag">${Cc("flow","tag-ic")}<span>How it's built</span></div>
      <h2 id="tech-title" tabindex="-1">${Ni(n.title)}</h2>
      <p class="tech-lede">${Ni(n.lede)}</p>
    </header>
    <div class="tech-chart intro${n.edges.some(([s,r])=>Td(n,r)<=Td(n,s))?" has-loop":""}">
      <svg class="tech-wires" aria-hidden="true"></svg>
      <div class="tech-flow${n.frame?" framed":""}">${n.frame?`<span class="tf-label">${Ni(n.frame)}</span>`:""}${n.levels.map((s,r)=>NS(s,r,n)).join("")}</div>
      <div class="tech-wl" aria-hidden="true"></div>
    </div>
    <p class="sr-only">How the parts connect: ${Ni(t)}.</p>`;if(n.strips?.length||n.note||e.size){i+='<div class="tech-foot">';for(let s of n.strips||[])i+=`<div class="strip"><h3 class="strip-label">${Ni(s.label)}</h3><ol class="chain${s.chain?"":" chips"}">${US(s.chain||s.chips,!!s.chain)}</ol></div>`;i+='<div class="tech-end">',n.note&&(i+=`<p class="tech-note">${Ni(n.note)}</p>`),e.size&&(i+=`<ul class="tech-legend" aria-label="Colour key">${[...e].map(s=>`<li><i class="k-${s}"></i>${O1[s]}</li>`).join("")}</ul>`),i+="</div></div>"}return i}function Td(n,e){for(let t=0;t<n.levels.length;t++)if(n.levels[t].some(i=>i.id===e||i.group===e))return t;return-1}function Md(n,e){let t=0,i=0,s=n;for(;s&&s!==e;)t+=s.offsetLeft,i+=s.offsetTop,s=s.offsetParent;return{x:t,y:i,w:n.offsetWidth,h:n.offsetHeight}}function tp(){cancelAnimationFrame(F1),F1=requestAnimationFrame(FS)}function FS(){if(!Gn?.open||!Da)return;let n=Vr.querySelector(".tech-chart"),e=n.querySelector(".tech-wires"),t=n.querySelector(".tech-wl"),i=n.querySelector(".tech-flow"),s=matchMedia("(max-width: 860px), (max-aspect-ratio: 1/1)").matches;n.classList.toggle("stack",s),!s&&i.scrollWidth>i.clientWidth+1&&n.classList.add("stack");let r=n.classList.contains("stack"),o=g=>n.querySelector(`[data-id="${CSS.escape(g)}"]`),a=[...n.querySelectorAll(".tl")].map(g=>{let x=[...g.children].map(_=>Md(_,n)),b=Math.min(...x.map(_=>_.x)),M=Math.min(...x.map(_=>_.y));return{x:b,y:M,w:Math.max(...x.map(_=>_.x+_.w))-b,h:Math.max(...x.map(_=>_.y+_.h))-M}}),l=Md(i,n),c=n.offsetWidth,h=n.offsetHeight,u=V1(),f="",d="",p="",y="",m=Da.edges.map(([g,x,b,M])=>{let _=o(g),S=o(x),v=Td(Da,g),E=Td(Da,x);return{A:Md(_,n),B:Md(S,n),label:b,both:M==="both",loop:E<=v,la:v,lb:E}});if(r){let g=new Map;for(let b of m){if(b.loop)continue;let M=`${b.la}>${b.lb}`,_=g.get(M);g.set(M,_?{..._,both:_.both&&b.both,label:_.label||b.label}:{...b})}let x=0;for(let b of g.values()){let M=a[b.la],_=a[b.lb],S=l.x+l.w/2,v=M.y+M.h+6,E=_.y-8,C=`M${S} ${v} C${S} ${v+(E-v)*.5} ${S} ${E-(E-v)*.5} ${S} ${E}`;f+=bd(C,x),d+=La(S,E,Math.PI/2,x),b.both&&(d+=La(S,v-2,-Math.PI/2,x)),b.label&&(y+=`<span style="left:${S+12}px;top:${(v+E)/2}px" class="side">${Ni(b.label)}</span>`),u||(p+=H1(C,x,Math.abs(E-v))),x++}for(let b of m)if(b.loop){let M=a[b.la],_=a[b.lb],S=M.x+M.w+4,v=M.y+M.h/2,E=_.x+_.w+4,C=_.y+_.h/2,R=Math.min(c-8,Math.max(S,E)+30),L=(R-.25*(S+E)/2)/.75,k=`M${S} ${v} C${L} ${v} ${L} ${C} ${E+6} ${C}`;f+=bd(k,x,"loop"),d+=La(E+6,C,Math.PI,x),b.label&&(y+=`<span class="loop-l v" style="left:${R}px;top:${(v+C)/2}px">${Ni(b.label)}</span>`),x++}}else{let g=new Map,x=(_,S)=>`${_.x},${_.y},${S}`;for(let _ of m)if(!_.loop)for(let[S,v,E]of[[_.A,"out",_.B],[_.B,"in",_.A]]){let C=x(S,v);g.has(C)||g.set(C,[]),g.get(C).push({e:_,s:v,oy:E.y+E.h/2})}for(let _ of g.values()){_.sort((E,C)=>E.oy-C.oy);let S=_[0].s==="out"?_[0].e.A:_[0].e.B,v=_.length>1?Math.min(9,S.h*.56/(_.length-1)):0;_.forEach((E,C)=>{E.e[E.s==="out"?"oa":"ob"]=(C-(_.length-1)/2)*v})}let b=0,M=Math.max(...a.map(_=>_.y+_.h));for(let _ of m){let{A:S,B:v}=_;if(_.loop){let E=S.x+S.w/2,C=S.y+S.h+3,R=v.x+v.w/2,L=v.y+v.h+8,k=Math.min(h-6,M+30),V=(k-.125*(C+L))/.75,D=`M${E} ${C} C${E} ${V} ${R} ${V} ${R} ${L}`;f+=bd(D,_.la,"loop"),d+=La(R,L-1,-Math.PI/2,_.la),_.label&&(y+=`<span class="loop-l" style="left:${(E+R)/2}px;top:${k}px">${Ni(_.label)}</span>`)}else{let E=S.x+S.w+3,C=S.y+S.h/2+(_.oa||0),R=v.x-7,L=v.y+v.h/2+(_.ob||0),k=Math.max(16,(R-E)*.5),V=`M${E} ${C} C${E+k} ${C} ${R-k} ${L} ${R} ${L}`;f+=bd(V,_.la),d+=La(R+1,L,0,_.la),_.both&&(d+=La(E-1,C,Math.PI,_.la)),_.label&&(y+=`<span style="left:${(E+R)/2}px;top:${(C+L)/2}px">${Ni(_.label)}</span>`),u||(p+=H1(V,b,Math.hypot(R-E,L-C)))}b++}}if(e.setAttribute("viewBox",`0 0 ${c} ${h}`),e.setAttribute("width",c),e.setAttribute("height",h),e.innerHTML=f+d+p,t.innerHTML=y,!n.dataset.drawn){n.dataset.drawn="1";try{e.setCurrentTime(0)}catch{}setTimeout(()=>n.classList.remove("intro"),2600)}}function bd(n,e,t=""){return`<path class="w ${t}" d="${n}"${t==="loop"?"":' pathLength="1"'} style="--i:${e}"/>`}function La(n,e,t,i){let o=[n-7.2*Math.cos(t-.52),e-7.2*Math.sin(t-.52)],a=[n-7.2*Math.cos(t+.52),e-7.2*Math.sin(t+.52)];return`<path class="wh" d="M${o[0].toFixed(1)} ${o[1].toFixed(1)} L${n.toFixed(1)} ${e.toFixed(1)} L${a[0].toFixed(1)} ${a[1].toFixed(1)}" style="--i:${i}"/>`}function H1(n,e,t){let i=Math.max(1.4,t/70).toFixed(2),s=(1.1+e*.37).toFixed(2);return`<circle class="wd" r="2.7" opacity="0"><animateMotion dur="${i}s" begin="${s}s" repeatCount="indefinite" path="${n}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.18;.82;1" dur="${i}s" begin="${s}s" repeatCount="indefinite"/></circle>`}function W1(n,e){let t=ep[n];t&&(DS(),clearTimeout(G1),Gn.classList.remove("closing"),Da=t,Sd=e||document.activeElement,Vr.innerHTML=OS(t),Vr.scrollTop=0,Gn.classList.remove("scrolled"),Gn.open||Gn.showModal(),document.dispatchEvent(new CustomEvent("techlayer",{detail:{open:!0}})),Ed.disconnect(),Ed.observe(Vr.querySelector(".tech-chart")),Vr.querySelector("#tech-title").focus({preventScroll:!0}),tp(),document.fonts&&document.fonts.ready.then(tp))}function Rc(){!Gn?.open||Gn.classList.contains("closing")||(Gn.classList.add("closing"),G1=setTimeout(()=>{Gn.close(),Gn.classList.remove("closing"),Ed.disconnect(),Da=null,document.dispatchEvent(new CustomEvent("techlayer",{detail:{open:!1}})),Sd&&Sd.isConnected&&Sd.focus({preventScroll:!0})},V1()?0:230))}var ip={};Ts(ip,{build:()=>BS,meta:()=>kS});var Pc=new w;function ms(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Pc.copy(e),Pc[i]=0,Pc.normalize();let c=.5*o/(o+a),h=1-Pc.angleTo(n)/l;return Math.sign(Pc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var is=class n extends Xs{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new w,c=new w,h=new w(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,y=new w,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[x+0]=ms(y,c,"z","y",r,i),d[x+1]=1-ms(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[x+0]=1-ms(y,c,"z","y",r,i),d[x+1]=1-ms(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[x+0]=1-ms(y,c,"x","z",r,e),d[x+1]=ms(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[x+0]=1-ms(y,c,"x","z",r,e),d[x+1]=1-ms(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[x+0]=1-ms(y,c,"x","y",r,e),d[x+1]=1-ms(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[x+0]=ms(y,c,"x","y",r,e),d[x+1]=1-ms(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function mn(n,e,t={}){let i=new we(n,e);return i.castShadow=t.cast??!0,i.receiveShadow=t.receive??!0,i}function np(n,e=1e-5){let t=n.getAttribute("position"),i=n.getIndex(),s=t.array,r=i?i.array:null,o=r?r.length:t.count,a=Math.pow(10,Math.log10(1/e)),l=e*.5*a,c=16;for(;c<o*2;)c<<=1;let h=c-1,u=new Int32Array(c).fill(-1),f=new Int32Array(o),d=new Int32Array(o),p=new Int32Array(o),y=new Float32Array(o*3),m=new Uint32Array(o),g=0;for(let b=0;b<o;b++){let M=(r?r[b]:b)*3,_=Math.trunc(s[M]*a+l),S=Math.trunc(s[M+1]*a+l),v=Math.trunc(s[M+2]*a+l),E=(Math.imul(_,73856093)^Math.imul(S,19349663)^Math.imul(v,83492791))&h,C;for(;(C=u[E])!==-1&&(f[C]!==_||d[C]!==S||p[C]!==v);)E=E+1&h;C===-1&&(C=g++,u[E]=C,f[C]=_,d[C]=S,p[C]=v,y[C*3]=s[M],y[C*3+1]=s[M+1],y[C*3+2]=s[M+2]),m[b]=C}let x=new un;x.setAttribute("position",new ri(y.slice(0,g*3),3)),x.setIndex(new ri(g>65535?m:new Uint16Array(m),1));for(let b of n.groups)x.addGroup(b.start,b.count,b.materialIndex);return x}function Ke(n,e,t,i,s,r=5,o){return mn(new is(n,e,t,r,Math.min(i,n/2,e/2,t/2)*.999),s,o)}function St(n,e,t,i,s=48,r){return mn(new ds(n,e,t,s),i,r)}function Wn(n,e,t=40,i){return mn(new zi(n,t,Math.round(t*.7)),e,i)}function ni(n,e,t,i=Math.PI*2,s){return mn(new $s(n,e,20,96,i),t,s)}function ir(n,e,t){let i=new Rn,s=-n/2,r=-e/2;return t=Math.min(t,n/2,e/2),i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function Ic(n,e,t){let i=new vr,s=-n/2,r=-e/2;return t=Math.min(t,n/2,e/2),i.moveTo(s+t,r),i.quadraticCurveTo(s,r,s,r+t),i.lineTo(s,r+e-t),i.quadraticCurveTo(s,r+e,s+t,r+e),i.lineTo(s+n-t,r+e),i.quadraticCurveTo(s+n,r+e,s+n,r+e-t),i.lineTo(s+n,r+t),i.quadraticCurveTo(s+n,r,s+n-t,r),i.lineTo(s+t,r),i}function qn(n,e,t,i={}){let s=i.bevel??Math.min(.02,e*.3),r=i.bevelSize??s,o=new Ys(n,{depth:Math.max(1e-4,e-2*s),bevelEnabled:!0,bevelThickness:s,bevelSize:r,bevelOffset:i.inset?-r:0,bevelSegments:i.seg??5,curveSegments:i.curve??24});return o.translate(0,0,-(e-2*s)/2),i.smooth&&(o.deleteAttribute("normal"),o.deleteAttribute("uv"),o=np(o,1e-5)),o.computeVertexNormals(),mn(o,t,i)}function Na(n,e,t=48,i=72,s){let o=new yr(n.map(([l,c])=>new ye(l,c))).getPoints(t).map(l=>new ye(Math.max(0,l.x),l.y)),a=new Hi(o,i);return mn(a,e,s)}function Ua(n,e,t,i={}){let s=new Mi(n.map(r=>r.isVector3?r:new w(...r)),!!i.closed,"centripetal");return mn(new fs(s,i.seg??64,e,i.radial??12,!!i.closed),t,i)}var kS={LOOP:6,targetY:.5,stillAt:1};function BS(){let n=new me;n.add(Vn());let e=new me;e.position.set(0,Cn,0),n.add(e);let t=Ne(At.wood,{rough:.55,coat:.2});for(let a of[-1,1]){let l=St(.018,.022,.86,t,12);l.position.set(a*.2,.42,.04),l.rotation.z=a*.12,e.add(l)}let i=St(.016,.02,.84,t,12);i.position.set(0,.4,-.16),i.rotation.x=-.32,e.add(i);let s=sn(512,360,(a,l,c)=>{a.fillStyle="#fbf8f2",a.fillRect(0,0,l,c),a.fillStyle="#24211e",a.font='600 64px Caveat, "Segoe Print", cursive',a.textAlign="center",a.textBaseline="middle",a.fillText("In production",l/2,c/2)}),r=Ke(.62,.44,.03,.02,new bt({map:s,roughness:.7}),3);r.position.set(0,.6,.07),r.rotation.x=-.1,e.add(r);let o=Ke(.56,.03,.08,.01,t,2);return o.position.set(0,.36,.09),e.add(o),{group:n,update(a){e.rotation.y=.05*Math.sin(a*1.2)}}}var cp={};Ts(cp,{build:()=>$S,meta:()=>WS});var X1=new mo(1,3);function Ui(n,e,t={}){let i=gn(t.color??16447214,{rough:.95}),s=e.map(r=>{let o=r.n??6,a=[];for(let c=0;c<o;c++){let h=new we(X1,i);h.castShadow=!1,h.receiveShadow=!1,h.visible=!1,h.userData.noAO=!0,h.userData.puff=!0,n.add(h),a.push(h)}let l=a.map((c,h)=>VS(r,h,o));return{ev:r,meshes:a,plan:l}});return function(o){for(let{ev:a,meshes:l,plan:c}of s){let h=a.dur??.7,u=(o-a.t)/h;if(t.loop&&!(u>0&&u<1)){let d=(o+t.loop-a.t)/h;d>0&&d<1&&(u=d)}let f=u>0&&u<1;l.forEach((d,p)=>{let y=c[p];if(d.visible=f&&!y.skip,!d.visible)return;let m=Re.out3(u),g=y.r0+y.dr*m,x=y.size*Math.sin(Math.PI*Math.min(1,u*1.15))*(1-.35*u);d.position.set(y.cx+y.dx*g,a.pos[1]+x+(a.rise??.08)*m+.02*(p%3)*m,y.cz+y.dz*g),d.scale.setScalar(Math.max(1e-4,x))})}}}var q1=1.1;function HS(n,e,t){return n?n.r!==void 0?n.r:Math.abs(e)*n.hx+Math.abs(t)*n.hz:0}function zS(n,e,t){let i=n-t.x,s=e-t.z;if(t.r!==void 0)return Math.hypot(i,s)-t.r;let r=Math.cos(t.yaw??0),o=Math.sin(t.yaw??0),a=i*r-s*o,l=i*o+s*r,c=Math.abs(a)-t.hx,h=Math.abs(l)-t.hz;return Math.hypot(Math.max(c,0),Math.max(h,0))+Math.min(Math.max(c,h),0)}function VS(n,e,t){let i=e/t*Math.PI*2+(n.rot??0)+e%2*.4,s=(n.size??.05)*(.7+.5*(e*53%5)/5),r=.85+.3*(e*37%7)/7,o=(n.spread??.22)*r,a=n.foot,l=a?.yaw??0,c=Math.cos(l),h=Math.sin(l),u=Math.cos(i),f=Math.sin(i)*(n.flat??1),d=Math.hypot(u,f)||1,p,y;a?(p=HS(a,u/d,f/d)+s*q1+.004,y=o*.75):(p=o*.25,y=o*.75);let m=u/d*c+f/d*h,g=-(u/d)*h+f/d*c,x=a?.ox??0,b=a?.oz??0,M=n.pos[0]+x*c+b*h,_=n.pos[2]-x*h+b*c,S=!1;for(let v of n.avoid??[])for(let E=0;E<=6&&!S;E++){let C=p+y*(E/6);zS(M+m*C,_+g*C,v)<s*q1+.006&&(S=!0)}return{cx:M,cz:_,dx:m,dz:g,r0:p,dr:y,size:s,skip:S}}function Y1(n,e,t={}){let i=gn(t.color??15986664,{rough:1}),s=t.n??5,r=t.period??2.4,o=[];for(let a=0;a<s;a++){let l=new we(X1,i);l.castShadow=!1,l.userData.noAO=!0,l.userData.gas=!0,n.add(l),o.push(l)}return function(l,c=1){o.forEach((h,u)=>{let f=((l/r+u/s)%1+1)%1;h.visible=c>.01;let d=t.wiggle??1,p=t.height??.32;h.position.set(e[0]+d*.03*f*Math.sin(f*4+u*1.3)+(t.drift??.05)*(.4*f+.9*f*f),e[1]+p*f*(1.15-.15*f),e[2]+d*.02*f*Math.cos(f*3+u));let y=Math.min(1,f/.06),m=y*y*(3-2*y),g=.62+.38*Math.min(1,f/.25),x=Math.min(1,Math.max(0,(f-.7)/.285)),b=1-x*x*(3-2*x),M=Math.max(1e-4,(t.size??.035)*(.55+1.5*f)*m*g*b*c);h.scale.set(M,M*.88,M)})}}function gi(n,e,t={}){let i=e.map(s=>{let r=s.n??8,o=[];for(let a=0;a<r;a++){let l=mi(s.color??t.color??16771488,.1,0);n.add(l),o.push(l)}return{ev:s,sprites:o}});return function(r){for(let{ev:o,sprites:a}of i){let l=o.dur??.8,c=(r-o.t)/l;a.forEach((h,u)=>{let f=c>0&&c<1;if(h.visible=f,!f)return;let d=a.length,p=u/d*Math.PI*2,y=u*41%9/9-.3,m=(o.spread??.3)*Re.out3(c);h.position.set(o.pos[0]+Math.cos(p)*m*Math.cos(y),o.pos[1]+Math.sin(y)*m+.1*c,o.pos[2]+Math.sin(p)*m*Math.cos(y)),h.material.opacity=Math.sin(Math.PI*Ce(c*1.2))*(o.alpha??1),h.scale.setScalar((o.size??.09)*(1-.5*c))})}}}var sp=null;function GS(){return sp||(sp=Sc(Ec(.5,.4,.34,1.5))),sp}function $1(n,e,t={}){let i=t.n??9,s=t.period??3,r=[];for(let o=0;o<i;o++){let a=new Ps(new us({map:GS(),color:t.color??16777215,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=8,n.add(a),r.push(a)}return function(a,l=1){r.forEach((c,h)=>{let u=((a/s+h/i)%1+1)%1,f=Math.sin(u*5+h*.7)*.03*(.4+u);c.position.set(e[0]+f,e[1]+u*(t.height??.3),e[2]+.015*Math.cos(u*4+h));let d=(t.size??.07)*(.5+1.4*u);c.scale.set(d,d*1.25,1),c.material.opacity=l*(t.alpha??.55)*Math.pow(Math.sin(Math.PI*u),1.4),c.visible=l>.01})}}function Z1(n=.1,e=.034,t=4){let i=new Rn,s=t*2;for(let r=0;r<=s;r++){let o=r/s*Math.PI*2+Math.PI/2,a=r%2?e:n,l=Math.cos(o)*a,c=Math.sin(o)*a;if(r===0)i.moveTo(l,c);else{let h=(r-.5)/s*Math.PI*2+Math.PI/2,u=(n+e)*.34;i.quadraticCurveTo(Math.cos(h)*u,Math.sin(h)*u,l,c)}}return i}var rp=null;function wd(){if(rp)return rp;let n=new Ys(Z1(.1,.03),{depth:.026,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:5,curveSegments:12});return n.translate(0,0,-.013),n.computeVertexNormals(),rp=n,n}function J1(n){let e=new me,t=[],i=(a,l,c,h,u,f)=>{for(let d=0;d<=f;d++){let p=h+(u-h)*(d/f);t.push(new ye(a+Math.cos(p)*c,l+Math.sin(p)*c))}};t.push(new ye(0,.0016)),t.push(new ye(.05,.0016)),i(.064,.0105,.0105,-Math.PI/2-.35,-.12,10),t.push(new ye(.0795,.06),new ye(.0828,.12)),i(.0795,.1632,.0042,-.05,Math.PI+.05,14),t.push(new ye(.0738,.12),new ye(.0705,.05),new ye(.066,.03),new ye(0,.03));let s=new Hi(t,96);e.add(mn(s,n));let r=new we(new pn(.0742,64),new jt({color:3876376,roughness:.18,clearcoat:1,clearcoatRoughness:.08}));r.rotation.x=-Math.PI/2,r.position.y=.141,r.receiveShadow=!0,e.add(r);let o=Ua([[.0805,.122,0],[.112,.128,0],[.139,.104,0],[.141,.07,0],[.122,.042,0],[.0805,.04,0]],.0118,n,{seg:72,radial:18});return e.add(o),e}var op=null;function K1(){if(op)return op;let n=new Ys(Z1(.1,.03),{depth:.026,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:5});return n.translate(0,0,-.013),n.computeVertexNormals(),op=n,n}function Lc(n=.7){return new jt({color:At.yellow,emissive:16761370,emissiveIntensity:n,roughness:.25,clearcoat:1,clearcoatRoughness:.15})}function Dc(n={}){let e=n.w??.78,t=n.d??.54,i=.058,s=n.lidH??.5,r=.032,o=Ne(n.body??14276045,{rough:.36,coat:.5}),a=Ne(n.keys??3816256,{rough:.5,coat:.3}),l=new me,c=new me;l.add(c);let h=Ke(e,i,t,.035,o,5);h.position.y=i/2,h.name="laptopBase",c.add(h);let u=Ke(e*.86,.01,t*.56,.012,gn(2895153,{rough:.7}),2);u.position.set(0,i-.002,-t*.07),c.add(u);let f=[],d=11,p=4,y=e*.84/d,m=t*.44/p;for(let W=0;W<p;W++)for(let $=0;$<d;$++){let Y=W===2&&$===d-1,he=Ke(y*.8,.017,m*.78,.006,Y?Ne(At.yellow,{rough:.3,coat:.8}):a,2);he.castShadow=!1,he.position.set(-e*.42+y*($+.5),i+.003+.0085,-t*.12-t*.22+m*(W+.5)),he.userData.y0=he.position.y,c.add(he),f.push(he)}let g=Ke(y*4.6,.017,m*.7,.006,a,2);g.castShadow=!1,g.position.set(0,i+.003+.0085,-t*.12+t*.22+m*.55),g.userData.y0=g.position.y,c.add(g),f.push(g);let x=Ke(e*.3,.006,t*.2,.012,Ne(13288892,{rough:.3}),2);x.position.set(0,i,t*.34),c.add(x);let b=new we(new zi(.008,12,8),bc(16777215,0));b.position.set(e*.38,i*.55,t/2+.002),c.add(b);let M=new me;M.position.set(0,i+r/2+.001,-t/2+r/2),c.add(M);let _=new me;M.add(_);let S=Ke(e,s,r,.03,o,5);S.position.set(0,s/2,0),S.userData.joint="lapHingeL",_.add(S),h.userData.joint="lapHingeB";let v=Ne(n.body??14276045,{rough:.3,coat:.6});for(let W of[-1,1]){let $=W*e*.34,Y=M.position.z,he=M.position.y,F=.03,te=he-.007-F,re=Ke(.06,te,.014,.006,v,2);re.position.set($,F+te/2,Y-.008),re.userData.joint="lapHingeB",c.add(re);let Ee=St(r/2+.004,r/2+.004,.07,v,20);Ee.rotation.z=Math.PI/2,Ee.position.set($,he,Y),Ee.userData.joint=["lapHingeB","lapHingeL"],c.add(Ee)}let E=Ke(e*.95,s*.92,.006,.02,Ne(2500395,{rough:.18,coat:1}),2);E.position.set(0,s/2,r/2+.001),_.add(E);let C=e*.88,R=s*.82,L=document.createElement("canvas");L.width=640,L.height=Math.round(640*R/C);let k=new Fn(L);k.colorSpace=an,k.anisotropy=8;let V=new bt({color:0,emissive:16777215,emissiveMap:k,emissiveIntensity:0,roughness:.25,metalness:0}),D=new we(new Ut(C,R),V);return D.position.set(0,s/2+.004,r/2+.0043),D.userData.noAO=!0,D.userData.decal=!0,_.add(D),{root:l,baseG:c,base:h,lidPivot:M,lid:_,keys:f,space:g,led:b,screen:D,screenMat:V,screenTex:k,screenCanvas:L,W:e,D:t,T:i,LH:s,LT:r,setLid(W){M.rotation.x=Math.PI/2-W},screenCentre:new w(0,s/2,r/2+.01)}}function Ao(n={}){let e=n.color??At.blue,t=n.size??1,i=new me,s=new me;i.add(s);let r=n.material??Ne(e,{rough:.26,coat:.9}),o=.36,a=.27,l=.11,c=.17,h=ir(o,a,l),u=qn(h,c,r,{bevel:.05,seg:10,curve:40,smooth:!0}),f=a/2+.05+5e-4;u.position.y=f,s.add(u);let d=new Rn;d.moveTo(-.03,.115),d.quadraticCurveTo(-.052,.04,-.138,.012),d.quadraticCurveTo(-.162,.004,-.156,.026),d.quadraticCurveTo(-.13,.062,-.128,.115),d.lineTo(-.03,.115);let p=qn(d,c*.72,r,{bevel:.026,seg:8,curve:28,smooth:!0});p.geometry.computeBoundingBox(),p.position.y=5e-4-p.geometry.boundingBox.min.y,s.add(p);let y=n.dotMaterial??Ne(16513266,{rough:.3,coat:.6}),m=[-1,0,1].map(g=>{let x=Wn(.03,y,24);return x.position.set(g*.085,f,c/2+.012),x.scale.set(1,1,.6),x.userData.inlay=!0,s.add(x),x.userData.y0=x.position.y,x});return i.scale.setScalar(t),{root:i,body:s,dots:m,shell:u,tail:p,H:f+a/2,talk(g,x=1){m.forEach((b,M)=>{let _=Math.max(0,Math.sin(g*9-M*.9));b.position.y=b.userData.y0+.028*_*x,b.scale.set(1,1+.25*_*x,.6)})}}}function Nc(n,e,t,i={}){let s=sn(Math.round(256*n/Math.max(n,e))*2,Math.round(256*e/Math.max(n,e))*2,t),r=new bt({map:s,roughness:.65}),o=gn(i.edge??15986146,{rough:.7}),a=i.t??.012,l=Math.min(Math.min(n,e)*.08,a/2)*.999,c=Ke(n,e,a,l,o,2),h=new we(new Ut(Math.min(n*.96,n-2*l),Math.min(e*.96,e-2*l)),r);h.position.z=a/2+3e-4,h.userData.noAO=!0,h.userData.decal=!0;let u=new me;return u.add(c,h),{g:u,tex:s,face:h,card:c}}var ap=null;function Uc(n=.25){let e=new me,t=new me;e.add(t),ap||(ap=sn(256,256,(f,d)=>{let p=f.createRadialGradient(d/2,d/2,0,d/2,d/2,d/2);p.addColorStop(0,"#060504"),p.addColorStop(.62,"#0f0d0b"),p.addColorStop(.9,"#2b251e"),p.addColorStop(1,"#3b342b"),f.fillStyle=p,f.fillRect(0,0,d,d)}));let i=new we(new pn(n*1.02,72),new bt({map:ap,roughness:1,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-2}));i.rotation.x=-Math.PI/2,i.position.y=.002,i.receiveShadow=!0,i.userData.decal=!0,t.add(i);let s=n*1.048,r=ni(s,Math.max(.006,n*.036),Ne(At.charcoal,{rough:.45}));r.rotation.x=Math.PI/2,r.position.y=.004,r.userData.pit=!0,t.add(r);let o=Ne(At.charcoal,{rough:.38,coat:.5}),a=n*.985,l=Math.asin(Math.min(1,.12/a)),c=new Rn;c.absarc(0,0,a,Math.PI/2,Math.PI*1.5,!1),c.lineTo(0,a);let h=[-1,1].map(f=>{let d=new me;d.position.set(f*s,.012,0),e.add(d);let p=qn(c,.018,o,{bevel:.005,seg:2,curve:40,inset:!0});return p.rotation.x=-Math.PI/2,p.position.x=-f*(s-.004),f>0&&(p.rotation.z=Math.PI),p.castShadow=!0,p.receiveShadow=!0,p.userData.pit=!0,d.add(p),{pivot:d,side:f}});e.visible=!1;function u(f,d){let p=Math.max(1e-4,f),y=d??Math.min(1,Math.max(0,(f-.55)/.4));t.scale.set(p,1,p),e.visible=f>.002;for(let m of h)m.pivot.scale.setScalar(p),m.pivot.position.x=m.side*s*p,m.pivot.rotation.z=m.side*l*y,m.pivot.visible=y<.985}return{g:e,set:u}}var WS={LOOP:12,targetY:.56,stillAt:7.4,tall:2.7},br=Cn,Fa=Math.PI*2,yt={wake:[1.15,1.75],shake:1.95,type:[2.45,4.35],lean:[4.55,4.82],enter:4.86,launch:[5.02,5.95],burst:6.45,look:[5.1,5.7],happy:[6.62,7.1],fade:[9.3,10.6],home:[9.7,10.8],close:[10.1,11.4]},Oa=new w(.04,br+1.42,-.02),qS=nr([[0,.34],[yt.wake[0],.3,"io2"],[yt.wake[1],1.86,"outBack"],[yt.lean[0],1.86],[yt.lean[1],1.78,"io2"],[yt.enter+.08,1.9,"out2"],[yt.look[0],1.9],[yt.look[1],2.12,"io3"],[yt.close[0],2.12],[yt.close[1],.34,"io3"],[12,.34]]),lp=[];{let n=11,e=yt.type[0],t=()=>(n=n*16807%2147483647)/2147483647;for(;e<yt.type[1];)lp.push([e,Math.floor(t()*44)%44]),e+=.075+t()*.07+(t()<.12?.16:0)}var XS=2*11+10;function YS(n,e,t,i){n.fillStyle="#f6f1e6",n.fillRect(0,0,e,t),n.fillStyle="#e6dfd1",n.fillRect(0,0,e,34),["#c9c2b5","#c9c2b5","#c9c2b5"].forEach((c,h)=>{n.fillStyle=c,n.beginPath(),n.arc(22+h*20,17,6,0,Fa),n.fill()});let s=(c,h,u,f,d)=>{n.beginPath(),n.moveTo(c+d,h),n.arcTo(c+u,h,c+u,h+f,d),n.arcTo(c+u,h+f,c,h+f,d),n.arcTo(c,h+f,c,h,d),n.arcTo(c,h,c+u,h,d),n.closePath()};if(i.sent>0){let c=Mt(t-92,70,Re.out3(i.sent));if(n.fillStyle="#2f6fe8",s(e-330,c,290,58,22),n.fill(),n.fillStyle="rgba(255,255,255,0.9)",[[e-306,120],[e-176,70],[e-96,30]].forEach(([h,u])=>{s(h,c+22,u,14,7),n.fill()}),i.reply>0){n.save(),n.globalAlpha=i.reply,n.fillStyle="#fedb2b",n.strokeStyle="#171512",n.lineWidth=3;let h=64,u=c+112,f=22,d=7;n.beginPath();for(let p=0;p<=8;p++){let y=p/8*Fa-Math.PI/2,m=p%2?d:f;n.lineTo(h+Math.cos(y)*m,u+Math.sin(y)*m)}n.closePath(),n.fill(),n.stroke(),n.fillStyle="#d9d1c2",[0,1,2].forEach(p=>{n.beginPath(),n.arc(112+p*26,u,8+3*Math.max(0,Math.sin(i.time*7-p)),0,Fa),n.fill()}),n.restore()}}n.fillStyle="#ffffff",s(28,t-92,e-56,62,26),n.fill(),n.strokeStyle="#d4ccbd",n.lineWidth=3,s(28,t-92,e-56,62,26),n.stroke();let r=[70,38,96,54,82,44,66],o=56,a=i.sent>0?0:i.typed,l=a*470;n.fillStyle="#4b463f";for(let c of r){if(l<=0)break;let h=Math.min(c,l);s(o,t-70,h,18,9),n.fill(),o+=c+14,l-=c+14}i.cursor&&(n.fillStyle="#171512",n.fillRect(Math.min(o,e-120)+(a>0?-8:0),t-76,4,30)),n.fillStyle=a>.95&&i.sent===0?"#171512":"#cfc7b8",n.beginPath(),n.arc(e-64,t-61,20,0,Fa),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(e-64,t-52),n.lineTo(e-64,t-70),n.moveTo(e-72,t-63),n.lineTo(e-64,t-71),n.lineTo(e-56,t-63),n.stroke()}function $S(){let n=new me;n.add(Vn());let e=Dc(),t=-.2,i=.14,s=.3,r=1.72;e.root.position.set(t,br,i),e.root.rotation.y=s,e.root.scale.setScalar(r),n.add(e.root);let o=e.screenCanvas.getContext("2d"),a="",l=new me;l.position.set(.96,br,.5),l.rotation.y=-.5,l.scale.setScalar(1.45),n.add(l);let c=Ne(At.blue,{rough:.28,coat:.8});l.add(J1(c));let h=$1(l,[0,.19,0],{period:3.4,n:10,height:.3,size:.075,alpha:.5}),u=Lc(.8),f=new we(wd(),u);f.castShadow=!1,f.userData.noAO=!0,n.add(f);let d=mi(16765498,.7,0);n.add(d);let p=72,y=new fo(K1(),Lc(1.1),p);y.castShadow=!1,y.userData.noAO=!0,n.add(y);let m=[],g=[],x=[],b=[];for(let F=0;F<p;F++){let te=1-F/(p-1)*1.25,re=Math.sqrt(Math.max(0,1-te*te)),Ee=F*2.39996;m.push(new w(Math.cos(Ee)*re,te*.75+.1,Math.sin(Ee)*re).normalize()),g.push(.6+F*37%11/11*.65),x.push(.22+F*53%7/7*.26),b.push(F*1.7%Fa)}let M=new Lt,_=new Wt,S=new w,v=new w,E=new On,C=_d(e.base,.5),R={hx:e.W/2*r*1.14+.045,hz:e.D/2*r*1.14+.03,yaw:s},L={x:.96,z:.5,r:.17},k=Ui(n,[{t:yt.enter+.3,pos:[t,br,i],n:12,spread:.16,size:.045,dur:.6,rise:.05,foot:R,avoid:[L]},{t:yt.happy[0]+.24,pos:[t,br,i],n:10,spread:.14,size:.04,dur:.55,rise:.05,foot:R,avoid:[L]}]),V=gi(n,[{t:yt.launch[0]+.05,pos:[t,br+.6,i-.14],n:8,spread:.3,color:16769674,size:.09},{t:yt.burst,pos:[Oa.x,Oa.y,Oa.z],n:16,spread:.75,color:16773296,size:.14,dur:1}]),D=new w,W=new w,$=new Wt,Y=.112;function he(F,te){let re=1-je(yt.wake[0]-.2,yt.wake[0],F)+je(yt.close[1]-.3,yt.close[1]+.3,F),Ee=Math.sin(te*2.2)*.5+.5,Ge=1-.025*Ee*re,oe=0,Oe=0,Q=Tt(F,yt.wake[0]-.18,.36);Ge-=.07*Q;let ue=0;for(let[be]of lp)ue=Math.max(ue,Tt(F,be,.12));Ge-=.012*ue,Oe+=.07*je(yt.lean[0],yt.lean[1],F)*(1-je(yt.enter-.04,yt.enter+.04,F));let I=Qt(F,yt.enter+.02,.32,.07,{crouch:.12,stretch:.1}),ve=Qt(F,yt.happy[0],.26,.06),qe=Qt(F,yt.happy[0]+.3,.24,.045);oe+=I.y+ve.y+qe.y,Ge*=I.sq*ve.sq*qe.sq,Ge-=.035*Tt(F,yt.close[1]-.25,.5),e.root.position.y=br+oe,e.baseG.scale.set(1/Math.sqrt(Ge),Ge,1/Math.sqrt(Ge)),e.root.rotation.x=-Oe,e.root.rotation.z=.06*Zt(F,yt.wake[1],3.2,4)+.03*Math.sin(Math.PI*Ce((F-yt.shake)/.4))*Math.sin(F*40),e.root.rotation.y=s+.05*Zt(F,yt.shake,4,5),vd(e.root,e.base,C,0,br+oe),e.setLid(qS(F)+.025*Ee*re+.06*Zt(F,yt.wake[1],3.6,5)-.04*Tt(F,yt.enter,.2)),e.keys.forEach((be,fe)=>{let G=0;for(let[ke,U]of lp)U===fe&&(G=Math.max(G,Tt(F,ke,.11)));fe===XS&&(G=Math.max(G,je(yt.enter-.06,yt.enter,F)*(1-je(yt.enter+.18,yt.enter+.3,F))*1.5));let Se=1-.45*Math.min(1,G);be.scale.y=Se,be.position.y=be.userData.y0-(1-Se)*.0085}),e.led.material.emissiveIntensity=re>.5?1.2+1.6*Ee:0;let Pe=je(yt.wake[0]+.25,yt.wake[1],F)*(1-je(yt.close[0]+.4,yt.close[1]-.2,F)),Xe=F>yt.wake[0]+.25&&F<yt.wake[0]+.5?.6+.4*Math.sin(F*90):1;e.screenMat.emissiveIntensity=1.15*Pe*Xe;let Fe={typed:Ce((F-yt.type[0])/(yt.type[1]-yt.type[0])),sent:Ce((F-yt.enter)/.45),reply:je(yt.burst-.2,yt.burst+.3,F),cursor:F<yt.enter&&Math.floor(te*2.4)%2===0,time:te},O=`${Fe.typed.toFixed(2)}|${Fe.sent.toFixed(2)}|${Fe.reply.toFixed(2)}|${Fe.cursor}|${Fe.reply>0?Math.floor(te*12):0}`;O!==a&&Pe>.001&&(YS(o,e.screenCanvas.width,e.screenCanvas.height,Fe),e.screenTex.needsUpdate=!0,a=O),e.root.updateMatrixWorld(!0),D.copy(e.screenCentre),e.lid.localToWorld(D),n.worldToLocal(D),e.lid.getWorldQuaternion($),W.set(0,0,1).applyQuaternion($);let Z=Ce((F-yt.launch[0])/(yt.launch[1]-yt.launch[0])),J=0;if(F>=yt.launch[0]&&F<yt.home[1]){let be=Re.io3(Z);J=Re.outBack(Ce(Z*2.2));let fe=W.clone().multiplyScalar(Y*1.7*Math.max(J,0)+.012),G=D.clone().add(fe),Se=G.clone().lerp(Oa,.5);Se.x+=.32,Se.y+=.25;let ke=G.clone().lerp(Se,be),U=Se.clone().lerp(Oa,be);f.position.lerpVectors(ke,U,be),J*=1-.25*Tt(F,yt.burst-.3,.3)+.35*Tt(F,yt.burst,.35),f.position.y+=.03*Math.sin(te*2)*je(yt.launch[1],yt.launch[1]+.4,F);let ht=Re.io3(Ce((F-yt.home[0])/(yt.home[1]-yt.home[0])));ht>0&&(f.position.lerp(D,ht),J*=1-ht)}f.visible=J>.001,f.scale.setScalar(Math.max(1e-4,J*1.7)),f.rotation.set(.2*Math.sin(te*1.3),te*1.6+Z*Fa,.15*Math.sin(te*1.7)),d.position.copy(f.position),d.material.opacity=.5*Math.min(1,J)*(.8+.2*Math.sin(te*5)),d.scale.setScalar(.75+.45*Tt(F,yt.burst,.5));let Ae=0;for(let be=0;be<p;be++){let fe=yt.burst+be%9*.02,G=(F-fe)/3.6,Se=0;if(G>0&&G<1.6){let ke=Re.out3(Ce(G*1.6)),U=1-je(yt.fade[0]+be%7*.08,yt.fade[1],F);v.copy(m[be]).multiplyScalar(g[be]*ke).add(Oa),v.y+=.12*G+.02*Math.sin(te*1.6+b[be]),Se=x[be]*Re.outBack(Ce(G*5))*U*(.8+.2*Math.sin(te*6+b[be]))}if(Se<=.002){M.makeScale(0,0,0),y.setMatrixAt(be,M);continue}E.set(.3*Math.sin(b[be]),te*(1.2+be%5*.2)+b[be],0),_.setFromEuler(E),S.setScalar(Se),M.compose(v,_,S),y.setMatrixAt(be,M),Ae++}y.instanceMatrix.needsUpdate=!0,y.visible=Ae>0,h(te,1),k(F),V(F);let de=Math.min(1,J)*(f.visible?1:0);return[{pos:f.position.clone(),color:16764746,intensity:.22*de+.25*Tt(F,yt.burst,.8),distance:2.2},{pos:new w(t,br+.6,i+.5),color:16773590,intensity:.09*Pe,distance:1.4}]}return{group:n,update:he}}var pp={};Ts(pp,{build:()=>cE,meta:()=>tx});var tx={LOOP:13,targetY:.52,stillAt:10,tall:1.43},ZS=new ut(10469631),JS=new ut(2761240),xi=Cn,gs=Math.PI*2,nt={bow:[1.46,1.72],slide:[1.6,1.86],unbow:[1.86,2.16],wind:[3.56,3.82],fling:[3.82,3.92],release:3.89,fly:[3.89,4.42],suck:[4.42,4.82],lids:[4.62,4.88],rise:[4.92,5.1,5.28],gather:[5.78,6.06,5.92],tags:[6.5,6.66,6.82],tagFly:.55,scan:[7.34,7.86],best:7.92,bump:8.9,tick:8.98,cheer:9.1,bars:[9.4,9.55,9.7,9.85],tagsOut:[10.85,11.25],back:[11,11.14,11.28],sink:.5,lidsShut:[11.95,12.2],barsDown:[11.35,11.95],newSheet:[12.18,12.5]},Ba=1.25,ka=[.5,.38,.26].map(n=>n*Ba),Ro=.15*Ba,Rd=.21*Ba,hp=.036*Ba,KS=0,fp=.19*Ba,Oc=.034*Ba;function QS(n,e,t,i,s,r){let o=ir(n,e,s);return o.holes.push(Ic(n-2*i,e-2*i,Math.max(.006,s-i*.75))),qn(o,t,r,{bevel:.011,seg:6,curve:24,smooth:!0,inset:!0})}function jS(){let n=new me,e=new me;n.add(e);let t=Ne(At.yellow,{rough:.27,coat:.8}),i=gn(16578540,{rough:.5}),s=[],r=e,o=0;for(let a=0;a<3;a++){let l=ka[a],c=fp-l/2,h=new me;h.userData.base=new w(c-o,a===0?0:Ro+KS,0),h.userData.half=l/2,h.position.copy(h.userData.base),r.add(h);let u=QS(l,Ro,Rd,hp,Oc,t);u.position.y=Ro/2,h.add(u);let f=Ke(l-2*hp+.006,Ro-2*hp+.006,Rd-.055,.012,i,3);f.position.y=Ro/2,h.add(f),s.push(h),r=h,o=c}return{root:n,body:e,levels:s}}function Q1(n,e,t,i,s=1,r=1){let o=(i<0?1:-1)*(t-Oc)*s,a=Oc*r,l=Math.cos(i),c=Math.sin(i);n.position.set(e.x+o-(o*l-a*c),e.y+a-(o*c+a*l),e.z),n.rotation.z=i}var Gr={home:[-.5,.86],a:[-.6,.62],tray:[-.54,.38],b:[-.4,.2],toss:[-.46,.02],tap:[-.42,.12],c:[-.47,.44]},dp=[[.36,.42,"home","a",.16],[.98,.42,"a","tray",.15],[2.42,.46,"tray","b",.19],[3.04,.46,"b","toss",.19],[8.1,.34,"toss","tap",.05],[8.62,.58,"tap","tap",.19,{stretch:.22,crouch:.3}],[10.05,.62,"tap","tap",.17],[11.7,.46,"tap","c",.18],[12.32,.46,"c","home",.16]],nx=nr([[0,2.36],[.3,2.36],[.95,2.3,"io2"],[1.3,2.3],[1.46,2.7,"io2"],[2.12,2.7],[2.4,.92,"io3"],[3,.92],[3.06,.79,"io2"],[3.3,.79],[3.46,.9,"io2"],[7.98,.9],[8.1,.62,"io2"],[10.02,.62],[10.67,.62+gs,"io3"],[11.72,.62+gs],[12.02,3.72+gs,"io3"],[12.26,3.72+gs],[12.34,3.46+gs,"io2"],[12.8,3.46+gs],[13,2.36+gs,"io3"]]),eE=nr([[0,0],[nt.bow[0],0],[nt.bow[1],.36,"out2"],[nt.unbow[0],.36],[nt.unbow[1],-.08,"io2"],[2.32,0,"io2"],[nt.wind[0],0],[nt.wind[1],-.36,"io2"],[nt.fling[1],.42,"out2"],[4.25,-.06,"io2"],[4.5,0,"io2"],[13,0]]),tE=nr([[0,0],[1.4,0],[1.56,.42,"io2"],[2.04,.42],[2.28,0,"io2"],[4.3,0],[4.5,-.12,"io2"],[4.95,-.12],[5.15,.05,"io2"],[7.85,.05],[8,-.1,"io2"],[8.55,-.1],[8.7,0,"io2"],[13,0]]);function Ad(n){let e=Gr.home,t=0,i=1,s=0,r=null;for(let u of dp){let[f,d,p,y]=u;if(n>=f+d){e=Gr[y];continue}if(n>=f){let m=(n-f)/d;e=[Mt(Gr[p][0],Gr[y][0],m),Mt(Gr[p][1],Gr[y][1],m)],r=u}break}let o=0,a=0,l=0,c=0;for(let u of dp){let f=u[5]||{},d=Qt(n,u[0],u[1],u[4],f);d.u>=0&&(t=d.y);let p=d.sq-1;p>o&&(o=p),p<a&&(a=p);let y=f.ant??.18,m=f.settle??.5;if(u[2]!==u[3]&&n>=u[0]-y&&n<=u[0]+u[1]+m){let g=-.07*(f.crouch??.22)/.22,x;if(n<u[0])x=-.07*(1-d.sq)/.22;else if(d.u>=0)x=Mt(g,.16*Math.cos(Math.PI*d.u),je(0,.15,d.u));else{let b=n-u[0]-u[1];x=-.16*Math.exp(-b*7)*Math.cos(b*16)}x>l&&(l=x),x<c&&(c=x)}}i=1+o+a,s=l+c;let h=1-je(12.8,13,n);return i=1+(i-1)*h,s*=h,i*=1+.014*Math.sin(n*gs*6/13),{x:e[0],z:e[1],y:t,sq:i,lean:s+eE(n),yaw:nx(n),head:tE(n)}}function up(n,e,t){e.root.position.set(n.x,xi+n.y,n.z),e.root.rotation.y=n.yaw;let i=1/Math.sqrt(n.sq);e.body.scale.set(i,n.sq,i);let s=-n.lean*.42,o=(fp-ka[0]/2+(s<0?1:-1)*(ka[0]/2-Oc))*i,a=Oc*n.sq,l=Math.cos(s),c=Math.sin(s);e.body.position.set(o-(o*l-a*c),a-(o*c+a*l),0),e.body.rotation.z=s;let h=j1(t-.05),u=j1(t-.1),d=.05*(Zt(t,.78,3.2,6)+Zt(t,1.4,3.2,6)+Zt(t,2.88,3.2,6)+Zt(t,3.5,3.2,6)+Zt(t,3.92,2.6,4)+Zt(t,9.2,3,5)+Zt(t,10.67,3,5)+Zt(t,12.16,3.2,6)+Zt(t,12.78,3.2,6))*(1-je(12.8,13,t)),p=e.levels[1],y=e.levels[2];Q1(p,p.userData.base,p.userData.half,-(h*.25+d*.6)),Q1(y,y.userData.base,y.userData.half,-(u*.3+n.head+d))}function j1(n){return Ad(Math.max(0,n)).lean}function nE(){return sn(300,400,(n,e,t)=>{n.fillStyle="#fdfbf6",n.fillRect(0,0,e,t),n.fillStyle="#2f6fe8",n.fillRect(0,0,e,54),n.fillStyle="#ffffff",n.fillRect(22,18,120,16),n.strokeStyle="#d6cfc3",n.lineWidth=3;for(let i=0;i<9;i++){let s=76+i*34;n.beginPath(),n.moveTo(16,s),n.lineTo(e-16,s),n.stroke()}for(let i=0;i<4;i++){let s=16+i*89;n.beginPath(),n.moveTo(s,76),n.lineTo(s,76+8*34),n.stroke()}n.fillStyle="#cfe0ff",n.fillRect(18,78,87,30),n.fillStyle="#fff1a8",n.fillRect(196,180,86,30),n.fillStyle="#8f8a83";for(let i=1;i<8;i++)n.fillRect(28,88+i*34,40+i*23%30,8),n.fillRect(118,88+i*34,50,8)})}function ex(n){let e=new Ut(.3,.4,10,10),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),l=t.getY(o);t.setZ(o,.009*Math.pow(a/.15,2)+.007*Math.pow(l/.2,2))}e.computeVertexNormals();let i=new bt({map:n,roughness:.75,side:vn}),s=new we(e,i);s.castShadow=!0,s.receiveShadow=!0;let r=new me;return s.rotation.x=-Math.PI/2,r.add(s),r}function iE(){let n=new me,e=Ne(At.blue,{rough:.33}),t=Ke(.44,.03,.54,.012,e,3);t.position.y=.015,n.add(t);let i=ir(.44,.54,.05);i.holes.push(Ic(.38,.48,.03));let s=qn(i,.06,e,{bevel:.008,seg:5,curve:24,smooth:!0});return s.rotation.x=-Math.PI/2,s.position.y=.03+.03-.008,n.add(s),n}function sE(){let n=new me,e=Ke(.66,.15,.03,.012,gn(16513006,{rough:.55}),3);n.add(e);let t=new Xl().load("./assets/rfq-logo.png");t.colorSpace=an,t.anisotropy=8;let i=new we(new Ut(.6,.11),new bt({map:t,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-1}));return i.position.z=.0155,i.userData.noAO=!0,n.add(i),n}function rE(){return new dn({uniforms:{uTime:{value:0},uBoost:{value:0}},transparent:!0,depthWrite:!1,blending:Li,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform float uTime, uBoost; varying vec2 vUv;
      void main(){
        vec2 p = vUv * 2.0 - 1.0; float r = length(p); if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float sp = sin(a * 3.0 + r * 11.0 - uTime * (2.4 + uBoost * 7.0));
        float sp2 = sin(a * 5.0 - r * 7.0 + uTime * 1.3);
        float arms = pow(smoothstep(0.1, 1.0, sp * 0.5 + 0.5), 1.6) * (0.6 + 0.4 * sp2);
        vec3 deep = vec3(0.004, 0.014, 0.13), mid = vec3(0.02, 0.13, 1.0), hi = vec3(0.6, 0.75, 1.0);
        vec3 col = mix(deep, mid, arms * (1.0 - r * 0.45));
        float core = exp(-r * r * 7.0);
        col += hi * core * (0.35 + 0.8 * uBoost);
        col += hi * 0.35 * smoothstep(0.86, 1.0, r);
        float alpha = smoothstep(1.0, 0.9, r);
        gl_FragColor = vec4(col * (0.9 + 1.1 * uBoost) * alpha, alpha);
      }`})}function oE(){let n=new me,e=Ne(At.charcoal,{rough:.35}),t=Ke(.74,.11,.36,.045,e,4);t.position.y=.055,n.add(t);let i=Ke(.8,.025,.42,.012,Ne(4868945,{rough:.5}),3);i.position.y=.0125,n.add(i);let s=new me,r=.11+.46;s.position.y=r,n.add(s);let o=ni(.4,.064,e);s.add(o);let a=ni(.336,.017,Ne(At.yellow,{rough:.25}));a.position.z=.02,s.add(a);for(let d=0;d<10;d++){let p=d/10*gs,y=Wn(.016,ci(14146271,{rough:.25}),16);y.position.set(Math.cos(p)*.4,Math.sin(p)*.4,.058),s.add(y)}let l=rE(),c=new we(new pn(.33,96),l);c.position.z=.004,c.renderOrder=5,c.userData.noAO=!0,c.userData.glowFx=!0,s.add(c);let h=new we(new pn(.335,64),new bt({color:461596,roughness:1,side:vn}));h.position.z=-.012,s.add(h);let u=mi(3107839,1.1,.1);u.position.z=-.02,s.add(u);let f=sE();return f.position.set(0,.025+.075,.196),n.add(f),{g:n,ringG:s,vmat:l,halo:u,RC:r}}function aE(n){let e=new me,t=[new Hn(new w(0,1,0),-xi)],i=d=>(d.clippingPlanes=t,d.clipShadows=!0,d),s=i(Ne(16249318,{rough:.5,coat:.25,unique:!0})),r=i(Ne(n,{rough:.32,unique:!0})),o=i(Ne(At.charcoal,{rough:.4,unique:!0})),a=i(new bt({color:10469631,roughness:.2,emissive:16762938,emissiveIntensity:0})),l=Ke(.32,.2,.26,.03,s,4);l.position.y=.1,e.add(l);let c=Ke(.35,.025,.29,.01,o,3);c.position.y=.0125,e.add(c);for(let d=0;d<3;d++){let p=new Rn;p.moveTo(0,0),p.lineTo(.106,0),p.lineTo(.106,.075),p.lineTo(0,0);let y=qn(p,.27,r,{bevel:.006,seg:2});y.position.set(-.16+d*.106,.198,0),e.add(y);let m=Ke(.006,.05,.22,.0025,a,1);m.position.set(-.16+d*.106+.106+.006+.003-5e-4,.198+.042,0),e.add(m)}let h=St(.03,.034,.17,r,24);h.position.set(.1,.3,-.07),e.add(h);let u=St(.039,.039,.022,o,24);u.position.set(.1,.385,-.07),e.add(u);let f=Ke(.075,.11,.02,.012,o,3);f.position.set(-.075,.055,.128),e.add(f);for(let d of[.035,.105]){let p=Ke(.05,.05,.016,.008,a,2);p.position.set(d,.12,.128),e.add(p)}return{g:e,winM:a,chimTop:[.1,.4,-.07]}}function lE(n){let e=new me,t=new Rn;t.moveTo(-.11,0),t.lineTo(-.055,.062),t.lineTo(.095,.062),t.quadraticCurveTo(.11,.062,.11,.047),t.lineTo(.11,-.047),t.quadraticCurveTo(.11,-.062,.095,-.062),t.lineTo(-.055,-.062),t.lineTo(-.11,0);let i=new vr;i.absarc(-.068,0,.012,0,gs,!0),t.holes.push(i);let s=new jt({color:16644332,roughness:.55,clearcoat:.2,emissive:16765770,emissiveIntensity:0}),r=qn(t,.014,s,{bevel:.004,seg:2,curve:12});e.add(r);let o=Ke(.045,.118,.018,.006,Ne(n,{rough:.35}),2);o.position.x=.083,e.add(o);for(let[u,f]of[[.024,.07],[0,.05],[-.024,.06]]){let d=Ke(f,.011,.02,.004,gn(9275263),1);d.position.set(-.003+(f-.07)/2,u,0),e.add(d)}let a=ni(.026,.0035,gn(At.charcoal),gs);a.position.set(-.068-.022,0,0),a.rotation.y=Math.PI/2,e.add(a);let l=new me;l.position.set(.03,.035,.022),e.add(l);let c=St(.042,.042,.014,Ne(At.blue,{rough:.28}),32);c.rotation.x=Math.PI/2,l.add(c);let h=Ua([[-.018,0,.009],[-.004,-.014,.009],[.021,.016,.009]],.0058,Ne(16777215,{rough:.3}),{seg:24,radial:8});return l.add(h),l.scale.setScalar(1e-4),{g:e,paperM:s,badge:l}}function cE(){let n=new me;n.add(Vn());let e=iE();e.position.set(-1.16,xi,.33),e.rotation.y=.38,n.add(e);let t=nE(),i=[0,1].map(O=>{let Z=ex(t);return Z.position.set(0,.0305+O*8e-4,0),Z.rotation.y=(O-.5)*.07,e.add(Z),Z}),s=ex(t);n.add(s);let r=yd(n,e,new w(0,.0305+2*8e-4,0)),o=oE();o.g.position.set(-.04,xi,-.52),n.add(o.g);let a=new w(-.04,xi+o.RC,-.52+.01),l=[At.blue,At.red,7172216],c=[[.64,.7],[1.12,.16],[.84,-.54]],h=[[.4,.4],[.76,.03],[.65,-.465]],u=[-.55,-.85,-1.05],f=(O,Z)=>{let J=nt.lids[0]+Z*.12,Ae=nt.back[Z]+.1,de=Be=>Re.outBack(Ce((O-Be)/.2)),be=(Be,et)=>Re.inBack(Ce((O-Be)/et)),fe=(Be,et)=>Re.outBack(Ce((O-Be)/et)),G=(Be,et)=>Re.in3(Ce((O-Be)/et)),Se=nt.gather[Z]+.02,ke=nt.back[Z]+1.02,U=Math.max(de(J)*(1-be(Se+.16,.2)),de(Ae)*(1-be(ke+.32,.24))),ht=Math.max(fe(J+.1,.24)*(1-G(Se,.16)),fe(Ae+.04,.2)*(1-G(ke,.2)));return{s:U,o:ht,c1:Se,c2:ke}},d=.305,p=c.map(([O,Z],J)=>{let Ae=Uc(d);return Ae.g.position.set(O,xi,Z),Ae.g.rotation.y=u[J],n.add(Ae.g),Ae}),y=1.18,m=l.map(O=>{let Z=aE(O);return n.add(Z.g),Z}),g=m.map(O=>Y1(O.g,O.chimTop,{period:3.4,n:9,height:.3,size:.036,wiggle:.75,drift:.05})),x=[[-.36,.8,-.04],[.02,.84,-.12],[.38,.8,-.16]],b=l.map(O=>{let Z=lE(O);return n.add(Z.g),Z}),M=mi(16766554,.55,0);n.add(M);let _=new me;_.position.set(-.98,xi,-.7),_.rotation.y=.35,n.add(_);let S=Ke(.62,.03,.2,.012,Ne(15327958,{rough:.5}),3);S.position.y=.015,_.add(S);let E=[.16,.26,.38,.52].map((O,Z)=>{let J=Ke(.1,O,.11,.03,Ne(At.blue,{rough:.3}),4);return J.geometry.translate(0,O/2,0),J.position.set(-.225+Z*.15,.03,0),_.add(J),J}),C=jS();n.add(C.root);let R=d*1.048+d*.036,L={tray:{x:-1.16,z:.33,hx:.23,hz:.28,yaw:.38},portal:{x:-.04,z:-.52,hx:.4,hz:.21,yaw:0},bars:{x:-.98,z:-.7,hx:.31,hz:.1,yaw:.35},hatch:c.map(([O,Z])=>({x:O,z:Z,r:R})),spot:h.map(([O,Z])=>({x:O,z:Z,r:.27}))},k=1.12,V=O=>({ox:(fp-ka[0]/2)*k,oz:0,hx:ka[0]/2*k+.004,hz:Rd/2*k+.004,yaw:O}),D=O=>({hx:.175*y*1.2,hz:.145*y*1.2,yaw:u[O]}),W=Ui(n,[...dp.map(O=>({t:O[0]+O[1],pos:[Gr[O[3]][0],xi,Gr[O[3]][1]],n:7,spread:.16,size:.036,dur:.6,rise:.05,foot:V(nx(O[0]+O[1])),avoid:[L.tray,L.portal,L.bars]})),...c.map(([O,Z],J)=>({t:nt.rise[J]+.12,pos:[O,xi,Z],n:9,spread:.22,size:.045,dur:.75,foot:{r:R},avoid:L.hatch.filter((Ae,de)=>de!==J)})),...h.map(([O,Z],J)=>({t:nt.gather[J]+.42,pos:[O,xi,Z],n:7,spread:.18,size:.036,dur:.6,rise:.05,foot:D(J),avoid:[...L.spot.filter((Ae,de)=>de!==J),...L.hatch,L.portal]})),...c.map(([O,Z],J)=>({t:f(0,J).c2+.2,pos:[O,xi,Z],n:6,spread:.2,size:.032,dur:.5,rise:.04,foot:{r:R},avoid:L.hatch.filter((Ae,de)=>de!==J)}))],{loop:tx.LOOP}),$=gi(n,[{t:nt.suck[1]-.05,pos:[a.x,a.y,a.z+.05],n:12,spread:.45,color:12375295,size:.1},{t:nt.tick,pos:[x[0][0],xi+x[0][1]+.08,x[0][2]+.05],n:10,spread:.3,color:16769674,size:.09},{t:nt.tagsOut[0]+.25,pos:[x[1][0],xi+x[1][1],x[1][2]],n:10,spread:.4,color:16772784,size:.08}]),Y=new w,he=new Wt,F=new w,te=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([O,Z])=>new w(O*ka[2]/2,Ro,Z*Rd/2)),re=()=>{let O=-1/0,Z=0,J=0;for(let Ae of te)yd(n,C.levels[2],Y.copy(Ae)),O=Math.max(O,Y.y),Z+=Y.x/4,J+=Y.z/4;return{y:O,cx:Z,cz:J}},Ee=new w,Ge=new Wt,oe=(O,Z,J)=>{up(Ad(O),C,O);let Ae=C.levels[2];yd(n,Ae,Z.set(0,Ro-.0015,0)),I1(n,Ae,J)},Oe=new w,Q=new Wt;oe(nt.release,Oe,Q);let ue=.1,I=.5,ve=new w(a.x+ue,a.y,a.z+.2),qe=new Wt().setFromEuler(new On(Math.PI/2-.2,0,0)),Pe=new Wt,Xe=new w(0,0,1);function Fe(O,Z){let J=Math.exp(-Math.max(0,O-nt.suck[1])*3.5)*je(nt.suck[0],nt.suck[1],O)+.35*Tt(O,nt.scan[0],nt.scan[1]-nt.scan[0])+.6*Tt(O,nt.tagsOut[0],.6);o.vmat.uniforms.uTime.value=Z,o.vmat.uniforms.uBoost.value=J,o.halo.material.opacity=.08+.2*J;let Ae=Zt(O,nt.suck[1]-.04,2.5,4);o.g.scale.set(1+.012*Ae,1-.024*Ae,1+.012*Ae),up(Ad(O),C,O),C.root.updateMatrixWorld(!0);let de=!0;if(O<nt.slide[0]||O>=nt.newSheet[0]){if(s.position.copy(r),s.quaternion.setFromAxisAngle(new w(0,1,0),.38+.05),O>=nt.newSheet[0]){let fe=Ce((O-nt.newSheet[0])/(nt.newSheet[1]-nt.newSheet[0])),G=.4*(1-fe)*Math.sin(fe*9);s.rotation.z=G,s.position.y+=.35*(1-Re.out3(fe))+.16*Math.abs(Math.sin(G))}}else if(O<nt.release)if(oe(O,Ee,Ge),up(Ad(O),C,O),C.root.updateMatrixWorld(!0),O<nt.slide[1]){let fe=Re.io3(Ce((O-nt.slide[0])/(nt.slide[1]-nt.slide[0]))),G=Ee.y+.3,Se=fe<.5?Mt(r.y,G,Re.out2(fe/.5)):Mt(G,Ee.y,Re.in2((fe-.5)/.5)),ke=Re.io3(Ce((fe-.25)/.75));s.position.set(Mt(r.x,Ee.x,ke),Se,Mt(r.z,Ee.z,ke)),s.quaternion.setFromAxisAngle(new w(0,1,0),.43).slerp(Ge,fe)}else s.position.copy(Ee),s.quaternion.copy(Ge);else if(O<nt.fly[1]){let fe=Ce((O-nt.fly[0])/(nt.fly[1]-nt.fly[0])),G=new w().lerpVectors(Oe,ve,.5);G.y+=.36;let Se=new w().lerpVectors(Oe,G,fe),ke=new w().lerpVectors(G,ve,fe);s.position.lerpVectors(Se,ke,fe),s.quaternion.slerpQuaternions(Q,qe,Re.io2(fe)),s.quaternion.multiply(Pe.setFromAxisAngle(Xe,.7*Math.sin(Math.PI*fe))),s.scale.setScalar(1-(1-I)*fe)}else if(O<nt.suck[1]){let fe=Ce((O-nt.suck[0])/(nt.suck[1]-nt.suck[0])),G=fe*5.5,Se=ue*(1-fe);s.position.set(a.x+Math.cos(G)*Se,a.y+Math.sin(G)*Se,Mt(ve.z,a.z+.004,Re.in2(fe))),s.quaternion.setFromEuler(new On(Math.PI/2-.2,0,G)),s.scale.setScalar(Math.max(.001,I*(1-Re.in2(fe))))}else de=!1;s.visible=de,O<nt.fly[0]?s.scale.setScalar(1):O>=nt.newSheet[0]&&s.scale.setScalar(Math.max(.001,Re.outBack(Ce((O-nt.newSheet[0])/.16)))),m.forEach((fe,G)=>{let Se=f(O,G);p[G].set(Se.s,Se.o);let[ke,U]=c[G],[ht,Be]=h[G],et=Ce((O-nt.rise[G])/.5),_e=Mt(-.5,0,Re.outBack(et)),rt=Qt(O,nt.gather[G],.42,.1,{crouch:.18}),Ze=Qt(O,nt.back[G],.42,.1,{crouch:.18}),$e=ke,P=U;if(O>=nt.gather[G]){let ne=Ce((O-nt.gather[G])/.42);$e=Mt(ke,ht,ne),P=Mt(U,Be,ne)}if(O>=nt.back[G]){let ne=Ce((O-nt.back[G])/.42);$e=Mt(ht,ke,ne),P=Mt(Be,U,ne)}let T=Ce((O-nt.back[G]-.5)/nt.sink);O>nt.back[G]+.5&&(_e=Mt(0,-.5,Re.in3(T)));let X=G===0?Qt(O,nt.cheer,.4,.12):{y:0,sq:1},Te=rt.sq*Ze.sq*X.sq*(et<1?1+.12*Math.sin(Math.PI*et):1);fe.g.position.set($e,xi+_e+rt.y+Ze.y+X.y,P);let z=y/Math.sqrt(Te);fe.g.scale.set(z,y*Te,z),fe.g.rotation.y=u[G]+.12*Zt(O,nt.rise[G]+.5,2,3),fe.g.visible=O>nt.rise[G]-.05&&!(O>nt.back[G]+.5+nt.sink+.02);let le=G===0?je(nt.best,nt.best+.2,O)*(1-je(nt.tagsOut[0],nt.tagsOut[1],O)):0;fe.winM.emissiveIntensity=1.45*le,fe.winM.color.copy(ZS).lerp(JS,le);let xe=je(nt.tags[G]-.4,nt.tags[G]-.1,O)*(1-je(nt.tags[G]+.6,nt.tags[G]+1,O));g[G](Z,fe.g.visible?je(-.3,-.08,_e)*(1-xe):0)});let be=je(nt.best,nt.best+.25,O)*(1-je(nt.tagsOut[0],nt.tagsOut[0]+.3,O));return b.forEach((fe,G)=>{let Se=nt.tags[G],ke=O>Se&&O<nt.tagsOut[1]+.05;if(fe.g.visible=ke,!ke)return;let U=m[G].g,ht=new w(h[G][0],xi+.6,h[G][1]),Be=new w(...x[G]);Be.y+=xi;let et=Ce((O-Se-.18)/nt.tagFly),_e=Re.outBack(Ce((O-Se)/.2)),rt=ht.clone().lerp(Be,.5);rt.y+=.32;let Ze=ht.clone().lerp(rt,et).lerp(rt.clone().lerp(Be,et),et);fe.g.position.copy(et>0?Ze:ht);let $e=.06*Math.sin(Z*2.1+G*1.7),P=1.4*_e*(.9+.1*et),T=$e,X=.012*Math.sin(Z*2.6+G);if(G===0?(P*=1+.22*be,X+=.09*be,T*=1-be):(P*=1-.12*be,T+=.25*be*(G===1?1:-1),X-=.04*be),G===0){let le=Ce((O-nt.bump)/.45);X+=.12*Math.sin(Math.PI*le),fe.g.rotation.set(0,Re.io3(le)*gs,0)}else fe.g.rotation.set(0,0,0);fe.g.position.y+=X,fe.g.rotateZ(T);let Te=Ce((O-nt.tagsOut[0])/(nt.tagsOut[1]-nt.tagsOut[0]));if(Te>0&&(G===0?(fe.g.position.lerp(a,Re.in3(Te)),P*=1-.8*Re.in3(Te)):P*=1-Re.inBack(Te)),Te===0){let le=P*(.066*Math.abs(Math.cos(T))+.114*Math.abs(Math.sin(T))),xe=re();if(Math.hypot(fe.g.position.x-xe.cx,fe.g.position.z-xe.cz)<.22+.114*P){let ne=xe.y+.004-(fe.g.position.y-le);ne>0&&(fe.g.position.y+=ne)}}fe.g.scale.setScalar(Math.max(1e-4,P));let z=Tt(O,nt.scan[0]+G*.16,.3);fe.paperM.emissive.setHex(G===0&&be>.01?16765770:12572415),fe.paperM.emissiveIntensity=G===0?Math.max(.55*be,.45*z):.45*z,G===0&&fe.badge.scale.setScalar(Math.max(1e-4,Re.outBack(Ce((O-nt.tick)/.25))*(1-Te)))}),M.position.copy(b[0].g.position),M.material.opacity=.75*be,E.forEach((fe,G)=>{let Se=Re.outBack(Ce((O-nt.bars[G])/.45)),ke=Re.in3(Ce((O-nt.barsDown[0]-G*.05)/(nt.barsDown[1]-nt.barsDown[0]))),U=Math.max(1e-4,Se*(1-ke));fe.scale.set(1,U,1),fe.visible=U>.002}),W(O),$(O),[{pos:new w(a.x,xi+.22,a.z+.3),color:5213439,intensity:.05+.18*J,distance:1.6},{pos:new w(x[0][0],xi+x[0][1],x[0][2]+.25),color:16764762,intensity:.12*be,distance:1.2}]}return{group:n,update:Fe}}var gp={};Ts(gp,{build:()=>vE,meta:()=>ix});var ix={LOOP:15.5,targetY:.5,stillAt:12.7,tall:1.37},_n=Cn,Sr=Math.PI*2,mp=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},Me={aHop:.55,aTalk:[1.15,2.15],rings:[2.1,2.3,2.5],ringFly:.5,shiver:[2.85,3.3],lidUp:3.32,fixed:3.45,joy:3.85,aSpin:[3.95,4.55],aGlitch:13.55,aSlump:[13.7,14.5],aBack:14.6,bOpen:4,bRise:4.25,bLand:4.85,bTalk:[4.85,5.5],tagOut:5.35,tagFly:[5.55,6.05],bTalk2:[6.75,7.25],flip:[7.25,7.75],crtHops:[7.8,8.2,8.6],binOpen:8.55,crtJump:9.15,binShut:9.78,bSink:13.3,crtBack:13.85,drive:[9.3,10.65],ask:10.8,cTalk:[11,11.7],pageFlip:[11.7,12.1],circle:[12.1,12.55],answered:12.55,honk:12.85,driveBack:[13.2,14.75]},Xn={agent:[-1.32,.22],lap:[-.56,.6],agentNear:[-1.22,.3]},zt={agent:[.3,.98],lap:[.74,.56],crt0:[1.27,.02],bin:[1,-.82]},xs={agent:[-.42,-.5],cal:[-.05,-.9],park:[-1.18,-.42],stop:[.48,-1.15]},Cd=[xs.park,[-.85,-1.3],[0,-1.5],xs.stop],hE=.6,Pd=(Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1])-hE)/3;function uE(n,e,t,i){i.fixed<.5?(n.fillStyle="#4a4d55",n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=5,n.lineJoin="round",n.beginPath(),n.moveTo(e*.62,0),n.lineTo(e*.55,t*.3),n.lineTo(e*.66,t*.45),n.lineTo(e*.57,t*.72),n.lineTo(e*.63,t),n.stroke(),n.beginPath(),n.moveTo(e*.55,t*.3),n.lineTo(e*.42,t*.38),n.stroke(),n.fillStyle="#dc4a3a",n.beginPath(),n.arc(e*.3,t*.5,34,0,Sr),n.fill(),n.fillStyle="#ffffff",n.fillRect(e*.3-5,t*.5-20,10,26),n.fillRect(e*.3-5,t*.5+12,10,10)):(n.fillStyle="#f6f1e6",n.fillRect(0,0,e,t),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(e/2,t*.46,48,0,Sr),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=12,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e/2-22,t*.47),n.lineTo(e/2-4,t*.47+18),n.lineTo(e/2+24,t*.47-16),n.stroke(),n.fillStyle="#d6cebf",mp(n,e/2-90,t*.75,180,14,7),n.fill())}function dE(){let n=sn(256,144,(o,a,l)=>{o.fillStyle="#fedb2b",mp(o,0,0,a,l,18),o.fill(),o.fillStyle="#171512";for(let c=0,h=26;h<a-30;c++){let u=[4,8,3,6,10,4,3][c%7];o.fillRect(h,30,u,62),h+=u+[5,4,7,4,5,6][c%6]}o.fillRect(26,104,120,12)}),e=sn(256,144,(o,a,l)=>{o.fillStyle="#fedb2b",mp(o,0,0,a,l,18),o.fill(),o.fillStyle="#2f6fe8",o.beginPath(),o.arc(70,72,38,0,Sr),o.fill(),o.strokeStyle="#fff",o.lineWidth=10,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(52,73),o.lineTo(66,87),o.lineTo(90,58),o.stroke(),o.fillStyle="#171512",o.fillRect(126,50,100,12),o.fillRect(126,80,72,12)}),t=new me,i=Ke(.17,.096,.008,.012,Ne(16106776,{rough:.4}),2);t.add(i);let s=new we(new Ut(.162,.088),new bt({map:n,roughness:.5}));s.position.z=.0043,s.userData.noAO=!0,s.userData.decal=!0,t.add(s);let r=new we(new Ut(.162,.088),new bt({map:e,roughness:.5}));return r.position.z=-.0043,r.rotation.y=Math.PI,r.userData.noAO=!0,r.userData.decal=!0,t.add(r),t}function fE(){let n=new me,e=new me;n.add(e);let t=Ne(13222580,{rough:.5,coat:.2}),i=Ke(.34,.29,.3,.06,t,4);i.position.y=.2,e.add(i);let s=Ke(.24,.2,.16,.06,t,4);s.position.set(0,.2,-.17),s.userData.inlay=!0,e.add(s);let r=Ke(.285,.225,.02,.04,Ne(12169634,{rough:.45,coat:.3}),4);r.position.set(0,.215,.146),r.userData.inlay=!0,e.add(r);let o=Ke(.245,.185,.02,.036,Ne(2961720,{rough:.1,coat:1}),4);o.position.set(0,.215,.152),o.userData.inlay=!0,e.add(o);let a=new we(new Ut(.09,.022),new An({color:16777215,transparent:!0,opacity:.18,depthWrite:!1}));a.position.set(-.05,.27,.1625),a.rotation.z=.5,a.userData.noAO=!0,a.userData.decal=!0,e.add(a);let l=St(.016,.016,.012,Ne(7172216),16);l.rotation.x=Math.PI/2,l.position.set(.12,.085,.152),l.userData.inlay=!0,e.add(l);let c=.0545;for(let[h,u]of[[-.1,.07],[.1,.07],[-.1,-.08],[.1,-.08]]){let f=St(.022,.026,c,Ne(7172216,{rough:.6}),16);f.position.set(h,5e-4+c/2,u),e.add(f)}return{g:n,body:e}}function pE(){let n=new me,e=Ne(At.blue,{rough:.32,coat:.6}),t=[[0,0],[.14,0],[.155,.02],[.175,.3],[.165,.3],[.148,.03],[0,.03]],i=mn(new Hi(t.map(([m,g])=>new ye(m,g)),48),e);n.add(i);let s=mn(new pn(.15,32),gn(1712960));s.rotation.x=-Math.PI/2,s.position.y=.035,s.userData.decal=!0,n.add(s);let r=.185,o=r+.003,a=new me;a.position.set(0,.3005,-o),n.add(a);let l=St(r,r,.028,e,48);l.position.set(0,.014,o),a.add(l);let c=Ke(.08,.02,.03,.01,Ne(16513266),2);c.position.set(0,.0385,o+.15),a.add(c);let h=sn(128,128,(m,g)=>{m.strokeStyle="#ffffff",m.lineWidth=11,m.lineCap="round",m.beginPath(),m.arc(g/2,g/2,36,.3,Sr-.9),m.stroke(),m.fillStyle="#ffffff",m.beginPath(),m.moveTo(g/2+44,g/2-34),m.lineTo(g/2+20,g/2-42),m.lineTo(g/2+40,g/2-10),m.closePath(),m.fill()}),u=m=>.155+(m-.02)*(.02/.28)+.0012,f=.13,d=.16,p=f/.165,y=new we(new ds(u(d+f/2),u(d-f/2),f,24,1,!0,-p/2,p),new bt({map:h,transparent:!0,roughness:.6,depthWrite:!1}));return y.position.y=d,y.userData.noAO=!0,y.userData.decal=!0,n.add(y),{g:n,hinge:a}}function mE(){let n=new me,e=new me;n.add(e);let t=Ne(At.red,{rough:.3,coat:.8}),i=Ne(16183524,{rough:.4,coat:.4}),s=.095,r=Ke(.5,.05,.22,.02,Ne(3816256,{rough:.6}),2);r.position.set(.02,s-.025,0),e.add(r);let o=Ke(.2,.2,.24,.05,t,4);o.position.set(.17,s+.1,0),e.add(o);let a=Ke(.06,.08,.2,.02,Ne(2765120,{rough:.1,coat:1}),2);a.position.set(.245,s+.145,0),a.userData.inlay=!0,e.add(a);let l=Ke(.34,.26,.26,.04,i,4);l.position.set(-.11,s+.13,0),e.add(l);let c=Ke(.3,.05,.262,.02,Ne(At.blue,{rough:.3}),2);c.position.set(-.11,s+.13,0),c.userData.inlay=!0,e.add(c);let h=Wn(.018,bc(16773575,2.5),12);h.position.set(.272,s+.05,.08),h.userData.inlay=!0,e.add(h);let u=h.clone();u.position.z=-.08,u.userData.inlay=!0,e.add(u);let f=.04,d=.018,p=f+d+5e-4,y=.152,m=Ne(2829360,{rough:.6}),g=[];for(let[x,b]of[[.17,y],[.17,-y],[-.16,y],[-.16,-y]]){let M=new me;M.position.set(x,p,b),n.add(M);let _=ni(f,d,Ne(2829360,{rough:.85,coat:0}));M.add(_);let S=St(.026,.026,.03,Ne(15328216,{rough:.3}),20);S.rotation.x=Math.PI/2,S.userData.inlay=!0,M.add(S);let v=St(.012,.012,y-.015-.11,m,12);v.rotation.x=Math.PI/2,v.position.set(x,p,Math.sign(b)*(.11+(y-.015-.11)/2)),n.add(v),g.push(M)}return{g:n,body:e,wheels:g}}function gE(n,e){let t=new Rn,i=n.length;for(let s=0;s<i;s++){let r=n[s],o=n[(s+i-1)%i],a=n[(s+1)%i],l=e[s],c=Math.hypot(o[0]-r[0],o[1]-r[1]),h=Math.hypot(a[0]-r[0],a[1]-r[1]),u=[r[0]+(o[0]-r[0])/c*l,r[1]+(o[1]-r[1])/c*l],f=[r[0]+(a[0]-r[0])/h*l,r[1]+(a[1]-r[1])/h*l];s===0?t.moveTo(u[0],u[1]):t.lineTo(u[0],u[1]),t.quadraticCurveTo(r[0],r[1],f[0],f[1])}return t.closePath(),t}function xE(){let n=new me,e=Ne(3816256,{rough:.45}),t=.28,i=.32,s=.36,r=.34,o=.022,a=s*Math.tan(t),l=-s*Math.tan(i),c=qn(gE([[l,0],[a,0],[0,s]],[.012,.012,o]),r,e,{bevel:.007,seg:3,curve:16,inset:!0});c.rotation.y=-Math.PI/2,c.position.y=5e-4,n.add(c);let h=s+5e-4-.25*o*(Math.cos(t)+Math.cos(i)),u=.016,f=.0045,d=h+u+f+1e-4,p=d-(s+5e-4);for(let Ge of[-.09,.09]){let oe=ni(u,f,Ne(10130830,{rough:.3}));oe.position.set(Ge,d,0),oe.rotation.y=Math.PI/2,oe.userData.inlay=!0,n.add(oe)}let y=.3,m=.004,g=y+m,x=-(t-Math.asin(p*Math.sin(t)/g)),b=new me;b.position.set(0,d,0),b.rotation.x=x,n.add(b);let M=document.createElement("canvas");M.width=256,M.height=256;let _=new Fn(M);_.colorSpace=an,_.anisotropy=8;let S=new bt({map:_,roughness:.7}),v=new we(new Ut(y,y),S);v.position.set(0,-m-y/2,0),v.userData.noAO=!0,b.add(v);let E=.0015,C=new me;C.position.set(0,0,E),b.add(C);let R=document.createElement("canvas");R.width=256,R.height=256;let L=new Fn(R);L.colorSpace=an;let k=new me;C.add(k);let V=new we(new Ut(y,y),new bt({map:L,roughness:.7}));V.position.y=-m-y/2,V.userData.noAO=!0,k.add(V);let D=new we(new Ut(y,y),gn(15854818,{rough:.8}));D.position.set(0,-m-y/2,-3e-4),D.rotation.y=Math.PI,D.userData.noAO=!0,k.add(D);let W=d-E*Math.sin(x),$=E*Math.cos(x),Y=[Math.sin(i),-Math.cos(i)],he=Y[0]*(W-(s+5e-4))+Y[1]*$,te=i+Math.asin((.001-he)/g)-x-Sr,re=(Ge,oe,Oe)=>{let Q=Ge.getContext("2d");Q.fillStyle="#fbf8f2",Q.fillRect(0,0,256,256),Q.fillStyle="#dc4a3a",Q.fillRect(0,0,256,54),Q.fillStyle="#ffffff";for(let ue=0;ue<oe;ue++)Q.fillRect(24+ue*24,22,14,10);Q.fillStyle="#cfc7b8";for(let ue=0;ue<4;ue++)for(let I=0;I<5;I++)Q.beginPath(),Q.arc(40+I*44,92+ue*44,9,0,Sr),Q.fill();if(Q.fillStyle="#2f6fe8",Q.beginPath(),Q.arc(40+3*44,92+2*44,11,0,Sr),Q.fill(),Oe>0){Q.strokeStyle="#dc4a3a",Q.lineWidth=7,Q.lineCap="round",Q.beginPath();let ue=40+3*44,I=92+2*44;for(let ve=0;ve<=40*Oe;ve++){let qe=-1.9+ve/40*Sr*1.1,Pe=26+3*Math.sin(qe*3),Xe=ue+Math.cos(qe)*Pe,Fe=I+Math.sin(qe)*Pe*.9;ve===0?Q.moveTo(Xe,Fe):Q.lineTo(Xe,Fe)}Q.stroke()}};re(R,2,0),L.needsUpdate=!0;let Ee="";return{g:n,flipPivot:C,flip:k,FLIP_END:te,setCircle(Ge){let oe=Ge.toFixed(2);oe!==Ee&&(Ee=oe,re(M,3,Ge),_.needsUpdate=!0)}}}function yE(){let n=ni(.05,.014,bc(7315711,3.2));return n.castShadow=!1,n.userData.noAO=!0,n}function vE(){let n=new me;n.add(Vn());let e=Ne(At.blue,{rough:.24,coat:.95}),t=(I,[ve,qe],Pe=0)=>(I.position.set(ve,_n,qe),I.rotation.y=Pe,n.add(I),I),i=Ao({material:e});t(i.root,Xn.agent,.9);let s=Dc({w:.6,d:.42,lidH:.4});t(s.root,Xn.lap,.32);let r=_d(s.base,.5),o=s.screenCanvas.getContext("2d"),a="",l=Me.rings.map(()=>{let I=yE();return n.add(I),I}),c=Ao({material:e});t(c.root,zt.agent,-.2);let h=Uc(.38);t(h.g,zt.lap);let u=Dc({w:.56,d:.4,lidH:.38,body:15131354});t(u.root,zt.lap,-.45),u.setLid(0);let f=[new Hn(new w(0,1,0),-_n)];u.root.traverse(I=>{I.material&&(I.material=I.material.clone(),I.material.clippingPlanes=f,I.material.clipShadows=!0)});let d=dE();n.add(d),d.traverse(I=>{I.material&&(I.material=I.material.clone(),I.material.clippingPlanes=f,I.material.clipShadows=!0)});let p=fE();t(p.g,zt.crt0,-.35);let y=[new Hn(new w(0,1,0),-_n)];p.g.traverse(I=>{I.material&&(I.material=I.material.clone(),I.material.clippingPlanes=y,I.material.clipShadows=!0)});let m=Uc(.3);t(m.g,zt.crt0);let g=pE();t(g.g,zt.bin,-.5);let x=new w(zt.bin[0],_n+.33,zt.bin[1]),b=Ao({material:e});t(b.root,xs.agent,.5);let M=xE();t(M.g,xs.cal,.12);let _=mE();n.add(_.g);let S=([I,ve])=>new w(I,0,ve),v=new Ur(S(Cd[0]),S(Cd[1]),S(Cd[2]),S(Cd[3])),E=v.getLength(),C=v.getTangent(1),R=Math.atan2(-C.z,C.x),L=(()=>{let I=new me,ve=Ne(16513266,{rough:.35,coat:.6}),qe=qn(ir(.24,.18,.07),.08,ve,{bevel:.03,seg:8,curve:32,smooth:!0});qe.position.y=.13,I.add(qe);let Pe=new Rn;Pe.moveTo(-.02,.078),Pe.quadraticCurveTo(-.035,.03,-.092,.012),Pe.quadraticCurveTo(-.108,.006,-.104,.021),Pe.quadraticCurveTo(-.087,.046,-.086,.078),Pe.lineTo(-.02,.078);let Xe=qn(Pe,.08*.72,ve,{bevel:.017,seg:8,curve:28,smooth:!0});I.add(Xe);let Fe=sn(128,128,J=>{J.fillStyle="#171512",J.font="800 104px Manrope, Arial, sans-serif",J.textAlign="center",J.textBaseline="middle",J.fillText("?",64,70)}),O=sn(128,128,J=>{J.strokeStyle="#2f6fe8",J.lineWidth=16,J.lineCap="round",J.lineJoin="round",J.beginPath(),J.moveTo(30,68),J.lineTo(54,92),J.lineTo(100,38),J.stroke()}),Z=new we(new Ut(.15,.15),new bt({map:Fe,transparent:!0,roughness:.5}));return Z.position.set(0,.13,.042),Z.userData.noAO=!0,I.add(Z),n.add(I),{g:I,face:Z,q:Fe,tk:O}})(),k=I=>({hx:.245,hz:.1,yaw:I}),V={hx:.19,hz:.22,oz:-.05,yaw:-.35},D={x:zt.bin[0],z:zt.bin[1],r:.19},W=Ui(n,[{t:Me.aHop+.42,pos:[Xn.agentNear[0],_n+.01,Xn.agentNear[1]],n:5,spread:.16,size:.035,dur:.5,foot:k(.9)},{t:Me.joy+.36,pos:[Xn.lap[0],_n+.01,Xn.lap[1]],n:7,spread:.3,size:.045,dur:.6,foot:{hx:.33,hz:.27,yaw:.32},avoid:[{x:Xn.agentNear[0],z:Xn.agentNear[1],r:.26}]},{t:Me.bLand,pos:[zt.lap[0],_n+.01,zt.lap[1]],n:8,spread:.3,size:.05,dur:.7,foot:{hx:.31,hz:.23,yaw:-.45},avoid:[{x:zt.agent[0],z:zt.agent[1],hx:.25,hz:.1,yaw:-.2}]},...Me.crtHops.map((I,ve)=>{let qe=(ve+1)*Pd/Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1]);return{t:I+.36,pos:[Mt(zt.crt0[0],zt.bin[0],qe),_n+.01,Mt(zt.crt0[1],zt.bin[1],qe)],n:5,spread:.16,size:.035,dur:.5,foot:V,avoid:[D]}}),{t:Me.binShut+.05,pos:[zt.bin[0],_n+.3,zt.bin[1]],n:6,spread:.2,size:.035,dur:.5,rise:.1,foot:{r:.205}},{t:Me.drive[1],pos:[xs.stop[0],_n+.01,xs.stop[1]],n:6,spread:.2,size:.035,dur:.5,foot:{hx:.3,hz:.19,yaw:R},avoid:[{x:xs.cal[0],z:xs.cal[1]-.008,hx:.18,hz:.12,yaw:.12},D]},{t:Me.crtBack+.75,pos:[zt.crt0[0],_n+.01,zt.crt0[1]],n:7,spread:.26,size:.045,dur:.6,foot:V}]),$=gi(n,[{t:Me.fixed,pos:[Xn.lap[0],_n+.42,Xn.lap[1]],n:10,spread:.32,color:12375295,size:.08},{t:Me.tagFly[1],pos:[zt.lap[0],_n+.12,zt.lap[1]],n:8,spread:.22,color:16769674,size:.07},{t:Me.flip[1],pos:[zt.lap[0],_n+.16,zt.lap[1]],n:8,spread:.22,color:12375295,size:.07},{t:Me.answered,pos:[xs.cal[0],_n+.42,xs.cal[1]],n:9,spread:.26,color:16767392,size:.07}]),Y=new w,he=new w,F=new Mi([new w,new w,new w,new w,new w],!1,"centripetal"),te=new w(1,0,0),re=new w(0,1,0),Ee=new Wt,Ge=new Wt,oe=new Wt;function Oe(I,ve,qe){let Pe=Math.sin(ve*2.4+qe);I.body.position.set(0,0,0),I.body.rotation.x=0,I.body.scale.set(1+.014*Pe,1-.02*Pe,1+.014*Pe)}function Q(I,ve){I.body.rotation.x=ve,I.body.position.y=.05-(.05*Math.cos(ve)-.035*Math.sin(ve)),I.body.position.z=.035-(.05*Math.sin(ve)+.035*Math.cos(ve))}function ue(I,ve){Oe(i,ve,0);let qe=Qt(I,Me.aHop,.42,.13),Pe=Qt(I,Me.aBack,.42,.13),Xe=Xn.agent[0],Fe=Xn.agent[1];if(I>=Me.aHop){let _t=Ce((I-Me.aHop)/.42);Xe=Mt(Xn.agent[0],Xn.agentNear[0],_t),Fe=Mt(Xn.agent[1],Xn.agentNear[1],_t)}if(I>=Me.aBack){let _t=Ce((I-Me.aBack)/.42);Xe=Mt(Xn.agentNear[0],Xn.agent[0],_t),Fe=Mt(Xn.agentNear[1],Xn.agent[1],_t)}let O=Re.io3(Ce((I-Me.aSpin[0])/(Me.aSpin[1]-Me.aSpin[0])));i.root.position.set(Xe,_n+qe.y+Pe.y+.06*Math.sin(Math.PI*O),Fe),i.root.rotation.y=.9+O*Sr,i.body.scale.y*=qe.sq*Pe.sq,i.talk(ve,je(Me.aTalk[0],Me.aTalk[0]+.1,I)*(1-je(Me.aTalk[1]-.1,Me.aTalk[1],I))),s.root.updateMatrixWorld(!0);let Z=s.screenCentre.clone();Z.z+=.004,s.lid.localToWorld(Z),n.worldToLocal(Z);let J=new w(0,0,1).transformDirection(s.lid.matrixWorld);l.forEach((_t,ae)=>{let Qe=(I-Me.rings[ae])/Me.ringFly;if(_t.visible=Qe>0&&Qe<1,!_t.visible)return;let dt=Z.x-Xe,Et=Z.z-Fe,Bt=Math.hypot(dt,Et)||1,en=new w(Xe+dt/Bt*.3,_n+.2,Fe+Et/Bt*.3),qt=new w(-.52,.27,.06),rn=new w(-.14,.22,.3);s.root.localToWorld(qt),n.worldToLocal(qt),s.root.localToWorld(rn),n.worldToLocal(rn);let Qn=Z.clone().addScaledVector(J,.1);F.points=[en,qt,rn,Qn,Z];let vi=Re.io2(Qe);F.getPoint(vi,_t.position),F.getPoint(Math.min(1,vi+.02),he),L1(_t,vi<.97?he:he.copy(_t.position).sub(J)),_t.scale.setScalar(Math.sin(Math.PI*Math.min(1,Qe*1.05))*(1-.45*je(.45,.8,Qe))*1.1+.001)});let Ae=I>=Me.fixed&&I<Me.aGlitch,de=I>=Me.aGlitch&&I<Me.aGlitch+.25&&Math.floor(I*30)%2===0,be=nr([[0,.92],[Me.shiver[1],.92],[Me.lidUp+.42,1.9,"outBack"],[Me.aSlump[0],1.9],[Me.aSlump[1],.92,"io3"],[15.5,.92]])(I),fe=I>Me.shiver[0]&&I<Me.shiver[1]?.03*Math.sin(I*70):0,G=Qt(I,Me.joy,.36,.1);s.root.position.y=_n+G.y,s.baseG.scale.set(1/Math.sqrt(G.sq),G.sq,1/Math.sqrt(G.sq)),s.root.rotation.z=fe+.05*Zt(I,Me.lidUp+.4,3,4),s.root.rotation.x=.06*(1-je(Me.shiver[1],Me.lidUp+.3,I)+je(Me.aSlump[0],Me.aSlump[1],I)),vd(s.root,s.base,r,0,_n+G.y),s.setLid(be+.05*Zt(I,Me.lidUp+.42,3.4,5));let Se={fixed:Ae&&!de?1:0},ke=`${Se.fixed}`;ke!==a&&(uE(o,s.screenCanvas.width,s.screenCanvas.height,Se),s.screenTex.needsUpdate=!0,a=ke),s.screenMat.emissiveIntensity=Se.fixed?1.1:.55+.1*Math.sin(ve*9),Oe(c,ve,1.3),c.talk(ve,Math.max(je(Me.bTalk[0],Me.bTalk[0]+.1,I)*(1-je(Me.bTalk[1]-.1,Me.bTalk[1],I)),je(Me.bTalk2[0],Me.bTalk2[0]+.1,I)*(1-je(Me.bTalk2[1]-.1,Me.bTalk2[1],I))));let U=Tt(I,Me.binShut+.1,.4)+Tt(I,Me.tagFly[1]+.05,.35);Q(c,.18*U);let ht=Qt(I,Me.tagOut-.25,.3,.05);c.body.scale.y*=ht.sq;let Be=Re.out3(Ce((I-Me.bOpen)/.25))*(1-Re.in3(Ce((I-Me.bRise-.25)/.25))),et=Re.out3(Ce((I-Me.bSink-.08)/.25))*(1-Re.in3(Ce((I-Me.bSink-.8)/.28)));h.set(Math.max(Be,et));let _e=-.3,rt=1;if(I>=Me.bRise&&I<Me.bSink-.2){let _t=Ce((I-Me.bRise)/(Me.bLand-Me.bRise)),ae=I-Me.bLand;_e=-.14*(1-_t)+.64*_t*(1-_t),rt=ae<0?1+.08*Math.sin(Math.PI*_t):1-.16*Math.exp(-ae*9)*Math.cos(ae*21)}else if(I>=Me.bSink-.2){let _t=(I-Me.bSink)/.5;_e=_t<0?0:Math.max(-.5,4*.12*_t*(1-_t)),rt=_t<1?Qt(I,Me.bSink,.5,0,{crouch:.18}).sq:1}u.root.position.y=_n+_e,u.root.visible=I>Me.bRise&&I<Me.bSink+.75,u.baseG.scale.set(1/Math.sqrt(rt),rt,1/Math.sqrt(rt)),u.root.rotation.y=-.45+.08*Zt(I,Me.bLand,2.4,4);let Ze=I>Me.tagOut&&I<Me.bSink+.75;if(d.visible=Ze,Ze){u.root.updateMatrixWorld(!0);let _t=new w(.04,u.T+u.LT+.001+.0052,.02);u.baseG.localToWorld(_t),n.worldToLocal(_t);let ae=new w(zt.agent[0],_n+.5,zt.agent[1]),Qe=Ce((I-Me.tagFly[0])/(Me.tagFly[1]-Me.tagFly[0]));if(I<Me.tagFly[0]){let dt=Re.outBack(Ce((I-Me.tagOut)/.2));d.position.copy(ae),d.position.y+=.06*dt,d.scale.setScalar(Math.max(.001,1.3*dt)),d.quaternion.setFromAxisAngle(re,Mt(-.2+.2*Math.sin(ve*5),-.45,je(Me.tagOut+.06,Me.tagFly[0],I)))}else{let dt=Re.io3(Qe);ae.y+=.06;let Et=ae.clone().lerp(_t,.5);Et.y+=.3,d.position.copy(ae.clone().lerp(Et,dt).lerp(Et.clone().lerp(_t,dt),dt));let Bt=Ce((I-Me.flip[0])/(Me.flip[1]-Me.flip[0])),en=Re.ioBack(Bt);Ee.setFromAxisAngle(re,-.45),Ge.setFromAxisAngle(te,-Math.PI/2*dt),oe.setFromAxisAngle(re,Math.PI*en),d.quaternion.copy(Ee).multiply(Ge).multiply(oe),d.position.y+=.1105*Math.abs(Math.sin(Math.PI*en))+.03*Math.sin(Math.PI*Bt);let qt=Tt(I,Me.tagFly[1],.18);d.scale.set(1.3*(1+.08*qt),1.3*(1+.08*qt),1.3*(1-.35*qt)),d.position.y-=.0052*.35*qt}}let $e=Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1]),P=0,T=0,X=1,Te=1;Me.crtHops.forEach((_t,ae)=>{let Qe=Qt(I,_t,.36,.06,{crouch:.16});I>=_t&&(P=Mt(ae*Pd,(ae+1)*Pd,Ce((I-_t)/.36))),T+=Qe.y,X*=Qe.sq});let z=.6,le=Ce((I-Me.crtJump)/z);X*=Qt(I,Me.crtJump,z,0,{crouch:.16,stretch:.16}).sq,I>=Me.crtJump&&(P=Mt(3*Pd,$e,le),T=4*.44*le*(1-le)+.1*le,Te=1-.85*je(.1,.9,le));let xe=I>Me.crtJump+z&&I<Me.crtBack;if(I>=Me.crtBack){let _t=Ce((I-Me.crtBack)/.75),ae=I-Me.crtBack-.75;P=0,Te=1,T=-.42*(1-_t)+1.2*_t*(1-_t),X=ae<0?1+.1*Math.sin(Math.PI*_t):1-.16*Math.exp(-ae*9)*Math.cos(ae*21)}let ne=zt.crt0[0]+(zt.bin[0]-zt.crt0[0])*P/$e,se=zt.crt0[1]+(zt.bin[1]-zt.crt0[1])*P/$e,Ue=(I>Me.crtHops[0]-.1&&I<Me.crtJump?1:0)*(1-je(Me.crtHops[2]+.3,Me.crtJump-.1,I));p.g.rotation.y=-.35+.12*Math.sin(I*9)*Ue,p.g.rotation.z=.08*Math.sin(I*9+1)*Ue,p.body.scale.set(Te/Math.sqrt(X),Te*X,Te/Math.sqrt(X)),p.g.position.set(ne,_n+T+.126*Te/Math.sqrt(X)*Math.abs(Math.sin(p.g.rotation.z)),se),p.g.visible=!xe,m.set(Re.out3(Ce((I-Me.crtBack+.32)/.25))*(1-Re.in3(Ce((I-Me.crtBack-.3)/.25))));let B=Re.outBack(Ce((I-Me.binOpen)/.3))*(1-Re.in2(Ce((I-Me.binShut)/.12)));g.hinge.rotation.x=-1.6*B-.12*Math.abs(Zt(I,Me.binShut+.12,4,6)),g.g.scale.y=1-.08*Tt(I,Me.binShut+.08,.25),g.g.rotation.z=.05*Zt(I,Me.binShut+.1,3.5,5),g.g.position.y=_n+.14*Math.abs(Math.sin(g.g.rotation.z)),Oe(b,ve,2.6),b.talk(ve,je(Me.cTalk[0],Me.cTalk[0]+.1,I)*(1-je(Me.cTalk[1]-.1,Me.cTalk[1],I)));let ge=Qt(I,Me.cTalk[0]-.4,.36,.1);b.root.position.y=_n+ge.y,b.body.scale.y*=ge.sq;let ce=Re.io3(Ce((I-Me.drive[0])/(Me.drive[1]-Me.drive[0]))),Ye=Re.io3(Ce((I-Me.driveBack[0])/(Me.driveBack[1]-Me.driveBack[0]))),Ie=I<Me.driveBack[0]?ce:1-Ye;v.getPoint(Ie,Y);let He=v.getTangent(Math.min(.999,Math.max(.001,Ie))),ot=I>Me.drive[0]&&I<Me.drive[1]||I>Me.driveBack[0]&&I<Me.driveBack[1],Rt=Tt(I,Me.drive[1]-.05,.3)+Tt(I,Me.driveBack[1]-.05,.3),We=Qt(I,Me.honk,.26,.05);_.g.position.set(Y.x,_n+We.y,Y.z),_.body.position.y=ot?-.004*Math.abs(Math.sin(I*22)):0,_.g.rotation.y=Math.atan2(-He.z,He.x)+(I>=Me.driveBack[0]&&I<Me.driveBack[1]+.3,0),I>=Me.drive[1]&&I<Me.driveBack[0]&&(_.g.rotation.y=Math.atan2(-He.z,He.x)),_.body.rotation.z=-.07*Rt*(I<Me.driveBack[0]?1:-1)+.03*Math.sin(Math.PI*Ce((I-Me.drive[0])/.3))*(I<Me.drive[0]+.3?1:0),_.body.scale.y=We.sq;let mt=Ie*E;_.wheels.forEach(_t=>{_t.rotation.z=-mt/.058});let Pt=Re.outBack(Ce((I-Me.ask)/.3))*(1-Re.inBack(Ce((I-Me.driveBack[0]+.25)/.25)));L.g.visible=Pt>.001,L.g.position.set(xs.stop[0]-.05,_n+.48+.02*Math.sin(ve*3),xs.stop[1]+.05),L.g.scale.setScalar(Math.max(.001,Pt*(1+.15*Tt(I,Me.answered,.3)))),L.g.rotation.y=-.2+.1*Math.sin(ve*1.7),L.face.material.map=I>=Me.answered?L.tk:L.q;let it=Re.io3(Ce((I-Me.pageFlip[0])/(Me.pageFlip[1]-Me.pageFlip[0]))),Nt=Re.io3(Ce((I-(ix.LOOP-.5))/.42));return M.flipPivot.rotation.x=M.FLIP_END*(it-Nt),M.setCircle(je(Me.circle[0],Me.circle[1],I)*(1-je(Me.driveBack[1]+.2,Me.driveBack[1]+.5,I))),W(I),$(I),[{pos:new w(Xn.lap[0],_n+.4,Xn.lap[1]+.3),color:8038143,intensity:.12*Tt(I,Me.fixed,.9),distance:1.2}]}return n.userData.textures=[L.tk,L.q],{group:n,update:ue}}var yp={};Ts(yp,{build:()=>TE,meta:()=>_E});var _E={LOOP:10.2,targetY:.5,stillAt:5.9,tall:1.42},Us=Cn,Fc=Math.PI*2,ys=Us+.34,rx=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},Vt={think:[.9,1.65,2.4,3.15],cardOut:.42,slide:.62,leadTalk:[4.05,4.9],gather:[4.55,5.15],merge:5.2,verdict:5.35,bookOpen:6.35,file:[6.55,7.05],bookShut:7.1,cheer:[7.6,7.75,7.9,8.05,8.2]},Wr=[[-.86,.6],[-1.16,-.12],[1.16,-.12],[.86,.6]],xp=(n,e)=>{let t=Math.atan2(-n,-e);return t+(0-t)*.38},Id=[0,-1.08],Ha=.22,$i=new w(0,ys+8e-4+.0065,-.38),qr=[-.1,.3];function sx(n){return(e,t,i)=>{e.fillStyle="#fbf8f2",e.fillRect(0,0,t,i),e.lineCap="round",e.lineJoin="round";let s=t/2,r=i*.46;if(n==="news"){e.fillStyle="#dc4a3a",e.fillRect(t*.16,i*.16,t*.68,i*.08),e.fillStyle="#9a958e";for(let o=0;o<6;o++)e.fillRect(t*.16,i*(.34+o*.085),t*(o%3===2?.42:.68),i*.035)}else if(n==="market")e.strokeStyle="#2f6fe8",e.lineWidth=t*.06,e.beginPath(),e.moveTo(t*.18,i*.66),e.lineTo(t*.4,i*.44),e.lineTo(t*.56,i*.56),e.lineTo(t*.8,i*.3),e.stroke(),e.beginPath(),e.moveTo(t*.62,i*.29),e.lineTo(t*.81,i*.29),e.lineTo(t*.81,i*.45),e.stroke();else if(n==="season"){e.fillStyle="#dc4a3a",rx(e,t*.2,i*.2,t*.6,i*.12,8),e.fill(),e.fillStyle="#cfc7b8";for(let o=0;o<3;o++)for(let a=0;a<4;a++)e.beginPath(),e.arc(t*(.28+a*.15),i*(.44+o*.12),t*.035,0,Fc),e.fill();e.fillStyle="#fedb2b",e.beginPath(),e.arc(t*.58,i*.56,t*.05,0,Fc),e.fill()}else n==="trend"?(e.strokeStyle="#3a3b40",e.lineWidth=t*.09,e.beginPath(),e.moveTo(t*.24,i*.62),e.lineTo(t*.7,i*.34),e.stroke(),e.strokeStyle="#fedb2b",e.lineWidth=t*.11,e.beginPath(),e.moveTo(t*.56,i*.42),e.lineTo(t*.6,i*.4),e.stroke(),e.strokeStyle="#9a958e",e.lineWidth=t*.025,e.beginPath(),e.moveTo(t*.42,i*.52),e.lineTo(t*.32,i*.78),e.moveTo(t*.42,i*.52),e.lineTo(t*.52,i*.78),e.stroke()):n==="verdict"&&(e.fillStyle="#2f6fe8",e.beginPath(),e.moveTo(s,i*.16),e.lineTo(t*.8,i*.46),e.lineTo(t*.61,i*.46),e.lineTo(t*.61,i*.8),e.lineTo(t*.39,i*.8),e.lineTo(t*.39,i*.46),e.lineTo(t*.2,i*.46),e.closePath(),e.fill())}}function ME(){let n=new me,e=sn(256,192,(o,a,l)=>{o.fillStyle="#fbf8f2",o.fillRect(0,0,a,l),o.fillStyle="#dc4a3a",o.fillRect(18,16,a-36,22),o.fillStyle="#a49e95";for(let c=0;c<6;c++)o.fillRect(18,56+c*20,(a-48)/2,9),o.fillRect(a/2+6,56+c*20,(a-48)/2,9)}),t=new bt({map:e,roughness:.75,side:vn}),i=new Ut(.2,.15,12,1),s=i.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o);s.setZ(o,-.05*(Math.abs(a)/.1)**1.5)}i.computeVertexNormals();let r=new we(i,t);return r.castShadow=!0,n.add(r),n}function bE(){let n=new Rn;[[-.09,-.05],[-.03,.01],[.01,-.02],[.06,.03],[.04,.05],[.1,.06],[.09,0],[.075,.015],[.01,-.05],[-.03,-.02],[-.075,-.07]].forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.closePath();let t=qn(n,.03,Ne(At.blue,{rough:.25,coat:.9}),{bevel:.008,seg:3});t.scale.setScalar(1.2);let i=new me;return i.add(t),i}function SE(){let n=new me,e=sn(128,128,(s,r,o)=>{s.fillStyle="#fbf8f2",s.fillRect(0,0,r,o),s.fillStyle="#dc4a3a",s.fillRect(0,0,r,32),s.fillStyle="#cfc7b8";for(let a=0;a<3;a++)for(let l=0;l<4;l++)s.beginPath(),s.arc(22+l*28,52+a*26,7,0,Fc),s.fill();s.fillStyle="#fedb2b",s.beginPath(),s.arc(22+2*28,78,9,0,Fc),s.fill()}),t=Ke(.15,.15,.03,.018,gn(15986146,{rough:.6}),3);n.add(t);let i=new we(new Ut(.14,.14),new bt({map:e,roughness:.6}));i.position.z=.0155,i.userData.noAO=!0,n.add(i);for(let s of[-.04,.04]){let r=ni(.014,.005,Ne(7172216,{rough:.3}));r.position.set(s,.076,0),r.rotation.y=Math.PI/2,n.add(r)}return n}function EE(){let n=new me,e=Ne(3092790,{rough:.3,coat:.8}),t=Ne(14264622,{rough:.26,coat:.9}),i=new me;i.rotation.z=.5,n.add(i);let s=(o,a)=>(o.rotation.z=Math.PI/2,o.position.x=a,i.add(o),o);s(St(.019,.019,.07,e,40),-.082),s(St(.025,.025,.08,e,40),-.01),s(St(.031,.031,.085,e,40),.07),s(St(.031,.0365,.03,e,40),.126),s(St(.011,.012,.03,e,24),-.13);for(let[o,a]of[[.0205,-.047],[.0265,.03],[.0325,.111],[.0372,.141],[.0125,-.145]]){let l=ni(o,.0042,t);l.rotation.y=Math.PI/2,l.position.x=a,i.add(l)}let r=new we(new pn(.031,40),new jt({color:3108840,roughness:.06,clearcoat:1,clearcoatRoughness:.04,metalness:.1}));return r.rotation.y=Math.PI/2,r.position.x=.1395,i.add(r),i.scale.setScalar(1.08),n}function TE(){let n=new me;n.add(Vn());let e=Ne(6964520,{rough:.38,coat:.9}),t=new me;n.add(t);let i=Na([[0,0],[.7,0],[.76,.012],[.775,.03],[.76,.048],[.7,.056],[0,.056]],e,24,96);i.position.y=ys-.056,t.add(i);let s=sn(1024,1024,(Q,ue,I)=>{Q.fillStyle="#704a2c",Q.fillRect(0,0,ue,I);let ve=5,qe=ue/ve;for(let Pe=0;Pe<ve;Pe++){Q.fillStyle=["rgba(255,226,190,.05)","rgba(40,20,8,.07)","rgba(255,226,190,.08)","rgba(40,20,8,.04)","rgba(255,226,190,.03)"][Pe],Q.fillRect(Pe*qe,0,qe,I);let Xe=Pe*977+13,Fe=()=>(Xe=Xe*16807%2147483647)/2147483647;for(let O=0;O<46;O++){let Z=Pe*qe+Fe()*qe,J=2+Fe()*7,Ae=Fe()*6,de=Fe()<.62;Q.strokeStyle=de?`rgba(48,26,10,${.08+Fe()*.16})`:`rgba(255,222,180,${.05+Fe()*.08})`,Q.lineWidth=.8+Fe()*2.6,Q.beginPath();for(let be=0;be<=I;be+=16){let fe=Z+Math.sin(be/(90+Fe()*4)+Ae)*J;be?Q.lineTo(fe,be):Q.moveTo(fe,be)}Q.stroke()}Q.fillStyle="rgba(30,16,6,.35)",Q.fillRect(Pe*qe-1,0,2,I)}}),r=new jt({map:s,roughness:.4,metalness:0,clearcoat:.85,clearcoatRoughness:.14}),o=new we(new pn(.704,96),r);o.rotation.set(-Math.PI/2,0,.35),o.position.y=ys+8e-4,o.receiveShadow=!0,o.userData.decal=!0,t.add(o);let a=new we(new Yi(.632,.641,128),Ne(14723618,{rough:.22,coat:1}));a.rotation.x=-Math.PI/2,a.position.y=ys+.0016,a.userData.noAO=!0,a.userData.decal=!0,t.add(a);let l=.035,c=ys-.056-(Us+l),h=St(.06,.08,c,Ne(3816256,{rough:.4}),32);h.position.y=Us+l+c/2,t.add(h);let u=St(.26,.3,l,Ne(3816256,{rough:.4}),48);u.position.y=Us+5e-4+l/2-5e-4,t.add(u);let f=Ne(3421756,{rough:.26,coat:1}),d=Ne(16513266,{rough:.3,coat:.6}),p=Ne(2895153,{rough:.3}),y=Wr.map(([Q,ue])=>{let I=Ao({material:f,dotMaterial:d,size:.95});return I.root.position.set(Q,Us,ue),I.root.rotation.y=xp(Q,ue),n.add(I.root),I}),m=Ao({material:Ne(At.yellow,{rough:.24,coat:1}),dotMaterial:p,size:1.25});m.root.position.set(Id[0],Us+Ha,Id[1]),n.add(m.root);let g=new yr([[0,0],[.27,0],[.285,.015],[.29,Ha-.02],[.275,Ha],[0,Ha]].map(([Q,ue])=>new ye(Q,ue))).getPoints(32).map(Q=>new ye(Math.max(0,Q.x),Math.min(Ha,Math.max(5e-4,Q.y)))),x=mn(new Hi(g,64),Ne(3421756,{rough:.35,coat:.7}));x.position.set(Id[0],Us,Id[1]),n.add(x);let b=[ME(),bE(),SE(),EE()];b.forEach((Q,ue)=>{n.add(Q),Q.userData.seat=Wr[ue]});let _=["news","market","season","trend"].map(Q=>{let ue=Nc(.19,.25,sx(Q));return ue.g.rotation.order="YXZ",n.add(ue.g),ue}),S=Nc(.25,.34,sx("verdict"));S.g.rotation.order="YXZ",n.add(S.g);let v=new me;v.position.set(qr[0],ys,qr[1]),v.rotation.y=.12,n.add(v);let E=.5,C=.34,R=.055,L=Ne(At.blue,{rough:.38,coat:.5}),k=.008,V=R-2*k,D=Ke(E-.02,V,C-.02,.01,gn(16513266,{rough:.85}),2);D.position.set(.005,k+V/2,0),v.add(D);let W=Ke(E,k,C,.006,L,2);W.position.y=k/2,v.add(W);let $=Ke(.016,V,C,.006,L,2);$.position.set(-E/2+.008,k+V/2,0),v.add($);let Y=new me;Y.position.set(-E/2,k+V+k/2,0),v.add(Y);let he=Ke(E,.008,C,.006,L,2);he.position.set(E/2,0,0),Y.add(he);let F=new we(new Ut(.36,.142),new bt({map:sn(512,204,(Q,ue,I)=>{Q.fillStyle="#fbf8f2",rx(Q,4,4,ue-8,I-8,26),Q.fill(),Q.fillStyle="#171512",Q.textAlign="center",Q.textBaseline="middle";let ve=88;do Q.font=`600 ${ve}px Caveat, "Segoe Print", cursive`,ve-=4;while(Q.measureText("Paper trading").width>ue-70&&ve>40);Q.fillText("Paper trading",ue/2,I/2+4)}),roughness:.6}));F.rotation.x=-Math.PI/2,F.position.set(E/2-.005,.0043,.01),F.userData.noAO=!0,F.userData.decal=!0,Y.add(F);let te=Ke(.012,.01,C+.004,.004,Ne(At.yellow,{rough:.3}),2);te.position.set(E*.925,.002,0),te.userData.inlay=!0,Y.add(te);let re=Ui(n,[{t:Vt.bookShut+.02,pos:[qr[0],ys+.002,qr[1]],n:7,spread:.22,size:.035,dur:.55,rise:.05,foot:{hx:.27,hz:.19,yaw:.12}},...Wr.map(([Q,ue],I)=>({t:Vt.cheer[I]+.3,pos:[Q,Us+.01,ue],n:5,spread:.16,size:.03,dur:.45,foot:{hx:.235,hz:.1,yaw:xp(Q,ue)}}))]),Ee=gi(n,[{t:Vt.merge,pos:[$i.x,$i.y+.42,$i.z+.1],n:14,spread:.42,color:12375295,size:.1},{t:Vt.bookShut,pos:[qr[0],ys+.08,qr[1]],n:9,spread:.3,color:16769674,size:.08}]),Ge=new w,oe=new w;function Oe(Q,ue){y.forEach((Z,J)=>{let Ae=Math.sin(ue*2.3+J*1.4),de=Vt.think[J],be=Qt(Q,de+Vt.cardOut-.18,.3,.05),fe=Qt(Q,Vt.cheer[J],.3,.09);Z.root.position.y=Us+be.y+fe.y;let G=be.sq*fe.sq*(1-.02*Ae);Z.body.scale.set(1/Math.sqrt(G),G,1/Math.sqrt(G)),Z.talk(ue,je(de,de+.1,Q)*(1-je(de+Vt.cardOut,de+Vt.cardOut+.1,Q)));let Se=Tt(Q,de+Vt.cardOut,Vt.slide+.3),ke=xp(Wr[J][0],Wr[J][1]);Z.root.rotation.y=ke+.25*Se*(Wr[J][0]<0?1:-1);let U=.1*Se;Z.body.rotation.x=U,Z.body.position.set(0,.05-(.05*Math.cos(U)-.035*Math.sin(U)),.035-(.05*Math.sin(U)+.035*Math.cos(U)))});{let Z=Math.sin(ue*2+.7),J=Qt(Q,Vt.verdict-.2,.34,.08),Ae=Qt(Q,Vt.cheer[4],.34,.1);m.root.position.y=Us+Ha+J.y+Ae.y;let de=J.sq*Ae.sq*(1-.018*Z);m.body.scale.set(1/Math.sqrt(de),de,1/Math.sqrt(de)),m.talk(ue,je(Vt.leadTalk[0],Vt.leadTalk[0]+.1,Q)*(1-je(Vt.leadTalk[1]-.1,Vt.leadTalk[1],Q))),m.root.rotation.y=.12*Math.sin(ue*.9)+.35*Tt(Q,Vt.file[0]-.1,.9)}b.forEach((Z,J)=>{let[Ae,de]=Wr[J],be=Vt.think[J],fe=Tt(Q,be,.6);Z.position.set(Ae*1,Us+.74+.025*Math.sin(ue*1.8+J)+.06*fe,de),Z.rotation.set(.15*Math.sin(ue*1.1+J),.45*Math.sin(ue*.7+J*2)+fe*Fc*.5,0),Z.scale.setScalar(1.45*(1+.25*fe))});let I=Re.io3(Ce((Q-Vt.gather[0])/(Vt.gather[1]-Vt.gather[0]))),ve=Ce((Q-Vt.gather[1])/(Vt.merge-Vt.gather[1])),qe=Re.io3(je(0,.75,ve));_.forEach((Z,J)=>{let Ae=Vt.think[J]+Vt.cardOut,[de,be]=Wr[J],fe=Q>Ae-.02&&Q<Vt.merge+.07;if(Z.g.visible=fe,!fe)return;let G=Ge.set(de*.72,ys+.02,be*.72),Se=(J-1.5)*.18,ke=oe.set($i.x+(J-1.5)*.24,$i.y,$i.z+.1-Math.abs(J-1.5)*.035),U=Ce((Q-Ae-.18)/Vt.slide),ht=Re.outBack(Ce((Q-Ae)/.22)),Be=Re.io3(U);if(Z.g.position.lerpVectors(G,ke,Be),Z.g.position.y+=.16*ht*(1-Be)+.05*Math.sin(Math.PI*Be),Z.g.rotation.set(Mt(-.2,-Math.PI/2,je(0,.5,U)),Math.atan2(-de,-be)*(1-Be)+Se*Be,0),I>0){let et=new w($i.x+(J-1.5)*.215*(1-qe),$i.y+.42,$i.z+.1+(J-1.5)*.02);Z.g.position.lerp(et,I),Z.g.rotation.x=Mt(Z.g.rotation.x,-.12,I),Z.g.rotation.y=Mt(Z.g.rotation.y,0,I)}Z.g.scale.setScalar(Math.max(.001,ht*(1-je(Vt.merge-.1,Vt.merge+.05,Q))))});let Pe=Re.outBack(Ce((Q-Vt.bookOpen)/.3))*(1-Re.in3(Ce((Q-Vt.bookShut+.06)/.12))),Xe=Q>Vt.merge-.02&&(Q<Vt.file[1]+.004||Q<Vt.bookShut+.1&&1.9*Pe>.07);S.g.visible=Xe;let Fe=0;if(Xe){let Z=Re.outBack(Ce((Q-Vt.merge)/.35)),J=new w($i.x,$i.y+.44+.02*Math.sin(ue*2.5),$i.z+.12),Ae=Re.io3(Ce((Q-Vt.file[0])/(Vt.file[1]-Vt.file[0]))),de=new w(qr[0]+.02,ys+(R-.008)+.0049+.001,qr[1]),be=J.clone().lerp(de,.5);be.y+=.22,S.g.position.copy(J.clone().lerp(be,Ae).lerp(be.clone().lerp(de,Ae),Ae)),S.g.rotation.set(Mt(-.1,-Math.PI/2,je(0,.75,Ae)),.25*Math.sin(ue*1.2)*(1-Ae)+.12*Ae,0),Fe=Z*(1-.3*Ae),S.g.scale.setScalar(Math.max(.001,Fe*1.15))}Y.rotation.z=1.9*Pe+.1*Math.abs(Zt(Q,Vt.bookShut+.06,4,6));let O=Qt(Q,Vt.bookShut+.15,.3,.05);return v.position.y=ys+O.y,v.scale.set(1+.08*Tt(Q,Vt.bookShut+.04,.18),1-.18*Tt(Q,Vt.bookShut+.04,.18),1),re(Q),Ee(Q),[{pos:new w($i.x,ys+.5,$i.z+.4),color:9417983,intensity:.14*(Xe?Fe:0)+.1*Tt(Q,Vt.merge,.6),distance:1.4}]}return{group:n,update:Oe}}var _p={};Ts(_p,{build:()=>IE,meta:()=>vp});var vp={LOOP:11.5,targetY:.52,stillAt:6.6,tall:1.62},Jn=Cn,In=Math.PI*2,Yr=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},xt={crouch:.75,fly:[1.05,1.75],scan:[2,3],tags:[3,3.25,3.5,3.75],tagRise:.65,land:[4.45,5.05],ring:[5.15,6.15],lang:6.75,joy:7.55,home:[8.6,9.1]},ii=[-.4,.22],Xr=1.45,vs=[1,-.12],Zi=[.68,.36],ox=[.2,-.9],wE=1.25,Oi=new w(ii[0],Jn+.98,ii[1]),$r=[["egg",[-.06,-.06],90,"#f2b81c"],["toast",[.15,.1],160,"#c98a46"],["tomato",[-.17,.14],20,"#dc4a3a"],["berries",[.15,-.19],40,"#2f4fb8"]];function AE(n,e,t,i){n.save(),n.translate(e,t),n.fillStyle="#ffffff",n.beginPath(),n.arc(0,0,i,0,In),n.fill(),n.strokeStyle="#e8e1d4",n.lineWidth=i*.05,n.beginPath(),n.arc(0,0,i*.8,0,In),n.stroke();let s=i/.43,r=(o,a)=>[o*s,a*s];{let[o,a]=r(-.06,-.06);n.fillStyle="#fffdf6",n.strokeStyle="#efe7d8",n.lineWidth=3,n.beginPath();for(let l=0;l<=48;l++){let c=l/48*In,h=.13*s*(1+.12*Math.sin(c*3+1)+.06*Math.sin(c*5));n.lineTo(o+Math.cos(c)*h,a-Math.sin(c)*h)}n.fill(),n.stroke(),n.fillStyle="#ffb81f",n.beginPath(),n.arc(o+.012*s,a-.01*s,.052*s,0,In),n.fill()}{let[o,a]=r(.15,.1);[[0,0,.25],[.05,.03,-.35]].forEach(([l,c,h])=>{n.save(),n.translate(o+l*s,a+c*s),n.rotate(-h),n.fillStyle="#c98a46",Yr(n,-.085*s,-.08*s,.17*s,.16*s,.03*s),n.fill(),n.fillStyle="#f0cf8e",Yr(n,-.072*s,-.067*s,.144*s,.134*s,.022*s),n.fill(),n.restore()})}{let[o,a]=r(-.17,.14);[[0,0],[.07,.03],[.02,.075]].forEach(([l,c])=>{n.fillStyle="#c8321f",n.beginPath(),n.arc(o+l*s,a+c*s,.045*s,0,In),n.fill(),n.fillStyle="#ec6a4f",n.beginPath(),n.arc(o+l*s,a+c*s,.032*s,0,In),n.fill()})}{let[o,a]=r(.15,-.19);n.fillStyle="#2f4fb8",[[0,0],[.045,.012],[.018,.045],[-.03,.03],[.06,.055]].forEach(([l,c])=>{n.beginPath(),n.arc(o+l*s,a+c*s,.024*s,0,In),n.fill()})}n.restore()}function RE(n,e,t){let i=e/2,s=e/2;n.fillStyle="#b8291a",n.beginPath(),n.arc(i,i,s,0,In),n.fill(),n.fillStyle="#d8401c",n.beginPath(),n.arc(i,i,s*.9,0,In),n.fill();for(let r=0;r<6;r++){let o=r/6*In+.3,a=i+Math.cos(o)*s*.5,l=i+Math.sin(o)*s*.5;n.save(),n.translate(a,l),n.rotate(o),n.fillStyle="#e8682a",n.beginPath(),n.ellipse(0,0,s*.25,s*.17,0,0,In),n.fill(),n.fillStyle="#f7cf6e";for(let c=-1;c<=1;c++)n.beginPath(),n.ellipse(s*.02*c,s*.07*c,s*.04,s*.025,.6,0,In),n.fill();n.restore()}n.fillStyle="#e25a28",n.beginPath(),n.arc(i,i,s*.17,0,In),n.fill()}function CE(n,e,t,i){n.fillStyle="#f7f2e8",n.fillRect(0,0,e,t),n.fillStyle="#171512",n.font="500 44px Newsreader, Georgia, serif",n.textBaseline="middle",n.textAlign="left",n.fillText("Nourish",34,64),n.fillStyle="#171512",Yr(n,e-128,40,96,50,25),n.fill(),n.fillStyle="#ffffff",n.textAlign="center",i.ar?(n.font='700 34px "Noto Naskh Arabic", "Geeza Pro", Tahoma, Arial, sans-serif',n.fillText("\u0639",e-80,66)):(n.font="700 26px Manrope, Arial, sans-serif",n.fillText("EN",e-80,66));let s=e/2,r=t*.42,o=e*.3;if(i.mode==="scan"){let a=o*1.32,l=o*.4;n.fillStyle="#e4dccd",Yr(n,s-a,r-a,2*a,2*a,22),n.fill(),AE(n,s,r,o*1.12),n.strokeStyle="#171512",n.lineWidth=10,n.lineCap="round",[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([c,h])=>{n.beginPath(),n.moveTo(s+c*a,r+h*(a-l)),n.lineTo(s+c*a,r+h*a),n.lineTo(s+c*(a-l),r+h*a),n.stroke()}),i.scanK>0&&(n.fillStyle="rgba(47,111,232,0.9)",Yr(n,s-a+8,r-a+6+i.scanK*(2*a-20),2*a-16,9,4),n.fill());for(let c=0;c<4;c++)i.got[c]>0&&(n.globalAlpha=i.got[c],n.fillStyle=$r[c][3],n.beginPath(),n.arc(s-66+c*44,t*.82,15,0,In),n.fill(),n.globalAlpha=1)}else{if(n.lineCap="round",n.strokeStyle="#e6dfd2",n.lineWidth=34,n.beginPath(),n.arc(s,r,o,0,In),n.stroke(),n.strokeStyle="#f2b81c",n.beginPath(),n.arc(s,r,o,-Math.PI/2,-Math.PI/2+In*.72*i.ring),n.stroke(),n.fillStyle="#171512",n.font="700 74px Manrope, Arial, sans-serif",n.textAlign="center",n.fillText(String(Math.round(310*i.ring)),s,r-6),n.fillStyle="#7b7468",n.font="600 26px Manrope, Arial, sans-serif",n.fillText(i.ar?"\u0633\u0639\u0631\u0629":"kcal",s,r+46),i.mode==="home"){n.save(),n.translate(s,t*.8);let l=1-.12*i.tap;n.scale(l,l),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,0,54,0,In),n.fill(),n.fillStyle="#ffffff",Yr(n,-26,-17,52,36,8),n.fill(),Yr(n,-10,-24,20,10,4),n.fill(),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,1,11,0,In),n.fill(),n.restore()}let a=$r.map(l=>l[3]);for(let l=0;l<4&&i.mode==="result";l++){let c=t*.7+l*46,h=Ce(i.ring*4-l);n.globalAlpha=h,n.fillStyle=a[l],n.beginPath(),n.arc(i.ar?e-56:56,c,13,0,In),n.fill(),n.fillStyle="#d9d1c2",Yr(n,i.ar?e-92-[150,190,110,130][l]:92,c-8,[150,190,110,130][l],16,8),n.fill(),n.globalAlpha=1}i.check>0&&(n.save(),n.translate(s+o*.82,r-o*.82),n.scale(i.check,i.check),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,0,30,0,In),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.lineJoin="round",n.beginPath(),n.moveTo(-13,1),n.lineTo(-3,11),n.lineTo(14,-10),n.stroke(),n.restore())}}function PE(n,e){return(t,i,s)=>{t.fillStyle="#fffdf8",t.fillRect(0,0,i,s),t.fillStyle=e,t.beginPath(),t.arc(s*.5,s*.5,s*.2,0,In),t.fill(),t.fillStyle="#171512",t.font=`800 ${Math.round(s*.46)}px Manrope, Arial, sans-serif`,t.textBaseline="middle",t.textAlign="left";let r=String(n);t.fillText(r,s*.9,s*.54);let o=t.measureText(r).width;t.fillStyle="#7b7468",t.font=`700 ${Math.round(s*.3)}px Manrope, Arial, sans-serif`,t.fillText("kcal",s*.9+o+s*.12,s*.58)}}function IE(){let n=new me;n.add(Vn());let e=.007,t=sn(256,256,(G,Se,ke)=>{G.fillStyle="#9b9389",G.fillRect(0,0,Se,ke);for(let U=0;U<Se;U+=4)G.fillStyle=U/4%2?"rgba(255,248,236,.10)":"rgba(60,48,34,.08)",G.fillRect(U,0,2,ke),G.fillStyle=U/4%2?"rgba(60,48,34,.07)":"rgba(255,248,236,.08)",G.fillRect(0,U,Se,2)});t.wrapS=t.wrapT=qi,t.repeat.set(2.4,2.4);let i=1.66,s=.86,r=.11,o=ii[0]-.02,a=ii[1]+.03,l=new Rn;l.moveTo(-i/2+r,-s/2),l.lineTo(i/2-r,-s/2),l.quadraticCurveTo(i/2,-s/2,i/2,-s/2+r),l.lineTo(i/2,s/2-r),l.quadraticCurveTo(i/2,s/2,i/2-r,s/2),l.lineTo(-i/2+r,s/2),l.quadraticCurveTo(-i/2,s/2,-i/2,s/2-r),l.lineTo(-i/2,-s/2+r),l.quadraticCurveTo(-i/2,-s/2,-i/2+r,-s/2);let c=qn(l,e,new bt({map:t,roughness:.92,metalness:0}),{bevel:.002,seg:2,curve:12});c.rotation.set(-Math.PI/2,0,.04),c.position.set(o,Jn+e/2,a),c.castShadow=!1,c.receiveShadow=!0,n.add(c);let h=new me;h.position.set(ii[0],Jn+e,ii[1]),h.scale.setScalar(Xr),n.add(h);let u=new jt({color:16579318,roughness:.18,clearcoat:1,clearcoatRoughness:.08}),f=Na([[0,.012],[.2,.012],[.3,.02],[.4,.05],[.425,.058],[.43,.05],[.33,.012],[.22,0],[0,0]].reverse(),u,40,96);f.geometry.computeBoundingBox();let d=-f.geometry.boundingBox.min.y;f.position.y=d,h.add(f);let p={};{let G=new me,Se=new Rn;for(let Be=0;Be<=120;Be++){let et=Be/120*In,_e=.118*(1+.09*Math.sin(et*3+1)+.045*Math.sin(et*5+.4)+.02*Math.sin(et*9)),rt=Math.cos(et)*_e*1.05,Ze=Math.sin(et)*_e;Be===0?Se.moveTo(rt,Ze):Se.lineTo(rt,Ze)}let ke=qn(Se,.022,new jt({color:16776695,roughness:.35,clearcoat:.6,clearcoatRoughness:.2}),{bevel:.0095,seg:6,curve:12,smooth:!0});ke.rotation.x=-Math.PI/2,ke.position.y=.01124,G.add(ke);let U=new jt({color:16758815,roughness:.15,clearcoat:1,clearcoatRoughness:.05,emissive:16751872,emissiveIntensity:0}),ht=mn(new zi(.052,40,20,0,In,0,Math.PI/2),U);ht.scale.y=.75,ht.position.set(.012,.01874,-.01),G.add(ht),p.egg={g:G,flash:[U]}}{let G=new me,Se=Ne(13208134,{rough:.7,coat:.1}),ke=gn(15781774,{rough:.9}),ht=((Be,et)=>{let _e=Be/2,rt=et/2,Ze=.018,$e=new Rn;return $e.moveTo(-_e+Ze,-rt),$e.lineTo(_e-Ze,-rt),$e.quadraticCurveTo(_e,-rt,_e,-rt+Ze),$e.lineTo(_e,rt*.12),$e.bezierCurveTo(_e+.03,rt*.32,_e+.026,rt+.004,_e*.52,rt),$e.bezierCurveTo(_e*.2,rt+.016,-_e*.2,rt+.016,-_e*.52,rt),$e.bezierCurveTo(-_e-.026,rt+.004,-_e-.03,rt*.32,-_e,rt*.12),$e.lineTo(-_e,-rt+Ze),$e.quadraticCurveTo(-_e,-rt,-_e+Ze,-rt),$e})(.15,.15);[[[0,.01743,0],[-.0278,.2498,.0124]],[[.05,.0508,.03],[-.0207,-.3501,.0124]]].forEach(([Be,et])=>{let _e=new me;_e.position.set(...Be),_e.rotation.set(...et),G.add(_e);let rt=qn(ht,.03,Se,{bevel:.008,seg:5,curve:24,smooth:!0});rt.rotation.x=-Math.PI/2,_e.add(rt);let Ze=qn(ht,.032,ke,{bevel:.004,seg:2,curve:24,smooth:!0});Ze.scale.set(.83,.83,1),Ze.rotation.x=-Math.PI/2,_e.add(Ze)}),p.toast={g:G,flash:[Se]}}{let G=new me,Se=Ne(At.red,{rough:.25,coat:.9}),ke=new jt({map:sn(256,256,RE),roughness:.42,clearcoat:.35,clearcoatRoughness:.3});[[[0,.0083,0],[-.0236,3e-4,-.0281]],[[.07,.01564,.03],[.6466,1.2362,-.6183]],[[.02,.02839,.075],[-2.8046,.5184,2.9838]]].forEach(([U,ht])=>{let Be=St(.045,.045,.014,Se,32);Be.position.set(...U),Be.rotation.set(...ht),G.add(Be);let et=new we(new pn(.0445,40),ke);et.rotation.x=-Math.PI/2,et.position.y=.0072,et.receiveShadow=!0,Be.add(et)}),p.tomato={g:G,flash:[Se]}}{let G=new me,Se=Ne(3100600,{rough:.3,coat:.6});[[0,.02537,0],[.05,.02756,.008],[.02,.02457,.05],[-.035,.0239,.035],[.0233,.0655,.0193]].forEach(([ke,U,ht])=>{let Be=Wn(.024,Se,20);Be.position.set(ke,U,ht),G.add(Be)}),p.berries={g:G,flash:[Se]}}$r.forEach(([G,[Se,ke]])=>{p[G].g.position.set(Se,.012+d,ke),h.add(p[G].g)});let y=ci(14014685,{rough:.22}),m=new me;m.position.set(ii[0]-.52*Xr,Jn+e,ii[1]+.02),m.rotation.y=.12,m.scale.setScalar(1.3),n.add(m);let g=Ke(.03,.012,.26,.006,y,2);g.position.set(0,.006,.06),m.add(g);for(let G=0;G<4;G++){let Se=Ke(.006,.008,.08,.003,y,1);Se.position.set(-.012+G*.008,.004,-.12),m.add(Se)}let x=Ke(.04,.014,.46,.008,y,2);x.position.set(ii[0]+.53*Xr,Jn+e+.007,ii[1]+.02),x.rotation.y=-.1,n.add(x);let b=new me;b.position.set(ox[0],Jn,ox[1]),b.scale.setScalar(wE),n.add(b);let M=new jt({color:15962624,emissive:16742912,emissiveIntensity:.2,roughness:.32,clearcoat:.35,clearcoatRoughness:.15}),_=mn(new ds(.0884,.0774,.2,64,1,!0),M);_.position.y=.128,b.add(_);let S=new we(new pn(.0884,64),new jt({color:16756258,emissive:16747520,emissiveIntensity:.12,roughness:.14,clearcoat:1}));S.rotation.x=-Math.PI/2,S.position.y=.228,b.add(S);let v=Ua([[.03,.06,.012],[.034,.25,.006],[.04,.34,0],[.06,.375,0],[.1,.39,0]],.0085,Ne(At.blue,{rough:.3,coat:.8}));b.add(v);let E=new jt({color:16054527,roughness:.04,transparent:!0,opacity:.1,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1,side:vn}),C=[[0,0],[.078,0],[.085,.007],[.1,.3],[.098,.307],[.093,.302],[.078,.028],[0,.028]].map(([G,Se])=>new ye(G,Se)),R=new we(new Hi(C,64),E);R.renderOrder=4,R.userData.noAO=!0,b.add(R);let L=new me;L.scale.setScalar(1.22),n.add(L);let k=new me;L.add(k);let V=.34,D=.66,W=.05,$=Ne(At.blue,{rough:.26,coat:.9}),Y=Ke(V,D,W,.06,$,5);Y.position.y=D/2,k.add(Y);let he=Ne(1908516,{rough:.1,coat:1}),F=Ke(V-.03,D-.03,.006,.048,he,3);F.position.set(0,D/2,W/2+.001),k.add(F);let te=document.createElement("canvas");te.width=340,te.height=640;let re=new Fn(te);re.colorSpace=an,re.anisotropy=8;let Ee=new bt({color:0,emissive:16777215,emissiveMap:re,emissiveIntensity:1.05,roughness:.3}),Ge=new we(new Ut(V-.05,D-.06),Ee);Ge.position.set(0,D/2,W/2+.0055),Ge.userData.noAO=!0,k.add(Ge);let oe=Ke(.12,.12,.02,.03,Ne(2447296,{rough:.3}),3);oe.position.set(-.07,D-.11,-W/2-.006),k.add(oe);let Oe=Ne(1381914,{rough:.05,coat:1});[[-.095,D-.085],[-.045,D-.135]].forEach(([G,Se])=>{let ke=St(.02,.02,.014,Oe,24);ke.rotation.x=Math.PI/2,ke.position.set(G,Se,-W/2-.016),k.add(ke)});let Q=Wn(.009,new bt({color:0,emissive:16774877,emissiveIntensity:0}),12);Q.position.set(-.045,D-.085,-W/2-.017),k.add(Q);let ue=te.getContext("2d"),I="",ve=new An({color:7314687,transparent:!0,opacity:0,blending:Li,depthWrite:!1,side:vn,fog:!1}),qe=new we(new Dl(.62,.8,48,1,!0),ve);qe.userData.noAO=!0,qe.userData.glowFx=!0,qe.renderOrder=6,n.add(qe);let Pe=new we(new Yi(0,.03,4,1),new An({color:9417983,transparent:!0,opacity:0,blending:Li,depthWrite:!1,fog:!1}));Pe.geometry=new Ut(.035,1.18),Pe.rotation.x=-Math.PI/2,Pe.userData.noAO=!0,Pe.userData.glowFx=!0,n.add(Pe);let Xe=mi(16777215,.5,0);n.add(Xe);let Fe=$r.map(([,,G,Se])=>{let ke=Nc(.3,.125,PE(G,Se));return n.add(ke.g),ke}),O=[{x:ii[0],z:ii[1],r:.43*Xr+.01}],Z=Ui(n,[{t:xt.fly[0]+.02,pos:[vs[0],Jn+.01,vs[1]],n:6,spread:.22,size:.04,dur:.5,foot:{hx:.19,hz:.035,yaw:-.3},avoid:O},{t:xt.land[1],pos:[Zi[0],Jn+.01,Zi[1]],n:7,spread:.26,size:.045,dur:.55,foot:{hx:.19,hz:.035,yaw:-.18},avoid:O},{t:xt.joy+.42,pos:[Zi[0],Jn+.01,Zi[1]],n:6,spread:.22,size:.04,dur:.5,foot:{r:.195},avoid:O},{t:xt.home[1],pos:[vs[0],Jn+.01,vs[1]],n:6,spread:.22,size:.04,dur:.5,foot:{hx:.19,hz:.035,yaw:-.3},avoid:O}]),J=gi(n,[{t:xt.ring[1],pos:[Zi[0]+.1,Jn+.75,Zi[1]],n:10,spread:.3,color:16769674,size:.08},...$r.map(([,[G,Se]],ke)=>({t:xt.tags[ke]-.05,pos:[ii[0]+G*Xr,Jn+.12,ii[1]+Se*Xr],n:5,spread:.14,color:12375295,size:.06,dur:.5}))]),Ae=new w,de=new On,be=nr([[0,-.3],[xt.fly[0],-.3],[xt.fly[1],0,"io3"],[xt.land[0],0],[xt.land[1],-.18,"io3"],[xt.home[0],-.18],[xt.home[1],-.3,"io3"],[11.5,-.3]]);function fe(G,Se){let ke=Ae.set(vs[0],Jn,vs[1]),U=0,ht=1,Be=0,et=Tt(G,xt.crouch,.3);if(ht-=.12*et,G>=xt.fly[0]&&G<xt.land[0]){let T=Re.io3(Ce((G-xt.fly[0])/(xt.fly[1]-xt.fly[0]))),X=new w(vs[0],Jn,vs[1]),Te=new w((vs[0]+Oi.x)/2,Oi.y+.35,(vs[1]+Oi.z)/2);ke=X.lerp(Te,T).lerp(Te.clone().lerp(Oi,T),T),U=Re.io3(Ce((G-xt.fly[0]-.15)/.55)),ke.y+=.03*Math.sin(Se*3.2)*je(xt.fly[1],xt.fly[1]+.3,G),ht+=.1*Math.sin(Math.PI*Ce((G-xt.fly[0])/.25))*(G<xt.fly[0]+.25?1:0)}else if(G>=xt.land[0]&&G<xt.home[0]){let T=Re.io3(Ce((G-xt.land[0])/(xt.land[1]-xt.land[0]))),X=new w(Zi[0],Jn,Zi[1]),Te=new w((Oi.x+Zi[0])/2,Oi.y+.18,(Oi.z+Zi[1])/2);ke=Oi.clone().lerp(Te,T).lerp(Te.clone().lerp(X,T),T),U=1-Re.io3(Ce((G-xt.land[0])/.45));let z=Tt(G,xt.land[1],.22);ht-=.16*z,ht+=.06*Zt(G,xt.land[1]+.2,3,4);let le=Qt(G,xt.joy,.42,.16,{crouch:.14,stretch:.12});ke.y+=le.y,ht*=le.sq,Be=Re.io3(Ce((G-xt.joy-.04)/.38))*In}else if(G>=xt.home[0]){let T=Ce((G-xt.home[0])/(xt.home[1]-xt.home[0])),X=Qt(G,xt.home[0],xt.home[1]-xt.home[0],.12);ke=new w(Mt(Zi[0],vs[0],T),Jn+X.y,Mt(Zi[1],vs[1],T)),ht*=X.sq}L.position.copy(ke),de.set(-U*Math.PI/2,be(G)+Be,.04*Math.sin(Se*2.1)*U),L.quaternion.setFromEuler(de),k.scale.set(1/Math.sqrt(ht),ht,1/Math.sqrt(ht)),k.position.set(0,-U*D/2,0);let _e=je(xt.scan[0]-.15,xt.scan[0]+.1,G)*(1-je(xt.scan[1]+.6,xt.scan[1]+.9,G)),rt=Ce((G-xt.scan[0])/(xt.scan[1]-xt.scan[0]));qe.position.set(Oi.x,Jn+.06+.4,Oi.z),ve.opacity=.11*_e*(.85+.15*Math.sin(Se*14)),qe.visible=_e>.01,Pe.position.set(ii[0]-.58+1.16*Re.io2(rt),Jn+.1,ii[1]),Pe.material.opacity=.9*_e*je(0,.07,rt)*(1-je(.93,1,rt)),Pe.visible=Pe.material.opacity>.01,Q.material.emissiveIntensity=6*Tt(G,xt.scan[0]-.12,.2),L.updateMatrixWorld(!0),Xe.position.set(Oi.x,Oi.y-.03,Oi.z),Xe.material.opacity=.7*Tt(G,xt.scan[0]-.12,.22),$r.forEach(([T,[X]],Te)=>{let z=xt.scan[0]+(xt.scan[1]-xt.scan[0])*Ce((X+.4)/.8),le=Tt(G,z-.1,.35);p[T].g.position.y=.012+d+.02*le+.012*Tt(G,xt.tags[Te]-.1,.3),p[T].g.scale.setScalar(1+.08*le+.05*Zt(G,xt.ring[1]+.3+Te*.08,3,4))}),Fe.forEach((T,X)=>{let[,[Te,z]]=$r[X],le=xt.tags[X],xe=Ce((G-le-.12)/xt.tagRise),ne=G>le&&xe<1;if(T.g.visible=ne,!ne)return;let se=new w(ii[0]+Te*Xr,Jn+.27,ii[1]+z*Xr),Ue=new w(Oi.x,Oi.y-.06,Oi.z),B=Re.in2(xe);T.g.position.lerpVectors(se,Ue,B),T.g.position.x+=.06*Math.sin(xe*5+X)*(1-xe),T.g.rotation.set(-.15,.2*Math.sin(Se*2+X),.12*Math.sin(xe*6+X)),T.g.scale.setScalar(Math.max(.001,Re.outBack(Ce((G-le)/.22))*(1-Re.in3(je(.65,1,xe)))))});let Ze=G<xt.fly[0]-.1?"home":G<xt.land[0]+.25?"scan":G<xt.home[1]+.3?"result":"home",$e={mode:Ze,scanK:Ze==="scan"&&G>xt.scan[0]-.2&&G<xt.scan[1]+.2?Se*1.4%1:0,ring:je(xt.ring[0],xt.ring[1],G)*(1-je(vp.LOOP-1.5,vp.LOOP-.5,G)),check:Ze==="result"?Re.outBack(Ce((G-xt.ring[1])/.3)):0,ar:G>xt.lang&&G<xt.lang+1.6,tap:Tt(G,.45,.32),got:$r.map((T,X)=>Re.outBack(Ce((G-xt.tags[X]-.12-xt.tagRise*.9)/.2)))},P=`${Ze}|${$e.scanK.toFixed(2)}|${$e.ring.toFixed(3)}|${$e.check.toFixed(2)}|${$e.ar}|${$e.tap.toFixed(2)}|${$e.got.map(T=>T.toFixed(2)).join(",")}`;return P!==I&&(CE(ue,te.width,te.height,$e),re.needsUpdate=!0,I=P),Ee.emissiveIntensity=1.05,Z(G),J(G),[{pos:new w(ii[0],Jn+.3,ii[1]+.2),color:8037119,intensity:.22*_e,distance:1.2},{pos:new w(Zi[0],Jn+.5,Zi[1]+.4),color:16773590,intensity:.06,distance:1.2}]}return{group:n,update:fe}}var wp={};Ts(wp,{build:()=>OE,meta:()=>Ud});var Ud={LOOP:11.2,targetY:.6,stillAt:6.4,tall:1.3},Po=Cn,Os=Math.PI*2,vt={type:[.4,1.15],beadP:[1.2,1.65],model:1.65,beadM:[1.75,2.2],samp:2.2,beadS:[2.3,2.8],wake:2.8,rise:[3,3.4],steps:[3.4,6.05],pop:6.1,fly:[6.48,7.3],hook:.12,spinDown:[7,8.2],leave:[9.25,9.65],move:[9.55,10.37]},kc=10,za={x:-.5,z:-.26,yaw:.22},Ld={x:.86,z:-.24,yaw:-.5},Kn={w:1.16,h:.44,d:.1,y0:.062},Va=.36,Co=.27,Dd=.028,Hc=.028,sr=[-.42,0,.42],cx=.026,Bc=.543,Mp=.0065,bp=cx+Hc/2+.004,Jr=-.106,Sp=Jr+Co/2+.006,LE=Co+.012,ax=.022,Ep=.026,lx={prompt:[-1.02,Po+.36,.7],model:[-.3,Po+.3,1.12],sampler:[.5,Po+.36,.88]},rr=1.22,or=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()};function Zr(n,e,t,i){let s=n.createLinearGradient(0,e,0,t);return i.forEach(([r,o])=>s.addColorStop(r,o)),s}function Ga(n,e,t,i,s,r,o,a){n.fillStyle=a,n.beginPath(),n.moveTo(0,t);for(let l=0;l<=e;l+=4)n.lineTo(l,i-s*(.6*Math.sin(l/e*r+o)+.4*Math.sin(l/e*r*2.3+o*1.7)));n.lineTo(e,t),n.closePath(),n.fill()}var Wa=7,ar=()=>(Wa=Wa*16807%2147483647,Wa/2147483647),Tp=[{prompt:"desert dunes under a starry night",draw(n,e,t){let i=Zr(n,0,t*.75,[[0,"#0d1838"],[1,"#2c4486"]]);n.fillStyle=i,n.fillRect(0,0,e,t),Wa=11;for(let a=0;a<70;a++){let l=ar()<.12?2.4:1+ar();n.fillStyle=`rgba(255,244,214,${.5+ar()*.5})`,n.beginPath(),n.arc(ar()*e,ar()*t*.62,l,0,Os),n.fill()}let s=e*.74,r=t*.24,o=t*.1;n.save(),n.beginPath(),n.arc(s,r,o,0,Os),n.clip(),n.fillStyle="#f9d77a",n.fillRect(s-o,r-o,o*2,o*2),n.fillStyle=i,n.beginPath(),n.arc(s+o*.48,r-o*.22,o*.88,0,Os),n.fill(),n.restore(),Ga(n,e,t,t*.66,t*.06,5,.4,"#7b4f27"),Ga(n,e,t,t*.76,t*.07,4,2.1,"#a8713a"),Ga(n,e,t,t*.88,t*.06,3,4,"#d09650")}},{prompt:"blue mountains and a lake at sunrise",draw(n,e,t){n.fillStyle=Zr(n,0,t*.6,[[0,"#8fb3f5"],[1,"#fde6ae"]]),n.fillRect(0,0,e,t*.62);let i=n.createRadialGradient(e*.5,t*.5,0,e*.5,t*.5,t*.3);i.addColorStop(0,"rgba(255,236,150,0.9)"),i.addColorStop(1,"rgba(255,236,150,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.5,t*.5,t*.085,0,Os),n.fill();let s=(r,o,a)=>{n.fillStyle=o,n.beginPath(),n.moveTo(0,t*.62),r.forEach(([l,c])=>n.lineTo(l*e,c*t)),n.lineTo(e,t*.62),n.closePath(),n.fill(),a&&(n.fillStyle="#f7f3ea",r.forEach(([l,c],h)=>{h%2||c>.4||(n.beginPath(),n.moveTo(l*e,c*t),n.lineTo(l*e-e*.035,c*t+t*.07),n.lineTo(l*e+e*.035,c*t+t*.07),n.closePath(),n.fill())}))};s([[0,.5],[.16,.3],[.3,.46],[.46,.26],[.62,.44],[.8,.28],[1,.46]],"#7f9fdc",!0),s([[0,.56],[.12,.44],[.26,.55],[.4,.42],[.56,.56],[.72,.45],[.9,.55],[1,.5]],"#3e63b5",!1),n.fillStyle=Zr(n,t*.62,t,[[0,"#7d9fe0"],[1,"#2f4f9e"]]),n.fillRect(0,t*.62,e,t*.38),n.fillStyle="rgba(254,219,43,0.75)";for(let r=0;r<6;r++){let o=e*(.16-r*.022);n.fillRect(e*.5-o/2,t*(.66+r*.05),o,t*.012)}}},{prompt:"a red sun setting over a calm sea",draw(n,e,t){n.fillStyle=Zr(n,0,t*.62,[[0,"#2d4c9a"],[.6,"#f0b55a"],[1,"#f8e2b0"]]),n.fillRect(0,0,e,t*.62),n.save(),n.beginPath(),n.rect(0,0,e,t*.62),n.clip(),n.fillStyle="#dc4a3a",n.beginPath(),n.arc(e*.56,t*.62,t*.17,0,Os),n.fill(),n.restore(),n.fillStyle=Zr(n,t*.62,t,[[0,"#2f4f9f"],[1,"#172b63"]]),n.fillRect(0,t*.62,e,t*.38),n.fillStyle="rgba(232,96,60,0.8)";for(let i=0;i<7;i++){let s=e*(.2-i*.022);n.fillRect(e*.56-s/2+i%2*6,t*(.65+i*.045),s,t*.01)}n.fillStyle="#24211e",n.beginPath(),n.moveTo(e*.2,t*.6),n.lineTo(e*.32,t*.6),n.lineTo(e*.3,t*.63),n.lineTo(e*.22,t*.63),n.closePath(),n.fill(),n.fillStyle="#f7f1e4",n.beginPath(),n.moveTo(e*.26,t*.45),n.lineTo(e*.26,t*.59),n.lineTo(e*.31,t*.59),n.closePath(),n.fill(),n.strokeStyle="#24211e",n.lineWidth=2.5,n.lineCap="round",[[.7,.2],[.78,.26]].forEach(([i,s])=>{n.beginPath(),n.moveTo(i*e-9,s*t-4),n.quadraticCurveTo(i*e-4,s*t-7,i*e,s*t),n.quadraticCurveTo(i*e+4,s*t-7,i*e+9,s*t-4),n.stroke()})}},{prompt:"a red balloon over soft blue hills",draw(n,e,t){n.fillStyle=Zr(n,0,t,[[0,"#bcd3ff"],[1,"#f6efe2"]]),n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.95)",[[.2,.24,1],[.78,.16,.8]].forEach(([o,a,l])=>{[[0,0,22],[20,4,17],[-20,5,15],[8,-10,16]].forEach(([c,h,u])=>{n.beginPath(),n.arc(o*e+c*l,a*t+h*l,u*l,0,Os),n.fill()})}),Ga(n,e,t,t*.7,t*.07,4,1,"#9ab6ea"),Ga(n,e,t,t*.8,t*.06,3,2.6,"#6b8fd6"),Ga(n,e,t,t*.92,t*.05,2.5,4.4,"#3d62b8");let i=e*.56,s=t*.36,r=t*.15;n.fillStyle="#dc4a3a",n.beginPath(),n.arc(i,s,r,Math.PI*.85,Math.PI*.15),n.lineTo(i+r*.28,s+r*1.25),n.lineTo(i-r*.28,s+r*1.25),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,0.28)",n.beginPath(),n.ellipse(i-r*.42,s-r*.3,r*.22,r*.38,.4,0,Os),n.fill(),n.strokeStyle="#6b4a2b",n.lineWidth=1.6,n.beginPath(),n.moveTo(i-r*.26,s+r*1.25),n.lineTo(i-r*.2,s+r*1.55),n.moveTo(i+r*.26,s+r*1.25),n.lineTo(i+r*.2,s+r*1.55),n.stroke(),n.fillStyle="#b9875a",or(n,i-r*.24,s+r*1.55,r*.48,r*.32,3),n.fill()}},{prompt:"a lighthouse on a cliff at dusk",draw(n,e,t){n.fillStyle=Zr(n,0,t*.66,[[0,"#1f3570"],[1,"#eaa95a"]]),n.fillRect(0,0,e,t),Wa=5;for(let i=0;i<24;i++)n.fillStyle="rgba(255,244,214,0.8)",n.beginPath(),n.arc(ar()*e,ar()*t*.35,1+ar(),0,Os),n.fill();n.fillStyle=Zr(n,t*.66,t,[[0,"#2a4688"],[1,"#14244f"]]),n.fillRect(0,t*.66,e,t*.34),n.fillStyle="rgba(254,219,43,0.28)",n.beginPath(),n.moveTo(e*.7,t*.3),n.lineTo(0,t*.12),n.lineTo(0,t*.34),n.closePath(),n.fill(),n.fillStyle="#4b463f",n.beginPath(),n.moveTo(e*.52,t),n.lineTo(e*.58,t*.66),n.lineTo(e*.66,t*.58),n.lineTo(e,t*.55),n.lineTo(e,t),n.closePath(),n.fill(),n.fillStyle="#f4ede1",n.beginPath(),n.moveTo(e*.66,t*.6),n.lineTo(e*.68,t*.33),n.lineTo(e*.72,t*.33),n.lineTo(e*.74,t*.6),n.closePath(),n.fill(),n.fillStyle="#fedb2b",n.fillRect(e*.675,t*.27,e*.05,t*.06),n.fillStyle="#dc4a3a",n.beginPath(),n.moveTo(e*.665,t*.27),n.lineTo(e*.7,t*.21),n.lineTo(e*.735,t*.27),n.closePath(),n.fill()}}],Io=384,Lo=288,Nd=null;function DE(){return Nd||(Nd=Tp.map(n=>{let e=document.createElement("canvas");return e.width=Io,e.height=Lo,n.draw(e.getContext("2d"),Io,Lo),e}),Nd)}function NE(n,e){let t=document.createElement("canvas");t.width=48,t.height=36;let i=t.getContext("2d");i.drawImage(n,0,0,48,36);let s=i.getImageData(0,0,48,36),r=s.data,o=new Uint8ClampedArray(r);Wa=101+e*17;for(let a=0;a<48*36;a++){let l=Math.floor(ar()*48*36)*4,c=(ar()-.5)*90;r[a*4]=o[l]+c,r[a*4+1]=o[l+1]+c,r[a*4+2]=o[l+2]+c,r[a*4+3]=255}return i.putImageData(s,0,0),t}function UE(n,e,t,i,s){if(n.save(),i<0){n.fillStyle="#f6f0e4",n.fillRect(0,0,Io,Lo),n.restore();return}let r=(1-i)*22;if(r>.4){n.filter=`blur(${r.toFixed(1)}px)`;let a=r*1.6;n.drawImage(e,-a,-a,Io+2*a,Lo+2*a),n.filter="none"}else n.drawImage(e,0,0,Io,Lo);let o=Math.pow(1-i,1.35);o>.01&&(n.globalAlpha=o,n.imageSmoothingEnabled=!1,n.drawImage(t[s%t.length],0,0,Io,Lo)),n.restore()}function OE(){let n=new me;n.add(Vn());let e=DE(),t=e.map(ee=>{let Je=new Fn(ee);return Je.colorSpace=an,Je.anisotropy=8,Je});n.userData.textures=t;let i=e.map(ee=>[0,1,2].map(Je=>NE(ee,Je))),s=new me;s.position.set(za.x,Po,za.z),s.rotation.y=za.yaw,n.add(s);let r=Ne(2829361,{rough:.5,coat:.3}),o=Ke(1.02,.075,.2,.025,r,3);o.position.y=.0375,o.userData.joint="seat",s.add(o);let a=new zl(ir(.97,.124,.02),6);a.rotateX(-Math.PI/2);let l=new we(a,gn(987155,{rough:.9}));l.position.y=.0757,l.receiveShadow=!0,l.userData.decal=!0,s.add(l);let c=new me;c.position.y=Kn.y0+Kn.h/2,s.add(c);let h=new jt({color:3158584,roughness:.38,metalness:.25,clearcoat:.5,clearcoatRoughness:.25}),u=Ke(Kn.w,Kn.h,Kn.d,.045,h,5);u.userData.joint="seat",c.add(u);let f=Ke(Kn.w+.01,Kn.h+.006,.014,.014,ci(8422540,{rough:.35}),3);f.position.z=-Kn.d/2-.006,f.userData.joint="seat",c.add(f);let d=ci(12896463,{rough:.25}),p=Ke(.022,Kn.h+.07,.12,.006,d,2);p.position.set(Kn.w/2+.0105,.01,0),c.add(p);let y=Ne(1381914,{rough:.5});[.13,.03,-.07].forEach(ee=>{let Je=Ke(.008,.05,.07,.004,y,2);Je.position.set(Kn.w/2+.025,ee,0),c.add(Je)});let m=Ke(.09,.035,.045,.008,y,2);m.position.set(.36,Kn.h/2+.012,-.005),c.add(m);let g=Ke(Va*rr+.06,.008,.046,.004,Ne(987154,{rough:.6}),2);g.position.set(-.08,Kn.h/2+.001,0),c.add(g);let x=new bt({color:0,emissive:At.blue,emissiveIntensity:.6,roughness:.4}),b=Ke(Kn.w-.16,.014,.012,.006,x,2);b.position.set(-.02,Kn.h/2-.028,Kn.d/2+.002),b.userData.noAO=!0,c.add(b);let M=ci(10922673,{rough:.3}),_=gn(1447707,{rough:.9}),S=Ne(4869461,{rough:.38,coat:.5}),v=Ne(2500395,{rough:.4}),E=Ne(15327698,{rough:.35}),C=new Rn;C.moveTo(.036,-.014),C.quadraticCurveTo(.1,-.04,.15,-.016),C.quadraticCurveTo(.162,.024,.142,.05),C.quadraticCurveTo(.092,.03,.036,.022),C.closePath();let R=new Ys(C,{depth:.006,bevelEnabled:!0,bevelThickness:.002,bevelSize:.003,bevelSegments:2,curveSegments:10}),L=sn(256,256,(ee,Je)=>{ee.clearRect(0,0,Je,Je),ee.translate(Je/2,Je/2);for(let at=0;at<9;at++){ee.save(),ee.rotate(at/9*Os);let A=ee.createLinearGradient(0,0,Je*.48,0);A.addColorStop(.2,"rgba(70,74,82,0.0)"),A.addColorStop(.35,"rgba(70,74,82,0.55)"),A.addColorStop(1,"rgba(70,74,82,0.35)"),ee.fillStyle=A,ee.beginPath(),ee.moveTo(0,0),ee.arc(0,0,Je*.48,-.05,.42),ee.closePath(),ee.fill(),ee.restore()}}),k=[-.385,0,.385].map(ee=>{let Je=new me;Je.position.set(ee,-.005,Kn.d/2),c.add(Je);let at=ni(.176,.013,M);at.position.z=.006,Je.add(at);let A=new we(new pn(.172,64),_);A.position.z=.0015,Je.add(A);let H=new me;H.position.z=.018,Je.add(H);for(let N=0;N<9;N++){let q=new me;q.rotation.z=N/9*Os;let pe=mn(R,S);pe.rotation.x=.38,q.add(pe),H.add(q)}let ie=St(.046,.05,.03,v,32);ie.rotation.x=Math.PI/2,ie.position.z=.016,H.add(ie);let j=new we(new pn(.031,32),E);j.position.z=.0315,H.add(j);let K=new bt({map:L,transparent:!0,opacity:0,depthWrite:!1,roughness:.6}),Ve=new we(new Yi(.054,.168,48,1),K);return Ve.position.z=.047,Ve.userData.noAO=!0,Ve.renderOrder=3,Je.add(Ve),{rotor:H,blurD:Ve,blurM:K}}),V=2400,D=Ud.LOOP/V,W=new Float32Array(V+1),$=1.1,Y=30,he=ee=>Mt($,Y,je(vt.wake,vt.wake+.7,ee)*(1-je(vt.spinDown[0],vt.spinDown[1],ee)));for(let ee=1;ee<=V;ee++)W[ee]=W[ee-1]+he((ee-.5)*D)*D;let F=Os/9,te=Math.ceil(W[V]/F)*F/W[V];for(let ee=0;ee<=V;ee++)W[ee]*=te;let re=ee=>{let Je=Ce(ee/Ud.LOOP)*V,at=Math.min(V-1,Math.floor(Je));return Mt(W[at],W[at+1],Je-at)},Ee=new me;Ee.position.set(Ld.x,Po,Ld.z),Ee.rotation.y=Ld.yaw,n.add(Ee);let Ge=gn(15985888,{rough:.85}),oe=Ke(1.32,.6,.05,.03,Ge,4);oe.position.y=.38,Ee.add(oe);let Oe=Ne(12750424,{rough:.55,coat:.3});[-.5,.5].forEach(ee=>{let Je=Ke(.16,.08,.22,.02,Oe,3);Je.position.set(ee,.04,0),Ee.add(Je)});let Q=ci(10330536,{rough:.3});sr.forEach(ee=>{let Je=St(Mp,Mp,.0035,Q,20);Je.rotation.x=Math.PI/2,Je.position.set(ee,Bc-Mp,.025+.00175),Ee.add(Je)});let ue=new we(new Ut(Va+.05,Co+.05),new An({transparent:!0,depthWrite:!1,map:sn(400,300,(ee,Je,at)=>{ee.clearRect(0,0,Je,at),ee.strokeStyle="rgba(36,33,30,0.8)",ee.lineWidth=10,ee.lineCap="round",ee.setLineDash([22,18]),or(ee,12,12,Je-24,at-24,18),ee.stroke()})}));ue.position.set(sr[0],Bc+Jr,cx+.0015),ue.userData.noAO=!0,ue.userData.decal=!0,Ee.add(ue);let I=ir(Va,Co,.02);I.holes.push(Ic(Va-2*Dd,Co-2*Dd,.008));let ve=document.createElement("canvas");ve.width=Io,ve.height=Lo;let qe=ve.getContext("2d"),Pe=new Fn(ve);Pe.colorSpace=an,Pe.anisotropy=8;let Xe=ci(5593183,{rough:.4}),Fe=[0,1,2].map(ee=>{let Je=new me;n.add(Je);let at=new me;at.position.y=Jr,Je.add(at),at.add(qn(I,Hc,Oe,{bevel:.006,curve:12}));let A=Ke(Va-.012,Co-.012,.006,.006,gn(14998733),2);A.position.z=-Hc/2+.003,at.add(A);let H=Ke(.05,.008,.0035,.0015,Xe,2);H.position.set(0,-Jr+.004,-Hc/2-.00175),H.userData.inlay=!0,at.add(H);let ie=new bt({map:ee===0?Pe:t[ee],emissive:16777215,emissiveMap:ee===0?Pe:t[ee],emissiveIntensity:.22,roughness:.7}),j=new we(new Ut(Va-2*Dd+.006,Co-2*Dd+.006),ie);return j.position.z=-Hc/2+.0075,j.receiveShadow=!0,j.userData.noAO=!0,at.add(j),{g:Je,body:at,picM:ie}}),O=new Hn(new w(0,1,0),1e3);Fe[0].g.traverse(ee=>{ee.isMesh&&(ee.material=ee.material.clone(),ee.material.clippingPlanes=[O],ee.material.clipShadows=!0)});let Z=.44,J=.27,Ae=Ne(16513266,{rough:.5,coat:.3});function de(ee,Je){let at=new me;at.position.set(...lx[ee]),n.add(at);let A=new me;A.rotation.x=-.28,at.add(A),A.add(Ke(Z,J,.045,.03,Ae,4));let H=document.createElement("canvas");H.width=512,H.height=310;let ie=new Fn(H);ie.colorSpace=an,ie.anisotropy=8;let j=new we(new Ut(Z-.02,J-.02),new bt({map:ie,roughness:.6,emissive:16777215,emissiveMap:ie,emissiveIntensity:.12}));j.position.z=.0235,j.userData.noAO=!0,A.add(j);let K=Wn(.017,Ne(Je,{rough:.3}),16);K.position.set(-Z/2-.004,-.02,0),A.add(K);let Ve=Wn(.017,Ne(Je,{rough:.3}),16);return Ve.position.set(Z/2+.004,-.02,0),A.add(Ve),{g:at,tilt:A,c:H,ctx:H.getContext("2d"),tex:ie,portIn:K,portOut:Ve,key:""}}let be={prompt:de("prompt",At.gold),model:de("model",At.blue),sampler:de("sampler",15327698)};be.prompt.portIn.visible=!1,be.prompt.g.rotation.y=.36,be.model.g.rotation.y=.08,be.sampler.g.rotation.y=-.22;function fe(ee,Je,at,A){ee.fillStyle="#fbf8f2",ee.fillRect(0,0,512,310),ee.fillStyle=at>.5?A:"#3a3b40",or(ee,0,0,512,78,22),ee.fill(),ee.fillRect(0,40,512,38),ee.fillStyle=at>.5&&A==="#f2b81c"?"#24211e":"#ffffff",ee.font="700 40px Manrope, Arial, sans-serif",ee.textBaseline="middle",ee.textAlign="left",ee.fillText(Je,30,41)}function G(ee,Je,at,A,H,ie){let j=Je.split(" "),K="",Ve=A;for(let N of j){let q=K?K+" "+N:N;ee.measureText(q).width>H&&K?(ee.fillText(K,at,Ve),K=N,Ve+=ie):K=q}return ee.fillText(K,at,Ve),[K,Ve]}let Se=new w,ke=new w;n.updateMatrixWorld(!0);let U=(ee,Je)=>{ee.g.updateMatrixWorld(!0);let at=ee[Je].getWorldPosition(new w);return n.worldToLocal(at)},ht=U(be.sampler,"portIn"),Be=U(be.sampler,"portOut"),et=U(be.prompt,"portOut"),_e=U(be.model,"portOut"),rt=U(be.model,"portIn"),Ze=(ee,Je,at=.22)=>new Ur(ee,ee.clone().add(new w(at,0,0)),Je.clone().add(new w(-at,0,0)),Je),$e=Ze(et,rt,.22),P=Ze(_e,ht,.22);s.updateMatrix();let T=new w(.52,.04,.11).applyMatrix4(s.matrix),X=Po+.0115,Te=new Mi([Be,Be.clone().add(new w(.06,-.006,-.012)),Be.clone().add(new w(.115,-.1,-.05)),new w(Be.x+.12,X+.025,Be.z-.2),new w(Be.x-.04,X,Be.z-.44),new w(Mt(Be.x,T.x,.6),X,Mt(Be.z,T.z,.6)+.05),new w(T.x+.05,X,T.z+.17),new w(T.x+.01,X+.014,T.z+.06),T],!1,"centripetal"),z=Ke(.06,.045,.04,.01,y,2);z.position.set(.52,.04,.105),z.userData.joint="wireS",s.add(z),be.prompt.portOut.userData.joint="wireP",be.model.portIn.userData.joint="wireP",be.model.portOut.userData.joint="wireM",be.sampler.portIn.userData.joint="wireM",be.sampler.portOut.userData.joint="wireS";let le=ee=>Ne(ee,{rough:.35,coat:.6}),xe=document.createElement("canvas");xe.width=128,xe.height=2;{let ee=xe.getContext("2d"),Je=ee.createImageData(128,2);for(let at=0;at<128;at++){let A=(at+.5)/128,H=at<2||at>125?0:Math.exp(-((A-.5)**2)/(2*.11*.11));for(let ie=0;ie<2;ie++){let j=(ie*128+at)*4;Je.data[j]=Je.data[j+1]=Je.data[j+2]=Math.round(255*H),Je.data[j+3]=255}}ee.putImageData(Je,0,0)}let ne=new Fn(xe);ne.colorSpace=ns;let se=13,Ue=ee=>ee*ee*(3-2*ee);function B(ee,Je,at,A,H,ie,j){let K=new fs(ee,Je,.009,se-1,!1);K.userData.deforming=!0;let Ve=K.attributes.position;Ve.setUsage(d0),K.computeBoundingSphere(),K.boundingSphere.radius+=.06;let N=new Float32Array(Je+1),q=new Float32Array(Je+1);for(let ft=0;ft<=Je;ft++)N[ft]=H(ft/Je),q[ft]=ie(ft/Je);let pe=ne.clone();pe.repeat.x=.11*ee.getLength()/.03,pe.needsUpdate=!0;let De=le(at);De.emissive=new ut(A),De.emissiveMap=pe,De.emissiveIntensity=0;let lt=mn(K,De);return lt.userData.joint=j,n.add(lt),{curve:ee,n:Je,P:Ve,rest:Float32Array.from(Ve.array),wa:N,wb:q,tex:pe,mat:De,m:lt,dA:new w,dB:new w}}let ge=.3;for(let ee=1;ee<=400;ee++)if(Te.getPointAt(ee/400,Se).y<=X+.0015){ge=ee/400;break}let ce=B($e,64,At.gold,16766810,ee=>1-Ue(ee),ee=>Ue(ee),"wireP"),Ye=B(P,64,At.blue,8038143,ee=>1-Ue(ee),ee=>Ue(ee),"wireM"),Ie=B(Te,160,3816256,16773570,ee=>1-Ue(Math.min(1,ee/ge)),()=>0,"wireS");function He(ee){let Je=ee.P.array,at=ee.rest,A=ee.dA,H=ee.dB;for(let ie=0;ie<=ee.n;ie++){let j=A.x*ee.wa[ie]+H.x*ee.wb[ie],K=A.y*ee.wa[ie]+H.y*ee.wb[ie],Ve=A.z*ee.wa[ie]+H.z*ee.wb[ie];for(let N=0,q=ie*se*3;N<se;N++,q+=3)Je[q]=at[q]+j,Je[q+1]=at[q+1]+K,Je[q+2]=at[q+2]+Ve}ee.P.needsUpdate=!0}let ot=ee=>{let Je=mi(ee,.16,0);return n.add(Je),Je},Rt=[{s:ot(16766810),cable:ce,span:vt.beadP},{s:ot(8038143),cable:Ye,span:vt.beadM},{s:ot(16773570),cable:Ie,span:vt.beadS}],We=(ee,Je,at)=>(Ee.updateMatrix(),new w(ee,Je,at).applyMatrix4(Ee.matrix)),mt=new w(-.08,Kn.y0+Kn.h+.25,0).applyMatrix4(s.matrix),Pt=We(sr[0],Bc+Jr+.06,bp+.05),it=We(sr[2],Bc+Jr+Ep,bp+.05),Nt=gi(n,[{t:vt.pop+.05,pos:[mt.x,mt.y+.1,mt.z],n:12,spread:.36,color:16769674,size:.09},{t:vt.fly[1]+vt.hook+.02,pos:[Pt.x,Pt.y,Pt.z],n:9,spread:.26,color:16771488,size:.075},{t:vt.leave[0]+.25,pos:[it.x,it.y,it.z],n:10,spread:.3,color:16771488,size:.08}]),_t=0,ae=-1,Qe=-1,dt=-2,Et=new Wt,Bt=new Wt,en=new On,qt=new w(0,1,0),rn=new Wt().setFromAxisAngle(qt,za.yaw),Qn=new Wt().setFromAxisAngle(qt,Ld.yaw);Ee.updateMatrix();let vi=Ee.matrix.clone(),ki=(ee,Je)=>Je.set(ee,Bc,bp).applyMatrix4(vi),_i=new w,Dn=new w,Sn=new w;function Gi(ee,Je,at,A,H,ie,j,K,Ve){ee.g.quaternion.copy(at),ee.g.scale.set(A,H,ie),_i.set(j*A,K*H,Ve*ie).applyQuaternion(at),ee.g.position.copy(Je).sub(_i)}function yn(ee,Je,at,A,H=1){en.set(0,0,A),Bt.setFromEuler(en),Et.copy(Qn).multiply(Bt),ki(Je,Sn),Sn.y+=at,H===1?Gi(ee,Sn,Et,1,1,1,0,0,0):(Sn.y+=Jr,Gi(ee,Sn,Et,H,H,H,0,Jr,0))}function En(ee){let[Je,at]=vt.move,A=Je+.15,H=at-.12,ie=Ep*(Re.io2(Ce((ee-Je)/.15))-Re.in2(Ce((ee-H)/.12))),j=Ce((ee-A)/(H-A));return{lift:ie,x:Re.io3(j),sw:-.06*Math.sin(2*Math.PI*j)+.05*Zt(ee,at,1.3,4.5)}}function wi(ee,Je){ee<ae-Ud.LOOP/2&&_t++,ae=ee;let at=Tp.length,A=(_t%at+at)%at,H=(A+at-1)%at,ie=(A+at-2)%at;A!==Qe&&(Fe[1].picM.map=t[H],Fe[1].picM.emissiveMap=t[H],Fe[2].picM.map=t[ie],Fe[2].picM.emissiveMap=t[ie],Qe=A,dt=-2);let j=Ce((ee-vt.steps[0])/(vt.steps[1]-vt.steps[0])),K=ee<vt.rise[0]?-1:Math.min(kc,Math.floor(j*kc+1e-6));K!==dt&&(UE(qe,e[A],i[A],K<0?-1:K/kc,Math.max(0,K)),Pe.needsUpdate=!0,dt=K);let Ve=Ce((ee-vt.type[0])/(vt.type[1]-vt.type[0])),N=je(vt.type[0]-.1,vt.type[0]+.05,ee)*(1-je(vt.spinDown[0],vt.spinDown[1],ee)),q=je(vt.model-.05,vt.model+.05,ee)*(1-je(vt.spinDown[0],vt.spinDown[1],ee)),pe=je(vt.samp-.05,vt.samp+.05,ee)*(1-je(vt.spinDown[0]+.3,vt.spinDown[1],ee)),De=Tp[A].prompt,lt=Math.round(De.length*Ve),ft=Ve>0&&Ve<1||ee>vt.type[0]&&ee<vt.beadP[0]&&Math.floor(Je*3)%2===0?1:0,tt=be.prompt,kt=`${A}|${lt}|${ft}|${N>.5}`;if(kt!==tt.key){let ze=tt.ctx;fe(ze,"Prompt",N,"#f2b81c"),ze.fillStyle="#24211e",ze.font="600 34px Manrope, Arial, sans-serif",ze.textBaseline="top",ze.textAlign="left";let[st,Xt]=G(ze,De.slice(0,lt),30,104,452,48);ft&&(ze.fillStyle="#2f6fe8",ze.fillRect(30+ze.measureText(st).width+4,Xt+2,4,36)),tt.tex.needsUpdate=!0,tt.key=kt}let on=be.model,tn=`${q>.5}`;if(tn!==on.key){let ze=on.ctx;fe(ze,"Model",q,"#2f6fe8"),ze.save(),ze.translate(120,196);let st=58;ze.fillStyle="#2f6fe8",ze.beginPath(),ze.moveTo(0,-st),ze.lineTo(st*.87,-st/2),ze.lineTo(0,0),ze.lineTo(-st*.87,-st/2),ze.closePath(),ze.fill(),ze.fillStyle="#2557c0",ze.beginPath(),ze.moveTo(-st*.87,-st/2),ze.lineTo(0,0),ze.lineTo(0,st),ze.lineTo(-st*.87,st/2),ze.closePath(),ze.fill(),ze.fillStyle="#1d4499",ze.beginPath(),ze.moveTo(st*.87,-st/2),ze.lineTo(0,0),ze.lineTo(0,st),ze.lineTo(st*.87,st/2),ze.closePath(),ze.fill(),ze.restore(),ze.fillStyle="#d9d1c2",or(ze,230,150,220,22,11),ze.fill(),or(ze,230,196,170,22,11),ze.fill(),or(ze,230,242,200,22,11),ze.fill(),on.tex.needsUpdate=!0,on.key=tn}let nn=be.sampler,Nn=K<0?0:K/kc,pt=`${pe>.5}|${Nn}|${A}`;if(pt!==nn.key){let ze=nn.ctx;fe(ze,"Sampler",pe,"#f2b81c"),ze.fillStyle="#e4dccd",or(ze,30,102,176,132,14),ze.fill(),K>=0&&(ze.save(),or(ze,30,102,176,132,14),ze.clip(),ze.drawImage(ve,30,102,176,132),ze.restore()),ze.fillStyle="#e6dfd2",or(ze,232,150,250,30,15),ze.fill(),Nn>0&&(ze.fillStyle="#f2b81c",or(ze,232,150,Math.max(30,250*Nn),30,15),ze.fill()),ze.fillStyle="#7b7468",ze.font="700 30px Manrope, Arial, sans-serif",ze.textBaseline="middle",ze.textAlign="left",ze.fillText(`${Math.max(0,K)} / ${kc}`,232,222),nn.tex.needsUpdate=!0,nn.key=pt}Object.entries(be).forEach(([ze,st],Xt)=>{let bn=lx[ze];st.g.position.set(bn[0],bn[1]+.012*Math.sin(Je*1.7+Xt*2.1),bn[2]);let Ai=ze==="prompt"?Tt(ee,vt.type[0]-.05,.25):ze==="model"?Tt(ee,vt.model,.25):Tt(ee,vt.samp,.25)+.6*Tt(ee,vt.steps[1],.22);st.tilt.scale.setScalar(1+.08*Ai),st.g.updateMatrix(),st.tilt.updateMatrix()});let Pn=(ze,st,Xt)=>Xt.copy(ze[st].position).applyMatrix4(ze.tilt.matrix).applyMatrix4(ze.g.matrix);Pn(be.prompt,"portOut",ce.dA).sub(et),Pn(be.model,"portIn",ce.dB).sub(rt),He(ce),Pn(be.model,"portOut",Ye.dA).sub(_e),Pn(be.sampler,"portIn",Ye.dB).sub(ht),He(Ye),Pn(be.sampler,"portOut",Ie.dA).sub(Be),He(Ie),Rt.forEach(ze=>{let st=ze.cable,Xt=Ce((ee-ze.span[0])/(ze.span[1]-ze.span[0])),bn=ee>ze.span[0]&&ee<ze.span[1];if(ze.s.visible=bn,!bn){st.mat.emissiveIntensity=0;return}let Ai=Re.io2(Xt),cr=Math.min(1,Xt/.06,(1-Xt)/.06);st.tex.offset.x=.5-Ai*st.tex.repeat.x,st.mat.emissiveIntensity=2.8*cr;let nl=Math.round(Ai*st.n);st.curve.getPointAt(Ai,Se).addScaledVector(st.dA,st.wa[nl]).addScaledVector(st.dB,st.wb[nl]),ze.s.position.copy(Se),ze.s.material.opacity=(.75*Math.sin(Math.PI*Xt)+.25)*cr});let $t=je(vt.wake,vt.wake+.5,ee)*(1-je(vt.spinDown[0],vt.spinDown[1],ee)),Es=re(ee);k.forEach((ze,st)=>{ze.rotor.rotation.z=-(Es+st*.7),ze.blurM.opacity=.85*je(8,22,he(ee)),ze.blurD.rotation.z=-(Es*.15)}),x.emissiveIntensity=.45+.15*Math.sin(Je*1.6)+2.4*$t;let Bn=Zt(ee,vt.wake,7,6)*.03+.0025*$t*Math.sin(Je*61);c.position.x=Bn*.1,c.rotation.z=Bn*.4,c.scale.set(1,1+.03*Tt(ee,vt.pop-.08,.2),1);let si=Fe[0],Wi=ee<vt.rise[0]?0:ee<vt.rise[1]?.42*Re.outBack(Ce((ee-vt.rise[0])/(vt.rise[1]-vt.rise[0]))):Mt(.42,.86,je(vt.rise[1],vt.steps[1],ee)),ui=Kn.y0+Kn.h,Ot=LE*rr+.0155,ln=ui-.01;if(ee<vt.fly[0]?(g.updateWorldMatrix(!0,!1),Dn.set(0,1,0).transformDirection(g.matrixWorld),Sn.set(0,.004,0).applyMatrix4(g.matrixWorld),O.setFromNormalAndCoplanarPoint(Dn,Sn)):O.set(qt,1e3),ee<vt.pop)si.g.visible=Wi>.001,Se.set(-.08,ln+Wi*Ot,0).applyMatrix4(s.matrix),Gi(si,Se,rn,rr,rr,rr,0,Sp,0);else if(ee<vt.fly[0]){let ze=Ce((ee-vt.pop)/(vt.fly[0]-vt.pop)),st=1+.06*Tt(ee,vt.pop,.2);Se.set(-.08,ln+Mt(.86,1,Re.out3(ze))*Ot+.16*Math.sin(Math.PI*Math.min(1,ze*1.3)),0).applyMatrix4(s.matrix),si.g.visible=!0,Gi(si,Se,rn,rr/Math.sqrt(st),rr*st,rr,0,Sp,0)}else if(ee<vt.fly[1]){let ze=Ce((ee-vt.fly[0])/(vt.fly[1]-vt.fly[0])),st=Re.io3(ze),Xt=ke.set(-.08,ln+Ot,0).applyMatrix4(s.matrix);Xt.y-=Sp*rr;let bn=ki(sr[0],Sn);bn.y+=ax;let Ai=Dn.copy(Xt).lerp(bn,.5);Ai.y=Math.max(Xt.y,bn.y)+.4,Se.copy(Xt).multiplyScalar((1-st)*(1-st)).addScaledVector(Ai,2*st*(1-st)).addScaledVector(bn,st*st),Et.copy(rn).slerp(Qn,st),en.set(0,0,.16*Math.sin(Math.PI*st)),Bt.setFromEuler(en),Et.multiply(Bt);let cr=Mt(rr,1,st);si.g.visible=!0,Gi(si,Se,Et,cr,cr,cr,0,0,0)}else{let ze=Re.in2(Ce((ee-vt.fly[1])/vt.hook)),st=En(ee);si.g.visible=!0,yn(si,Mt(sr[0],sr[1],st.x),ax*(1-ze)+st.lift,.2*Zt(ee,vt.fly[1]+vt.hook,1.25,2.4)+st.sw)}{let[ze,st]=vt.leave,Xt=1-Re.in3(Ce((ee-ze-.1)/(st-ze-.1)));Fe[2].g.visible=Xt>.002,yn(Fe[2],sr[2],Ep*Re.io2(Ce((ee-ze)/.15)),0,Math.max(.001,Xt));let bn=En(ee);Fe[1].g.visible=!0,yn(Fe[1],Mt(sr[1],sr[2],bn.x),bn.lift,bn.sw)}return Nt(ee),[{pos:new w(za.x+.1,Po+.4,za.z+.45),color:7314687,intensity:.05+.3*$t,distance:1.6},{pos:new w(mt.x,mt.y+.1,mt.z+.3),color:16769696,intensity:.22*Tt(ee,vt.pop,.6),distance:1.2}]}return{group:n,update:wi}}var Pp={};Ts(Pp,{build:()=>FE,meta:()=>Rp});var Rp={LOOP:12.5,targetY:.55,stillAt:5.95,tall:1.5},Er=Cn,rs=Math.PI*2,Le={ring:.45,sheets:[.9,1.32,1.74],sheetDur:1.1,work:[2.6,3.75],outA:[3.8,4.3],hopA:[4.3,4.75],penA:[4.82,5.22],drawA:[5.25,5.85],penAway:[5.95,6.3],fold:6.2,fly:[6.38,7.9],outB:[6.5,7],hopB:[7,7.45],penB:[7.6,7.98],shake:[8,8.6],penHome:[8.65,9.15],crumple:[8.95,9.1],ballHop:[9.12,9.5],ballDrop:[9.5,9.68],learn:9.65},Kr={x:-.62,z:-.1,yaw:.25,s:1.3},qa={x:.34,z:-.84,yaw:-.16,s:1.25},ss={x:.6,z:.5,yaw:-.22,tilt:-.14,s:1.3},Od=[1.1,.14],Cp=.26,Qr=.46,Ap=.4275,zc=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},Vc=(n,e,t,i)=>{let s=n.createLinearGradient(0,e,0,t);return i.forEach(([r,o])=>s.addColorStop(r,o)),s},kd=[(n,e,t)=>{n.fillStyle=Vc(n,0,t,[[0,"#f2b45a"],[1,"#2f4f9e"]]),n.fillRect(0,0,e,t),n.fillStyle="#24211e",[[.08,.5,.12],[.24,.32,.1],[.38,.58,.14],[.56,.22,.1],[.7,.44,.12],[.84,.36,.1]].forEach(([i,s,r])=>n.fillRect(i*e,s*t,r*e,t)),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.72,t*.2,t*.08,0,rs),n.fill()},(n,e,t)=>{n.fillStyle=Vc(n,0,t*.62,[[0,"#9cc0ff"],[1,"#e9f0ff"]]),n.fillRect(0,0,e,t),n.fillStyle=Vc(n,t*.62,t,[[0,"#3e63b5"],[1,"#1d3471"]]),n.fillRect(0,t*.62,e,t),n.fillStyle="#dc4a3a",n.fillRect(e*.18,t*.5,e*.62,t*.12),n.fillStyle="#24211e",n.fillRect(e*.16,t*.6,e*.66,t*.06),n.fillStyle="#f4ede1",n.fillRect(e*.56,t*.36,e*.16,t*.14)},(n,e,t)=>{n.fillStyle=Vc(n,0,t,[[0,"#2f6fe8"],[1,"#bcd3ff"]]),n.fillRect(0,0,e,t),n.fillStyle="#ffffff",[[.25,.3,.12],[.7,.22,.1]].forEach(([i,s,r])=>{n.beginPath(),n.arc(i*e,s*t,r*e,0,rs),n.arc(i*e+r*e,s*t+4,r*e*.8,0,rs),n.fill()}),n.fillStyle="#f4ede1",n.save(),n.translate(e*.5,t*.62),n.rotate(-.3),n.beginPath(),n.ellipse(0,0,e*.26,t*.05,0,0,rs),n.fill(),n.fillRect(-e*.06,-t*.2,e*.1,t*.4),n.restore()},(n,e,t)=>{n.fillStyle=Vc(n,0,t*.6,[[0,"#1f3570"],[1,"#f0b55a"]]),n.fillRect(0,0,e,t),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.5,t*.62,t*.14,0,rs),n.fill(),n.fillStyle="#c98a46",n.beginPath(),n.moveTo(0,t),n.quadraticCurveTo(e*.3,t*.5,e*.6,t*.72),n.quadraticCurveTo(e*.85,t*.6,e,t*.7),n.lineTo(e,t),n.closePath(),n.fill()}];function Fd(n,e,t,i,s){if(n.fillStyle="#fbf8f2",n.fillRect(0,0,e,t),n.save(),zc(n,14,14,e-28,t*.5,16),n.clip(),kd[i%kd.length](n,e,t*.5+14),n.restore(),n.fillStyle="#dc4a3a",zc(n,e-128,t*.56,114,40,20),n.fill(),n.fillStyle="#ffffff",n.font='700 26px "Noto Naskh Arabic", "Geeza Pro", Tahoma, Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u0639\u0627\u062C\u0644",e-71,t*.56+21),n.fillStyle="#24211e",[[.66,.86],[.725,.7],[.79,.8]].forEach(([r,o])=>{zc(n,e-14-(e-28)*o,t*r,(e-28)*o,20,10),n.fill()}),n.fillStyle="#b8b0a2",[[.87,.6],[.91,.45]].forEach(([r,o])=>{zc(n,e-14-(e-28)*o,t*r,(e-28)*o,12,6),n.fill()}),n.fillStyle="#fedb2b",zc(n,14,t-30,46,12,6),n.fill(),s>0){let r=Ti.map(([l,c])=>[(l/Cp+.5)*e,(1-c/Qr)*t]);n.strokeStyle="#2f6fe8",n.lineWidth=15,n.lineCap="round",n.lineJoin="round",n.beginPath();let o=[Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])],a=(o[0]+o[1])*s;n.moveTo(...r[0]);for(let l=0;l<2&&a>0;l++){let c=Math.min(1,a/o[l]);n.lineTo(Mt(r[l][0],r[l+1][0],c),Mt(r[l][1],r[l+1][1],c)),a-=o[l]}n.stroke()}}var Ti=[[-.078,.26],[-.026,.2],[.088,.35]];function hx(n,e){let t=Math.hypot(Ti[1][0]-Ti[0][0],Ti[1][1]-Ti[0][1]),i=Math.hypot(Ti[2][0]-Ti[1][0],Ti[2][1]-Ti[1][1]),s=n*(t+i);return s<=t?e.set(Mt(Ti[0][0],Ti[1][0],s/t),Mt(Ti[0][1],Ti[1][1],s/t),0):(s-=t,e.set(Mt(Ti[1][0],Ti[2][0],s/i),Mt(Ti[1][1],Ti[2][1],s/i),0))}function FE(){let n=new me;n.add(Vn());let e=new w(0,1,0),t=new me;t.position.set(Kr.x,Er,Kr.z),t.rotation.y=Kr.yaw,t.scale.setScalar(Kr.s),n.add(t);let i=new me;t.add(i);let s=Ne(15854044,{rough:.42,coat:.5}),r=Ne(At.blue,{rough:.3,coat:.8}),o=Ne(1776672,{rough:.5});[[-.26,-.15],[.26,-.15],[-.26,.15],[.26,.15]].forEach(([N,q])=>{let pe=St(.045,.05,.06,o,20);pe.position.set(N,.03,q),i.add(pe)});let a=Ke(.72,.42,.46,.1,s,5);a.position.y=.27,i.add(a);let l=Ke(.75,.1,.49,.05,r,4);l.position.y=.49,l.userData.joint="antenna",i.add(l);let c=Na([[.072,0],[.08,.02],[.115,.095],[.163,.163],[.181,.182],[.185,.19],[.179,.197],[.168,.188],[.152,.17],[.107,.104],[.073,.046],[.057,.03]],new jt({color:At.blue,roughness:.3,clearcoat:.8,clearcoatRoughness:.12}),72,72),h=new me;h.position.set(-.12,.535,-.02),h.add(c),i.add(h);let u=new we(new pn(.06,40),gn(1381914));u.rotation.x=-Math.PI/2,u.position.y=.031,u.userData.decal=!0,h.add(u);let f=ci(12896463,{rough:.25}),d=Ne(At.red,{rough:.3,coat:.8}),p=mn(new zi(.034,28,14,0,rs,0,Math.PI/2),o);p.position.set(.2,.54,-.14),p.userData.joint="antenna",i.add(p);let y=[-1,1].map(N=>{let q=new me;q.position.set(.2,.54,-.14),q.rotation.z=-N*.38,i.add(q);let pe=St(.007,.009,.32,f,10);pe.position.y=.16,pe.userData.joint="antenna",q.add(pe);let De=Wn(.026,d,20);return De.position.y=.33,q.add(De),q}),m=St(.03,.034,.045,f,20);m.position.set(.22,.56,.1),i.add(m);let g=new jt({color:16776694,roughness:.05,transparent:!0,opacity:.45,clearcoat:1,depthWrite:!1}),x=new we(new zi(.058,32,20),g);x.position.set(.22,.635,.1),x.renderOrder=3,i.add(x);let b=new bt({color:0,emissive:16763210,emissiveIntensity:.15}),M=new we(new $s(.018,.004,8,24),b);M.position.set(.22,.63,.1),M.userData.noAO=!0,i.add(M);let _=mi(16766810,.42,0);_.position.set(.22,.635,.1),i.add(_);let S=Ke(.3,.028,.02,.01,o,2);S.position.set(.1,.12,.232),i.add(S);let v=[];for(let N=0;N<8;N++){let q=N/8*rs,pe=new bt({color:3816256,emissive:16766810,emissiveIntensity:0,roughness:.4}),De=Wn(.017,pe,14);De.position.set(-.17+Math.cos(q)*.065,.31+Math.sin(q)*.065,.232),De.userData.noAO=!0,i.add(De),v.push(pe)}let E=new me;E.position.set(.14,.31,.232),i.add(E),[-.035,0,.035].forEach(N=>{let q=Ke(.17,.012,.01,.005,Ne(14208959,{rough:.5}),2);q.position.y=N,E.add(q)});let C=new me;C.position.set(qa.x,Er,qa.z),C.rotation.y=qa.yaw,C.scale.setScalar(qa.s),n.add(C);let R=new me;R.position.y=.33,C.add(R);let L=St(.215,.215,.1,r,64);L.rotation.x=Math.PI/2,L.userData.joint="striker",R.add(L);let k=ni(.19,.016,ci(14014685,{rough:.22}));k.position.z=.052,R.add(k);let V=new we(new pn(.188,64),new bt({roughness:.6,map:sn(512,512,(N,q)=>{N.fillStyle="#fbf8f2",N.fillRect(0,0,q,q),N.translate(q/2,q/2);for(let pe=0;pe<60;pe++){N.save(),N.rotate(pe/60*rs);let De=pe%5===0,lt=pe%15===0;N.fillStyle="#24211e",N.fillRect(-(lt?7:De?4.5:2),-238,lt?14:De?9:4,lt?44:De?30:14),N.restore()}})}));V.position.z=.051,R.add(V);let D=Ne(2367774,{rough:.4}),W=(N,q,pe,De)=>{let lt=new me;lt.position.z=De,R.add(lt);let ft=Ke(q,N,.008,q*.45,pe,2);return ft.position.y=N/2-.02,lt.add(ft),lt},$=W(.11,.022,D,.058),Y=W(.16,.016,D,.066),he=W(.18,.006,Ne(At.red,{rough:.35}),.074);[$,Y,he].forEach(N=>{N.children[0].userData.joint="arbor"});let F=St(.016,.016,.008,D,20);F.rotation.x=Math.PI/2,F.position.z=.0822,F.userData.joint="arbor",R.add(F);let te=St(.005,.005,.03,D,12);te.rotation.x=Math.PI/2,te.position.z=.0632,te.userData.joint="arbor",R.add(te);let re=ci(15251786,{rough:.25}),Ee=[-1,1].map(N=>{let q=new me;q.position.set(N*.12,.17,0),q.rotation.z=-N*.55,R.add(q);let pe=mn(new zi(.075,32,16,0,rs,0,Math.PI/2),re);pe.position.y=.035,q.add(pe);let De=Wn(.014,re,12);return De.position.y=.112,q.add(De),q}),Ge=new me;Ge.position.set(0,.21,0),R.add(Ge);{let N=St(.006,.006,.08,f,8);N.position.y=.04,N.userData.joint="striker",Ge.add(N);let q=Wn(.016,re,12);q.position.y=.085,Ge.add(q)}[-1,1].forEach(N=>{let q=St(.016,.022,.16,D,12);q.position.set(N*.12,-.21,0),q.rotation.z=N*.45,R.add(q)});let oe=Ne(2367774,{rough:.6}),Oe=[];[-1,1].forEach(N=>[.27,.33].forEach((q,pe)=>{let De=[];for(let ft=0;ft<=10;ft++){let tt=-.55+ft/10*1.1;De.push(new w(N*(Math.cos(tt)*q-q),Math.sin(tt)*q,0))}let lt=mn(new fs(new Mi(De),20,.008,6),oe,{cast:!1});lt.position.x=N*q,lt.userData.mark=!0,R.add(lt),Oe.push({m:lt,j:pe})}));let Q=new me;Q.position.set(ss.x,Er,ss.z),Q.rotation.y=ss.yaw,Q.scale.setScalar(ss.s),n.add(Q);let ue=Ne(12750424,{rough:.55,coat:.3}),I=Ke(.3,.045,.12,.018,ue,3);I.position.y=.0225,Q.add(I);let ve=Ke(.24,.006,.022,.003,Ne(7031339,{rough:.6}),2);ve.position.set(0,.046,.005),ve.userData.joint="slot",Q.add(ve);let qe=1e3,Pe=new Hn(new w(0,1,0),qe),Xe=new Hn(new w(0,1,0),qe),Fe=new Hn(new w(0,1,0),qe),O=(N,q)=>(N.clippingPlanes=[q],N.clipShadows=!0,N),Z=N=>{let q=document.createElement("canvas");q.width=256,q.height=456;let pe=q.getContext("2d");Fd(pe,256,456,N,0);let De=new Fn(q);De.colorSpace=an,De.anisotropy=8;let lt=new me;n.add(lt);let ft=new me;lt.add(ft);let tt=Ke(Cp,Qr,.008,.012,O(gn(15986146,{rough:.7}),Pe),2);tt.position.y=Qr/2,tt.userData.joint="slot",ft.add(tt);let kt=O(new bt({map:De,roughness:.65,emissive:16777215,emissiveMap:De,emissiveIntensity:.1}),Pe),on=new we(new Ut(Cp*.97,Qr*.97),kt);return on.position.set(0,Qr/2,.0045),on.userData.noAO=!0,ft.add(on),{grp:lt,pivot:ft,g:pe,tex:De,variant:N,key:""}},J=Z(0),Ae=Z(1),de=new me;n.add(de);let be=1.35,fe=new Float32Array([.2,0,0,-.12,.012,-.13,-.12,0,0,.2,0,0,-.12,0,0,-.12,.012,.13,.2,0,0,-.12,-.055,0,-.12,0,0]),G=new un;G.setAttribute("position",new ri(fe,3)),G.computeVertexNormals();let Se=new we(G,new bt({color:16513266,roughness:.7,side:vn}));Se.castShadow=!1,de.add(Se);let ke=mn(new ds(.003,.003,.32,6),Ne(At.blue,{rough:.4}),{cast:!1});ke.rotation.z=Math.PI/2,ke.position.set(.04,.001,0),de.add(ke);let U=[];for(let N=0;N<12;N++){let q=Wn(1,gn(16447214,{rough:.95}),10,{cast:!1});q.userData.noAO=!0,n.add(q),U.push(q)}let ht=new mo(.05,2);{let N=ht.attributes.position,q=new w;for(let pe=0;pe<N.count;pe++){q.fromBufferAttribute(N,pe);let De=Math.sin(q.x*91.7+q.y*37.3)*Math.sin(q.y*53.1-q.z*71.9)*Math.sin(q.z*67.3+q.x*29.1);q.multiplyScalar(1+.16*De),N.setXYZ(pe,q.x,q.y,q.z)}ht.computeVertexNormals()}let Be=mn(ht,O(new bt({color:15986146,roughness:.82,flatShading:!0}),Fe));Be.visible=!1,n.add(Be);let et=new me;n.add(et);{let N=St(.0298,.0092,.048,Ne(15784373,{rough:.6}),6);N.position.y=.022+.024,et.add(N);let q=St(.0092,6e-4,.022,Ne(At.blue,{rough:.4}),12);q.position.y=.011,et.add(q);let pe=St(.03,.03,.28,Ne(At.blue,{rough:.3,coat:.8}),6);pe.position.y=.07+.14,et.add(pe);let De=St(.032,.032,.04,ci(12896463,{rough:.25}),24);De.position.y=.37,et.add(De);let lt=St(.03,.03,.035,Ne(At.red,{rough:.5}),24);lt.position.y=.4,et.add(lt);let ft=Wn(.03,Ne(At.red,{rough:.5}),20);ft.scale.y=.35,ft.position.y=.417,et.add(ft)}let _e=sn(128,168,(N,q,pe)=>{N.fillStyle="#fbf8f2",N.fillRect(0,0,q,pe),N.fillStyle="#24211e",N.fillRect(10,10,q-20,18),N.fillStyle="#9ab6ea",N.fillRect(10,36,54,40),N.fillStyle="#b8b0a2";for(let De=0;De<9;De++)N.fillRect(72,38+De*9,q-82,4),N.fillRect(10,84+De*9,q-20,4)}),rt=O(new bt({map:_e,roughness:.75,side:vn}),Xe),Ze=Le.sheets.map(()=>{let N=new we(new Ut(.2,.26),rt);return N.castShadow=!0,N.userData.noAO=!0,n.add(N),N});t.updateMatrix(),Q.updateMatrix();let $e=(N,q,pe)=>new w(N,q,pe).applyMatrix4(t.matrix),P=$e(-.12,.76,-.02),T=$e(-.12,.6,-.02),X=$e(.1,.12,.2),Te=$e(.1,.012,.6),z=new w(0,.045,.005).applyMatrix4(Q.matrix),le=new Wt().setFromAxisAngle(e,Kr.yaw),xe=new Wt().setFromEuler(new On(ss.tilt,ss.yaw,0,"YXZ")),ne=new Wt().setFromEuler(new On(-Math.PI/2,Kr.yaw,0,"YXZ")),se=new Mi([z.clone().add(new w(0,.26,0)),new w(1.05,.75,.25),new w(1.35,1.1,-.45),new w(1,1.45,-1.2),new w(.1,1.75,-1.9)],!1,"centripetal"),Ue=new w(Od[0],Er+Ap+5e-4,Od[1]),B=.242,ge=Qr/Kr.s,ce=.32,Ye=$e(.1,0,B+ge+.008);Ye.y=Er+.0042;let Ie=new Lt,He=(N,q,pe,De)=>De.set(N,q,pe).applyMatrix4(Ie),ot=N=>{let q=[[.03,.057],[.046,.073],[.104,.107],[.17,.152],[.188,.168],[.197,.179]];if(N>=.197)return .179;if(N<=.03)return .057;for(let pe=1;pe<q.length;pe++)if(N<=q[pe][0])return Mt(q[pe-1][1],q[pe][1],(N-q[pe-1][0])/(q[pe][0]-q[pe-1][0]));return .179},Rt=.5*Math.hypot(.2,.26),We=.535,mt=new w,Pt=new w,it=(N,q,pe,De,lt,ft,tt,kt)=>{N.updateWorldMatrix(!0,!1),mt.set(q,pe,De).transformDirection(N.matrixWorld),Pt.set(lt,ft,tt).applyMatrix4(N.matrixWorld),kt.setFromNormalAndCoplanarPoint(mt,Pt)},Nt=new Wt().setFromUnitVectors(e,new w(0,-1,0)),_t={hx:.15*ss.s,hz:.06*ss.s,yaw:ss.yaw},ae=z.clone().add(new w(0,Qr/2,0).applyQuaternion(xe)),Qe=Ui(n,[{t:Le.fold-.02,pos:[z.x,z.y+.26,z.z],n:9,spread:.2,size:.055,dur:.5,rise:.06,foot:{r:.3}},{t:Le.hopA[1],pos:[ss.x,Er,ss.z],n:6,spread:.16,size:.035,dur:.45,foot:_t},{t:Le.hopB[1],pos:[ss.x,Er,ss.z],n:6,spread:.16,size:.035,dur:.45,foot:_t},{t:Le.crumple[0]+.05,pos:[ae.x,ae.y-.05,ae.z],n:7,spread:.13,size:.04,dur:.4,rise:.05,foot:{r:.15}}]),dt=gi(n,[{t:Le.drawA[1]-.05,pos:[z.x,z.y+.3,z.z+.06],n:9,spread:.28,color:12375295,size:.08},{t:Le.learn,pos:[P.x+.32,P.y-.05,P.z+.1],n:10,spread:.26,color:16769674,size:.08}]),Et=new w,Bt=new w,en=new Wt,qt=new Wt,rn=new On(0,0,0,"YXZ"),Qn=0,vi=-1;function ki(N,q,pe,De,lt){let ft=q>pe[0]&&q<lt;if(N.grp.visible=ft,!!ft)if(N.grp.scale.setScalar(1),q<pe[0]+ce){let tt=Re.out2(Ce((q-pe[0])/ce));He(.1,.12,Mt(B-.01,B+ge+.008,tt),N.grp.position),N.grp.quaternion.copy(ne),N.pivot.quaternion.identity()}else if(q<pe[1]){let tt=Re.in2(Ce((q-pe[0]-ce)/(pe[1]-pe[0]-ce)));He(.1,.12,B+ge+.008,Bt),N.grp.position.lerpVectors(Bt,Ye,tt),N.grp.quaternion.copy(ne),N.pivot.quaternion.identity()}else if(q<De[1]){let tt=Ce((q-De[0])/(De[1]-De[0])),kt=Re.io3(tt);N.grp.position.lerpVectors(Ye,z,kt),N.grp.position.y+=.28*Math.sin(Math.PI*tt)*(q>De[0]?1:0),N.grp.quaternion.copy(ne).slerp(xe,Re.io3(Ce((q-De[0])/(De[1]-De[0])*1.2)))}else N.grp.position.copy(z),N.grp.quaternion.copy(xe),rn.set(.06*Zt(q,De[1],2.4,5),0,0),N.pivot.quaternion.setFromEuler(rn)}function _i(N,q){return q.copy(N).applyQuaternion(xe).add(z)}let Dn=new w(0,0,1).applyQuaternion(xe),Sn=new w(0,1,0).applyQuaternion(xe),Gi=new w(1,0,0).applyQuaternion(xe),yn=Dn.clone().multiplyScalar(.55).add(Sn.clone().multiplyScalar(.32)).add(Gi.clone().multiplyScalar(.8)).normalize(),En=new Wt().setFromUnitVectors(e,yn),wi=(N,q,pe)=>_i(new w(N,q,pe),new w),ee=(N,q)=>_i(hx(N,new w),new w).addScaledVector(Dn,q),Je=Ue.clone().add(new w(0,.12,0)),at=wi(.05,.3,.12),A=N=>new Mi(N,!1,"centripetal"),H=A([Ue,Je,wi(.34,.44,.2),ee(0,.036)]),ie=A([ee(1,.066),wi(.34,.46,.2),Je,Ue]),j=A([Ue,Je,wi(.34,.44,.22),at]),K=A([at,wi(.34,.46,.22),Je,Ue]);function Ve(N,q){N<vi-Rp.LOOP/2&&Qn++,vi=N;let pe=Qn*2%kd.length,De=(Qn*2+1)%kd.length,lt=Re.outBack(Ce((N-Le.ring)/.35)),ft=(Qn+lt)*10;Y.rotation.z=-ft/60*rs,$.rotation.z=-ft/720*rs-1.1,he.rotation.z=-(N/Rp.LOOP)*rs;let tt=Ce((N-Le.ring)/.05)*(1-je(Le.ring+.6,Le.ring+.9,N)),kt=Math.sin(q*70)*tt;R.rotation.z=.05*kt,Ge.rotation.z=.5*Math.sin(q*90)*tt,Ee.forEach((gt,It)=>{gt.rotation.z=(It?-1:1)*.55+.06*kt});let on=Qt(N,Le.ring+.05,.3,.06,{crouch:.1,stretch:.08});R.position.y=.33+on.y,R.scale.set(1/Math.sqrt(on.sq),on.sq,1),Oe.forEach(({m:gt,j:It})=>{let $n=Tt(N,Le.ring+.05+It*.08,.6);gt.visible=$n>.005,gt.scale.setScalar(Math.max(.001,1.1*Re.out2($n)))});let tn=je(Le.work[0]-.1,Le.work[0]+.1,N)*(1-je(Le.work[1]-.05,Le.work[1]+.1,N));v.forEach((gt,It)=>{let $n=((q*1.6-It/8)%1+1)%1;gt.emissiveIntensity=tn*(.3+2.4*Math.pow(1-$n,4))});let nn=Le.sheets.reduce((gt,It)=>gt+Tt(N,It+Le.sheetDur-.08,.25),0)+Tt(N,Le.ballDrop[1]-.08,.25),Nn=Qt(N,Le.work[1]+.02,.24,.05,{crouch:.08,stretch:.06}),pt=Tt(N,Le.learn-.05,1.4),Pn=Qt(N,Le.learn+.25,.28,.06,{crouch:.1,stretch:.08}),$t=(1-.05*nn)*Nn.sq*Pn.sq*(1+.012*tn*Math.sin(q*28));i.scale.set(1/Math.sqrt($t),$t,1/Math.sqrt($t)),i.position.y=Nn.y+Pn.y,y.forEach((gt,It)=>{gt.rotation.z=(It?.38:-.38)+.08*Zt(N,Le.ring+.6,3,3)*(It?-1:1)+.12*Zt(N,Le.work[1],2.5,3)+.04*tn*Math.sin(q*9+It)}),b.emissiveIntensity=.15+3.2*pt,_.material.opacity=.9*pt,i.updateMatrix(),Ie.multiplyMatrices(t.matrix,i.matrix),it(u,0,0,1,0,0,0,Xe),N>Le.outA[0]&&N<Le.outA[0]+ce||N>Le.outB[0]&&N<Le.outB[0]+ce?it(S,0,0,1,0,0,.01,Pe):Pe.set(e,qe),Ze.forEach((gt,It)=>{let $n=(N-Le.sheets[It])/Le.sheetDur;if(gt.visible=$n>0&&$n<1,!gt.visible)return;let Hs=.78;if($n<Hs){let as=$n/Hs,ko=Re.io2(as),Bo=je(.55,1,as);He(-.12,We+.3,-.02,Bt),gt.position.set(-1.55+It*.22,1.35+It*.1,-.55-It*.18).lerp(Bt,ko),gt.position.x+=.14*Math.sin(as*6+It*2)*(1-ko),gt.position.y+=.06*Math.sin(as*9+It)*(1-ko),gt.rotation.set(Mt(-.35+.55*Math.sin(as*7+It),-Math.PI/2,Bo),.5*Math.sin(as*5+It*1.7)*(1-Bo),.6*Math.sin(as*6+It*2)*(1-Bo)),gt.scale.setScalar(je(0,.15,as)+.001)}else{let as=($n-Hs)/(1-Hs),ko=.45*as+.55*as*as,Bo=Mt(.3,-.03,ko);He(-.12,We+Bo,-.02,gt.position),gt.rotation.set(-Math.PI/2,0,5*ko),gt.scale.setScalar(Math.max(.001,Math.min(1,(ot(Bo)-.012)*Kr.s/Rt)))}});let Bn=`${pe}|0`;N<Le.drawA[0]&&J.key!==Bn&&(Fd(J.g,256,456,pe,0),J.tex.needsUpdate=!0,J.key=Bn),Ae.key!==`${De}`&&(Fd(Ae.g,256,456,De,0),Ae.tex.needsUpdate=!0,Ae.key=`${De}`);let si=Ce((N-Le.drawA[0])/(Le.drawA[1]-Le.drawA[0]));if(N>=Le.drawA[0]){let gt=`${pe}|${si.toFixed(2)}`;J.key!==gt&&(Fd(J.g,256,456,pe,Re.io2(si)),J.tex.needsUpdate=!0,J.key=gt)}let Wi=(gt,It)=>{let $n=Math.max(.001,1-It);gt.grp.scale.setScalar($n),gt.grp.position.copy(z).addScaledVector(Sn,Qr/2*(1-$n)),gt.pivot.quaternion.identity()};if(ki(J,N,Le.outA,Le.hopA,Le.fold+.05),J.grp.visible&&N>Le.fold-.1&&Wi(J,je(Le.fold-.1,Le.fold+.04,N)),ki(Ae,N,Le.outB,Le.hopB,Le.crumple[1]),Ae.grp.visible&&N>Le.crumple[0]&&Wi(Ae,Re.in2(Ce((N-Le.crumple[0])/(Le.crumple[1]-Le.crumple[0])))),Be.visible=N>Le.crumple[1]-.005&&N<Le.ballDrop[1],Fe.set(e,qe),Be.visible){let gt=Re.outBack(Ce((N-Le.crumple[1]+.005)/.12));if(He(-.12,We+.197+.11,-.02,Bt),N<Le.ballHop[0])Be.position.copy(ae);else if(N<Le.ballHop[1]){let $n=Ce((N-Le.ballHop[0])/(Le.ballHop[1]-Le.ballHop[0])),Hs=Re.io2($n);Be.position.lerpVectors(ae,Bt,Hs),Be.position.y+=.42*Math.sin(Math.PI*Hs)}else{let $n=Re.in2(Ce((N-Le.ballDrop[0])/(Le.ballDrop[1]-Le.ballDrop[0])));He(-.12,Mt(We+.197+.11,We-.06,$n),-.02,Be.position),Fe.copy(Xe)}Be.scale.setScalar(Math.max(.001,gt));let It=Ce((N-Le.ballHop[0])/(Le.ballDrop[1]-Le.ballHop[0]));Be.rotation.set(It*7.5,It*2.2,It*4.1)}let ui=Ce((N-Le.fly[0])/(Le.fly[1]-Le.fly[0]));if(de.visible=N>Le.fold+.045&&N<Le.fly[1],de.visible){let gt=Re.outBack(Ce((N-Le.fold-.045)/.22)),It=Re.in2(ui)*.65+Re.io3(ui)*.35;se.getPointAt(It,Et),se.getTangentAt(Math.min(.999,It+.001),Bt),de.position.copy(Et),N<Le.fly[0]&&(de.position.y=z.y+.26+.02*Math.sin(q*9));let $n=new Lt().lookAt(new w,N<Le.fly[0]?new w(1,.1,-.3).normalize().negate():Bt.clone().negate(),e);de.quaternion.setFromRotationMatrix($n),de.rotateY(-Math.PI/2),de.rotateX(.5*Math.sin(ui*5)*(1-ui)),de.scale.setScalar(Math.max(.001,be*gt*(1-je(.85,1,ui))))}U.forEach((gt,It)=>{let $n=Re.in2(ui)*.65+Re.io3(ui)*.35,Hs=$n-.065-It*.022;gt.visible=de.visible&&N>Le.fly[0]&&Hs>0,gt.visible&&(se.getPointAt(Hs,Et),gt.position.copy(Et),gt.scale.setScalar(.022*(1-It/U.length)*(1-je(.8,1,ui))+1e-4))});let Ot=Et.copy(Ue),ln=en.copy(Nt),ze=1,st=!0,Xt=gt=>_i(hx(gt,Bt),new w).add(Dn.clone().multiplyScalar(.006)),bn=_i(new w(.05,.3,0),new w).add(Dn.clone().multiplyScalar(.12)),Ai=(gt,It)=>gt.getPointAt(It,new w);if(N>=Le.penA[0]&&N<Le.penHome[1]&&(st=!1),N>=Le.penAway[1]&&N<Le.penB[0]&&(st=!0),N>=Le.penA[0]&&N<Le.drawA[0]){let gt=Re.io3(Ce((N-Le.penA[0])/(Le.penA[1]-Le.penA[0])));Ot=Ai(H,gt),ln=en.copy(Nt).slerp(En,gt),N>Le.penA[1]&&(Ot=Xt(0).add(Dn.clone().multiplyScalar(.03*(1-je(Le.penA[1],Le.drawA[0],N)))))}else if(N>=Le.drawA[0]&&N<Le.penAway[0])Ot=Xt(Re.io2(si)),ln=en.copy(En),rn.set(.05*Math.sin(q*30)*(si<1?1:0),0,0),qt.setFromEuler(rn),ln.multiply(qt),si>=1&&Ot.add(Dn.clone().multiplyScalar(.06*je(Le.drawA[1],Le.penAway[0],N)));else if(N>=Le.penAway[0]&&N<Le.penAway[1]){let gt=Re.io3(Ce((N-Le.penAway[0])/(Le.penAway[1]-Le.penAway[0])));Ot=Ai(ie,gt),ln=en.copy(En).slerp(Nt,gt)}else if(N>=Le.penB[0]&&N<Le.penHome[0]){let gt=Re.io3(Ce((N-Le.penB[0])/(Le.penB[1]-Le.penB[0])));Ot=Ai(j,gt),ln=en.copy(Nt).slerp(En,gt);let It=Ce((N-Le.shake[0])/(Le.shake[1]-Le.shake[0]));It>0&&It<1&&(rn.set(0,.55*Math.sin(It*rs*3)*Math.sin(Math.PI*It),0),qt.setFromEuler(rn),ln.premultiply(qt))}else if(N>=Le.penHome[0]&&N<Le.penHome[1]){let gt=Re.io3(Ce((N-Le.penHome[0])/(Le.penHome[1]-Le.penHome[0])));Ot=Ai(K,gt),ln=en.copy(En).slerp(Nt,gt)}let cr=gt=>{if(N<gt-.18||N>gt+.45)return 1;if(N<gt)return 1-.16*Re.out2((N-gt+.18)/.18);let It=N-gt;return It<.06?Mt(.84,1.08,Re.out2(It/.06)):1+.08*Math.exp(-(It-.06)*10)*Math.cos((It-.06)*18)},nl=gt=>{if(N<gt)return 1;let It=N-gt;return It<.045?Mt(1,.84,Re.out2(It/.045)):1-.16*Math.exp(-(It-.045)*9)*Math.cos((It-.045)*21)},uf=ze*cr(Le.penA[0])*cr(Le.penB[0])*nl(Le.penAway[1])*nl(Le.penHome[1]);if(!st)for(let gt of[Le.penA[0],Le.penB[0]]){let It=1-je(gt+.04,gt+.16,N);N>=gt&&It>0&&(Ot=Ot.clone().setY(Ot.y-Ap*(1-uf)*It))}if(st){let gt=(1-je(Le.penA[0]-.45,Le.penA[0]-.15,N))*(N<Le.penA[0]?1:0)+je(Le.penAway[1]+.1,Le.penAway[1]+.4,N)*(1-je(Le.penB[0]-.45,Le.penB[0]-.15,N))*(N>Le.penAway[1]&&N<Le.penB[0]?1:0)+je(Le.penHome[1]+.1,Le.penHome[1]+.4,N);rn.set(0,0,.035*Math.sin(q*2.2)*gt),qt.setFromEuler(rn),ln=en.copy(qt).multiply(Nt),Ot=Bt.set(0,Ap*uf,0).applyQuaternion(ln).negate().add(Et.set(Od[0],Er+5e-4,Od[1]))}return et.position.copy(Ot),et.quaternion.copy(ln),et.scale.set(1,uf,1),Qe(N),dt(N),[{pos:$e(-.17,.32,.45),color:16766810,intensity:.16*tn,distance:1},{pos:$e(.22,.8,.25),color:16766810,intensity:.35*pt,distance:1.3},{pos:new w(qa.x,Er+.6,qa.z+.45),color:16773590,intensity:.12*tt,distance:1.3}]}return{group:n,update:Ve}}var Op={};Ts(Op,{build:()=>HE,meta:()=>Up});var Up={LOOP:13,targetY:.58,stillAt:8.6,tall:1.72},Bd=Cn,Ip=Math.PI*2,wt={up1:.55,open1:[1,1.2],snap1:1.25,back1:[1.5,1.9],lamp:1.45,curtainsOpen:[1.75,2.75],leader:2.1,film:3.1,up2:9.5,open2:[9.95,10.15],snap2:10.2,back2:[10.45,10.85],curtainsClose:[10.3,11.2],lampOff:[10.55,11.15]},jr=.4,Lp={x:.02,z:-.86,yaw:.18},Hd={x:.86,z:.42},zd={x:-.74,z:.46},Dp=1,Np=.5625,Vd=.48,kE="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",BE=`
varying vec2 vUv;
uniform float uF; uniform float uLight; uniform float uTime;
float hash(float n){ return fract(sin(n) * 43758.5453123); }
vec3 leader(vec2 uv, float f){
  vec2 p = (uv - 0.5) * vec2(16.0 / 9.0, 1.0);
  float r = length(p);
  vec3 c = vec3(0.92, 0.88, 0.80);
  float a = mod(atan(p.x, p.y) + 6.28318, 6.28318);
  if (a < fract(f * 1.6) * 6.28318 && r < 0.42) c = vec3(0.76, 0.71, 0.62);
  c = mix(c, vec3(0.14), smoothstep(0.012, 0.0, abs(r - 0.36)));
  c = mix(c, vec3(0.14), smoothstep(0.010, 0.0, abs(r - 0.42)));
  c = mix(c, vec3(0.14), smoothstep(0.006, 0.0, abs(p.x)) * step(r, 0.42));
  c = mix(c, vec3(0.14), smoothstep(0.006, 0.0, abs(p.y)) * step(r, 0.42));
  return c;
}
float duneH(float x){ return 0.31 + 0.06 * sin(x * 5.2 + 0.8) + 0.035 * sin(x * 12.0 + 2.0); }
vec3 film(vec2 uv, float f){
  vec3 c = mix(vec3(0.22, 0.32, 0.60), vec3(0.04, 0.07, 0.19), smoothstep(0.2, 1.0, uv.y));
  c += vec3(0.5, 0.3, 0.1) * exp(-abs(uv.y - 0.32) * 8.0) * 0.45;
  for (int i = 0; i < 72; i++) {
    float fi = float(i);
    float t0 = 0.5 + hash(fi * 3.1) * 4.4;
    if (f < t0) continue;
    float k = clamp((f - t0) / 1.9, 0.0, 1.0);
    float x0 = 0.08 + 0.84 * hash(fi * 7.7);
    vec2 a = vec2(x0, duneH(x0) - 0.01);
    vec2 b = vec2(0.04 + 0.92 * hash(fi * 1.3), 0.5 + 0.46 * hash(fi * 5.9));
    float e = k * k * (3.0 - 2.0 * k);
    vec2 p = mix(a, b, e) + vec2(0.025 * sin(k * 7.0 + fi), 0.0) * (1.0 - k);
    float d = length((uv - p) * vec2(16.0 / 9.0, 1.0));
    float sz = mix(0.008, 0.0055, e);
    float tw = k >= 1.0 ? 0.6 + 0.4 * sin(uTime * 3.0 + fi * 1.7) : 1.0;
    vec3 gc = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.96, 0.84), smoothstep(0.35, 1.0, k));
    c += gc * (smoothstep(sz, 0.0, d) * 1.5 + smoothstep(sz * 4.5, 0.0, d) * 0.22) * tw;
  }
  float h1 = duneH(uv.x), h2 = 0.2 + 0.05 * sin(uv.x * 4.0 + 2.5) + 0.02 * sin(uv.x * 9.0);
  if (uv.y < h1) c = mix(vec3(0.86, 0.61, 0.33), vec3(0.62, 0.40, 0.20), clamp((h1 - uv.y) * 4.0, 0.0, 1.0));
  if (uv.y < h2) c = mix(vec3(0.94, 0.71, 0.41), vec3(0.76, 0.51, 0.27), clamp((h2 - uv.y) * 5.0, 0.0, 1.0));
  return c;
}
void main(){
  vec3 off = vec3(0.86, 0.83, 0.77) * 0.5;
  vec3 c = off;
  if (uF >= 0.0) {
    vec3 img = uF < 1.0 ? leader(vUv, uF) : film(vUv, uF - 1.0);
    c = mix(off, img * (0.96 + 0.04 * sin(uTime * 47.0)), uLight);
  }
  vec2 q = vUv - 0.5; c *= 1.0 - 0.6 * dot(q, q);
  gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function HE(){let n=new me;n.add(Vn());let e=new w(0,1,0),t=Ne(12158810,{rough:.55,coat:.3}),i=ci(15251786,{rough:.25}),s=Ne(2763568,{rough:.45,coat:.4}),r=new me;r.position.set(Lp.x,Bd,Lp.z),r.rotation.y=Lp.yaw,n.add(r);let o=Ke(1.46,.09,.36,.03,t,4);o.position.y=.045,r.add(o),[-.7,.7].forEach(ae=>{let Qe=St(.018,.022,.98,i,16);Qe.position.set(ae,.09+.49,-.1),r.add(Qe);let dt=Wn(.032,i,16);dt.position.set(ae,1.085,-.1),r.add(dt)});let a=St(.012,.012,1.4,i,12);a.rotation.z=Math.PI/2,a.position.set(0,1.03,-.1),r.add(a);let l=Ke(Dp+.07,Np+.07,.035,.012,s,3);l.position.set(0,.09+Vd,-.13),r.add(l),[-.4,.4].forEach(ae=>{let Qe=Ke(.04,.2,.06,.012,s,2);Qe.position.set(ae,.09+.1,-.13),r.add(Qe)});let c={uF:{value:-1},uLight:{value:0},uTime:{value:0}},h=new dn({uniforms:c,vertexShader:kE,fragmentShader:BE,toneMapped:!0,fog:!1}),u=new we(new Ut(Dp,Np),h);u.position.set(0,.09+Vd,-.11),u.userData.noAO=!0,r.add(u);let f=new jt({color:11743274,roughness:.75,sheen:1,sheenRoughness:.35,sheenColor:new ut(16763304),side:vn}),d=.72,p=.93,y=.71/d,m=(()=>{let ae=new Ut(d,p,56,12);ae.translate(d/2,-p/2,0);let Qe=ae.attributes.position;for(let dt=0;dt<Qe.count;dt++){let Et=Qe.getX(dt),Bt=Qe.getY(dt),en=-Bt/p;Qe.setZ(dt,(.022+.012*en)*Math.sin(Et/d*7*Ip)+.01*Math.sin(Et/d*3*Ip+1))}return ae.computeVertexNormals(),ae})(),g=[-1,1].map(ae=>{let Qe=new me;Qe.position.set(ae*.71,1.02,-.044),r.add(Qe);let dt=mn(m,f);return dt.scale.x=ae<0?1:-1,Qe.add(dt),Qe}),x=(()=>{let ae=new Ut(1.5,.17,80,6),Qe=ae.attributes.position;for(let dt=0;dt<Qe.count;dt++){let Et=Qe.getX(dt),Bt=Qe.getY(dt),en=Math.abs(Math.sin(Et/1.5*5*Math.PI));Bt<-.04&&Qe.setY(dt,Bt-.035*en),Qe.setZ(dt,.018*Math.sin(Et/1.5*22*Math.PI))}return ae.computeVertexNormals(),ae})(),b=mn(x,f);b.position.set(0,1,.01),r.add(b),r.updateMatrix();let M=(ae,Qe,dt)=>new w(ae,Qe,dt).applyMatrix4(r.matrix),_=new me;_.position.set(Hd.x,Bd,Hd.z),n.add(_);let S=M(0,.09+Vd,-.11);_.rotation.y=Math.atan2(S.x-Hd.x,S.z-Hd.z);let v=Ke(.42,.24,.42,.03,t,3);v.position.y=.12,_.add(v),[-.07,.07].forEach(ae=>{let Qe=Ke(.43,.008,.43,.004,Ne(9397312,{rough:.6}),2);Qe.position.y=.12+ae,_.add(Qe)});let E=new me;E.position.y=.24,_.add(E);let C=Ne(3816515,{rough:.32,coat:.7}),R=ci(14014685,{rough:.18}),L=Ke(.26,.2,.42,.05,C,4);L.position.y=.1,E.add(L);let k=St(.055,.06,.14,R,32);k.rotation.x=Math.PI/2,k.position.set(0,.1,.27),E.add(k);let V=ni(.056,.01,Ne(2369067,{rough:.4}));V.position.set(0,.1,.335),E.add(V);let D=new bt({color:1778224,emissive:16773584,emissiveIntensity:0,roughness:.1}),W=new we(new pn(.046,32),D);W.position.set(0,.1,.341),W.userData.noAO=!0,E.add(W);let $=mi(16773324,.34,0);$.position.set(0,.1,.36),E.add($);let Y=Wn(.012,new bt({color:0,emissive:At.red,emissiveIntensity:.2}),12);Y.position.set(.08,.15,-.212),E.add(Y);let he=new me;he.position.set(-.131,.1,0),E.add(he),[-.08,-.03,.02,.07].forEach(ae=>{let Qe=Ke(.006,.09,.022,.004,Ne(2369067,{rough:.5}),2);Qe.position.z=ae,he.add(Qe)});let F=ci(12172740,{rough:.3}),te=Ne(2762274,{rough:.5}),re=(ae,Qe,dt)=>{let Et=St(.008,.01,Qe-.2,R,8);Et.position.set(-.045,.2+(Qe-.2)/2,ae),Et.userData.joint="axle",E.add(Et);let Bt=St(.008,.008,.026,R,12);Bt.rotation.z=Math.PI/2,Bt.position.set(-.034,Qe,ae),Bt.userData.joint="axle",E.add(Bt);let en=new me;en.position.set(0,Qe,ae),E.add(en);let qt=new me;en.add(qt);let rn=ni(.125,.011,F);rn.rotation.y=Math.PI/2,qt.add(rn);for(let _i=0;_i<5;_i++){let Dn=Ke(.012,.11,.022,.005,F,2);Dn.position.y=.06;let Sn=new me;Sn.rotation.x=_i/5*Ip,Sn.add(Dn),qt.add(Sn)}let Qn=St(.026,.026,.05,F,20);Qn.rotation.z=Math.PI/2,Qn.userData.joint="axle",qt.add(Qn);let vi=St(dt,dt,.03,te,40);vi.rotation.z=Math.PI/2,qt.add(vi);let ki=St(dt*.32,dt*.32,.032,F,20);return ki.rotation.z=Math.PI/2,qt.add(ki),qt},Ee=[re(.12,.47,.06),re(-.16,.45,.095)],Ge=new me;Ge.position.set(.135,.1,-.05),E.add(Ge);{let ae=Ke(.012,.012,.08,.005,R,2);ae.position.set(.01,0,.035),Ge.add(ae);let Qe=St(.012,.012,.035,Ne(At.red,{rough:.4}),12);Qe.rotation.z=Math.PI/2,Qe.position.set(.03,0,.07),Ge.add(Qe)}_.updateMatrix(),E.updateMatrix();let oe=new w(0,.1,.345).applyMatrix4(E.matrix).applyMatrix4(_.matrix),Oe=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ae,Qe])=>M(ae*Dp/2*.98,.09+Vd+Qe*Np/2*.98,-.1)),Q=S.clone().sub(oe).normalize(),ue=new w().crossVectors(Q,e).normalize(),I=new w().crossVectors(ue,Q).normalize(),ve=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ae,Qe])=>oe.clone().add(ue.clone().multiplyScalar(-ae*.035)).add(I.clone().multiplyScalar(Qe*.03))),qe=[],Pe=[];for(let ae=0;ae<4;ae++){let Qe=ve[ae],dt=ve[(ae+1)%4],Et=Oe[ae],Bt=Oe[(ae+1)%4];qe.push(...Qe.toArray(),...dt.toArray(),...Bt.toArray(),...Qe.toArray(),...Bt.toArray(),...Et.toArray()),Pe.push(0,0,1,0,1,1,0,0,1,1,0,1)}let Xe=new un;Xe.setAttribute("position",new Dt(qe,3)),Xe.setAttribute("uv",new Dt(Pe,2));let Fe={uI:{value:0}},O=new dn({uniforms:Fe,transparent:!0,depthWrite:!1,blending:Li,side:vn,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform float uI; void main(){ float across = sin(3.14159 * vUv.x); float along = pow(1.0 - smoothstep(0.0, 1.0, vUv.y), 1.4) * 0.9 + 0.04; float a = uI * across * across * along * 0.17; gl_FragColor = vec4(vec3(1.0, 0.94, 0.8) * a, 1.0);
      #include <colorspace_fragment>
    }`}),Z=new we(Xe,O);Z.renderOrder=8,Z.userData.noAO=!0,Z.userData.glowFx=!0,n.add(Z);let J=[];for(let ae=0;ae<18;ae++){let Qe=mi(16774104,.035,0);n.add(Qe),J.push(Qe)}let Ae=new w().copy(S).add(new w(0,0,.35)),de=new me;de.position.set(zd.x,Bd,zd.z),n.add(de),de.rotation.y=Math.atan2(S.x-zd.x,S.z-zd.z);let be=Ne(At.blue,{rough:.7,coat:.1}),fe=Ke(.36,.02,.28,.008,be,2);fe.position.y=.3,de.add(fe);let G=Ke(.36,.13,.014,.006,be,2);G.position.set(0,.54,-.14),de.add(G),[-1,1].forEach(ae=>{let Qe=St(.014,.014,.34,t,12);Qe.position.set(ae*.19,.47,-.14),de.add(Qe);let dt=Ke(.045,.024,.32,.01,t,2);dt.position.set(ae*.195,.42,-.01),de.add(dt);let Et=St(.013,.013,.12,t,10);Et.position.set(ae*.19,.36,.13),de.add(Et),[1,-1].forEach(qt=>{let rn=Ke(.026,.39,.026,.01,t,2);rn.position.set(ae*.19,.157,0),rn.rotation.x=qt*.72,rn.userData.joint="xlap"+ae,de.add(rn)});let Bt=St(.0085,.0085,.006,i,16);Bt.rotation.z=Math.PI/2,Bt.position.set(ae*(.19+.013+.0025),.157,0),Bt.userData.joint="xlap"+ae,de.add(Bt);let en=Ke(.03,.022,.32,.01,t,2);en.position.set(ae*.19,.011,0),de.add(en)});let Se=new me;n.add(Se);let ke=new me;Se.add(ke);let U=sn(256,192,(ae,Qe,dt)=>{ae.fillStyle="#2a2b30",ae.fillRect(0,0,Qe,dt),ae.strokeStyle="rgba(244,237,225,0.85)",ae.lineWidth=3,ae.beginPath(),ae.moveTo(12,70),ae.lineTo(Qe-12,70),ae.moveTo(12,128),ae.lineTo(Qe-12,128),ae.moveTo(Qe/2,70),ae.lineTo(Qe/2,128),ae.stroke(),ae.fillStyle="rgba(244,237,225,0.92)",ae.font='700 46px Caveat, "Comic Sans MS", cursive',ae.textAlign="center",ae.textBaseline="middle",ae.fillText("AI FILMS",Qe/2,38),ae.font="600 30px Caveat, cursive",ae.fillText("take 1",Qe*.27,100),ae.fillText("2026",Qe*.73,100)}),ht=sn(256,40,(ae,Qe,dt)=>{ae.fillStyle="#f4ede1",ae.fillRect(0,0,Qe,dt),ae.fillStyle="#24211e";for(let Et=-40;Et<Qe+40;Et+=52)ae.beginPath(),ae.moveTo(Et,dt),ae.lineTo(Et+26,dt),ae.lineTo(Et+26+22,0),ae.lineTo(Et+22,0),ae.closePath(),ae.fill()}),Be=Ke(.24,.18,.022,.012,s,2);Be.position.y=.09,ke.add(Be);let et=new we(new Ut(.228,.168),new bt({map:U,roughness:.8}));et.position.set(0,.09,.0115),et.userData.noAO=!0,et.userData.decal=!0,ke.add(et);let _e=new bt({map:ht,roughness:.55}),rt=Ke(.25,.038,.024,.008,s,2);rt.position.y=.199,rt.userData.joint="hinge",ke.add(rt);let Ze=new we(new Ut(.245,.034),_e);Ze.position.set(0,.199,.0125),Ze.userData.noAO=!0,Ze.userData.joint="hinge",ke.add(Ze);let $e=Ze.clone();$e.position.z=-.0125,$e.rotation.y=Math.PI,ke.add($e);let P=new me;P.position.set(-.122,.218,0),ke.add(P);let T=Ke(.25,.038,.024,.008,s,2);T.position.set(.125,.019,0),T.userData.joint="hinge",P.add(T);let X=new we(new Ut(.245,.034),_e);X.position.set(.125,.019,.0125),X.userData.noAO=!0,X.userData.joint="hinge",P.add(X);let Te=X.clone();Te.position.z=-.0125,Te.rotation.y=Math.PI,P.add(Te);let z=St(.01,.01,.03,i,12);z.rotation.x=Math.PI/2,z.position.set(-.122,.218,0),z.userData.joint="hinge",ke.add(z);let le=Ne(2367774,{rough:.6}),xe=new me;xe.position.set(.16,.24,.02),ke.add(xe),[[.25,.3],[0,.33],[-.25,.3]].forEach(([ae,Qe])=>{let dt=Ke(.009,.07,.009,.004,le,1,{cast:!1});dt.userData.mark=!0;let Et=new me;Et.rotation.z=-Math.PI/2+ae,dt.position.y=Qe-.24,Et.add(dt),xe.add(Et)}),de.updateMatrix();let ne=new w(0,.31,.01).applyMatrix4(de.matrix),se=new w(-.4,Bd,.92),Ue=de.rotation.y,B=.2,ge={hx:.18,hz:.04,yaw:B},ce=2600,Ye=Up.LOOP/ce,Ie=new Float32Array(ce+1),He=ae=>je(wt.lamp,wt.lamp+.4,ae)*(1-je(wt.lampOff[0],wt.lampOff[1],ae)),ot=ae=>0+7.5*He(ae);for(let ae=1;ae<=ce;ae++)Ie[ae]=Ie[ae-1]+ot((ae-.5)*Ye)*Ye;let Rt=20*Math.PI,We=Math.max(1,Math.round(Ie[ce]/Rt))*Rt/Math.max(1e-6,Ie[ce]);for(let ae=0;ae<=ce;ae++)Ie[ae]*=We;let mt=ae=>{let Qe=Ce(ae/Up.LOOP)*ce,dt=Math.min(ce-1,Math.floor(Qe));return Mt(Ie[dt],Ie[dt+1],Qe-dt)},Pt=Ui(n,[{t:wt.up1+jr,pos:[se.x,se.y,se.z],n:6,spread:.16,size:.035,dur:.45,foot:ge},{t:wt.up2+jr,pos:[se.x,se.y,se.z],n:6,spread:.16,size:.035,dur:.45,foot:ge}]),it=gi(n,[{t:wt.snap1,pos:[se.x+.1,se.y+.3,se.z+.05],n:9,spread:.26,color:16769674,size:.075},{t:wt.snap2,pos:[se.x+.1,se.y+.3,se.z+.05],n:9,spread:.26,color:16769674,size:.075}]),Nt=new w;Se.scale.setScalar(1.25);function _t(ae,Qe){let dt=(yn,En,wi,ee,Je)=>{let at=Ce((ae-wi)/ee),A=Re.io3(at);return Nt.copy(yn).lerp(En,A),Nt.y+=Je*Math.sin(Math.PI*at),at},Et=0;ae<wt.up1||ae>=wt.back2[1]?Nt.copy(ne):ae<wt.up1+jr?Et=Re.io3(dt(ne,se,wt.up1,jr,.38)):ae<wt.back1[0]?(Nt.copy(se),Et=1):ae<wt.back1[1]?Et=1-Re.io3(dt(se,ne,wt.back1[0],wt.back1[1]-wt.back1[0],.4)):ae<wt.up2?Nt.copy(ne):ae<wt.up2+jr?Et=Re.io3(dt(ne,se,wt.up2,jr,.38)):ae<wt.back2[0]?(Nt.copy(se),Et=1):Et=1-Re.io3(dt(se,ne,wt.back2[0],wt.back2[1]-wt.back2[0],.4));let Bt=(yn,En)=>Qt(ae,yn,En,0,{crouch:.2,stretch:.14}).sq,en=Qt(ae,wt.snap1+.02,.2,.05,{crouch:.1,stretch:.1,ant:.02}),qt=Qt(ae,wt.snap2+.02,.2,.05,{crouch:.1,stretch:.1,ant:.02}),rn=B-Ue;rn=Math.atan2(Math.sin(rn),Math.cos(rn)),Se.position.copy(Nt),Se.position.y+=en.y+qt.y,Se.rotation.set(0,Ue+rn*Et,0);let Qn=Bt(wt.up1,jr)*Bt(wt.back1[0],wt.back1[1]-wt.back1[0])*Bt(wt.up2,jr)*Bt(wt.back2[0],wt.back2[1]-wt.back2[0])*en.sq*qt.sq*(1+.012*Math.sin(Qe*2.4));ke.scale.set(1/Math.sqrt(Qn),Qn,1/Math.sqrt(Qn));let vi=(yn,En)=>ae<yn[0]?0:ae<yn[1]?Re.out3((ae-yn[0])/(yn[1]-yn[0])):ae<En?1-Re.in3(Ce((ae-yn[1])/(En-yn[1]))):0,ki=Math.max(vi(wt.open1,wt.snap1),vi(wt.open2,wt.snap2));P.rotation.z=.62*ki+.08*Math.abs(Zt(ae,wt.snap1,6,9))+.08*Math.abs(Zt(ae,wt.snap2,6,9));let _i=Math.max(Tt(ae,wt.snap1,.28),Tt(ae,wt.snap2,.28));xe.visible=_i>.005,xe.scale.setScalar(Math.max(.001,1.2*_i));let Dn=He(ae)*(ae<wt.lamp+.45?.75+.25*Math.sin(Qe*60):1),Sn=mt(ae);Ee[0].rotation.x=Sn,Ee[1].rotation.x=Sn*.72,Ge.rotation.x=Sn*.5,D.emissiveIntensity=2.6*Dn,$.material.opacity=.85*Dn,Y.material.emissiveIntensity=.2+2.2*He(ae),E.position.y=.24+.0018*He(ae)*Math.sin(Qe*38);let Gi=Re.io3(Ce((ae-wt.curtainsOpen[0])/(wt.curtainsOpen[1]-wt.curtainsOpen[0])))*(1-Re.io3(Ce((ae-wt.curtainsClose[0])/(wt.curtainsClose[1]-wt.curtainsClose[0]))));return Fe.uI.value=Dn*(.35+.65*Gi),Z.visible=Fe.uI.value>.01,J.forEach((yn,En)=>{let wi=(En*.618+Qe*.035*(.6+En%3*.2))%1;Nt.copy(oe).lerp(S,.08+.85*wi),Nt.addScaledVector(ue,(En*37%11/11-.5)*.5*wi+.02*Math.sin(Qe*.7+En)),Nt.addScaledVector(I,(En*53%7/7-.5)*.32*wi+.02*Math.cos(Qe*.9+En*2)),yn.position.copy(Nt),yn.material.opacity=Fe.uI.value*.7*Math.sin(Math.PI*wi),yn.visible=yn.material.opacity>.01}),g.forEach(yn=>{yn.scale.x=Mt(y,.24,Gi)+.02*Zt(ae,wt.curtainsOpen[1],1.6,3)*Gi}),c.uTime.value=Qe,c.uLight.value=Dn,c.uF.value=ae<wt.leader?-1:ae<wt.film?(ae-wt.leader)/(wt.film-wt.leader):1+(ae-wt.film),Pt(ae),it(ae),[{pos:Ae,color:16773334,intensity:.28*Dn*Gi,distance:1.6},{pos:oe.clone().add(new w(0,.12,0)),color:16773584,intensity:.12*Dn,distance:.9}]}return{group:n,update:_t}}var Kp={};Ts(Kp,{COMP_ROT:()=>$d,LOOP:()=>Cx,build:()=>uT,meta:()=>QE,stateAt:()=>Uo});var zE=["y","rx","rz","ox","oz"],VE=n=>zE.map(e=>n[e]??0);function GE(n,e){let t=0;for(let i=0;i<n.length;i++)t+=(n[i]-e[i])**2;return Math.sqrt(t)}function Xa(n,e,t,i,s){let r=i-t||1e-9,o=(s-t)/r;return n.map((a,l)=>a+(e[l]-a)*o)}function WE(n,e){let t=n.map(VE),i=t.length,s=t[0].map((f,d)=>2*f-t[1][d]),r=t[i-1].map((f,d)=>2*f-t[i-2][d]),o=[s,...t,r],a=[0];for(let f=1;f<o.length;f++)a.push(a[f-1]+Math.max(1e-6,Math.sqrt(GE(o[f-1],o[f]))));let l=[],c=i-1,h=Math.max(2,Math.ceil(e/c));for(let f=0;f<c;f++){let d=f+1,[p,y,m,g]=[a[d-1],a[d],a[d+1],a[d+2]],[x,b,M,_]=[o[d-1],o[d],o[d+1],o[d+2]];for(let S=0;S<h;S++){let v=y+(m-y)*(S/h),E=Xa(x,b,p,y,v),C=Xa(b,M,y,m,v),R=Xa(M,_,m,g,v),L=Xa(E,C,p,m,v),k=Xa(C,R,y,g,v),V=Xa(L,k,y,m,v);l.push({y:V[0],rx:Math.max(0,V[1]),rz:Math.max(0,V[2]),ox:V[3],oz:V[4]})}}let u=t[i-1];return l.push({y:u[0],rx:u[1],rz:u[2],ox:u[3],oz:u[4]}),l}function qE(n,e){let t=[0];for(let o=1;o<n.length;o++){let a=n[o-1],l=n[o],c=Math.hypot(l.y-a.y,(l.rx+l.rz)/2-(a.rx+a.rz)/2,l.oz-a.oz);t.push(t[o-1]+c)}let i=t[t.length-1],s=[],r=1;for(let o=0;o<=e;o++){let a=o/e*i;for(;r<t.length-1&&t[r]<a;)r++;let l=n[r-1],c=n[r],h=t[r]-t[r-1]||1,u=Math.min(1,Math.max(0,(a-t[r-1])/h));s.push({y:l.y+(c.y-l.y)*u,rx:l.rx+(c.rx-l.rx)*u,rz:l.rz+(c.rz-l.rz)*u,ox:l.ox+(c.ox-l.ox)*u,oz:l.oz+(c.oz-l.oz)*u})}return s}function _s(n,{rings:e=64,segments:t=64,exponent:i=2,dense:s=600}={}){let r=qE(WE(n,s),e),o=[],a=2/i;for(let u=0;u<=e;u++){let f=r[u];for(let d=0;d<=t;d++){let p=d/t*Math.PI*2,y=Math.cos(p),m=Math.sin(p),g=Math.sign(y)*Math.pow(Math.abs(y),a)*f.rx+f.ox,x=Math.sign(m)*Math.pow(Math.abs(m),a)*f.rz+f.oz;o.push(g,f.y,x)}}let l=[],c=t+1;for(let u=0;u<e;u++)for(let f=0;f<t;f++){let d=u*c+f,p=d+1,y=d+c,m=y+1;l.push(d,y,p,p,y,m)}let h=new un;return h.setAttribute("position",new Dt(o,3)),h.setIndex(l),h=np(h,1e-5),h.computeVertexNormals(),h}function eo(n,e,t,i,s=1,r=6,o={}){let a=[];for(let l=0;l<=r;l++){let c=l/r*(Math.PI/2);a.push({y:n+s*i*Math.sin(c),rx:e*Math.cos(c),rz:t*Math.cos(c),...o})}return s<0&&a.reverse(),a}function Gc(n,e,t,i){let s=[],r=e[e.length-1],o=e[0],a=eo(-n,r[1],r[2],i,-1,7);s.push(...a.slice(0,-1));for(let c=e.length-1;c>=0;c--){let[h,u,f,d=0,p=0]=e[c];s.push({y:-h*n,rx:u,rz:f,oz:d,ox:p})}let l=eo(0,o[1],o[2],t,1,7);return s.push(...l.slice(1)),s}function Fp(n,e,t,i,s=.06){let r=n.attributes.position,o=r.count,a=new Uint16Array(o*4),l=new Float32Array(o*4);for(let d=0;d<o;d++){let y=(-r.getY(d)-(t-s))/(2*s);y=Math.min(1,Math.max(0,y)),y=y*y*(3-2*y),a[d*4]=0,a[d*4+1]=1,l[d*4]=1-y,l[d*4+1]=y}n.setAttribute("skinIndex",new ho(a,4)),n.setAttribute("skinWeight",new Dt(l,4));let c=new uo(n,e),h=new Dr,u=new Dr;u.position.y=-t;let f=new Dr;return f.position.y=-(i-t),h.add(u),u.add(f),c.add(h),c.bind(new Rl([h,u,f])),c.frustumCulled=!1,{mesh:c,bones:[h,u,f]}}function ux(n,e){let t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<e&&t.setY(i,e);return t.needsUpdate=!0,n.computeVertexNormals(),n}function XE(n){return new jt({color:n,roughness:.52,sheen:.35,sheenRoughness:.6,sheenColor:new ut(16769740),clearcoat:.06,clearcoatRoughness:.6})}function kp(n,e={}){return new jt({color:n,roughness:e.rough??.66,sheen:e.sheen??.45,sheenRoughness:.55,sheenColor:new ut(e.sheenColor??16777215)})}function dx(n,e={}){return new jt({color:n,roughness:e.rough??.42,clearcoat:e.coat??.35,clearcoatRoughness:.35})}var No=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function px(n){let e=n.length,t=n.map(o=>o[0]),i=n.map(o=>o[1]),s=[],r=new Array(e).fill(0);for(let o=0;o<e-1;o++)s.push((i[o+1]-i[o])/(t[o+1]-t[o]));for(let o=1;o<e-1;o++){if(s[o-1]*s[o]<=0){r[o]=0;continue}let a=2*(t[o+1]-t[o])+(t[o]-t[o-1]),l=t[o+1]-t[o]+2*(t[o]-t[o-1]);r[o]=(a+l)/(a/s[o-1]+l/s[o])}return o=>{if(o<=t[0])return i[0];if(o>=t[e-1])return i[e-1];let a=0;for(;o>t[a+1];)a++;let l=t[a+1]-t[a],c=(o-t[a])/l,h=c*c,u=h*c;return(2*u-3*h+1)*i[a]+(u-2*h+c)*l*r[a]+(-2*u+3*h)*i[a+1]+(u-h)*l*r[a+1]}}var YE=px([[0,.226],[.38,.223],[.7,.213],[.92,.199],[1.05,.186],[1.13,.163],[1.36,.156],[1.47,.188],[1.62,.198],[1.8,.19],[1.93,.15],[2.25,.114],[2.7,.099],[Math.PI,.095]]);function $E(n){let e=Math.abs(n),t=No(1,.25,e);return YE(e)+t*(.005*No(.05,.6,n)-.011*No(.15,-.65,n))}var ZE=px([[0,.226],[.5,.22],[.95,.203],[1.35,.18],[1.75,.152],[2.2,.122],[2.7,.102],[Math.PI,.097]]);function fx(n,e=!1){let t=e?l=>ZE(Math.abs(l)):$E,i=n.clone(),s=i.attributes.position,r=i.attributes.normal,o=new w,a=new w;for(let l=0;l<s.count;l++){o.fromBufferAttribute(s,l),a.fromBufferAttribute(r,l);let c=Math.max(.02,Math.hypot(o.x,o.z)),h=Math.atan2(o.x,o.z),u=t(h),f=.002,d=(t(h+f)-t(h-f))/(2*f)/c,y=(o.y>.27?1:0)?1:(o.y-u)/Math.sqrt(1+d*d),m=e?.016:.0068,g=No(-m,m,y),x=Math.min(1,Math.max(0,o.z/.11)),b=Math.min(1,Math.max(0,-o.z/.12)),M=.0105+.007*No(.17,.29,o.y);M+=.009*Math.exp(-(((o.x+.03)/.085)**2))*No(.17,.28,o.y)*x,M*=1-.68*b*No(.19,.095,o.y);let _=-.0055+(M+.0055)*g;e&&(_=Math.max(0,_)),s.setXYZ(l,o.x+a.x*_,o.y+a.y*_,o.z+a.z*_)}return s.needsUpdate=!0,i.computeVertexNormals(),i}var Bp=(n,e,t=1,i=1)=>n.map(s=>({...s,y:s.y*e,rx:s.rx*t,rz:s.rz*i,oz:(s.oz??0)*i,ox:(s.ox??0)*t})),hn={};function JE(){if(hn.ready)return hn;hn.torso=_s(Bp([...eo(-.12,.128,.088,.02,-1,5),{y:-.085,rx:.134,rz:.092},{y:-.045,rx:.142,rz:.098},{y:-.01,rx:.149,rz:.103},{y:.08,rx:.158,rz:.11,oz:.003},{y:.19,rx:.182,rz:.12,oz:.01},{y:.285,rx:.202,rz:.121,oz:.01},{y:.345,rx:.206,rz:.114,oz:.005},{y:.382,rx:.196,rz:.104,oz:.002},{y:.406,rx:.166,rz:.092},{y:.424,rx:.122,rz:.076},{y:.436,rx:.074,rz:.056},{y:.442,rx:.036,rz:.03},{y:.445,rx:0,rz:0}],.68,.95,1.06),{rings:72,segments:72,exponent:2.15}),hn.collar=new $s(.063,.013,16,64),hn.collar.rotateX(Math.PI/2),hn.pelvis=_s(Bp([...eo(-.135,.15,.1,.05,-1,7),{y:-.1,rx:.158,rz:.105},{y:-.03,rx:.16,rz:.106},{y:.04,rx:.157,rz:.106},{y:.085,rx:.156,rz:.106},...eo(.095,.156,.106,.02,1,5).slice(1)],.75),{rings:56,segments:72,exponent:2.35}),hn.belt=_s([{y:-.012,rx:0,rz:0},{y:-.0119,rx:.159,rz:.1085},{y:-.008,rx:.16,rz:.1095},{y:.008,rx:.16,rz:.1095},{y:.0119,rx:.159,rz:.1085},{y:.012,rx:0,rz:0}],{rings:12,segments:72,exponent:2.35}),hn.head=_s([{y:0,rx:0,rz:0,oz:.02},{y:.008,rx:.04,rz:.042,oz:.02},{y:.03,rx:.074,rz:.08,oz:.016},{y:.07,rx:.098,rz:.106,oz:.01},{y:.12,rx:.11,rz:.12,oz:.004},{y:.17,rx:.114,rz:.126,oz:-.002},{y:.215,rx:.11,rz:.123,oz:-.006},{y:.25,rx:.096,rz:.108,oz:-.008},{y:.278,rx:.07,rz:.078,oz:-.008},{y:.293,rx:.038,rz:.042,oz:-.007},{y:.298,rx:0,rz:0,oz:-.006}],{rings:128,segments:160}),hn.hair=fx(hn.head),hn.headHair=fx(hn.head,!0),hn.ear=new zi(1,24,16),hn.ear.scale(.017,.034,.024),hn.neck=_s(Bp([...eo(-.02,.056,.054,.015,-1,4),{y:0,rx:.057,rz:.055},{y:.06,rx:.053,rz:.051},{y:.11,rx:.054,rz:.052},...eo(.12,.054,.052,.02,1,4).slice(1)],.55),{rings:24,segments:48}),hn.armLen=.36,hn.armMid=.18,hn.arm=_s(Gc(hn.armLen,[[0,.064,.062],[.12,.059,.057],[.32,.053,.052],[.5,.05,.049],[.56,.05,.049],[.78,.047,.046],[1,.044,.043]],.05,.03),{rings:64,segments:40}),hn.cuff=new $s(.043,.009,12,40),hn.cuff.rotateX(Math.PI/2),hn.legLen=.4,hn.legMid=.2,hn.leg=_s(Gc(hn.legLen,[[0,.088,.088],[.15,.083,.083],[.42,.072,.073],[.53,.069,.07],[.74,.065,.066],[.93,.063,.064],[1,.063,.064]],.08,.03),{rings:64,segments:44}),hn.palm=_s([{y:-.089,rx:0,rz:0},{y:-.084,rx:.015,rz:.039},{y:-.072,rx:.0195,rz:.0445},{y:-.05,rx:.0215,rz:.0445},{y:-.02,rx:.021,rz:.04},{y:.005,rx:.019,rz:.031},{y:.015,rx:.012,rz:.02},{y:.017,rx:0,rz:0}],{rings:40,segments:48,exponent:2.4}),hn.fingers=[.064,.071,.066,.053].map((i,s)=>_s(Gc(i,[[0,.0109-s*4e-4,.0109-s*4e-4],[1,.0094-s*4e-4,.0094-s*4e-4]],.008,.0094-s*4e-4),{rings:28,segments:24})),hn.thumb=_s(Gc(.052,[[0,.0128,.0128],[.55,.0122,.0122],[1,.0106,.0106]],.01,.0106),{rings:28,segments:24});let n=_s([{y:-.08,rx:0,rz:0,oz:-.004},{y:-.077,rx:.03,rz:.034,oz:-.004},{y:-.062,rx:.046,rz:.048,oz:-.004},{y:-.03,rx:.054,rz:.053,oz:-.004},{y:.03,rx:.057,rz:.048,oz:0},{y:.09,rx:.06,rz:.038,oz:.006},{y:.15,rx:.058,rz:.031,oz:.01},{y:.19,rx:.049,rz:.027,oz:.012},{y:.21,rx:.031,rz:.02,oz:.014},{y:.218,rx:0,rz:0,oz:.016}],{rings:64,segments:56,exponent:2.5});n.rotateX(Math.PI/2),n.translate(0,.04,0),ux(n,0);let e=i=>{let s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getZ(r);o>.11&&s.setY(r,s.getY(r)+.9*(o-.11)**2)}s.needsUpdate=!0,i.computeVertexNormals()},t=n.clone();t.scale(1.055,1,1.035);{let i=t.attributes.position;for(let s=0;s<i.count;s++)i.getY(s)>.027&&i.setY(s,.027);i.needsUpdate=!0}return e(n),e(t),hn.shoe=n,hn.sole=t,hn.ready=!0,hn}var Do={skin:14860188,hair:3812645,shirtYellow:15908140,trousers:3882050,shoes:2500138,shirtBlue:4158696,shirtRed:14240058,shirtGrey:14209736};function Hp(n={}){let e=JE(),t=n.material||null,i={skin:t||XE(n.skin??Do.skin),hair:t||dx(n.hair??Do.hair,{rough:.48,coat:.25}),shirt:t||kp(n.shirt??Do.shirtYellow,{sheenColor:16774084}),trousers:t||kp(n.trousers??Do.trousers,{rough:.72,sheen:.3}),shoes:t||dx(n.shoes??Do.shoes,{rough:.38,coat:.45}),sole:t||kp(n.sole??15986663,{rough:.6,sheen:.1})},s=new me;s.name="figure";let r={},o=new me;o.position.y=.535,s.add(o),r.hips=o;let a=new we(e.pelvis,i.trousers);o.add(a);let l=new me;l.position.y=.06,o.add(l),r.spine=l;let c=new me;l.add(c),r.chest=c;let h=new we(e.torso,i.shirt);c.add(h);let u=new we(e.belt,i.trousers);u.position.y=-.03,l.add(u);let f=new me;f.position.set(0,.268,.004),c.add(f),r.neck=f;let d=new we(e.neck,i.skin);f.add(d);let p=new we(e.collar,i.shirt);p.position.y=.012,p.scale.set(1,1,.92),f.add(p);let y=new me;y.position.set(0,.04,.006),f.add(y),r.head=y;let m=new me;m.scale.setScalar(1.62),y.add(m),t?m.add(new we(e.headHair,t)):(m.add(new we(e.head,i.skin)),m.add(new we(e.hair,i.hair)));for(let _ of[-1,1]){let S=new we(e.ear,i.skin);S.position.set(.112*_,.148,-.008),S.rotation.z=-.12*_,m.add(S)}for(let[_,S]of[["L",1],["R",-1]]){let v=new me;v.position.set(.166*S,.224,-.004),c.add(v);let{mesh:E,bones:C}=Fp(e.arm.clone(),i.shirt,e.armMid,e.armLen,.05);v.add(E);let[R,L,k]=C,V=new we(e.cuff,i.shirt);V.position.y=.006,k.add(V);let D=new me;D.scale.setScalar(1.3),k.add(D),D.add(new we(e.palm,i.skin));let W=new me;W.position.y=-.074,D.add(W);let $=[.0312,.0104,-.0104,-.0306],Y=[-.002,-.004,-.002,.004];e.fingers.forEach((F,te)=>{let re=new we(F,i.skin);re.position.set(0,Y[te],$[te]),re.rotation.x=(te-1.5)*.035,W.add(re)}),W.rotation.z=-.24*S;let he=new me;he.position.set(-.007*S,-.012,.034),D.add(he),he.add(new we(e.thumb,i.skin)),he.rotation.set(-.42,0,-.34*S),r["fingers"+_]=W,r["thumb"+_]=he,r["shoulder"+_]=R,r["elbow"+_]=L,r["wrist"+_]=D,r["armMount"+_]=v,R.rotation.z=.22*S,R.rotation.x=-.05,L.rotation.x=-.14,D.rotation.y=-.25*S}for(let[_,S]of[["L",1],["R",-1]]){let v=new me;v.position.set(.086*S,-.06,0),o.add(v);let{mesh:E,bones:C}=Fp(e.leg.clone(),i.trousers,e.legMid,e.legLen,.06);v.add(E);let[R,L,k]=C,V=new me;V.position.set(0,-.075,-.012),V.scale.setScalar(1.3),k.add(V),V.add(new we(e.shoe,i.shoes)),V.add(new we(e.sole,i.sole)),R.rotation.y=.07*S,r["hip"+_]=R,r["knee"+_]=L,r["ankle"+_]=k}s.traverse(_=>{_.isMesh&&(_.castShadow=!t,_.receiveShadow=!t)});let g=new Map(Object.entries(r).map(([_,S])=>[S,_])),x=_=>{for(let S=_.parent;S;S=S.parent)if(g.has(S))return g.get(S);return"root"},b={hips:["waist","hipL","hipR"],spine:["waist","hipL","hipR"],chest:["waist","neck","shoulderL","shoulderR","hipL","hipR"],neck:["neck","head"],head:["head"]};s.traverse(_=>{if(!_.isMesh)return;if(_.isSkinnedMesh){let R=_.skeleton.bones[0],L=R===r.shoulderL||R===r.hipL?"L":"R";_.userData.joint=R===r.shoulderL||R===r.shoulderR?["shoulder"+L,"wrist"+L]:["hip"+L,"ankle"+L];return}let S=x(_),v=S.slice(-1),E=S.slice(0,-1),C=b[S]||(E==="elbow"?["wrist"+v]:E==="wrist"?["wrist"+v,"hand"+v]:E==="fingers"?["hand"+v]:E==="thumb"?["hand"+v,"wrist"+v]:E==="ankle"?["ankle"+v]:null);C&&(_.userData.joint=C)});let M=KE(r);return{root:s,J:r,M:i,rest:M}}function KE(n){let e={};for(let t in n)e[t]={rot:n[t].rotation.clone(),pos:n[t].position.clone()};return e}function mx(n,e){let{J:t,rest:i}=n;for(let s in t){let r=i[s];t[s].rotation.copy(r.rot),t[s].position.copy(r.pos)}for(let s in e){let r=t[s];if(!r)continue;let o=e[s];r.rotation.x+=o[0]||0,r.rotation.y+=o[1]||0,r.rotation.z+=o[2]||0}e._hipsY&&(t.hips.position.y+=e._hipsY),e._hipsX&&(t.hips.position.x+=e._hipsX)}var Ya=n=>Math.min(1,Math.max(0,n)),zp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Gd=n=>1+2.5*Math.pow(n-1,3)+1.5*Math.pow(n-1,2),Yn=(n,e,t)=>{let i=Ya((t-n)/(e-n));return i*i*(3-2*i)};function Vp(n,e,t){let i={},s=new Set([...Object.keys(n),...Object.keys(e)]);for(let r of s){let o=n[r],a=e[r];if(typeof o=="number"||typeof a=="number"){i[r]=(o||0)+((a||0)-(o||0))*t;continue}let l=o||[0,0,0],c=a||[0,0,0];i[r]=[l[0]+(c[0]-l[0])*t,l[1]+(c[1]-l[1])*t,l[2]+(c[2]-l[2])*t]}return i}function $a(n,e){let t={...n};for(let i in e){let s=e[i];if(typeof s=="number"){t[i]=(t[i]||0)+s;continue}let r=t[i]||[0,0,0];t[i]=[r[0]+s[0],r[1]+s[1],r[2]+s[2]]}return t}function Gp(n){let e={};for(let t in n){let i=t;t.endsWith("L")?i=t.slice(0,-1)+"R":t.endsWith("R")&&(i=t.slice(0,-1)+"L");let s=n[t];if(typeof s=="number"){e[i]=t==="_hipsX"?-s:s;continue}e[i]=[s[0],-s[1],-s[2]]}return e}var gx=new WeakMap;function xx(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=gx.get(n);i||(i=[...new Set(n.flatMap(([,x])=>Object.keys(x)))],gx.set(n,i));let s=0;for(;e>n[s+1][0];)s++;let r=n[s][0],o=n[s+1][0],a=o-r,l=(e-r)/a,c=l*l,h=c*l,u=2*h-3*c+1,f=h-2*c+l,d=-2*h+3*c,p=h-c,y=(x,b,M)=>{let _=n[x][1][b];return typeof _=="number"?_:_&&_[M]||0},m=(x,b,M)=>{if(x<=0||x>=t-1)return 0;let _=n[x-1][0],S=n[x][0],v=n[x+1][0],E=(y(x,b,M)-y(x-1,b,M))/(S-_),C=(y(x+1,b,M)-y(x,b,M))/(v-S);if(E*C<=0)return 0;let R=2*(v-S)+(S-_),L=v-S+2*(S-_);return(R+L)/(R/E+L/C)},g={};for(let x of i){let b=typeof n[s][1][x]=="number"||typeof n[s+1][1][x]=="number",M=_=>u*y(s,x,_)+f*a*m(s,x,_)+d*y(s+1,x,_)+p*a*m(s+1,x,_);g[x]=b?M(0):[M(0),M(1),M(2)]}return g}var Cx=14,QE={LOOP:Cx,targetY:.64,stillAt:3.3,tall:1.76};function yx(n={}){let e={...Si.clone(ct.fog),uTime:{value:0},uBase:{value:new ut(n.base??2787071)},uRim:{value:new ut(n.rim??6468351)},uGlow:{value:new ut(n.glow??15267327)},uOpacity:{value:n.opacity??.5}};return new dn({uniforms:e,transparent:!0,depthWrite:!0,fog:!0,vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      #include <fog_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        #include <skinbase_vertex>
        #include <begin_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <skinning_vertex>
        vec4 wp = modelMatrix * vec4( transformed, 1.0 );
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        vV = -mvPosition.xyz;
        vN = normalize( normalMatrix * objectNormal );
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uBase; uniform vec3 uRim; uniform vec3 uGlow; uniform float uOpacity;
      #include <fog_pars_fragment>
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        vec3 n = normalize( vN ); vec3 v = normalize( vV );
        float fr = 1.0 - clamp( dot( n, v ), 0.0, 1.0 );
        float rim = pow( fr, 2.2 );
        // soft key light from the upper left, like the rest of the world
        vec3 L = normalize( vec3( -0.45, 0.75, 0.5 ) );
        float key = clamp( dot( n, L ), 0.0, 1.0 );
        vec3 col = uBase * ( 0.6 + 0.55 * key );
        col = mix( col, uRim, rim * 0.85 );
        // a glossy highlight, so it reads as polished glass
        float sp = pow( clamp( dot( n, normalize( L + v ) ), 0.0, 1.0 ), 48.0 );
        col += uGlow * sp * 0.9;
        float line = smoothstep( 0.93, 1.0, sin( vW.y * 95.0 - uTime * 2.2 ) );
        col += uGlow * line * 0.06;
        float a = uOpacity + rim * 0.45 + sp * 0.4 + line * 0.04;
        gl_FragColor = vec4( col, clamp( a, 0.0, 0.96 ) );
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}var Xc=Math.PI*2,Zp=.52,jE=.36,vx=Zp-jE,Jp={},_x={shoulderR:[-.418,-.001,.089],elbowR:[-1.478,0,0],wristR:[.426,1.089,-1.52],fingersR:[0,0,-.1],thumbR:[-.15,0,-.2],spine:[.04,.06,0],neck:[.03,-.08,0]},Mx={shoulderR:[-.828,.1,.072],elbowR:[-1.049,0,0],wristR:[.474,1.044,-1.576],fingersR:[0,0,-.24],thumbR:[-.3,0,-.34],spine:[.05,.07,0],neck:[.03,-.1,0]},Px={fingersL:[0,0,.24],thumbL:[-.3,0,.34]},eT={...Px,shoulderL:[-1.083,.106,1.048],elbowL:[-.849,0,0],wristL:[-.288,.192,.539]},tT={...Px,shoulderL:[-.983,.108,1.089],elbowL:[-1.123,0,0],wristL:[-.415,0,.567]},Ix=(n,e,t)=>n<=0?0:Math.exp(-e*n)*Math.cos(t*n),bx=(n,e)=>n<=0?0:n/e*Math.exp(1-n/e);function nT(n,e=0){let t=.42*n,i=-t-.3*e,s=2*t+.85*e,r=-t-.22*e;return{hipL:[i,0,0],hipR:[i,0,0],kneeL:[s,0,0],kneeR:[s,0,0],ankleL:[r,0,0],ankleR:[r,0,0],_hipsY:-.4*(1-Math.cos(t)),spine:[.45*t,0,0],neck:[-.3*t,0,0]}}function iT(n,e,t,i=0,s=0){return{shoulderL:[n,0,e],shoulderR:[n,0,-e],elbowL:[t,0,0],elbowR:[t,0,0],wristL:[0,i,0],wristR:[0,-i,0],fingersL:[0,0,s],fingersR:[0,0,-s]}}function Wc(n,e){let t=e.ant??.16,i=e.air,s=e.settle??.55,r=e.d??0,o=e.yaw??0,a=e.style||"hop";if(n<=0)return null;if(n>=t+i+s)return{f:r,yaw:o};let l=0,c=0,h=1,u=0,f=0,d=0,p=0,y=0,m=0,g=0,x=0,b=0;if(n<t){let _=Yn(0,t,n);f=.8*_,h=1-.075*_,a==="spin"?(p=.15*_,y=.1*_,m=-.35*_,b=-.32*_):a==="turn"?(p=.25*_,m=-.2*_,u=o*.06*_):(p=.55*_,m=-.3*_)}else if(n<t+i){let _=(n-t)/i;c=4*e.h*_*(1-_),l=r*_,f=.8*Math.max(0,1-_/.14),d=(a==="turn"?.45:.75)*Math.sin(Math.PI*_);let S=1+.1*Math.max(0,1-_/.42)**2+.035*Math.max(0,(_-.72)/.28)**2;if(h=1-.075+(S-(1-.075))*Yn(0,.1,_),a==="spin")u=o*(_<.5?2*_*_:1-2*(1-_)*(1-_)),b=-.32*(1-Yn(0,.3,_)),p=.15-.25*Yn(0,.3,_),y=.1-.07*Yn(0,.3,_),m=-.35-.15*Yn(0,.3,_);else if(a==="turn")u=o*(.06+.94*zp(_)),p=.25-.35*Yn(0,.4,_),y=.18*Math.sin(Math.PI*_),m=-.2-.25*Math.sin(Math.PI*_);else{let v=Yn(0,.34,_);p=.55-.85*v+.3*Yn(.4,1,_),y=.55*Math.sin(Math.PI*Math.min(1,_*1.15)),m=-.3-.35*v+.2*Yn(.5,1,_)}}else{let _=n-t-i,S=1-Yn(s*.6,s,_);if(l=r,u=o,f=.85*bx(_,.075)*S,h=1-.13*Yn(0,.03,_)*Ix(_,8,15)*S,a==="spin"){let v=Gd(Ya(_/.24)),E=Yn(.62,1.05,_),C=v*(1-E);p=(-.1-.16*v)*(1-E),y=(.03+(.5-.03)*v)*(1-E),m=(-.5+(.5-.42)*v)*(1-E),g=.7*C,x=.22*C}else p=-.15*Math.exp(-6*_)*S,y=(a==="turn"?.22:.36)*bx(_,.08)*S,m=-.45*Math.exp(-5*_)*S}let M=$a(nT(f,d),iT(p,y,m,g,x));return b&&(M.spine=[M.spine[0],b,0]),{f:l,y:c,sq:h,yaw:u,pose:M}}var Sx={shoulderR:[.26,0,-.15],elbowR:[-1.8,0,0],wristR:[.43,1.09,-1.52],fingersR:[0,0,-.08],thumbR:[-.12,0,-.17],spine:[.02,.03,0],neck:[.015,-.04,0]},sT=[[0,Jp],[.42,Sx],[.72,_x],[1,Mx],[2.45,Mx],[2.78,_x],[3.05,Sx],[3.4,Jp]];function Lx(n){if(n<=0||n>=3.4)return null;let e=xx(sT,n),t=Yn(1.3,1.62,n)*(1-Yn(2.1,2.42,n));return{sq:1-.035*(n>1?Yn(0,.05,n-1)*Ix(n-1,9,20):0),pose:$a(e,{neck:[.02*t,0,.24*t],head:[.03*t,.06*t,.1*t]})}}var Ex=2.3;function Dx(n){if(n<=0||n>=Ex)return null;let e=n<.34?Gd(n/.34):1-zp(Ya((n-(Ex-.42))/.42)),t=.5-.5*Math.cos(Xc*Math.max(0,n-.22)/.52),i=Math.sin(Xc*Math.max(0,n-.22)/.52),s=Vp(eT,tT,t),r={spine:[0,0,-.035*i],chest:[0,0,.012*i],neck:[.03,0,.07*i]};return{pose:Vp(Jp,$a(s,r),e)}}var $d=.22,Tx={human:-.8*(Math.PI/2+$d),twin:.8*(Math.PI/2-$d)},Nx=[{lead:"human",delay:.3,t0:.55,fn:n=>Wc(n,{d:vx,h:.13,air:.36})},{lead:"human",delay:.3,t0:1.45,fn:Lx},{lead:"twin",delay:.36,t0:5.3,fn:n=>Wc(n,{h:.25,air:.62,ant:.19,yaw:Xc,style:"spin",settle:1.3})},{both:!0,t0:7.95,fn:(n,e)=>Wc(n,{h:.075,air:.27,ant:.15,yaw:Tx[e],style:"turn",settle:.5})},{both:!0,t0:8.45,fn:Dx,mirrorHuman:!0},{both:!0,t0:10.95,fn:(n,e)=>Wc(n,{h:.075,air:.27,ant:.15,yaw:-Tx[e],style:"turn",settle:.5})},{lead:"human",delay:.3,t0:11.8,fn:n=>Wc(n,{d:-vx,h:.11,air:.34})}];function wx(n){let e=Math.sin(Xc*n/3.5),t=Math.sin(Xc*n/7);return{chest:[.014*e,0,0],neck:[-.01*e,0,0],hips:[0,0,.01*t],_hipsX:.004*t,hipL:[0,0,-.01*t],hipR:[0,0,-.01*t]}}function Uo(n,e){let t=0,i=0,s=1,r=0,o={};for(let l of Nx){let c,h;l.both?(c=n-l.t0,h=e==="human"&&!!l.mirrorHuman):l.lead===e?(c=n-l.t0,h=!1):(c=n-l.t0-l.delay,h=!0);let u=l.fn(c,e);u&&(t+=u.f||0,i+=u.y||0,s*=u.sq??1,r+=(h&&!l.both?-1:1)*(u.yaw||0),u.pose&&(o=$a(o,h?Gp(u.pose):u.pose)))}let a=e==="human"?wx(n):Gp(wx(n-.3));return{f:t,y:i,sq:s,yaw:r,pose:$a(o,a)}}var Fs=new Lt,Tr=new w,Wp=new w,qp=new w,Wd=new w,qd=new w,Xp=new w,Yp=new w,Xd=new Wt,Ax=new Wt,$p=new Wt,rT=new w,Rx=new w,oT=new w;function aT(n){let e=[],t=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){let s=1-2*(i+.5)/n,r=Math.sqrt(1-s*s);e.push(new w(Math.cos(t*i)*r,s,Math.sin(t*i)*r))}return e}function qc(n,e,t){t.identity();for(let i=n;i&&i!==e;i=i.parent)i.updateMatrix(),t.premultiply(i.matrix);return t}function Yd(n,e){let t=n.J,i=t["wrist"+e],s=i.parent,r=s.parent,o=t["shoulder"+e],a=aT(128),l=[];for(let h of[i,t["fingers"+e],t["thumb"+e],s]){let u=[];for(let d of h.children){if(!d.isMesh||d.isSkinnedMesh||!d.visible)continue;d.updateMatrix();let p=d.geometry.attributes.position;for(let y=0;y<p.count;y++)u.push(new w().fromBufferAttribute(p,y).applyMatrix4(d.matrix))}if(!u.length)continue;let f=new Set;for(let d of a){let p=-1/0,y=0;u.forEach((m,g)=>{let x=m.dot(d);x>p&&(p=x,y=g)}),f.add(y)}l.push({node:h,pts:[...f].map(d=>u[d])})}let c=[...[[0,.064],[-.06,.06],[-.12,.057],[-.18,.052]].map(([h,u])=>({node:o,c:new w(0,h,0),r:u})),...[[0,.05],[-.06,.049],[-.12,.047],[-.18,.045]].map(([h,u])=>({node:r,c:new w(0,h,0),r:u}))];return{shoulder:o,elbow:r,carriers:l,balls:c}}function lT(n,e,t,i,s){let r=-1/0;for(let o of n.carriers){qc(o.node,e,Fs);for(let a of o.pts){Tr.copy(a).applyMatrix4(Fs);let l=t.dot(Tr)-i;l>r&&(r=l,s.copy(Tr))}}for(let o of n.balls){qc(o.node,e,Fs),Tr.copy(o.c).applyMatrix4(Fs);let a=t.dot(Tr)+o.r*t.length()-i;a>r&&(r=a,s.copy(Tr).addScaledVector(t,o.r/t.length()))}return r}function cT(n,e,t,i){let s=n.root;s.updateMatrix(),Xp.set(i,0,0),s.matrix.decompose(qp,Xd,Yp);let r=rT.copy(Xp).applyQuaternion(Xd.invert()).multiply(Yp),o=t-Xp.dot(s.position);for(let a of e)for(let l=0;l<8;l++){let c=lT(a,s,r,o,Wp);if(c<=0)break;qc(a.shoulder,s,Fs),qp.setFromMatrixPosition(Fs),qd.copy(Wp).sub(qp),Wd.crossVectors(r,qd);let h=Wd.length();h>1e-6&&Wd.divideScalar(h),qc(a.elbow,s,Fs),Tr.setFromMatrixPosition(Fs),Rx.setFromMatrixColumn(Fs,0).normalize(),qd.copy(Wp).sub(Tr);let u=r.dot(oT.crossVectors(Rx,qd)),f=h*h+u*u;if(f<1e-10)break;let d=(c+2e-4)/f,p=Math.min(.35,h*d),y=Math.max(-.35,Math.min(.35,-u*d));p>1e-7&&h>1e-6&&(qc(a.shoulder.parent,s,Fs),Fs.decompose(Tr,$p,Yp),Ax.setFromAxisAngle(Wd,p),Xd.copy($p).invert().multiply(Ax).multiply($p),a.shoulder.quaternion.premultiply(Xd)),Math.abs(y)>1e-7&&(a.elbow.rotation.x=Math.max(-2.6,Math.min(0,a.elbow.rotation.x+y)))}}function hT(n,e,t,i=18){let s=[],r=[[n/2-t,e/2-t,0],[-(n/2-t),e/2-t,Math.PI/2],[-(n/2-t),-(e/2-t),Math.PI],[n/2-t,-(e/2-t),1.5*Math.PI]];for(let[o,a,l]of r)for(let c=0;c<=i;c++){let h=l+c/i*(Math.PI/2);s.push(new w(0,a+Math.sin(h)*t,o+Math.cos(h)*t))}return new Mi(s,!0,"centripetal")}function uT(n={}){let e=new me;e.add(Vn());let t=new me;t.rotation.y=n.rot??$d,t.position.set(-.28,Cn,n.shift??.2),e.add(t);let i=Hp({shirt:Do.shirtYellow}),s=yx(),r=Hp({material:s});t.add(i.root,r.root);let o={human:{x:-Zp,z:.18,yaw:Math.PI/2,dx:1},twin:{x:Zp,z:.18,yaw:-Math.PI/2,dx:-1}};r.root.traverse(z=>{z.isMesh&&(z.renderOrder=2)}),r.root.traverse(z=>{z.isMesh&&z.geometry&&z.geometry.parameters&&z.geometry.parameters.widthSegments===24&&(z.visible=!1)});let a=new An({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),l=[];r.root.traverse(z=>{z.isMesh&&z.visible&&z.material===s&&l.push(z)});for(let z of l){let le;z.isSkinnedMesh?(le=new uo(z.geometry,a),le.bind(z.skeleton,z.bindMatrix)):le=new we(z.geometry,a),le.renderOrder=1,le.frustumCulled=!1,z.add(le)}let c=.016+.0015,h={human:[Yd(i,"L"),Yd(i,"R")],twin:[Yd(r,"L"),Yd(r,"R")]};function u(z,le,xe){let ne=o[le];z.root.position.set(ne.x+ne.dx*xe.f,xe.y,ne.z),z.root.rotation.y=ne.yaw+xe.yaw;let se=1/Math.sqrt(xe.sq);z.root.scale.set(se,xe.sq,se),mx(z,xe.pose),n.noGuard||cT(z,h[le],-c,le==="human"?1:-1)}r.root.traverse(z=>{z.isMesh&&(z.castShadow=!1,z.receiveShadow=!1,z.userData.noAO=!0)});let f=new An({color:6002175,transparent:!0,opacity:.55,depthWrite:!1}),d=new we(new Yi(.235,.255,128),f);d.rotation.x=-Math.PI/2,d.renderOrder=1,d.userData.decal=!0;let p=new we(new Yi(.285,.292,128),f.clone());p.material.opacity=.3,p.rotation.x=-Math.PI/2,p.renderOrder=1,p.userData.decal=!0;let y=new me;y.add(d,p),t.add(y);let m=1.04,g=1.3,x=.1+g/2,b=.18,M=new jt({color:14412031,roughness:.05,transparent:!0,opacity:.2,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),_=new we(new is(.032,g-.02,m-.02,2,.012),M);_.position.set(0,x,b),_.renderOrder=3,_.userData.noAO=!0,t.add(_);let S=Ne(15129803,{rough:.4,coat:.6}),v=new we(new fs(hT(m,g,.15),420,.026,20,!0),S);v.castShadow=!0,v.receiveShadow=!0,v.position.set(0,x,b),t.add(v);let E=x-g/2-.026,C=m/2-.15-.06;for(let z of[b-C,b+C]){let le=new we(new is(.26,E,.12,4,.034),S);le.castShadow=!0,le.receiveShadow=!0,le.position.set(0,E/2,z),t.add(le)}let R=new An({color:16777215,transparent:!0,opacity:.75,depthWrite:!1,side:vn});for(let[z,le,xe,ne]of[[.05,-.2,.1,.62],[.018,-.1,.16,.5]]){let se=new we(new Ut(z,ne),R);se.position.set(-.018,x+xe,b+le),se.rotation.set(0,Math.PI/2,.45),se.renderOrder=4,t.add(se)}let L=new An({color:6988543,transparent:!0,opacity:0,depthWrite:!1,side:vn}),k=[0,1].map(()=>{let z=new we(new Yi(.03,.042,64),L.clone());return z.rotation.y=Math.PI/2,z.renderOrder=5,z.visible=!1,z.userData.glowFx=!0,t.add(z),z}),V=Sc(Ec(.42,.58,.42)),D=new us({map:V,color:4029439,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),W=new Ps(D);W.scale.set(.34,.34,1),W.renderOrder=2.5,W.userData.glowFx=!0,t.add(W);let $=new w(1.2,0,-.42),Y=-1.05,he=new me;he.position.copy($),he.rotation.y=Y,t.add(he);let F=new we(new is(.3,.56,.46,6,.055),Ne(2960948,{rough:.34,coat:.7}));F.castShadow=!0,F.receiveShadow=!0,F.position.y=.28,he.add(F);let te=new bt({color:0,emissive:8368895,emissiveIntensity:1.6}),re=new we(new is(.016,.4,.006,2,.003),te);re.position.set(.085,.28,.231),he.add(re);let Ee=new we(new is(.008,.4,.32,3,.02),Ne(3883859,{rough:.12,coat:1}));Ee.position.set(.151,.3,-.02),he.add(Ee);let Ge=new we(new is(.014,.07,.25,3,.006),Ne(2303017,{rough:.4}));Ge.position.set(.158,.215,-.02),he.add(Ge);let oe=new we(new is(.006,.01,.23,2,.003),te);oe.position.set(.166,.24,-.02),he.add(oe);let Oe=new bt({color:0,emissive:8368895,emissiveIntensity:1.4,transparent:!0,opacity:.9}),Q=new we(new Yi(.042,.053,64),Oe);Q.position.set(.16,.385,.05),Q.rotation.y=Math.PI/2,he.add(Q);let ue=new we(new pn(.019,32),Ne(2763569,{rough:.4}));ue.position.set(.161,.385,.05),ue.rotation.y=Math.PI/2,he.add(ue);let I=new we(new Ut(.9,.9),new An({map:W0(),color:6133247,transparent:!0,opacity:.32,depthWrite:!1,blending:Li,fog:!1}));I.rotation.x=-Math.PI/2,I.position.set($.x-.16,.004,$.z+.16),I.userData.glowFx=!0,I.userData.noAO=!0,t.add(I);let ve=new Mi([new w($.x-.12,.012,$.z+.12),new w($.x-.36,.012,$.z+.16),new w(.42,.012,-.36),new w(.13,.012,b-m/2+.07)],!1,"centripetal"),qe=ve.getLength(),Pe=3,Xe=document.createElement("canvas");Xe.width=256,Xe.height=2;{let z=Xe.getContext("2d"),le=z.createImageData(256,2),xe=.014/(qe/Pe);for(let ne=0;ne<256;ne++){let se=(ne+.5)/256,Ue=Math.exp(-((se-.5)**2)/(2*xe*xe));for(let B=0;B<2;B++){let ge=(B*256+ne)*4;le.data[ge]=le.data[ge+1]=le.data[ge+2]=Math.round(255*Ue),le.data[ge+3]=255}}z.putImageData(le,0,0)}let Fe=new Fn(Xe);Fe.colorSpace=ns,Fe.wrapS=qi,Fe.repeat.x=Pe;let O=Ne(2960948,{rough:.4});O.emissive=new ut(9421055),O.emissiveMap=Fe,O.emissiveIntensity=2.4;let Z=new we(new fs(ve,160,.01,12,!1),O);Z.receiveShadow=!0,t.add(Z);let J=new us({map:V,color:9421055,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}),Ae=[0,1,2].map(()=>{let z=new Ps(J);return z.scale.setScalar(.07),z.userData.glowFx=!0,t.add(z),z}),de=yx({base:3837183,rim:8175871,opacity:.66}),be=new An({color:16777215,transparent:!0,opacity:.9}),fe=.76,G=new me;G.position.set($.x,fe,$.z),G.rotation.y=Y,t.add(G);let Se=[1.85,3.15,6.95,9.6],ke=Se.map((z,le)=>{let xe=new me;xe.add(new we(new is(.26,.024,.19,3,.01),de));let ne=new we(new Ut(.13,.014),be);ne.rotation.x=-Math.PI/2,ne.position.set(-.035,.0125,-.035),xe.add(ne);let se=new we(new Ut(.08,.014),be);return se.rotation.x=-Math.PI/2,se.position.set(-.06,.0125,.02),xe.add(se),G.add(xe),xe}),U=[];for(let z of["human","twin"])for(let le of Nx){if(le.fn===Lx||le.fn===Dx)continue;let xe=le.both||le.lead===z?0:le.delay,ne=null,se=!1;for(let ce=le.t0+xe;ce<le.t0+xe+1.6;ce+=1/240)if(Uo(ce,z).y>.004)se=!0;else if(se){ne=ce;break}if(ne===null)continue;let Ue=Uo(ne,z),B=o[z],ge=Math.abs(Ue.f-Uo(ne-.5,z).f)>.05||le.t0>5&&le.t0<6;U.push({t:ne,pos:[B.x+B.dx*Ue.f,0,B.z],n:ge?7:5,spread:ge?.26:.2,size:ge?.048:.036,dur:.48,foot:{hx:.185,hz:.205,ox:0,oz:.08,yaw:B.yaw+Ue.yaw},avoid:[{x:0,z:b,hx:.045,hz:m/2+.03,yaw:0}]})}let ht=Ui(t,U),Be=2.75;e.updateMatrixWorld(!0);let et=new w;u(i,"human",Uo(Be,"human")),i.root.updateMatrixWorld(!0);let _e=new w(0,-.04,0).applyMatrix4(i.J.wristR.matrixWorld);t.worldToLocal(_e);let rt=new w;function Ze(z,le){let xe=Uo(z,"human"),ne=Uo(z,"twin");u(i,"human",xe),u(r,"twin",ne),s.uniforms.uTime.value=le;let se=Ie=>Ya(Ie/.25);y.position.set(r.root.position.x,.0015,r.root.position.z);let Ue=.5+.5*Math.sin(le*2);y.scale.setScalar(1-.3*se(ne.y)),d.material.opacity=(.35+.25*Ue)*(1-.4*se(ne.y)),p.scale.setScalar(1+.05*Ue),p.material.opacity=.18+.12*(1-Ue),k.forEach((Ie,He)=>{let ot=(z-Be-He*.2)/1.3;Ie.visible=ot>0&&ot<1,Ie.visible&&(Ie.position.set(-.0185,_e.y,_e.z),Ie.scale.setScalar(1+ot*3.4),Ie.material.opacity=.75*(1-ot)*(1-ot*.3))});let B=Yn(2.68,2.95,z)*(1-Yn(3.86,4.12,z));B>.001&&(rt.set(0,-.04,0).applyMatrix4(i.J.wristR.matrixWorld),t.worldToLocal(rt),W.position.set(.004,rt.y+.01,rt.z-.09));let ge=Math.exp(-6*Math.max(0,z-2.78))*(z>2.7?1:0);D.opacity=Math.min(1,B*(.78+.08*Math.sin(le*5))+.25*ge*B),W.scale.setScalar(.3+.1*B+.12*ge),ht(z),Oe.opacity=.65+.3*(.5+.5*Math.sin(le*3.1));let ce=le*.42%1;Fe.offset.x=.5-Pe*ce,Ae.forEach((Ie,He)=>{let ot=(ce+He/Pe)%1;ve.getPointAt(ot,Ie.position);let Rt=Math.sin(ot*Math.PI);Ie.scale.setScalar(Math.max(1e-4,.07*Rt)),Ie.material.opacity=.5});let Ye=Yn(12.95,13.5,z);ke.forEach((Ie,He)=>{let ot=Ya((z-Se[He])/.6);Ie.position.y=He*.05+(1-Gd(ot))*.24;let Rt=Math.max(1e-4,(ot>0?Math.min(1,ot*3):0)*(1-Ye));Ie.scale.setScalar(Rt),Ie.visible=Rt>.001,Ie.rotation.y=Math.sin(le*.8+He)*.04}),G.position.y=fe+Math.sin(le*1.3)*.01,de.uniforms.uTime.value=le}let $e=new w,P=new w($.x-.1,.5,$.z+.2),T=new w,X=Ze;function Te(z,le){X(z,le);let xe=Yn(2.68,2.95,z)*(1-Yn(3.86,4.12,z));return t.updateMatrix(),$e.copy(_e).applyMatrix4(t.matrix),[{pos:$e,color:6133247,intensity:.32*xe,distance:1.2},{pos:T.copy(P).applyMatrix4(t.matrix),color:8368895,intensity:.14,distance:1.3}]}return{group:e,update:Te,human:i,twin:r}}var jp={};Ts(jp,{build:()=>fT,meta:()=>dT});var dT={LOOP:8,targetY:.5,stillAt:2,tall:1.4},Qp=Cn;function fT(){let n=new me;n.add(Vn());let e=sn(1024,1024,(a,l)=>{a.clearRect(0,0,l,l),a.strokeStyle="rgba(30,27,24,0.85)",a.lineWidth=9,a.lineCap="round";let c=26;for(let h=0;h<c;h++){let u=h/c*Math.PI*2+.05,f=u+Math.PI*2/c*.55;a.beginPath();for(let d=0;d<=8;d++){let p=u+(f-u)*(d/8),y=330+5*Math.sin(p*3+1),m=l/2+Math.cos(p)*y,g=l/2+Math.sin(p)*y;d===0?a.moveTo(m,g):a.lineTo(m,g)}a.stroke()}}),t=new we(new Ut(1.7,1.7),new bt({map:e,transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}));t.rotation.x=-Math.PI/2,t.position.y=Qp+.002,t.userData.noAO=!0,n.add(t);let i=new we(wd(),Lc(.9));i.castShadow=!1,i.userData.noAO=!0,n.add(i);let s=mi(16765498,.8,.4);n.add(s);let r=gi(n,[{t:4.1,pos:[0,Qp+.9,0],n:10,spread:.32,color:16773296,size:.08}]);function o(a,l){let c=Math.sin(a/8*Math.PI*2*2),h=Tt(a,3.9,.5);return i.position.set(0,Qp+.9+.06*c,0),i.rotation.set(.15*Math.sin(l*1.1),.45*Math.sin(l*.9)+Re.io3(Ce((a-3.8)/.7))*Math.PI*2,.1*Math.sin(l*1.4)),i.scale.setScalar(1.9*(1+.25*h)),s.position.copy(i.position),s.material.opacity=.38+.25*h,s.scale.setScalar(.8+.3*h),t.rotation.z=a/8*(Math.PI*2/26),r(a),[{pos:i.position.clone(),color:16764746,intensity:.18+.15*h,distance:1.8}]}return{group:n,update:o}}var pT={start:cp,rfq:pp,vallourec:gp,invest:yp,nourish:_p,imagegen:wp,pixelzone:Pp,twin:Kp,films:Op,next:jp},Ji=10,ja=9,bs=new URLSearchParams(location.search),to=matchMedia("(prefers-reduced-motion: reduce)").matches||bs.has("still"),Ln=n=>document.querySelector(n),xn=document.body,Bs=hi.length;function mT(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var el=mT()&&!bs.has("no3d");el||xn.classList.add("no3d");function Hx(n){let e=document.createElement("a");return e.className=n,e.href=wc,e.textContent="Download CV",e.setAttribute("download",""),e}if(wc){let n=Ln(".actions");n.insertBefore(Hx("pill"),n.querySelector('a[href*="linkedin"]'))}var yi=-1,Ar=-1,Mn=null,Kt=null,Ss=[],rm=[],Jc=!1,Ms=null,$c=!1,em=!1,Zd=0,om=0,nf=-1,Ux=()=>performance.now()/1e3-om,ks=new w,Jd=0,Kd=1,Qd=0,lr={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",n=>{lr.x=n.clientX/innerWidth*2-1,lr.y=n.clientY/innerHeight*2-1},{passive:!0});var jd=n=>new w(Ei[n][0]*Ji,0,Ei[n][1]*ja),gT=16,xT=8,tm="",zx=0,sf=[];function yT(){let n=innerWidth+"x"+innerHeight;if(n===tm||(tm=n,sf=[],!Ia(innerWidth,innerHeight)))return;let e=0;for(let i of document.querySelectorAll("header.top a, header.top button")){let s=i.getBoundingClientRect();s.width&&s.top<innerHeight*.3&&(e=Math.max(e,s.bottom))}for(let i of document.querySelectorAll("header.top .prepared")){if(!i.offsetHeight)continue;let s=i.offsetParent?i.offsetParent.getBoundingClientRect().top:0,r=getComputedStyle(i).flexDirection==="column"?i.offsetHeight/2:0,o=s+i.offsetTop+i.offsetHeight-r;o<innerHeight*.3&&(e=Math.max(e,o))}zx=e+xT;let t=document.createElement("section");t.style.visibility="hidden",t.inert=!0,t.setAttribute("aria-hidden","true"),Ln("#panels").appendChild(t);for(let i=0;i<hi.length;i++)t.className=hi[i].hero?"panel is-hero":"panel",t.innerHTML=$x(i).replace(/ id="[^"]*"/g,""),sf[i]=t.getBoundingClientRect().top-gT;t.remove()}var Vx=()=>{tm=""};document.fonts?.ready.then(Vx);document.fonts?.addEventListener?.("loadingdone",Vx);var os=n=>{let e=Ss[n]?.meta.targetY??.52;return!Kt||(yT(),sf[n]===void 0)?jd(n).setY(e):jd(n).setY(T1(Kt.camera,innerWidth,innerHeight,e,Ss[n]?.meta.tall??1.75,zx,sf[n]))},Gx=()=>os(0).sub(new w(Ji*.9,0,0)),vT=["600 88px Caveat","700 46px Caveat","800 104px Manrope","700 40px Manrope","500 44px Newsreader"],_T=()=>document.fonts?.load?Promise.race([Promise.all(vT.map(n=>document.fonts.load(n))),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve(),Ox=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),n()},e.port2.postMessage(0)}),MT=()=>new Promise(n=>{requestAnimationFrame(()=>setTimeout(n,0)),setTimeout(n,160)});function Fx(n){let e=Ss[n];if(e.d)return e;let t=e.mod.build({look:Kt,stop:e.s});return t.group.position.copy(jd(n)),Kt.scene.add(t.group),t.group.updateMatrixWorld(!0),t.group.traverse(i=>{i.userData.glowFx&&e.glows.push(i)}),t.update(e.meta.stillAt??1,0),e.d=t,e}function bT(){for(let n=0;n<Bs-1;n++){let[e,t]=Ei[n],[i,s]=Ei[n+1],r=[e*Ji,t*ja],o=[i*Ji,s*ja],a=s===t?$0([r[0]+2.7,r[1]+.2],[o[0]-2.75,o[1]+.2],[0,-.45]):$0([r[0]+.25,r[1]+2.55],[o[0]+.3,o[1]-2.6],[.75,0]);a.userData.mid=new w((r[0]+o[0])/2,0,(r[1]+o[1])/2),a.material.opacity=0,a.visible=!1,rm.push(a),Kt.scene.add(a)}}function ST(n,e){let t=[];try{for(let s of Ss)s.d&&(s.d.group.visible=s===n);if(n.d.group.traverse(s=>{s.isLight||(t.push(s,s.visible,s.frustumCulled),s.visible=!0,s.frustumCulled=!1)}),e)for(let s of rm)t.push(s,s.visible,s.frustumCulled),s.visible=!0,s.frustumCulled=!1;for(let s of n.d.group.userData.textures||[])Kt.renderer.initTexture(s);let i=os(n.i);Kt.follow(i),Y0(Kt.camera,i,md(Kt.camera,innerWidth,innerHeight),n.meta.az??0,To),Kt.warmDraw()}catch{}for(let i=0;i<t.length;i+=3)t[i].visible=t[i+1],t[i].frustumCulled=t[i+2]}async function ET(){let n=_T();Kt=b1(Ln("#world"),{tier:M1()}),hf();for(let s=0;s<Bs;s++){let r=hi[s],o=pT[r.scene]||ip;Ss.push({s:r,i:s,mod:o,meta:o.meta,d:null,clock0:0,glows:[],glowOn:!0})}ks.copy(yi>=0?os(yi):Gx()),bs.has("dbg")&&(window.__world={look:Kt,stops:Ss,camTarget:ks,go:Fi,state:()=>({travel:Mn,current:yi,lift:Jd,distMul:Kd,lookAhead:Qd,lastNow:nf,staging:$c,worldReady:Jc}),at:s=>{im=s,lf(performance.now())}}),await n,$c=!0;let e=Ms&&(Ms.instant||Ms.intro)&&!bs.has("tu")?Ms:null;e&&(await Kt.prepare(Fx(e.to).d.group,!0),Ms===e&&(Ms=null,ef(e.to,e.instant,e.intro),Zd=performance.now(),lf(Zd),em=!0,await Kt.settled(),xn.classList.add("world-ready"),performance.mark?.("first-picture"),await MT()));let t=e?e.to:0,i=Ss.filter(s=>!s.d).sort((s,r)=>Math.abs(s.i-t)-Math.abs(r.i-t));for(let s of i)Kt.prepare(Fx(s.i).d.group),await Ox();bT(),performance.mark?.("world-built"),await Kt.prepare(Kt.scene,!0),performance.mark?.("world-prepared"),Kt.shadowSize(64);for(let s of Ss)ST(s,s.i===0),await Ox();if(Kt.warmDone(),Kt.shadowSize(),await Kt.settled(),$c=!1,Jc=!0,em&&(om=(performance.now()-Zd)/1e3),Fo=0,xn.classList.add("world-ready"),performance.mark?.("world-live"),bs.has("tu")){let s=+bs.get("tfrom"),r=+bs.get("tto");Ms=null,yi=s,ks.copy(os(s)),xn.classList.add("in-world"),xn.classList.remove("at-home"),Zx(r,Yx(s,r),!0),ef(r,!1),Mn.fixedU=+bs.get("tu")}if(Ms){let s=Ms;Ms=null,ef(s.to,s.instant,s.intro)}io()}function Wx(n){let e=[0];for(let t=1;t<n.length;t++)e.push(e[t-1]+n[t].distanceTo(n[t-1]));return{pts:n,cum:e,total:e[e.length-1]}}function TT(n,e,t){for(let i=1;i<n.pts.length;i++)if(e<=n.cum[i]||i===n.pts.length-1){let s=n.cum[i]-n.cum[i-1];return t.lerpVectors(n.pts[i-1],n.pts[i],s?Ce((e-n.cum[i-1])/s):1)}return t.copy(n.pts[n.pts.length-1])}function wT(n,e){if(n.length<3)return n;let t=[n[0]];for(let i=1;i<n.length-1;i++){let s=n[i],r=s.clone().sub(n[i-1]),o=n[i+1].clone().sub(s),a=r.length(),l=o.length();if(a<1e-6||l<1e-6||r.dot(o)/(a*l)>.999){t.push(s);continue}let c=i===1&&e&&a<=Ji/2,h=c?a:i===1&&e?Ji/2:a/2,u=l/2,f=s.clone().addScaledVector(r,-h/a),d=s.clone().addScaledVector(o,u/l);for(let p=c?1:0;p<=24;p++){let y=p/24,m=1-y;t.push(new w().addScaledVector(f,m*m).addScaledVector(s,2*y*m).addScaledVector(d,y*y))}}return t.push(n[n.length-1]),t}var rf=n=>Re.io3(n)*.45+Re.io5(n)*.55,AT=n=>5.4*n*n+16.5*n*n*(1-n)*(1-n),RT=n=>{let e=Math.sin(Math.PI*n);return e*e},CT=n=>(n<.14?n*n/.28:n-.07)/.93;function Qa(n,e){let t={pos:new w,lift:0,dist:1,ahead:0,w:0},i=n.fixedU??(n.t0===null?0:n.dur?Ce((e-n.t0)/n.dur):1),s=n.cut,r=s?s.u0+(1-s.u0)*i:i,o=s?(rf(r)-s.e0)/(1-s.e0):rf(r);if(TT(n.path,o*n.path.total,t.pos),n.intro){let a=1-Re.out3(CT(r));t.lift=.55*a,t.dist=1+.6*a,t.ahead=-.28*a}else{let a=Math.min(1,(s?s.span:n.path.total)/Ji),l=RT(r);t.lift=.34*l*a,t.ahead=-.075*n.dirX*l,t.dist=1+.09*l*a}if(s){let a=e-n.t0;if(a<s.tc){let l=1-a/s.tc,c=l*l;t.pos.addScaledVector(s.off,c*c)}if(a<s.tb){let l=a/s.tb,c=1+l*l*(2*l-3),h=l*(1-l)*(1-l)*s.tb;t.lift+=s.lift*c+s.liftV*h,t.dist+=s.dist*c+s.distV*h,t.ahead+=s.ahead*c+s.aheadV*h}}return t.w=i,t}var no=.002;function PT(n,e){let t=n.t0!==null&&e-no<n.t0?0:no,i=Qa(n,e),s=t?Qa(n,e-t):i,r=Qa(n,e+no),o=1/(t+no);return{t:e,pos:i.pos,vel:r.pos.clone().sub(s.pos).multiplyScalar(o),lift:i.lift,liftV:(r.lift-s.lift)*o,dist:i.dist,distV:(r.dist-s.dist)*o,ahead:i.ahead,aheadV:(r.ahead-s.ahead)*o}}function IT(n){let e=0,t=1/0;for(let i=0;i<Bs-1;i++){let s=Ei[i][0]*Ji,r=Ei[i][1]*ja,o=Ei[i+1][0]*Ji-s,a=Ei[i+1][1]*ja-r,l=Ce(((n.x-s)*o+(n.z-r)*a)/(o*o+a*a)),c=Math.hypot(n.x-s-o*l,n.z-r-a*l);c<t-1e-9&&(t=c,e=i+l)}return e}function qx(n,e){if(n.length>2){let t=n[1].clone().sub(n[0]),i=n[2].clone().sub(n[1]);t.x*i.x+t.z*i.z<-.3*Math.hypot(t.x,t.z)*Math.hypot(i.x,i.z)&&(n=[n[0],...n.slice(2)])}return Wx(wT(n,e))}var Xx=n=>{let e=n.pts[0],t=n.pts[n.pts.length-1];return Math.sign(t.x-e.x)*Math.min(1,Math.abs(t.x-e.x)/Ji)};function LT(n,e,t){let i=n.cut={u0:0,e0:0,span:0,off:new w,tc:0,tb:0,lift:0,liftV:0,dist:0,distV:0,ahead:0,aheadV:0},s=new w,r=new w,o=0;for(let c=0;c<5;c++){i.tc=o;let h=n.path=qx([e.pos.clone().addScaledVector(s,o/4),...t.slice(1)],!0),u=h.total,f=r.copy(h.pts[1]).sub(h.pts[0]).length();f>1e-6?r.multiplyScalar(1/f):r.set(0,0,0);let d=Math.max(0,e.vel.dot(r)),p=x=>{let b=u/(1-rf(x));return AT(x)*b/of(b/Ji)},y=0,m=.5;if(d<=.05)m=0;else if(p(m)<=d)y=m;else for(let x=0;x<30;x++){let b=(y+m)/2;p(b)<d?y=b:m=b}i.u0=y,i.e0=rf(y),i.span=u/(1-i.e0),n.dur=(1-y)*of(i.span/Ji),s.copy(e.vel).addScaledVector(r,-(y?p(y):0));let g=s.length();o=g<.02?0:Math.min(.8,Math.max(.25,g/30))}i.off.copy(e.pos).sub(n.path.pts[0]),n.t0=e.t,n.dirX=Xx(n.path);let a=Qa(n,n.t0),l=Qa(n,n.t0+no);i.lift=e.lift-a.lift,i.liftV=e.liftV-(l.lift-a.lift)/no,i.dist=e.dist-a.dist,i.distV=e.distV-(l.dist-a.dist)/no,i.ahead=e.ahead-a.ahead,i.aheadV=e.aheadV-(l.ahead-a.ahead)/no,i.tb=Math.min(n.dur,.6+Math.min(1,Math.abs(i.dist)/.6))}function ef(n,e,t){if(t&&!to){let l=Ux(),c=os(n),h=c.clone().add(new w(-.9,0,.5));Mn={path:Wx([h,c]),t0:null,dur:2.8,to:n,intro:!0},Ss[n].clock0=l+1e5,xn.classList.add("travelling"),io();return}let i=Ux(),s=[],r,o=null;if(Mn){o=PT(Mn,i-nf<.1?nf:i),s.push(o.pos.clone());let l=IT(o.pos);if(n>l)for(let c=Math.floor(l)+1;c<=n;c++)s.push(os(c));else for(let c=Math.ceil(l)-1;c>=n;c--)s.push(os(c))}else{yi>=0?(s.push(os(yi)),r=yi):Ar>=0?(s.push(os(Ar)),r=Ar):(s.push(Gx()),s.push(os(0)),r=0);let l=n>r?1:-1;if(n!==r)for(let c=r+l;l>0?c<=n:c>=n;c+=l)s.push(os(c))}s.length===1&&s.push(os(n));let a={path:qx(s,!!o),t0:i,dur:0,to:n,dirX:0,cut:null};a.dur=e||to||a.path.total<.01?0:of(a.path.total/Ji),a.dirX=Xx(a.path),o&&a.dur&&LT(a,o,s),Mn=a,Ss[n].clock0=a.t0+a.dur*.55,xn.classList.toggle("travelling",a.dur>0),io()}var of=n=>Math.min(4.6,1.9+.6*(Math.max(1,n)-1));function Fi(n,e={}){n=Math.max(0,Math.min(Bs-1,n));let t=Mn?Mn.to:yi;if(n===t&&xn.classList.contains("in-world"))return;let s=!xn.classList.contains("in-world")||e.intro?"rise":Yx(t,n);xn.classList.add("in-world"),xn.classList.remove("at-home");let r=t>=0?t:Ar,o=r>=0?Math.abs(Ei[n][0]-Ei[r][0])+Math.abs(Ei[n][1]-Ei[r][1])*(ja/Ji):n+1;if(Zx(n,s,e.instant||to,e.intro?1.1:el?Math.max(.3,of(o)-.8):.15),Qx(n),kT(n),!el){yi=n;return}if(!Jc){Ms={to:n,instant:e.instant,intro:e.intro};return}ef(n,e.instant,e.intro)}function tl(){Ms=null,Mn&&(yi=Mn.to,Mn=null),yi>=0&&(Ar=yi),yi=-1,xn.classList.add("at-home"),xn.classList.remove("in-world","travelling"),Qx(-1),cf(),Ln("#sr-status").textContent="Map of my AI projects",document.title="Map of my AI projects \xB7 Ali Alzahrani",(Ar>=0&&Ln(`#journey a[href="#${hi[Ar].id}"]`)||Ln("#home")).focus({preventScroll:!0})}function Yx(n,e){if(n<0)return"right";let t=Ei[n],i=Ei[e];return e>n?e-n===1&&i[1]>t[1]?"down":"right":n-e===1&&i[1]<t[1]?"up":"left"}var DT='<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path d="M20.3 3.2c9.4.2 16.6 7.6 16.4 16.9-.2 9.3-7.8 16.7-17 16.6C10.4 36.5 3.1 29 3.3 19.8 3.5 10.7 11 3.3 20.3 3.2z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12.6 20.8c2.2 1.9 3.9 3.6 5.4 5.6 3-5.2 6.1-9.1 10.2-12.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',NT='<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path d="M20.3 3.2c9.4.2 16.6 7.6 16.4 16.9-.2 9.3-7.8 16.7-17 16.6C10.4 36.5 3.1 29 3.3 19.8 3.5 10.7 11 3.3 20.3 3.2z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3.2 4.6"/></svg>',wr=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function $x(n){let e=hi[n],t=`<div class="tag">${e.end?NT:DT}<span>${wr(e.tag).replace(" \xB7 "," <i>\xB7</i> ")}</span></div>`;t+=e.hero?`<h1 id="t-${n}" class="hero-title" tabindex="-1">${e.hero.map(wr).join("<br>")}</h1>`:`<h1 id="t-${n}" tabindex="-1">${wr(e.title)}</h1>`;for(let s of e.text)t+=`<p>${wr(s).replace(/RTX 5090/g,"RTX&nbsp;5090")}</p>`;e.quiet&&(t+=`<p class="quiet">${wr(e.quiet)}</p>`);let i=[];return e.cta&&i.push(`<a class="pill solid cta" href="${wr(e.cta.href)}" target="_blank" rel="noopener">${wr(e.cta.label)}</a>`),z1(e.id)&&i.push(`<button class="pill tech-btn" type="button" data-tech="${wr(e.id)}" aria-haspopup="dialog">${Cc("flow","btn-ic")}<span>How it\u2019s built</span></button>`),i.length&&(t+=`<div class="panel-actions">${i.join("")}</div>`),e.end&&(t+='<div class="end-actions">',wc&&(t+="<span data-cv></span>"),t+=`<a class="pill ${wc?"":"solid"}" href="${wr(R1)}" target="_blank" rel="noopener">LinkedIn</a>`,t+='<a class="pill" href="#" data-home>Back to the map</a></div>'),t}var UT={right:[60,0],left:[-60,0],down:[0,46],up:[0,-46],rise:[0,22]},Zc=null;function tf(n){n&&n.classList.toggle("more",n.scrollHeight-n.scrollTop-n.clientHeight>3)}function Zx(n,e,t,i=.5){let s=Ln("#panels"),r=document.createElement("section");r.className=hi[n].hero?"panel is-hero":"panel",r.setAttribute("aria-labelledby",`t-${n}`),r.innerHTML=$x(n),r.querySelectorAll("[data-cv]").forEach(h=>h.replaceWith(Hx("pill solid"))),r.querySelector("[data-home]")?.addEventListener("click",h=>{h.preventDefault(),tl()}),r.querySelector("[data-tech]")?.addEventListener("click",h=>W1(h.currentTarget.dataset.tech,h.currentTarget));let[o,a]=UT[e]||[0,0];t||(r.style.setProperty("--fx",o+"px"),r.style.setProperty("--fy",a+"px"),r.style.setProperty("--d",i.toFixed(2)+"s"),r.classList.add("enter")),s.appendChild(r);let l=document.activeElement,c=!l||l===xn||Ln("#home").contains(l)||l===Ln("#start");for(let h of s.querySelectorAll(".panel"))h!==r&&h.contains(l)&&(c=!0);for(let h of s.querySelectorAll(".panel"))if(h!==r){if(t||e==="rise"){h.remove();continue}h.style.setProperty("--fx",-o+"px"),h.style.setProperty("--fy",-a+"px"),h.classList.add("leave"),h.setAttribute("aria-hidden","true"),h.inert=!0,setTimeout(()=>h.remove(),800)}Zc=r,r.addEventListener("scroll",()=>tf(r),{passive:!0}),requestAnimationFrame(()=>tf(r)),document.fonts?.ready.then(()=>tf(r)),c&&document.hasFocus()&&r.querySelector("h1").focus({preventScroll:!0}),t||requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.remove("enter"))),OT(n),Ln("#sr-status").textContent=`${hi[n].title}, ${n+1} of ${Bs}`,Ln("#world").setAttribute("aria-label",hi[n].alt),document.title=n===0?"Ali Alzahrani \xB7 AI projects":`${hi[n].title} \xB7 Ali Alzahrani`}function OT(n){let e=Ln("#next"),t=Ln("#prev");e.hidden=n>=Bs-1,t.hidden=n<=0,n<Bs-1&&(e.querySelector(".nav-title").textContent=hi[n+1].nav||hi[n+1].title),n>0&&(t.querySelector(".nav-title").textContent=hi[n-1].title),FT(n)}function FT(n){let e=Ln("#minimap svg"),t=lm(),i=Ei.map(([r,o])=>[6+r*13,6+o*11.3]),s=`<path class="mm-line" d="M${i.map(r=>r.join(",")).join(" L")}"/>`;i.forEach((r,o)=>{let a=o===n?"here":t.has(hi[o].id)?"seen":"";s+=`<circle class="mm-dot ${a}" cx="${r[0]}" cy="${r[1]}" r="${o===n?4.4:3.3}"/>`}),e.innerHTML=s}var Jx=n=>hi.findIndex(e=>e.id===n),Kx=()=>location.hash.replace(/^#\/?/,"");function Qx(n){let e=n<0?"#map":n===0?"":`#${hi[n].id}`;if(location.hash!==e)try{history.pushState(null,"",e||location.pathname+location.search)}catch{}}function am(n){let e=Kx();if(e==="map"){tl();return}let t=Math.max(0,Jx(e));Fi(t,{instant:n&&t>0,intro:n&&t===0})}addEventListener("popstate",()=>{Rc(),am(!1)});addEventListener("hashchange",()=>{let n=Kx();if(n==="map"){xn.classList.contains("at-home")||tl();return}(Math.max(0,Jx(n))!==(Mn?Mn.to:yi)||xn.classList.contains("at-home"))&&am(!1)});function lm(){try{return new Set(JSON.parse(localStorage.getItem("visited")||"[]"))}catch{return new Set}}function kT(n){try{let e=lm();e.add(hi[n].id),localStorage.setItem("visited",JSON.stringify([...e]))}catch{}}function cf(){N1(Ln("#journey"),hi,Ei,lm(),n=>Fi(n))}Ln("#start").addEventListener("click",()=>Fi(0));Ln("#to-map").addEventListener("click",n=>{n.preventDefault(),tl()});Ln("#home-link").addEventListener("click",n=>{n.preventDefault(),Fi(0)});Ln("#minimap").addEventListener("click",tl);var Kc=()=>Mn?Mn.to:yi;Ln("#next").addEventListener("click",()=>Fi(Kc()+1));Ln("#prev").addEventListener("click",()=>Fi(Kc()-1));addEventListener("keydown",n=>{if(n.altKey||n.ctrlKey||n.metaKey||document.querySelector("dialog[open]"))return;if(xn.classList.contains("at-home")){n.key==="Escape"&&Ar>=0&&Fi(Ar);return}if(!xn.classList.contains("in-world"))return;let e=Kc();["ArrowRight","ArrowDown","PageDown"].includes(n.key)?(n.preventDefault(),e<Bs-1&&Fi(e+1)):["ArrowLeft","ArrowUp","PageUp"].includes(n.key)?(n.preventDefault(),e>0&&Fi(e-1)):n.key==="Escape"?tl():n.key==="Home"?(n.preventDefault(),Fi(0)):n.key==="End"&&(n.preventDefault(),Fi(Bs-1))});var Za=0,kx=0,Bx=0;addEventListener("wheel",n=>{if(!xn.classList.contains("in-world")||document.querySelector("dialog[open]")||n.target.closest&&n.target.closest(".panel")&&Zc&&Zc.scrollHeight>Zc.clientHeight+2)return;let e=performance.now();if(e-Bx>300&&(Za=0),Bx=e,!(e<kx)&&(Za+=Math.abs(n.deltaY)>=Math.abs(n.deltaX)?n.deltaY:n.deltaX,Math.abs(Za)>70)){let t=Kc();Za>0&&t<Bs-1?Fi(t+1):Za<0&&t>0&&Fi(t-1),Za=0,kx=e+1400}},{passive:!0});var Oo=null;addEventListener("touchstart",n=>{Oo=n.touches.length===1&&!document.querySelector("dialog[open]")?{x:n.touches[0].clientX,y:n.touches[0].clientY,t:performance.now(),inPanel:!!n.target.closest?.(".panel")}:null},{passive:!0});addEventListener("touchend",n=>{if(!Oo||!xn.classList.contains("in-world"))return;let e=n.changedTouches[0],t=e.clientX-Oo.x,i=e.clientY-Oo.y,s=performance.now()-Oo.t<650&&Math.max(Math.abs(t),Math.abs(i))>56,r=Math.abs(t)>Math.abs(i)*1.3,o=Oo.inPanel;if(Oo=null,!s||o&&!r)return;let a=r?t<0:i<0,l=Kc();a&&l<Bs-1?Fi(l+1):!a&&l>0&&Fi(l-1)},{passive:!0});var nm=!1,Fo=0,Ja=0,Ka=0,af=!1;document.addEventListener("techlayer",n=>{af=n.detail.open,af||(Fo=0,io())});function io(){!nm&&el&&Kt&&(nm=!0,requestAnimationFrame(HT))}var cm=bs.has("t")?parseFloat(bs.get("t")):null,im=null;function hf(){if(tf(Zc),!Kt)return;let n=innerWidth,e=innerHeight;Kt.setSize(n,e),E1(Kt.camera,n,e),Kt.camera.updateProjectionMatrix()}addEventListener("resize",()=>{hf(),xn.classList.contains("at-home")&&cf(),$c&&em&&xn.classList.contains("in-world")&&lf(Zd),af&&Jc&&Kt.render(),io()});document.addEventListener("visibilitychange",()=>{document.hidden||(Fo=0,io())});Ln("#world").addEventListener("webglcontextlost",n=>{n.preventDefault()},!1);Ln("#world").addEventListener("webglcontextrestored",()=>{Kt&&(Fo=0,hf(),io())},!1);var Yc=[];function BT(n){if(cm!==null||bs.has("q"))return;let e=Fo?n-Fo:16;if(Fo=n,!(e>80)){if(Yc.push(e),Yc.length>40&&Yc.shift(),Kt.profile?.cap30ok&&Yc.length===40&&Yc.filter(i=>i>31&&i<36).length>=34){Ja=0;return}Ja=e>26?Ja+e:Math.max(0,Ja-e*.5),Ja>1500&&(Ja=0,Ka=Ka||Kt.renderer.getPixelRatio(),Ka>1.01?(Ka=Math.max(1,Ka-.25),Kt.setPixelRatio(Ka),hf()):Kt.dropAO())}}var sm=0;function HT(n){if(nm=!1,!(af||!xn.classList.contains("in-world")||document.hidden||!Jc)){if(BT(n),lf(n),sm++,(cm!==null||to)&&(!Mn||Mn.fixedU!==void 0)&&sm>3){window.__ready=!0;return}io()}}function lf(n){let e=n/1e3-om;if(nf=e,Mn&&Mn.t0===null&&!$c&&(Mn.warm?(Mn.t0=e,Ss[Mn.to].clock0=e+1.4):Mn.warm=!0),Mn){let u=Qa(Mn,e);ks.copy(u.pos),Jd=u.lift,Kd=u.dist,Qd=u.ahead,u.w>=1&&(yi=Mn.to,Mn=null,Jd=0,Kd=1,Qd=0,sm=0,xn.classList.remove("travelling"))}else yi>=0&&ks.copy(os(yi));let t=md(Kt.camera,innerWidth,innerHeight)*Kd,i=t+2.3,s=t+5.6;Kt.setFog(i,s);let r=Math.cos(To),o=null,a=1/0;for(let u of Ss){if(!u.d)continue;let f=u.d.group.position.x-ks.x,d=u.d.group.position.z-ks.z,p=t-d*r,y=Math.abs(f)<13.5&&d<12.5&&p<s+1.5;if(u.d.group.visible=y,!y)continue;let m=p<i+1.2;if(m&&!u.glowOn)for(let _ of u.glows)_.visible=!0;u.glowOn=m;let g=u.meta.LOOP,x=e-u.clock0,b=im!==null?im%g:cm??(to?u.meta.stillAt??1:x<0?0:x%g);if(u.acc=u.d.update(b,to?b:e),!m)for(let _ of u.glows)_.visible=!1;let M=Math.hypot(f,d);M<a&&(a=M,o=u)}for(let u of rm){let f=Math.hypot(u.userData.mid.x-ks.x,u.userData.mid.z-ks.z),d=1-Math.min(1,Math.max(0,(f-2)/2.4));u.material.opacity=d*d*(3-2*d),u.visible=d>.001}Kt.setAccents(o&&a<4?(o.acc||[]).map(u=>({...u,pos:u.pos.clone().add(o.d.group.position)})):[]),Kt.follow(ks),lr.sx+=(lr.x-lr.sx)*.05,lr.sy+=(lr.y-lr.sy)*.05;let l=(o?.meta.az??0)+Qd+(to?0:lr.sx*.06+.03*Math.sin(e*.17)),c=To+(to?0:lr.sy*.022),h=ks.clone();h.y+=Jd,Y0(Kt.camera,h,t,l,c),Kt.render()}cf();document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{xn.classList.contains("at-home")&&cf()});am(!0);xn.classList.contains("at-home")?(Ln("#home").focus({preventScroll:!0}),bs.has("tu")||(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>{window.__ready=!0},300))):el||(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>{window.__ready=!0},500));el&&requestAnimationFrame(()=>setTimeout(()=>ET().catch(n=>{console.error(n),xn.classList.add("no3d"),xn.classList.remove("world-ready")}),30));
