var yx=Object.defineProperty;var vs=(n,e)=>{for(var t in e)yx(n,t,{get:e[t],enumerable:!0})};var Zh="187";var Em=0,Pf=1,Tm=2;var mo=1,wm=2,pa=3,Ur=0,yi=1,vn=2,hi=0,ma=1,Ai=2,If=3,Lf=4,Jh=5;var us=100,Am=101,Rm=102,Cm=103,Pm=104,go=200,Im=201,Lm=202,Dm=203,Df=204,Nf=205,Gl=206,Nm=207,Vl=208,Um=209,Om=210,Fm=211,Bm=212,km=213,Hm=214,gh=0,xh=1,yh=2,ta=3,vh=4,_h=5,Mh=6,bh=7,Kh=0,zm=1,Gm=2,Ws=0,Wl=1,ql=2,Xl=3,Yl=4,$l=5,Zl=6,xo=7,yf="attached",Vm="detached",Uf=300,yo=301,ga=302,Qh=303,jh=304,Vi=1e3,Os=1001,Sh=1002,Zn=1003,Wm=1004;var Jl=1005;var Ui=1006,eu=1007;var mr=1008;var ui=1009,Of=1010,Ff=1011,xa=1012,tu=1013,ws=1014,Qi=1015,zn=1016,nu=1017,iu=1018,gr=1020,Bf=35902,kf=35899,Hf=1021,zf=1022,qi=1023,dr=1026,As=1027,su=1028,ru=1029,Or=1030,ou=1031;var au=1033,Kl=33776,Ql=33777,jl=33778,ec=33779,lu=35840,cu=35841,hu=35842,uu=35843,du=36196,fu=37492,pu=37496,mu=37488,gu=37489,tc=37490,xu=37491,yu=37808,vu=37809,_u=37810,Mu=37811,bu=37812,Su=37813,Eu=37814,Tu=37815,wu=37816,Au=37817,Ru=37818,Cu=37819,Pu=37820,Iu=37821,Lu=36492,Du=36494,Nu=36495,Uu=36283,Ou=36284,nc=36285,Fu=36286;var cl=2300,Eh=2301,fh=2302,vf=2303,_f=2400,Mf=2401,bf=2402;var qm=3200;var ya=0,Xm=1,ji="",rn="srgb",hl="srgb-linear",ul="linear",cn="srgb";var ph=7680;var Ym=519,$m=512,Zm=513,Jm=514,Gf=515,Km=516,Qm=517,Vf=518,Wf=519,qf=35044,Xf=35048;var Yf="300 es",os=2e3,na=2001;function vx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){let n=ia("canvas");return n.style.display="block",n}var Fp={},sa=null;function dl(...n){let e="THREE."+n.shift();sa?sa("log",e,...n):console.log(e,...n)}function eg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ct(...n){n=eg(n);let e="THREE."+n.shift();if(sa)sa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ft(...n){n=eg(n);let e="THREE."+n.shift();if(sa)sa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function so(...n){let e=n.join(" ");e in Fp||(Fp[e]=!0,Ct(...n))}function tg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ng={[gh]:gh,[yh]:Mh,[vh]:vh,[ta]:_h,[xh]:xh,[Mh]:yh,[bh]:bh,[_h]:ta},Bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,rl=Math.PI/180,ra=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]+"-"+Si[e&255]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[t&63|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function $f(n,e){return(n%e+e)%e}function Mx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bx(n,e,t){return n!==e?(t-n)/(e-n):0}function ol(n,e,t){return(1-t)*n+t*e}function Sx(n,e,t,i){return ol(n,e,1-Math.exp(-t*i))}function Ex(n,e=1){return e-Math.abs($f(n,e*2)-e)}function Tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ax(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rx(n,e){return n+Math.random()*(e-n)}function Cx(n){return n*(.5-Math.random())}function Px(n){n!==void 0&&(Bp=n);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(n){return n*rl}function Lx(n){return n*ra}function Dx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Nx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ux(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(n,e){if(e.constructor===Float32Array)return n;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kf(n,e){if(e.constructor===Float32Array)return n;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Qf={DEG2RAD:rl,RAD2DEG:ra,generateUUID:qs,clamp:qt,euclideanModulo:$f,mapLinear:Mx,inverseLerp:bx,lerp:ol,damp:Sx,pingpong:Ex,smoothstep:Tx,smootherstep:wx,randInt:Ax,randFloat:Rx,randFloatSpread:Cx,seededRandom:Px,degToRad:Ix,radToDeg:Lx,isPowerOfTwo:Dx,ceilPowerOfTwo:Nx,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Ux,normalize:Kf,denormalize:Jf},s0=class s0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};s0.prototype.isVector2=!0;var xe=s0,Xt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),b=Math.sin(x);g=Math.sin(g*x)/b,a=Math.sin(a*x)/b,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},r0=class r0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qd.copy(this).projectOnVector(e),this.sub(qd)}reflect(e){return this.sub(qd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};r0.prototype.isVector3=!0;var A=r0,qd=new A,kp=new Xt,o0=class o0{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],b=s[4],M=s[7],_=s[2],E=s[5],y=s[8];return r[0]=o*v+a*x+l*_,r[3]=o*m+a*b+l*E,r[6]=o*g+a*M+l*y,r[1]=c*v+h*x+u*_,r[4]=c*m+h*b+u*E,r[7]=c*g+h*M+u*y,r[2]=f*v+d*x+p*_,r[5]=f*m+d*b+p*E,r[8]=f*g+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return so("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xd.makeScale(e,t)),this}rotate(e){return so("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xd.makeRotation(-e)),this}translate(e,t){return so("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};o0.prototype.isMatrix3=!0;var Ht=o0,Xd=new Ht,Hp=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let n={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hl]:{primaries:e,whitePoint:i,transfer:ul,toXYZ:Hp,fromXYZ:zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:Hp,fromXYZ:zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Kt=Ox();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Uo,Th=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Uo===void 0&&(Uo=ia("canvas")),Uo.width=e.width,Uo.height=e.height;let s=Uo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Uo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ur(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fx=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yd(s[o].image)):r.push(Yd(s[o]))}else r=Yd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Th.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var Bx=0,$d=new A,wi=class n extends Bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Os,s=Os,r=Ui,o=mr,a=qi,l=ui,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=qs(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Os:e.x=e.x<0?0:1;break;case Sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Os:e.y=e.y<0?0:1;break;case Sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=Uf;wi.DEFAULT_ANISOTROPY=1;var a0=class a0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,_=(g+1)/2,E=(h+f)/4,y=(u+v)/4,S=(p+m)/4;return b>M&&b>_?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=y/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=S/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=y/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this.w=qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this.w=qt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};a0.prototype.isVector4=!0;var dn=a0,wh=class extends Bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends wh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fl=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ah=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $h=class $h{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $h().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Oo.setFromMatrixColumn(e,0).length(),r=1/Oo.setFromMatrixColumn(e,1).length(),o=1/Oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kx,e,Hx)}lookAt(e,t,i){let s=this.elements;return $i.subVectors(e,t),$i.lengthSq()===0&&($i.z=1),$i.normalize(),Er.crossVectors(i,$i),Er.lengthSq()===0&&(Math.abs(i.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),Er.crossVectors(i,$i)),Er.normalize(),Hc.crossVectors($i,Er),s[0]=Er.x,s[4]=Hc.x,s[8]=$i.x,s[1]=Er.y,s[5]=Hc.y,s[9]=$i.y,s[2]=Er.z,s[6]=Hc.z,s[10]=$i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],b=i[7],M=i[11],_=i[15],E=s[0],y=s[4],S=s[8],C=s[12],R=s[1],I=s[5],F=s[9],V=s[13],D=s[2],G=s[6],$=s[10],X=s[14],ce=s[3],O=s[7],te=s[11],le=s[15];return r[0]=o*E+a*R+l*D+c*ce,r[4]=o*y+a*I+l*G+c*O,r[8]=o*S+a*F+l*$+c*te,r[12]=o*C+a*V+l*X+c*le,r[1]=h*E+u*R+f*D+d*ce,r[5]=h*y+u*I+f*G+d*O,r[9]=h*S+u*F+f*$+d*te,r[13]=h*C+u*V+f*X+d*le,r[2]=p*E+v*R+m*D+g*ce,r[6]=p*y+v*I+m*G+g*O,r[10]=p*S+v*F+m*$+g*te,r[14]=p*C+v*V+m*X+g*le,r[3]=x*E+b*R+M*D+_*ce,r[7]=x*y+b*I+M*G+_*O,r[11]=x*S+b*F+M*$+_*te,r[15]=x*C+b*V+M*X+_*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*d-c*f,b=a*d-c*u,M=a*f-l*u,_=o*d-c*h,E=o*f-l*h,y=o*u-a*h;return t*(v*x-m*b+g*M)-i*(p*x-m*_+g*E)+s*(p*b-v*_+g*y)-r*(p*M-v*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*a-i*o,b=t*l-s*o,M=t*c-r*o,_=i*l-s*a,E=i*c-r*a,y=s*c-r*l,S=h*v-u*p,C=h*m-f*p,R=h*g-d*p,I=u*m-f*v,F=u*g-d*v,V=f*g-d*m,D=x*V-b*F+M*I+_*R-E*C+y*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(a*V-l*F+c*I)*G,e[1]=(s*F-i*V-r*I)*G,e[2]=(v*y-m*E+g*_)*G,e[3]=(f*E-u*y-d*_)*G,e[4]=(l*R-o*V-c*C)*G,e[5]=(t*V-s*R+r*C)*G,e[6]=(m*M-p*y-g*b)*G,e[7]=(h*y-f*M+d*b)*G,e[8]=(o*F-a*R+c*S)*G,e[9]=(i*R-t*F-r*S)*G,e[10]=(p*E-v*M+g*x)*G,e[11]=(u*M-h*E-d*x)*G,e[12]=(a*C-o*I-l*S)*G,e[13]=(t*I-i*C+s*S)*G,e[14]=(v*b-p*_-m*x)*G,e[15]=(h*_-u*b+f*x)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,x=l*c,b=l*h,M=l*u,_=i.x,E=i.y,y=i.z;return s[0]=(1-(v+g))*_,s[1]=(d+M)*_,s[2]=(p-b)*_,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+b)*y,s[9]=(m-x)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Oo.set(s[0],s[1],s[2]).length(),a=Oo.set(s[4],s[5],s[6]).length(),l=Oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_s.copy(this);let c=1/o,h=1/a,u=1/l;return _s.elements[0]*=c,_s.elements[1]*=c,_s.elements[2]*=c,_s.elements[4]*=h,_s.elements[5]*=h,_s.elements[6]*=h,_s.elements[8]*=u,_s.elements[9]*=u,_s.elements[10]*=u,t.setFromRotationMatrix(_s),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=os,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===os)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===na)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=os,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===os)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===na)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$h.prototype.isMatrix4=!0;var Dt=$h,Oo=new A,_s=new Dt,kx=new A(0,0,0),Hx=new A(1,1,1),Er=new A,Hc=new A,$i=new A,Gp=new Dt,Vp=new Xt,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zx=0,Wp=new A,Fo=new Xt,rr=new Dt,zc=new A,$a=new A,Gx=new A,Vx=new Xt,qp=new A(1,0,0),Xp=new A(0,1,0),Yp=new A(0,0,1),$p={type:"added"},Wx={type:"removed"},Bo={type:"childadded",child:null},Zd={type:"childremoved",child:null},ei=class n extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new On,i=new Xt,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.premultiply(Fo),this}rotateX(e){return this.rotateOnAxis(qp,e)}rotateY(e){return this.rotateOnAxis(Xp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qp,e)}translateY(e){return this.translateOnAxis(Xp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zc.copy(e):zc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt($a,zc,this.up):rr.lookAt(zc,$a,this.up),this.quaternion.setFromRotationMatrix(rr),s&&(rr.extractRotation(s.matrixWorld),Fo.setFromRotationMatrix(rr),this.quaternion.premultiply(Fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($p),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($p),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new A(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pe=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},qx={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function Jd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Kt.workingColorSpace){if(e=$f(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Jd(o,r,e+1/3),this.g=Jd(o,r,e),this.b=Jd(o,r,e-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=ig[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Kt.workingToColorSpace(Ei.copy(this),e),Math.round(qt(Ei.r*255,0,255))*65536+Math.round(qt(Ei.g*255,0,255))*256+Math.round(qt(Ei.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Ei.copy(this),t);let i=Ei.r,s=Ei.g,r=Ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=rn){Kt.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,i=Ei.g,s=Ei.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Gc);let i=ol(Tr.h,Gc.h,t),s=ol(Tr.s,Gc.s,t),r=ol(Tr.l,Gc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new ut;ut.NAMES=ig;var ml=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ro=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=new A,or=new A,Kd=new A,ar=new A,ko=new A,Ho=new A,Zp=new A,Qd=new A,jd=new A,ef=new A,tf=new dn,nf=new dn,sf=new dn,hr=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ms.subVectors(e,t),s.cross(Ms);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ms.subVectors(s,t),or.subVectors(i,t),Kd.subVectors(e,t);let o=Ms.dot(Ms),a=Ms.dot(or),l=Ms.dot(Kd),c=or.dot(or),h=or.dot(Kd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,i),sf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tf,r.x),o.addScaledVector(nf,r.y),o.addScaledVector(sf,r.z),o}static isFrontFacing(e,t,i,s){return Ms.subVectors(i,t),or.subVectors(e,t),Ms.cross(or).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ms.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Ms.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ko.subVectors(s,i),Ho.subVectors(r,i),Qd.subVectors(e,i);let l=ko.dot(Qd),c=Ho.dot(Qd);if(l<=0&&c<=0)return t.copy(i);jd.subVectors(e,s);let h=ko.dot(jd),u=Ho.dot(jd);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ko,o);ef.subVectors(e,r);let d=ko.dot(ef),p=Ho.dot(ef);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ho,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Zp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Zp,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(i).addScaledVector(ko,o).addScaledVector(Ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bs):bs.fromBufferAttribute(r,o),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vc.copy(i.boundingBox)),Vc.applyMatrix4(e.matrixWorld),this.union(Vc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),Wc.subVectors(this.max,Za),zo.subVectors(e.a,Za),Go.subVectors(e.b,Za),Vo.subVectors(e.c,Za),wr.subVectors(Go,zo),Ar.subVectors(Vo,Go),eo.subVectors(zo,Vo);let t=[0,-wr.z,wr.y,0,-Ar.z,Ar.y,0,-eo.z,eo.y,wr.z,0,-wr.x,Ar.z,0,-Ar.x,eo.z,0,-eo.x,-wr.y,wr.x,0,-Ar.y,Ar.x,0,-eo.y,eo.x,0];return!rf(t,zo,Go,Vo,Wc)||(t=[1,0,0,0,1,0,0,0,1],!rf(t,zo,Go,Vo,Wc))?!1:(qc.crossVectors(wr,Ar),t=[qc.x,qc.y,qc.z],rf(t,zo,Go,Vo,Wc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lr=[new A,new A,new A,new A,new A,new A,new A,new A],bs=new A,Vc=new Ss,zo=new A,Go=new A,Vo=new A,wr=new A,Ar=new A,eo=new A,Za=new A,Wc=new A,qc=new A,to=new A;function rf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){to.fromArray(n,r);let a=s.x*Math.abs(to.x)+s.y*Math.abs(to.y)+s.z*Math.abs(to.z),l=e.dot(to),c=t.dot(to),h=i.dot(to);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jn=new A,Xc=new xe,Xx=0,Gi=class extends Bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qf,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?Bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xc.fromBufferAttribute(this,t),Xc.applyMatrix3(e),this.setXY(t,Xc.x,Xc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix3(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kf(e,this.array)}};var oo=class extends Gi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gl=class extends Gi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends Gi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yx=new Ss,Ja=new A,of=new A,ks=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);let t=Ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(of)),this.expandByPoint(Ja.copy(e.center).sub(of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$x=0,rs=new Dt,af=new ei,Wo=new A,Zi=new Ss,Ka=new Ss,ci=new A,xn=class n extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vx(e)?gl:oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rs.makeRotationFromQuaternion(e),this.applyMatrix4(rs),this}rotateX(e){return rs.makeRotationX(e),this.applyMatrix4(rs),this}rotateY(e){return rs.makeRotationY(e),this.applyMatrix4(rs),this}rotateZ(e){return rs.makeRotationZ(e),this.applyMatrix4(rs),this}translate(e,t,i){return rs.makeTranslation(e,t,i),this.applyMatrix4(rs),this}scale(e,t,i){return rs.makeScale(e,t,i),this.applyMatrix4(rs),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zi.setFromBufferAttribute(r),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,Zi.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Zi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(ci.addVectors(Zi.min,Ka.min),Zi.expandByPoint(ci),ci.addVectors(Zi.max,Ka.max),Zi.expandByPoint(ci)):(Zi.expandByPoint(Ka.min),Zi.expandByPoint(Ka.max))}Zi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ci.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ci.fromBufferAttribute(a,c),l&&(Wo.fromBufferAttribute(e,c),ci.add(Wo)),s=Math.max(s,i.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new A,l[C]=new A;let h=new A,u=new A,f=new A,d=new xe,p=new xe,v=new xe,m=new A,g=new A;function x(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),a[C].add(m),a[R].add(m),a[I].add(m),l[C].add(g),l[R].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,R=b.length;C<R;++C){let I=b[C],F=I.start,V=I.count;for(let D=F,G=F+V;D<G;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new A,_=new A,E=new A,y=new A;function S(C){E.fromBufferAttribute(s,C),y.copy(E);let R=a[C];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),_.crossVectors(y,R);let F=_.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ci.fromBufferAttribute(e,t),ci.normalize(),e.setXYZ(t,ci.x,ci.y,ci.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Gi(f,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qf,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ni=new A,xl=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Bu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.applyMatrix4(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.applyNormalMatrix(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.transformDirection(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kf(e,this.data.array)}},lf=new A,Zx=new A,Jx=new Ht,Hn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lf.subVectors(i,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jx.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kx=0,as=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=ma,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=Nf,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ph,this.stencilZFail=ph,this.stencilZPass=ph,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qo,Qa=new A,Xo=new A,Yo=new A,$o=new xe,ja=new xe,sg=new Dt,Yc=new A,el=new A,$c=new A,Kp=new xe,cf=new xe,Qp=new xe,Es=class extends ei{constructor(e=new ls){if(super(),this.isSprite=!0,this.type="Sprite",qo===void 0){qo=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rh(t,5);qo.setIndex([0,1,2,0,2,3]),qo.setAttribute("position",new xl(i,3,0,!1)),qo.setAttribute("uv",new xl(i,2,3,!1))}this.geometry=qo,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),sg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-Yo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Zc(Yc.set(-.5,-.5,0),Yo,o,Xo,s,r),Zc(el.set(.5,-.5,0),Yo,o,Xo,s,r),Zc($c.set(.5,.5,0),Yo,o,Xo,s,r),Kp.set(0,0),cf.set(1,0),Qp.set(1,1);let a=e.ray.intersectTriangle(Yc,el,$c,!1,Qa);if(a===null&&(Zc(el.set(-.5,.5,0),Yo,o,Xo,s,r),cf.set(0,1),a=e.ray.intersectTriangle(Yc,$c,el,!1,Qa),a===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:hr.getInterpolation(Qa,Yc,el,$c,Kp,cf,Qp,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Zc(n,e,t,i,s,r){$o.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ja.x=r*$o.x-s*$o.y,ja.y=s*$o.x+r*$o.y):ja.copy($o),n.copy(e),n.x+=ja.x,n.y+=ja.y,n.applyMatrix4(sg)}var cr=new A,hf=new A,Jc=new A,Kc=new A,yl=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hf.copy(e).add(t).multiplyScalar(.5),Jc.copy(t).sub(e).normalize(),Kc.copy(this.origin).sub(hf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jc),a=Kc.dot(this.direction),l=-Kc.dot(Jc),c=Kc.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hf).addScaledVector(Jc,f),d}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);let i=cr.dot(this.direction),s=cr.dot(cr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,x=i.y-o.y,b=i.z-o.z,M=Math.abs(l),_=Math.abs(c),E=Math.abs(h),y,S,C,R,I,F,V,D,G,$,X,ce;if(M>=_&&M>=E?(C=l,F=u,G=p,ce=g,l>=0?(y=c,S=h,R=f,I=d,V=v,D=m,$=x,X=b):(y=h,S=c,R=d,I=f,V=m,D=v,$=b,X=x)):_>=E?(C=c,F=f,G=v,ce=x,c>=0?(y=h,S=l,R=d,I=u,V=m,D=p,$=b,X=g):(y=l,S=h,R=u,I=d,V=p,D=m,$=g,X=b)):(C=h,F=d,G=m,ce=b,h>=0?(y=l,S=c,R=u,I=f,V=p,D=v,$=g,X=x):(y=c,S=l,R=f,I=u,V=v,D=p,$=x,X=g)),C===0)return null;let O=y/C,te=S/C,le=1/C,Ce=R-O*F,Ve=I-te*F,oe=V-O*G,Oe=D-te*G,ee=$-O*ce,Ae=X-te*ce,L=ee*Oe-Ae*oe,we=Ce*Ae-Ve*ee,it=oe*Ve-Oe*Ce;if(s){if(L<0||we<0||it<0)return null}else if((L<0||we<0||it<0)&&(L>0||we>0||it>0))return null;let Ue=L+we+it;if(Ue===0)return null;let st=le*(L*F+we*G+it*ce);return(Ue>0?st<0:st>0)?null:this.at(st/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jp=new Dt,no=new yl,Qc=new ks,em=new A,jc=new A,eh=new A,th=new A,uf=new A,nh=new A,tm=new A,ih=new A,Ee=class extends ei{constructor(e=new xn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(uf.fromBufferAttribute(u,e),o?nh.addScaledVector(uf,h):nh.addScaledVector(uf.sub(t),h))}t.add(nh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(r),no.copy(e.ray).recast(e.near),!(Qc.containsPoint(no.origin)===!1&&(no.intersectSphere(Qc,em)===null||no.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(jp.copy(r).invert(),no.copy(e.ray).applyMatrix4(jp),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,_=b;M<_;M+=3){let E=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);s=sh(this,g,e,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=sh(this,o,e,i,c,h,u,x,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,_=b;M<_;M+=3){let E=M,y=M+1,S=M+2;s=sh(this,g,e,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=m,b=m+1,M=m+2;s=sh(this,o,e,i,c,h,u,x,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qx(n,e,t,i,s,r,o,a){let l;if(e.side===yi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ur,a),l===null)return null;ih.copy(a),ih.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ih);return c<t.near||c>t.far?null:{distance:c,point:ih.clone(),object:n}}function sh(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,jc),n.getVertexPosition(l,eh),n.getVertexPosition(c,th);let h=Qx(n,e,t,i,jc,eh,th,tm);if(h){let u=new A;hr.getBarycoord(tm,jc,eh,th,u),s&&(h.uv=hr.getInterpolatedAttribute(s,a,l,c,u,new xe)),r&&(h.uv1=hr.getInterpolatedAttribute(r,a,l,c,u,new xe)),o&&(h.normal=hr.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};hr.getNormal(jc,eh,th,f.normal),h.face=f,h.barycoord=u}return h}var tl=new dn,nm=new dn,im=new dn,jx=new dn,sm=new Dt,rh=new A,df=new ks,rm=new Dt,ff=new yl,ao=class extends Ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yf,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ss),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rh),this.boundingBox.expandByPoint(rh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ks),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rh),this.boundingSphere.expandByPoint(rh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),df.copy(this.boundingSphere),df.applyMatrix4(s),e.ray.intersectsSphere(df)!==!1&&(rm.copy(s).invert(),ff.copy(e.ray).applyMatrix4(rm),!(this.boundingBox!==null&&ff.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ff)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dn,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;nm.fromBufferAttribute(s.attributes.skinIndex,e),im.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(tl.copy(t),t.set(0,0,0,0)):(tl.set(t.x,t.y,t.z,1),t.set(0,0,0)),tl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=im.getComponent(r);if(o!==0){let a=nm.getComponent(r);sm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(jx.copy(tl).applyMatrix4(sm),o)}}return t.isVector4&&(t.w=tl.w),t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends ei{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends wi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Zn,h=Zn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},om=new Dt,ey=new Dt,vl=class n{constructor(e=[],t=[]){this.uuid=qs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Dt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ey;om.multiplyMatrices(a,t[r]),om.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hs(t,e,e,qi,Qi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ct("Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new Dt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},_l=class extends Gi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zo=new Dt,am=new Dt,oh=[],lm=new Ss,ty=new Dt,nl=new Ee,il=new ks,lo=class extends Ee{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ty)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zo),lm.copy(e.boundingBox).applyMatrix4(Zo),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zo),il.copy(e.boundingSphere).applyMatrix4(Zo),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(i),e.ray.intersectsSphere(il)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zo),am.multiplyMatrices(i,Zo),nl.matrixWorld=am,nl.raycast(e,oh);for(let o=0,a=oh.length;o<a;o++){let l=oh[o];l.instanceId=r,l.object=this,t.push(l)}oh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,su,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},io=new ks,ny=new xe(.5,.5),ah=new A,Pr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=os,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],b=r[13],M=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,g-p,_-x).normalize(),s[1].setComponents(c+o,d+h,g+p,_+x).normalize(),s[2].setComponents(c+a,d+u,g+v,_+b).normalize(),s[3].setComponents(c-a,d-u,g-v,_-b).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,_-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,_-M).normalize(),t===os)s[5].setComponents(c+l,d+f,g+m,_+M).normalize();else if(t===na)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);let t=ny.distanceTo(e.center);return io.radius=.7071067811865476+t,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ah.x=s.normal.x>0?e.max.x:e.min.x,ah.y=s.normal.y>0?e.max.y:e.min.y,ah.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cm=new Dt,Ch=class n{constructor(){this.coordinateSystem=os,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pr),i[s].setFromProjectionMatrix(cm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ml=class extends wi{constructor(e=[],t=yo,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends wi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends wi{constructor(e,t,i=ws,s,r,o,a=Zn,l=Zn,c,h=dr,u=1){if(h!==dr&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends Ts{constructor(e,t=ws,i=yo,s,r,o=Zn,a=Zn,l,c=dr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function p(v,m,g,x,b,M,_,E,y,S,C){let R=M/y,I=_/S,F=M/2,V=_/2,D=E/2,G=y+1,$=S+1,X=0,ce=0,O=new A;for(let te=0;te<$;te++){let le=te*I-V;for(let Ce=0;Ce<G;Ce++){let Ve=Ce*R-F;O[v]=Ve*x,O[m]=le*b,O[g]=D,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[g]=E>0?1:-1,h.push(O.x,O.y,O.z),u.push(Ce/y),u.push(1-te/S),X+=1}}for(let te=0;te<S;te++)for(let le=0;le<y;le++){let Ce=f+le+G*te,Ve=f+le+G*(te+1),oe=f+(le+1)+G*(te+1),Oe=f+(le+1)+G*te;l.push(Ce,Ve,Oe),l.push(Ve,oe,Oe),ce+=6}a.addGroup(d,ce,C),d+=ce,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fn=class n extends xn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class n extends xn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=i/2,g=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function x(){let M=new A,_=new A,E=0,y=(t-e)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,I=R*(t-e)+e;for(let F=0;F<=s;F++){let V=F/s,D=V*l+a,G=Math.sin(D),$=Math.cos(D);_.x=I*G,_.y=-R*i+m,_.z=I*$,u.push(_.x,_.y,_.z),M.set(G,y,$).normalize(),f.push(M.x,M.y,M.z),d.push(V,1-R),C.push(p++)}v.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=v[C][S],I=v[C+1][S],F=v[C+1][S+1],V=v[C][S+1];(e>0||C!==0)&&(h.push(R,I,V),E+=3),(t>0||C!==r-1)&&(h.push(I,F,V),E+=3)}c.addGroup(g,E,0),g+=E}function b(M){let _=p,E=new xe,y=new A,S=0,C=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let F=0;F<=s;F++){let D=F/s*l+a,G=Math.cos(D),$=Math.sin(D);y.x=C*$,y.y=m*R,y.z=C*G,u.push(y.x,y.y,y.z),f.push(0,R,0),E.x=G*.5+.5,E.y=$*.5*R+.5,d.push(E.x,E.y),p++}for(let F=0;F<s;F++){let V=_+F,D=I+F;M===!0?h.push(D,D+1,V):h.push(D+1,D,V),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},El=class n extends cs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ph=class n extends xn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new A,M=new A,_=new A;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],M),d(t[E+2],_),l(b,M,_,x)}function l(x,b,M,_){let E=_+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let C=x.clone().lerp(M,S/E),R=b.clone().lerp(M,S/E),I=E-S;for(let F=0;F<=I;F++)F===0&&S===E?y[S][F]=C:y[S][F]=C.clone().lerp(R,F/I)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){let R=Math.floor(C/2);C%2===0?(f(y[S][R+1]),f(y[S+1][R]),f(y[S][R])):(f(y[S][R+1]),f(y[S+1][R+1]),f(y[S+1][R]))}}function c(x){let b=new A;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new A;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=m(x)/2/Math.PI+.5,_=g(x)/Math.PI+.5;o.push(M,1-_)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let b=o[x+0],M=o[x+2],_=o[x+4],E=Math.max(b,M,_),y=Math.min(b,M,_);E>.9&&y<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),_<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,b){let M=x*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let x=new A,b=new A,M=new A,_=new A,E=new xe,y=new xe,S=new xe;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),E.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),_.copy(x).add(b).add(M).divideScalar(3);let I=m(_);v(E,R+0,x,I),v(y,R+2,b,I),v(S,R+4,M,I)}}function v(x,b,M,_){_<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=_/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,s=[],r=[],o=[],a=new A,l=new Dt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},la=class extends Ji{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ih=class extends la{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var hm=new A,um=new A,pf=new jf,mf=new jf,gf=new jf,xi=class extends Ji{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(um.subVectors(s[0],s[1]).add(s[0]),c=um);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),pf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),mf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),gf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(pf.calc(l),mf.calc(l),gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function iy(n,e){let t=1-n;return t*t*e}function sy(n,e){return 2*(1-n)*n*e}function ry(n,e){return n*n*e}function al(n,e,t,i){return iy(n,e)+sy(n,t)+ry(n,i)}function oy(n,e){let t=1-n;return t*t*t*e}function ay(n,e){let t=1-n;return 3*t*t*n*e}function ly(n,e){return 3*(1-n)*n*n*e}function cy(n,e){return n*n*n*e}function ll(n,e,t,i,s){return oy(n,e)+ay(n,t)+ly(n,i)+cy(n,s)}var Tl=class extends Ji{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ll(e,s.x,r.x,o.x,a.x),ll(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends Ji{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ll(e,s.x,r.x,o.x,a.x),ll(e,s.y,r.y,o.y,a.y),ll(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends Ji{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends Ji{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Ji{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(al(e,s.x,r.x,o.x),al(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Ji{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(al(e,s.x,r.x,o.x),al(e,s.y,r.y,o.y),al(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(dm(a,l.x,c.x,h.x,u.x),dm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:xi,CubicBezierCurve:Tl,CubicBezierCurve3:Ir,EllipseCurve:la,LineCurve:wl,LineCurve3:Lh,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Rl,SplineCurve:fr}),Nh=class extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Dh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pr=class extends Nh{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wl(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Al(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Tl(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new la(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wn=class extends pr{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new pr().fromJSON(s))}return this}};function hy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=rg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=my(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cl(r,o,t,a,l,c,0),o}function rg(n,e,t,i,s){let r;if(s===wy(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=fm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=fm(o/i|0,n[o],n[o+1],r);return r&&ca(r,r.next)&&(Il(r),r=r.next),r}function co(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ca(t,t.next)||Un(t.prev,t,t.next)===0)){if(Il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&_y(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dy(n,i,s,r):uy(n)){e.push(l.i,n.i,c.i),Il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=fy(co(n),e),Cl(n,e,t,i,s,r,2)):o===2&&py(n,e,t,i,s,r):Cl(co(n),e,t,i,s,r,1);break}}}function uy(n){let e=n.prev,t=n,i=n.next;if(Un(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&sl(s,a,r,l,o,c,p.x,p.y)&&Un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=Sf(d,p,e,t,i),x=Sf(v,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&sl(a,h,l,u,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&sl(a,h,l,u,c,f,M.x,M.y)&&Un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&sl(a,h,l,u,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&sl(a,h,l,u,c,f,M.x,M.y)&&Un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ca(i,s)&&ag(i,t,t.next,s)&&Pl(i,s)&&Pl(s,i)&&(e.push(i.i,t.i,s.i),Il(t),Il(t.next),t=n=s),t=t.next}while(t!==n);return co(t)}function py(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sy(o,a)){let l=lg(o,a);o=co(o,o.next),l=co(l,l.next),Cl(o,e,t,i,s,r,0),Cl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function my(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=rg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(by(c))}s.sort(gy);for(let r=0;r<s.length;r++)t=xy(s[r],t);return t}function gy(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function xy(n,e){let t=yy(n,e);if(!t)return e;let i=lg(t,n);return co(i,i.next),co(t,t.next)}function yy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ca(n,t))return t;do{if(ca(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&og(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Pl(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&vy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function vy(n,e){return Un(n.prev,n,e.prev)<0&&Un(e.next,n,n.next)<0}function _y(n,e,t,i){let s=n;do s.z===0&&(s.z=Sf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,My(s)}function My(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Sf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function by(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function og(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function sl(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&og(n,e,t,i,s,r,o,a)}function Sy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ey(n,e)&&(Pl(n,e)&&Pl(e,n)&&Ty(n,e)&&(Un(n.prev,n,e.prev)||Un(n,e.prev,e))||ca(n,e)&&Un(n.prev,n,n.next)>0&&Un(e.prev,e,e.next)>0)}function Un(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ca(n,e){return n.x===e.x&&n.y===e.y}function ag(n,e,t,i){let s=ch(Un(n,e,t)),r=ch(Un(n,e,i)),o=ch(Un(t,i,n)),a=ch(Un(t,i,e));return!!(s!==r&&o!==a||s===0&&lh(n,t,e)||r===0&&lh(n,i,e)||o===0&&lh(t,n,i)||a===0&&lh(t,e,i))}function lh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ch(n){return n>0?1:n<0?-1:0}function Ey(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ag(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pl(n,e){return Un(n.prev,n,n.next)<0?Un(n,e,n.next)>=0&&Un(n,n.prev,e)>=0:Un(n,e,n.prev)<0||Un(n,n.next,e)<0}function Ty(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lg(n,e){let t=Ef(n.i,n.x,n.y),i=Ef(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fm(n,e,t,i){let s=Ef(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ef(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Tf=class{static triangulate(e,t,i=2){return hy(e,t,i)}},Fs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];pm(e),mm(i,e);let o=e.length;t.forEach(pm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mm(i,t[l]);let a=Tf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gs=class n extends xn{constructor(e=new wn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ay,b,M=!1,_,E,y,S;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let B=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(h,B),E=new A,y=new A,S=new A}f||(m=0,d=0,p=0,v=0);let C=a.extractPoints(c),R=C.shape,I=C.holes;if(!Fs.isClockWise(R)){R=R.reverse();for(let B=0,Q=I.length;B<Q;B++){let Z=I[B];Fs.isClockWise(Z)&&(I[B]=Z.reverse())}}function V(B){let Z=10000000000000001e-36,Se=B[0];for(let ue=1;ue<=B.length;ue++){let _e=ue%B.length,de=B[_e],W=de.x-Se.x,Me=de.y-Se.y,Fe=W*W+Me*Me,U=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(Se.x),Math.abs(Se.y)),ht=Z*U*U;if(Fe<=ht){B.splice(_e,1),ue--;continue}Se=de}}V(R),I.forEach(V);let D=I.length,G=R;for(let B=0;B<D;B++){let Q=I[B];R=R.concat(Q)}function $(B,Q,Z){return Q||Ft("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Q,Z)}let X=R.length;function ce(B,Q,Z){let Se,ue,_e,de=B.x-Q.x,W=B.y-Q.y,Me=Z.x-B.x,Fe=Z.y-B.y,U=de*de+W*W,ht=de*Fe-W*Me;if(Math.abs(ht)>Number.EPSILON){let Be=Math.sqrt(U),Qe=Math.sqrt(Me*Me+Fe*Fe),ye=Q.x-W/Be,rt=Q.y+de/Be,Ye=Z.x-Fe/Qe,Xe=Z.y+Me/Qe,P=((Ye-ye)*Fe-(Xe-rt)*Me)/(de*Fe-W*Me);Se=ye+de*P-B.x,ue=rt+W*P-B.y;let T=Se*Se+ue*ue;if(T<=2)return new xe(Se,ue);_e=Math.sqrt(T/2)}else{let Be=!1;de>Number.EPSILON?Me>Number.EPSILON&&(Be=!0):de<-Number.EPSILON?Me<-Number.EPSILON&&(Be=!0):Math.sign(W)===Math.sign(Fe)&&(Be=!0),Be?(Se=-W,ue=de,_e=Math.sqrt(U)):(Se=de,ue=W,_e=Math.sqrt(U/2))}return new xe(Se/_e,ue/_e)}let O=[];for(let B=0,Q=G.length,Z=Q-1,Se=B+1;B<Q;B++,Z++,Se++)Z===Q&&(Z=0),Se===Q&&(Se=0),O[B]=ce(G[B],G[Z],G[Se]);let te=[],le,Ce=O.concat();for(let B=0,Q=D;B<Q;B++){let Z=I[B];le=[];for(let Se=0,ue=Z.length,_e=ue-1,de=Se+1;Se<ue;Se++,_e++,de++)_e===ue&&(_e=0),de===ue&&(de=0),le[Se]=ce(Z[Se],Z[_e],Z[de]);te.push(le),Ce=Ce.concat(le)}let Ve;if(m===0)Ve=Fs.triangulateShape(G,I);else{let B=[],Q=[];for(let Z=0;Z<m;Z++){let Se=Z/m,ue=d*Math.cos(Se*Math.PI/2),_e=p*Math.sin(Se*Math.PI/2)+v;for(let de=0,W=G.length;de<W;de++){let Me=$(G[de],O[de],_e);we(Me.x,Me.y,-ue),Se===0&&B.push(Me)}for(let de=0,W=D;de<W;de++){let Me=I[de];le=te[de];let Fe=[];for(let U=0,ht=Me.length;U<ht;U++){let Be=$(Me[U],le[U],_e);we(Be.x,Be.y,-ue),Se===0&&Fe.push(Be)}Se===0&&Q.push(Fe)}}Ve=Fs.triangulateShape(B,Q)}let oe=Ve.length,Oe=p+v;for(let B=0;B<X;B++){let Q=f?$(R[B],Ce[B],Oe):R[B];M?(y.copy(_.normals[0]).multiplyScalar(Q.x),E.copy(_.binormals[0]).multiplyScalar(Q.y),S.copy(b[0]).add(y).add(E),we(S.x,S.y,S.z)):we(Q.x,Q.y,0)}for(let B=1;B<=h;B++)for(let Q=0;Q<X;Q++){let Z=f?$(R[Q],Ce[Q],Oe):R[Q];M?(y.copy(_.normals[B]).multiplyScalar(Z.x),E.copy(_.binormals[B]).multiplyScalar(Z.y),S.copy(b[B]).add(y).add(E),we(S.x,S.y,S.z)):we(Z.x,Z.y,u/h*B)}for(let B=m-1;B>=0;B--){let Q=B/m,Z=d*Math.cos(Q*Math.PI/2),Se=p*Math.sin(Q*Math.PI/2)+v;for(let ue=0,_e=G.length;ue<_e;ue++){let de=$(G[ue],O[ue],Se);we(de.x,de.y,u+Z)}for(let ue=0,_e=I.length;ue<_e;ue++){let de=I[ue];le=te[ue];for(let W=0,Me=de.length;W<Me;W++){let Fe=$(de[W],le[W],Se);M?we(Fe.x,Fe.y+b[h-1].y,b[h-1].x+Z):we(Fe.x,Fe.y,u+Z)}}}ee(),Ae();function ee(){let B=s.length/3;if(f){let Q=0,Z=X*Q;for(let Se=0;Se<oe;Se++){let ue=Ve[Se];it(ue[2]+Z,ue[1]+Z,ue[0]+Z)}Q=h+m*2,Z=X*Q;for(let Se=0;Se<oe;Se++){let ue=Ve[Se];it(ue[0]+Z,ue[1]+Z,ue[2]+Z)}}else{for(let Q=0;Q<oe;Q++){let Z=Ve[Q];it(Z[2],Z[1],Z[0])}for(let Q=0;Q<oe;Q++){let Z=Ve[Q];it(Z[0]+X*h,Z[1]+X*h,Z[2]+X*h)}}i.addGroup(B,s.length/3-B,0)}function Ae(){let B=s.length/3,Q=0;L(G,Q),Q+=G.length;for(let Z=0,Se=I.length;Z<Se;Z++){let ue=I[Z];L(ue,Q),Q+=ue.length}i.addGroup(B,s.length/3-B,1)}function L(B,Q){let Z=B.length;for(;--Z>=0;){let Se=Z,ue=Z-1;ue<0&&(ue=B.length-1);for(let _e=0,de=h+m*2;_e<de;_e++){let W=X*_e,Me=X*(_e+1),Fe=Q+Se+W,U=Q+ue+W,ht=Q+ue+Me,Be=Q+Se+Me;Ue(Fe,U,ht,Be)}}}function we(B,Q,Z){l.push(B),l.push(Q),l.push(Z)}function it(B,Q,Z){st(B),st(Q),st(Z);let Se=s.length/3,ue=x.generateTopUV(i,s,Se-3,Se-2,Se-1);We(ue[0]),We(ue[1]),We(ue[2])}function Ue(B,Q,Z,Se){st(B),st(Q),st(Se),st(Q),st(Z),st(Se);let ue=s.length/3,_e=x.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);We(_e[0]),We(_e[1]),We(_e[3]),We(_e[1]),We(_e[2]),We(_e[3])}function st(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function We(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ry(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dh[s.type]().fromJSON(s)),new n(i,e.options)}},Ay={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-u),new xe(f,1-p),new xe(v,1-g)]:[new xe(a,1-l),new xe(h,1-u),new xe(d,1-p),new xe(m,1-g)]}};function Ry(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ho=class n extends Ph{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oi=class n extends xn{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,f=new xe,d=new A,p=new A,v=new A,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=t;x++){let b=i+x*h*s,M=Math.sin(b),_=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*_,o.push(u.x,u.y,u.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);let y=l[3*E+0]*M,S=l[3*E+1],C=l[3*E+0]*_;c.push(y,S,C)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let M=b+x*e.length,_=M,E=M+e.length,y=M+e.length+1,S=M+1;r.push(_,E,S),r.push(y,S,E)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Nt=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-x,0),v.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let b=x+c*g,M=x+c*(g+1),_=x+1+c*(g+1),E=x+1+c*g;d.push(b,M,E),d.push(M,_,E)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wi=class n extends xn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new A,p=new xe;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,b=x,M=x+i+1,_=x+i+2,E=x+1;a.push(b,M,E),a.push(M,_,E)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ll=class n extends xn{constructor(e=new wn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Fs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Fs.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=Fs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],b=x[0]+u,M=x[1]+u,_=x[2]+u;i.push(b,M,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cy(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Cy(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Fi=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],b=g/i,M=o+b*a,_=e*Math.cos(M),E=Math.sqrt(e*e-_*_),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let C=S/t,R=s+C*r;u.x=-E*Math.cos(R),u.y=_,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+y,1-b),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let b=h[g][x+1],M=h[g][x],_=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(b,M,E),(g!==i-1||l<Math.PI)&&d.push(M,_,E)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vs=class n extends xn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,x,M),l.push(x,b,M)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var hs=class n extends xn{constructor(e=new Rl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new xe,h=new A,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),x(),g()}function m(b){h=e.getPointAt(b/t,h);let M=o.normals[b],_=o.binormals[b];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,S=Math.sin(y),C=-Math.cos(y);l.x=C*M.x+S*_.x,l.y=C*M.y+S*_.y,l.z=C*M.z+S*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let _=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),y=(s+1)*b+M,S=(s+1)*(b-1)+M;p.push(_,E,S),p.push(E,y,S)}}function x(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Dl=class extends as{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ut(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function vo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(gm(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ri(n){let e={};for(let t=0;t<n.length;t++){let i=vo(n[t]);for(let s in i)e[s]=i[s]}return e}function gm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Py(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function e0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}var vi={clone:vo,merge:Ri},Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=Py(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ha=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return so('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){so('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nl=class extends as{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ul=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uh=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oh=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mf:r=e,a=2*t-i;break;case bf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mf:o=e,l=2*i-t;break;case bf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let _=0;_!==a;++_)r[_]=g*o[h+_]+x*o[c+_]+b*o[l+_]+M*o[u+_];return r}},Bh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},kh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hh=class extends Lr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,x=u[g],b=u[g+1],M=e*f+p*2,_=h[M],E=h[M+1],y=Ny(i,t,x,_,s);r[p]=cg(y,v,b,E,m)}return r}};function cg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ny(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=cg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ki=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hh(e.settings)&&(i.settings={inTangents:Jo(e.settings.inTangents,Array),outTangents:Jo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cl:t=this.InterpolantFactoryMethodDiscrete;break;case Eh:t=this.InterpolantFactoryMethodLinear;break;case fh:t=this.InterpolantFactoryMethodSmooth;break;case vf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return Eh;case this.InterpolantFactoryMethodSmooth:return fh;case this.InterpolantFactoryMethodBezier:return vf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hh(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hh(this.settings)&&(ym(this.settings.inTangents,e),ym(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ym(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=Eh;var Dr=class extends Ki{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=cl;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var zh=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};zh.prototype.ValueTypeName="color";var Gh=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};Gh.prototype.ValueTypeName="number";var Vh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ol=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}};Ol.prototype.ValueTypeName="quaternion";Ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Ki{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=cl;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}};Wh.prototype.ValueTypeName="vector";var mh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hg=new qh,ua=class{constructor(e){this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=new WeakMap,Xh=class extends ua{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mh.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ko.get(o);u===void 0&&(u=[],Ko.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ia("img");function l(){h(),t&&t(this);let u=Ko.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ko.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),mh.remove(`image:${e}`);let f=Ko.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ko.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mh.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fl=class extends ua{constructor(e){super(e)}load(e,t,i,s){let r=new wi,o=new Xh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},da=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bl=class extends da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xf=new Dt,_m=new A,Mm=new A,kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===na||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uh=new A,dh=new Xt,Us=new A,Hl=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uh,dh,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,dh,Us.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uh,dh,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,dh,Us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rr=new A,bm=new xe,Sm=new xe,Ti=class extends Hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Sm),t.subVectors(Sm,bm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wf=class extends kl{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}},uo=class extends da{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fo=class extends Hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Af=class extends kl{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qo=-90,jo=1,fa=class extends ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ti(Qo,jo,e,t);s.layers=this.layers,this.add(s);let r=new Ti(Qo,jo,e,t);r.layers=this.layers,this.add(r);let o=new Ti(Qo,jo,e,t);o.layers=this.layers,this.add(o);let a=new Ti(Qo,jo,e,t);a.layers=this.layers,this.add(a);let l=new Ti(Qo,jo,e,t);l.layers=this.layers,this.add(l);let c=new Ti(Qo,jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yh=class extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Uy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Uy(){this._document.hidden===!1&&this.reset()}var t0="\\[\\]\\.:\\/",Oy=new RegExp("["+t0+"]","g"),n0="[^"+t0+"]",Fy="[^"+t0.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",n0),ky=/(WCOD+)?/.source.replace("WCOD",Fy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",n0),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",n0),Gy=new RegExp("^"+By+ky+Hy+zy+"$"),Vy=["material","materials","bones","map"],Rf=class{constructor(e,t,i){let s=i||Tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oy,"")}static parseTrackName(e){let t=Gy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=Rf;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qE=new Float32Array(1);var l0=class l0{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};l0.prototype.isMatrix2=!0;var Cf=l0;function i0(n,e,t,i){let s=Wy(i);switch(t){case Hf:return n*e;case su:return n*e/s.components*s.byteLength;case ru:return n*e/s.components*s.byteLength;case Or:return n*e*2/s.components*s.byteLength;case ou:return n*e*2/s.components*s.byteLength;case zf:return n*e*3/s.components*s.byteLength;case qi:return n*e*4/s.components*s.byteLength;case au:return n*e*4/s.components*s.byteLength;case Kl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jl:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:case uu:return Math.max(n,16)*Math.max(e,8)/4;case lu:case hu:return Math.max(n,8)*Math.max(e,8)/2;case du:case fu:case mu:case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pu:case tc:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lu:case Du:case Nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nc:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wy(n){switch(n){case ui:case Of:return{byteLength:1,components:1};case xa:case Ff:case zn:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case ws:case tu:case Qi:return{byteLength:4,components:1};case Bf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);function Lg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Xy(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jy=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ENVMAP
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
#endif`,kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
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
#endif`,Wv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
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
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`uniform float scale;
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
}`,rM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define LAMBERT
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
}`,hM=`#define MATCAP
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
}`,uM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,fM=`#define NORMAL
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
}`,pM=`#define PHONG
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
}`,mM=`#define PHONG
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
}`,gM=`#define STANDARD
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
}`,xM=`#define STANDARD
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
}`,yM=`#define TOON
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
}`,vM=`#define TOON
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
}`,_M=`uniform float size;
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
}`,MM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,SM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,TM=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Yy,alphahash_pars_fragment:$y,alphamap_fragment:Zy,alphamap_pars_fragment:Jy,alphatest_fragment:Ky,alphatest_pars_fragment:Qy,aomap_fragment:jy,aomap_pars_fragment:ev,batching_pars_vertex:tv,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:rv,iridescence_fragment:ov,bumpmap_pars_fragment:av,clipping_planes_fragment:lv,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:dv,color_pars_fragment:fv,color_pars_vertex:pv,color_vertex:mv,common:gv,defaultnormal_vertex:xv,displacementmap_pars_vertex:yv,displacementmap_vertex:vv,emissivemap_fragment:_v,emissivemap_pars_fragment:Mv,colorspace_fragment:bv,colorspace_pars_fragment:Sv,envmap_fragment:Ev,envmap_common_pars_fragment:Tv,envmap_pars_fragment:wv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Bv,envmap_vertex:Rv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Iv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Ov,lights_pars_begin:Fv,lights_toon_fragment:kv,lights_toon_pars_fragment:Hv,lights_phong_fragment:zv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Wv,lights_fragment_begin:qv,lights_fragment_maps:Xv,lights_fragment_end:Yv,lightprobes_pars_fragment:$v,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Qv,map_fragment:jv,map_pars_fragment:e_,map_particle_fragment:t_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:d_,normal_pars_vertex:f_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:v_,opaque_fragment:__,packing:M_,premultiplied_alpha_fragment:b_,project_vertex:S_,dithering_fragment:E_,dithering_pars_fragment:T_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:P_,shadowmask_pars_fragment:I_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:U_,specularmap_fragment:O_,specularmap_pars_fragment:F_,tonemapping_fragment:B_,tonemapping_pars_fragment:k_,transmission_fragment:H_,transmission_pars_fragment:z_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:q_,background_vert:X_,background_frag:Y_,backgroundCube_vert:$_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:K_,depth_vert:Q_,depth_frag:j_,distance_vert:eM,distance_frag:tM,equirect_vert:nM,equirect_frag:iM,linedashed_vert:sM,linedashed_frag:rM,meshbasic_vert:oM,meshbasic_frag:aM,meshlambert_vert:lM,meshlambert_frag:cM,meshmatcap_vert:hM,meshmatcap_frag:uM,meshnormal_vert:dM,meshnormal_frag:fM,meshphong_vert:pM,meshphong_frag:mM,meshphysical_vert:gM,meshphysical_frag:xM,meshtoon_vert:yM,meshtoon_frag:vM,points_vert:_M,points_frag:MM,shadow_vert:bM,shadow_frag:SM,sprite_vert:EM,sprite_frag:TM},ct={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ys={basic:{uniforms:Ri([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ri([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ri([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ri([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ri([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ut(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ri([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ri([ct.points,ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ri([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ri([ct.common,ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ri([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ri([ct.sprite,ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Ri([ct.common,ct.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Ri([ct.lights,ct.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ys.physical={uniforms:Ri([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ku={r:0,b:0,g:0},wM=new Dt,Dg=new Ht;Dg.set(-1,0,0,0,1,0,0,0,1);function AM(n,e,t,i,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let M=x.backgroundBlurriness>0;b=e.get(b,M)}return b}function p(x){let b=!1,M=d(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,b){let M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new Ee(new zs(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:vo(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wM.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dg),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==cn,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ee(new Nt(2,2),new un({name:"BackgroundMaterial",uniforms:vo(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(ku,e0(n)),t.buffers.color.setClear(ku.r,ku.g,ku.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function RM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(I,F,V,D,G){let $=!1,X=u(I,D,V,F);r!==X&&(r=X,c(r.object)),$=d(I,D,V,G),$&&p(I,D,V,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(I,F,V,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,F,V,D){let G=D.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let X=I.isInstancedMesh===!0?I.id:0,ce=$[X];ce===void 0&&(ce={},$[X]=ce);let O=ce[V.id];O===void 0&&(O={},ce[V.id]=O);let te=O[G];return te===void 0&&(te=f(l()),O[G]=te),te}function f(I){let F=[],V=[],D=[];for(let G=0;G<t;G++)F[G]=0,V[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,F,V,D){let G=r.attributes,$=F.attributes,X=0,ce=V.getAttributes();for(let O in ce)if(ce[O].location>=0){let le=G[O],Ce=$[O];if(Ce===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Ce=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Ce=I.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(I,F,V,D){let G={},$=F.attributes,X=0,ce=V.getAttributes();for(let O in ce)if(ce[O].location>=0){let le=$[O];le===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(le=I.instanceColor));let Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),G[O]=Ce,X++}r.attributes=G,r.attributesNum=X,r.index=D}function v(){let I=r.newAttributes;for(let F=0,V=I.length;F<V;F++)I[F]=0}function m(I){g(I,0)}function g(I,F){let V=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;V[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),G[I]!==F&&(n.vertexAttribDivisor(I,F),G[I]=F)}function x(){let I=r.newAttributes,F=r.enabledAttributes;for(let V=0,D=F.length;V<D;V++)F[V]!==I[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function b(I,F,V,D,G,$,X){X===!0?n.vertexAttribIPointer(I,F,V,G,$):n.vertexAttribPointer(I,F,V,D,G,$)}function M(I,F,V,D){v();let G=D.attributes,$=V.getAttributes(),X=F.defaultAttributeValues;for(let ce in $){let O=$[ce];if(O.location>=0){let te=G[ce];if(te===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let le=te.normalized,Ce=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;let oe=Ve.buffer,Oe=Ve.type,ee=Ve.bytesPerElement,Ae=Oe===n.INT||Oe===n.UNSIGNED_INT||te.gpuType===tu;if(te.isInterleavedBufferAttribute){let L=te.data,we=L.isInterleavedBuffer===!0?L.stride:L.itemSize,it=te.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let Ue=0;Ue<O.locationSize;Ue++)g(O.location+Ue,L.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Ue=0;Ue<O.locationSize;Ue++)m(O.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Ue=0;Ue<O.locationSize;Ue++)b(O.location+Ue,Ce/O.locationSize,Oe,le,we*ee,(it+Ce/O.locationSize*Ue)*ee,Ae)}else{if(te.isInstancedBufferAttribute){for(let L=0;L<O.locationSize;L++)g(O.location+L,te.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let L=0;L<O.locationSize;L++)m(O.location+L);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let L=0;L<O.locationSize;L++)b(O.location+L,Ce/O.locationSize,Oe,le,Ce*ee,Ce/O.locationSize*L*ee,Ae)}}else if(X!==void 0){let le=X[ce];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(O.location,le);break;case 3:n.vertexAttrib3fv(O.location,le);break;case 4:n.vertexAttrib4fv(O.location,le);break;default:n.vertexAttrib1fv(O.location,le)}}}}x()}function _(){C();for(let I in i){let F=i[I];for(let V in F){let D=F[V];for(let G in D){let $=D[G];for(let X in $)h($[X].object),delete $[X];delete D[G]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let V in F){let D=F[V];for(let G in D){let $=D[G];for(let X in $)h($[X].object),delete $[X];delete D[G]}}delete i[I.id]}function y(I){for(let F in i){let V=i[F];for(let D in V){let G=V[D];if(G[I.id]===void 0)continue;let $=G[I.id];for(let X in $)h($[X].object),delete $[X];delete G[I.id]}}}function S(I){for(let F in i){let V=i[F],D=I.isInstancedMesh===!0?I.id:0,G=V[D];if(G!==void 0){for(let $ in G){let X=G[$];for(let ce in X)h(X[ce].object),delete X[ce];delete G[$]}delete V[D],Object.keys(V).length===0&&delete i[F]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function CM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function PM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==qi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&y!==Qi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:_,samples:E}}function IM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,b=x*4,M=g.clippingState||null;l.value=M,M=h(p,f,b,d);for(let _=0;_!==b;++_)M[_]=t[_];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var rc=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ml(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:hi});r.uniforms.tEquirect.value=t;let o=new Ee(s,r),a=t.minFilter;return t.minFilter===mr&&(t.minFilter=Ui),new fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ug=256,LM=3,DM=20,Ng=256,Ug=16,NM=3,UM=new A,OM=new ut,_a=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Ee(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=UM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(OM));let m=new fa(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,Zf(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===ga?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=dg(e,!1,!1),i=Math.log2(e)-LM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FM(),this._integrationMaterial=BM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ug);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-NM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ng*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function dg(n,e,t){return new rc(n,{minFilter:mr,generateMipmaps:e,type:zn,colorSpace:hl,depthBuffer:t})}function oc(n,e,t){return new un({name:n,uniforms:e,vertexShader:Yt.cube_vert,fragmentShader:t,side:yi,blending:hi,depthTest:!1,depthWrite:!1})}function FM(){return oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ng}u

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
	`)}function BM(){return oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function kM(){return oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DM}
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
	`)}function fg(){return oc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pg(){return oc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function HM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Qh||d===jh)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new rc(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Qh||d===jh,v=d===yo||d===ga;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new _a(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new _a(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Qh?f.mapping=yo:d===jh&&(f.mapping=ga),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function zM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&so("WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?gl:oo,M=new b(Math.ceil(x/3)*6,1),_=M.array;if(v!==null){let y=v.array;g=v.version;for(let S=0,C=0;S<x;S+=3){let R=y[S+0],I=y[S+1],F=y[S+2];_[C++]=R,_[C++]=I,_[C++]=I,_[C++]=F,_[C++]=F,_[C++]=R}}else{g=m.version;for(let y=0,S=0;y<x;y+=3){let C=y+0,R=y+1,I=y+2;_[S++]=C,_[S++]=R,_[S++]=R,_[S++]=I,_[S++]=I,_[S++]=C}}M.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function VM(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qM(n,e,t){let i=new WeakMap,s=new dn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*_*4*u),y=new fl(E,M,_,u);y.type=Qi,y.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let I=m[R],F=g[R],V=x[R],D=M*_*4*R;for(let G=0;G<I.count;G++){let $=G*S;d===!0&&(s.fromBufferAttribute(I,G),E[D+$+0]=s.x,E[D+$+1]=s.y,E[D+$+2]=s.z,E[D+$+3]=0),p===!0&&(s.fromBufferAttribute(F,G),E[D+$+4]=s.x,E[D+$+5]=s.y,E[D+$+6]=s.z,E[D+$+7]=0),v===!0&&(s.fromBufferAttribute(V,G),E[D+$+8]=s.x,E[D+$+9]=s.y,E[D+$+10]=s.z,E[D+$+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new xe(M,_)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function XM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var YM={[Wl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function $M(n,e,t,i,s,r){let o=new Cn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xn;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(h,u),d=new fo(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,b=[],M=!1;this.setSize=function(_,E){o.setSize(_,E),a!==null&&a.setSize(_,E),l!==null&&l.setSize(_,E);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(_,E)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let E=o.width,y=o.height;b.length>0&&a===null&&(a=new Cn(E,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(E,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ts(E,y),r===!0&&(c.format=As,c.type=gr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(E,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,E){if(m||_.toneMapping===Ws&&b.length===0)return!1;if(x=E,E!==null){let y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Ws,!0},this.hasRenderPass=function(){return M},this.end=function(_,E){_.toneMapping=g,m=!0;let y=o,S=a;for(let C=0;C<b.length;C++){let R=b[C];R.enabled!==!1&&(R.render(_,S,y,E),R.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,u.defines={},Kt.getTransfer(p)===cn&&(u.defines.SRGB_TRANSFER="");let C=YM[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(x),_.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Og=new wi,Fg=new Ts(1,1),Bg=new bl(1),kg=new fl,Hg=new Ah,zg=new Ml,mg=[],gg=[],xg=new Float32Array(16),yg=new Float32Array(9),vg=new Float32Array(4);function Ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mg[s];if(r===void 0&&(r=new Float32Array(s),mg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function si(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ri(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gu(n,e){let t=gg[e];t===void 0&&(t=new Int32Array(e),gg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;n.uniform2fv(this.addr,e),ri(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(si(t,e))return;n.uniform3fv(this.addr,e),ri(t,e)}}function QM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;n.uniform4fv(this.addr,e),ri(t,e)}}function jM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(si(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ri(t,e)}else{if(si(t,i))return;vg.set(i),n.uniformMatrix2fv(this.addr,!1,vg),ri(t,i)}}function e2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(si(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ri(t,e)}else{if(si(t,i))return;yg.set(i),n.uniformMatrix3fv(this.addr,!1,yg),ri(t,i)}}function t2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(si(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ri(t,e)}else{if(si(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),ri(t,i)}}function n2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;n.uniform2iv(this.addr,e),ri(t,e)}}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;n.uniform3iv(this.addr,e),ri(t,e)}}function r2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;n.uniform4iv(this.addr,e),ri(t,e)}}function o2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;n.uniform2uiv(this.addr,e),ri(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;n.uniform3uiv(this.addr,e),ri(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;n.uniform4uiv(this.addr,e),ri(t,e)}}function Vu(n){return n.version===0&&(n.compareFunction=Wf,n.needsUpdate=!0),n}function h2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vu(Fg):r=Og,t.setTexture2D(e||r,s)}function u2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hg,s)}function d2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vu(Bg):r=zg,t.setTextureCube(e||r,s)}function f2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kg,s)}function p2(n){switch(n){case 5126:return ZM;case 35664:return JM;case 35665:return KM;case 35666:return QM;case 35674:return jM;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}function m2(n,e){n.uniform1fv(this.addr,e)}function g2(n,e){let t=Ma(e,this.size,2);n.uniform2fv(this.addr,t)}function x2(n,e){let t=Ma(e,this.size,3);n.uniform3fv(this.addr,t)}function y2(n,e){let t=Ma(e,this.size,4);n.uniform4fv(this.addr,t)}function v2(n,e){let t=Ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _2(n,e){let t=Ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M2(n,e){let t=Ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b2(n,e){n.uniform1iv(this.addr,e)}function S2(n,e){n.uniform2iv(this.addr,e)}function E2(n,e){n.uniform3iv(this.addr,e)}function T2(n,e){n.uniform4iv(this.addr,e)}function w2(n,e){n.uniform1uiv(this.addr,e)}function A2(n,e){n.uniform2uiv(this.addr,e)}function R2(n,e){n.uniform3uiv(this.addr,e)}function C2(n,e){n.uniform4uiv(this.addr,e)}function P2(n,e,t){let i=this.cache,s=e.length,r=Gu(t,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Vu(Fg):o=Og;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function I2(n,e,t){let i=this.cache,s=e.length,r=Gu(t,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hg,r[o])}function L2(n,e,t){let i=this.cache,s=e.length,r=Gu(t,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Vu(Bg):o=zg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function D2(n,e,t){let i=this.cache,s=e.length,r=Gu(t,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kg,r[o])}function N2(n){switch(n){case 5126:return m2;case 35664:return g2;case 35665:return x2;case 35666:return y2;case 35674:return v2;case 35675:return _2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return w2;case 36294:return A2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return D2}}var u0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p2(t.type)}},d0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}},f0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},c0=/(\w+)(\])?(\[|\.)?/g;function _g(n,e){n.seq.push(e),n.map[e.id]=e}function U2(n,e,t){let i=n.name,s=i.length;for(c0.lastIndex=0;;){let r=c0.exec(i),o=c0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_g(t,c===void 0?new u0(a,n,e):new d0(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new f0(a),_g(t,u)),t=u}}}var va=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);U2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Mg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var O2=37297,F2=0;function B2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var bg=new Ht;function k2(n){Kt._getMatrix(bg,Kt.workingColorSpace,n);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(n)){case ul:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+B2(n.getShaderSource(e),a)}else return r}function H2(n,e){let t=k2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z2={[Wl]:"Linear",[ql]:"Reinhard",[Xl]:"Cineon",[Yl]:"ACESFilmic",[Zl]:"AgX",[xo]:"Neutral",[$l]:"Custom"};function G2(n,e){let t=z2[e];return t===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hu=new A;function V2(){Kt.getLuminanceCoefficients(Hu);let n=Hu.x.toFixed(4),e=Hu.y.toFixed(4),t=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function q2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sc(n){return n!==""}function Eg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function p0(n){return n.replace(Y2,$2)}function $2(n,e){let t=Yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return p0(t)}var Z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(n){return n.replace(Z2,J2)}function J2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var K2={[mo]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Q2(n){return K2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j2={[ga]:"ENVMAP_MODE_REFRACTION"};function eb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tb={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[zm]:"ENVMAP_BLENDING_MIX",[Gm]:"ENVMAP_BLENDING_ADD"};function nb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tb[n.combine]||"ENVMAP_BLENDING_NONE"}function ib(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eb(t),u=nb(t),f=W2(t),d=q2(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(v=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ws?"#define TONE_MAPPING":"",t.toneMapping!==Ws?Yt.tonemapping_pars_fragment:"",t.toneMapping!==Ws?G2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,H2("linearToOutputTexel",t.outputColorSpace),V2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),o=p0(o),o=Eg(o,t),o=Tg(o,t),a=p0(a),a=Eg(a,t),a=Tg(a,t),o=wg(o),a=wg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,b=g+m+a,M=Mg(s,s.VERTEX_SHADER,x),_=Mg(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(_)||"",D=I.trim(),G=F.trim(),$=V.trim(),X=!0,ce=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,_);else{let O=Sg(s,M,"vertex"),te=Sg(s,_,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+te)}else D!==""?Ct("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(ce=!1);ce&&(R.diagnostics={runnable:X,programLog:D,vertexShader:{log:G,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(_),y=new va(s,p),S=X2(s,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,O2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=_,this}var sb=0,m0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new g0(e),t.set(e,i)),i}},g0=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function rb(n){return n===Or||n===tc||n===nc}function ob(n,e,t,i,s,r){let o=new pl,a=new m0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,C,R,I,F){let V=R.fog,D=I.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||G,$),ce=f[y.type],O=i.precision;y.precision!==null&&(O=i.getMaxPrecision(y.precision),O!==y.precision&&Ct("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=te!==void 0?te.length:0,Ce=0;D.morphAttributes.position!==void 0&&(Ce=1),D.morphAttributes.normal!==void 0&&(Ce=2),D.morphAttributes.color!==void 0&&(Ce=3);let Ve,oe,Oe,ee;if(ce){let tt=Ys[ce];Ve=tt.vertexShader,oe=tt.fragmentShader}else{Ve=y.vertexShader,oe=y.fragmentShader;let tt=a.getVertexShaderStage(y),Lt=a.getFragmentShaderStage(y);a.update(y,tt,Lt),Oe=tt.id,ee=Lt.id}let Ae=n.getRenderTarget(),L=n.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,Ue=!!y.map,st=!!y.matcap,We=!!X,B=We&&X.isPMREMTexture===!0,Q=!!y.aoMap,Z=!!y.lightMap,Se=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,_e=!!y.displacementMap,de=!!y.emissiveMap,W=!!y.metalnessMap,Me=!!y.roughnessMap,Fe=y.anisotropy>0,U=y.clearcoat>0,ht=y.diffuseRoughness>0,Be=y.dispersion>0,Qe=y.retroreflectivity>0,ye=y.iridescence>0,rt=y.sheen>0,Ye=y.transmission>0,Xe=Fe&&!!y.anisotropyMap,P=U&&!!y.clearcoatMap,T=U&&!!y.clearcoatNormalMap,Y=U&&!!y.clearcoatRoughnessMap,be=ht&&!!y.diffuseRoughnessMap,z=ye&&!!y.iridescenceMap,ae=ye&&!!y.iridescenceThicknessMap,ge=rt&&!!y.sheenColorMap,ne=rt&&!!y.sheenRoughnessMap,se=!!y.specularMap,Ne=!!y.specularColorMap,k=!!y.specularIntensityMap,me=Ye&&!!y.transmissionMap,he=Ye&&!!y.thicknessMap,qe=!!y.gradientMap,Pe=!!y.alphaMap,ke=y.alphaTest>0,ot=!!y.alphaHash,Rt=!!y.extensions,Ge=Ws;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let mt=B?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Pt={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:oe,defines:y.defines,customVertexShaderID:Oe,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ue,matcap:st,envMap:We,envMapMode:We&&X.mapping,envMapPMREM:B,envMapMaxLod:B?mt.length-1:null,envMapSize:B?mt[0].width:null,aoMap:Q,lightMap:Z,bumpMap:Se,normalMap:ue,displacementMap:_e,emissiveMap:de,normalMapObjectSpace:ue&&y.normalMapType===Xm,normalMapTangentSpace:ue&&y.normalMapType===ya,packedNormalMap:ue&&y.normalMapType===ya&&rb(y.normalMap.format),metalnessMap:W,roughnessMap:Me,anisotropy:Fe,anisotropyMap:Xe,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ht,diffuseRoughnessMap:be,dispersion:Be,retroreflection:Qe,iridescence:ye,iridescenceMap:z,iridescenceThicknessMap:ae,sheen:rt,sheenColorMap:ge,sheenRoughnessMap:ne,specularMap:se,specularColorMap:Ne,specularIntensityMap:k,transmission:Ye,transmissionMap:me,thicknessMap:he,gradientMap:qe,opaque:y.transparent===!1&&y.blending===ma&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ke,alphaHash:ot,combine:y.combine,mapUv:Ue&&d(y.map.channel),aoMapUv:Q&&d(y.aoMap.channel),lightMapUv:Z&&d(y.lightMap.channel),bumpMapUv:Se&&d(y.bumpMap.channel),normalMapUv:ue&&d(y.normalMap.channel),displacementMapUv:_e&&d(y.displacementMap.channel),emissiveMapUv:de&&d(y.emissiveMap.channel),metalnessMapUv:W&&d(y.metalnessMap.channel),roughnessMapUv:Me&&d(y.roughnessMap.channel),anisotropyMapUv:Xe&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:z&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(y.sheenRoughnessMap.channel),specularMapUv:se&&d(y.specularMap.channel),specularColorMapUv:Ne&&d(y.specularColorMap.channel),specularIntensityMapUv:k&&d(y.specularIntensityMap.channel),transmissionMapUv:me&&d(y.transmissionMap.channel),thicknessMapUv:he&&d(y.thicknessMap.channel),alphaMapUv:Pe&&d(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ue||Fe),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ue||Pe),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:L,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(tt=>tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ue&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===cn,decodeVideoTextureEmissive:de&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===cn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===yi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let S=f[y.type],C;if(S){let R=Ys[S];C=vi.clone(R.uniforms)}else C=y.uniforms;return C}function b(y,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new ib(n,S,y,s),c.push(C),h.set(S,C)),C}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function _(y){a.remove(y)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:_,programs:c,dispose:E}}function ab(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let b=a(f,d,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,v,m,g){let x=a(f,d,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||lb),i.length>1&&i.sort(d||Rg),s.length>1&&s.sort(d||Rg)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function cb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Cg,n.set(i,[o])):s>=r.length?(o=new Cg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new ut};break;case"SpotLight":t={position:new A,direction:new A,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var db=0;function fb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pb(n){let e=new hb,t=ub(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new Dt,o=new Dt;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,b=0,M=0,_=0,E=0,y=0,S=0,C=0,R=0;c.sort(fb);for(let F=0,V=c.length;F<V;F++){let D=c[F],G=D.color,$=D.intensity,X=D.distance,ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Or?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*$,u+=G.g*$,f+=G.b*$;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],$);R++}else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,le=t.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=le,i.sunShadowMap[p]=ce;let Ce=te.getViewportCount();for(let Ve=0;Ve<Ce;Ve++)i.sunShadowMatrix[v+Ve]=te.getMatrix(Ve),i.sunShadowCascade[v+Ve]=te._cascadeData[Ve];v+=Ce,p++}i.sun[d]=O,d++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,le=t.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=ce,i.directionalShadowMatrix[m]=D.shadow.matrix,_++}i.directional[m]=O,m++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(G).multiplyScalar($),O.distance=X,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[x]=O;let te=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,te.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[x]=te.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.spotShadow[x]=le,i.spotShadowMap[x]=ce,y++}x++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(G).multiplyScalar($),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=O,b++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let te=D.shadow,le=t.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,le.shadowCameraNear=te.camera.near,le.shadowCameraFar=te.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=ce,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=O,g++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar($),O.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=O,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==b||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==_||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=b,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=_,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=R,i.version=db++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let _=i.sun[u];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(M.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Pg(n){let e=new pb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pg(n),e.set(s,[a])):r>=o.length?(a=new Pg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`,yb=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],vb=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Ig=new Dt,ic=new A,h0=new A;function _b(n,e,t){let i=new Pr,s=new xe,r=new xe,o=new dn,a=new Uh,l=new Oh,c={},h=t.maxTextureSize,u={[Ur]:yi,[yi]:Ur,[vn]:vn},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:gb,fragmentShader:xb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new xn;p.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ee(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===wm&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=g!==this.type;V&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=E.length;D<G;D++){let $=E[D],X=$.shadow;if(X===void 0){Ct("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ce=X.getFrameExtents();s.multiply(ce),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,X.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=O,X.map===null||V===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===pa){if($.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Cn(s.x,s.y,{format:Or,type:zn,minFilter:Ui,magFilter:Ui,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new Ts(s.x,s.y,Qi),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=dr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Zn,X.map.depthTexture.magFilter=Zn}else $.isPointLight?(X.map=new rc(s.x),X.map.depthTexture=new bl(s.x,ws)):(X.map=new Cn(s.x,s.y),X.map.depthTexture=new Ts(s.x,s.y,ws)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=dr,this.type===mo?(X.map.depthTexture.compareFunction=O?Vf:Gf,X.map.depthTexture.minFilter=Ui,X.map.depthTexture.magFilter=Ui):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Zn,X.map.depthTexture.magFilter=Zn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,S);let le=X.camera.layers.mask&4294967294?X.camera.layers:S.layers;for(let Ce=0;Ce<te;Ce++){let Ve=X.getCamera(Ce);if($.isPointLight){let oe=X.camera,Oe=X.matrix,ee=$.distance||oe.far;ee!==oe.far&&(oe.far=ee,oe.updateProjectionMatrix()),ic.setFromMatrixPosition($.matrixWorld),oe.position.copy(ic),h0.copy(oe.position),h0.add(yb[Ce]),oe.up.copy(vb[Ce]),oe.lookAt(h0),oe.updateMatrixWorld(),Oe.makeTranslation(-ic.x,-ic.y,-ic.z),Ig.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ig,oe.coordinateSystem,oe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(X.map),n.clear());let oe=X.getViewport(Ce);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),F.viewport(o)}i=X.getFrustum(Ce),M(y,S,Ve,$,le,this.type)}X.isPointLightShadow!==!0&&this.type===pa&&x(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,I)};function x(E,y){let S=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(s.x,s.y,{format:Or,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,d,v,null)}function b(E,y,S,C){let R=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,V=y.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let G=D[V];G===void 0&&(G=R.clone(),D[V]=G,y.addEventListener("dispose",_)),R=G}if(R.visible=y.visible,R.wireframe=y.wireframe,C===pa?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function M(E,y,S,C,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===pa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=e.update(E),G=E.material;if(Array.isArray(G)){let $=D.groups;for(let X=0,ce=$.length;X<ce;X++){let O=$[X],te=G[O.materialIndex];if(te&&te.visible){let le=b(E,te,C,I);E.onBeforeShadow(n,E,y,S,D,le,O),n.renderBufferDirect(S,null,D,le,E,O),E.onAfterShadow(n,E,y,S,D,le,O)}}}else if(G.visible){let $=b(E,G,C,I);E.onBeforeShadow(n,E,y,S,D,$,null),n.renderBufferDirect(S,null,D,$,E,null),E.onAfterShadow(n,E,y,S,D,$,null)}}let V=E.children;for(let D=0,G=V.length;D<G;D++)M(V[D],y,S,C,R,I)}function _(E){E.target.removeEventListener("dispose",_);for(let S in c){let C=c[S],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Mb(n,e){function t(){let k=!1,me=new dn,he=null,qe=new dn(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!k&&(n.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,ke,ot,Rt,Ge){Ge===!0&&(Pe*=Rt,ke*=Rt,ot*=Rt),me.set(Pe,ke,ot,Rt),qe.equals(me)===!1&&(n.clearColor(Pe,ke,ot,Rt),qe.copy(me))},reset:function(){k=!1,he=null,qe.set(-1,0,0,0)}}}function i(){let k=!1,me=!1,he=null,qe=null,Pe=null;return{setReversed:function(ke){if(me!==ke){let ot=e.get("EXT_clip_control");ke?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),me=ke;let Rt=Pe;Pe=null,this.setClear(Rt)}},getReversed:function(){return me},setTest:function(ke){ke?L(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ke){he!==ke&&!k&&(n.depthMask(ke),he=ke)},setFunc:function(ke){if(me&&(ke=ng[ke]),qe!==ke){switch(ke){case gh:n.depthFunc(n.NEVER);break;case xh:n.depthFunc(n.ALWAYS);break;case yh:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case vh:n.depthFunc(n.EQUAL);break;case _h:n.depthFunc(n.GEQUAL);break;case Mh:n.depthFunc(n.GREATER);break;case bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qe=ke}},setLocked:function(ke){k=ke},setClear:function(ke){Pe!==ke&&(Pe=ke,me&&(ke=1-ke),n.clearDepth(ke))},reset:function(){k=!1,he=null,qe=null,Pe=null,me=!1}}}function s(){let k=!1,me=null,he=null,qe=null,Pe=null,ke=null,ot=null,Rt=null,Ge=null;return{setTest:function(mt){k||(mt?L(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(mt){me!==mt&&!k&&(n.stencilMask(mt),me=mt)},setFunc:function(mt,Pt,tt){(he!==mt||qe!==Pt||Pe!==tt)&&(n.stencilFunc(mt,Pt,tt),he=mt,qe=Pt,Pe=tt)},setOp:function(mt,Pt,tt){(ke!==mt||ot!==Pt||Rt!==tt)&&(n.stencilOp(mt,Pt,tt),ke=mt,ot=Pt,Rt=tt)},setLocked:function(mt){k=mt},setClear:function(mt){Ge!==mt&&(n.clearStencil(mt),Ge=mt)},reset:function(){k=!1,me=null,he=null,qe=null,Pe=null,ke=null,ot=null,Rt=null,Ge=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,b=null,M=null,_=null,E=null,y=null,S=new ut(0,0,0),C=0,R=!1,I=null,F=null,V=null,D=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ce=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(O)[1]),X=ce>=1):O.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),X=ce>=2);let te=null,le={},Ce=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),oe=new dn().fromArray(Ce),Oe=new dn().fromArray(Ve);function ee(k,me,he,qe){let Pe=new Uint8Array(4),ke=n.createTexture();n.bindTexture(k,ke),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<he;ot++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,qe,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(me+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return ke}let Ae={};Ae[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(n.DEPTH_TEST),o.setFunc(ta),Se(!1),ue(Pf),L(n.CULL_FACE),Q(hi);function L(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function we(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function it(k,me){return f[k]!==me?(n.bindFramebuffer(k,me),f[k]=me,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=me),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ue(k,me){let he=p,qe=!1;if(k){he=d.get(me),he===void 0&&(he=[],d.set(me,he));let Pe=k.textures;if(he.length!==Pe.length||he[0]!==n.COLOR_ATTACHMENT0){for(let ke=0,ot=Pe.length;ke<ot;ke++)he[ke]=n.COLOR_ATTACHMENT0+ke;he.length=Pe.length,qe=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,qe=!0);qe&&n.drawBuffers(he)}function st(k){return v!==k?(n.useProgram(k),v=k,!0):!1}let We={[us]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};We[Cm]=n.MIN,We[Pm]=n.MAX;let B={[go]:n.ZERO,[Im]:n.ONE,[Lm]:n.SRC_COLOR,[Df]:n.SRC_ALPHA,[Om]:n.SRC_ALPHA_SATURATE,[Vl]:n.DST_COLOR,[Gl]:n.DST_ALPHA,[Dm]:n.ONE_MINUS_SRC_COLOR,[Nf]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Nm]:n.ONE_MINUS_DST_ALPHA,[Fm]:n.CONSTANT_COLOR,[Bm]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(k,me,he,qe,Pe,ke,ot,Rt,Ge,mt){if(k===hi){m===!0&&(we(n.BLEND),m=!1);return}if(m===!1&&(L(n.BLEND),m=!0),k!==Jh){if(k!==g||mt!==R){if((x!==us||_!==us)&&(n.blendEquation(n.FUNC_ADD),x=us,_=us),mt)switch(k){case ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ai:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",k);break}else switch(k){case ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case If:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",k);break}b=null,M=null,E=null,y=null,S.set(0,0,0),C=0,g=k,R=mt}return}Pe=Pe||me,ke=ke||he,ot=ot||qe,(me!==x||Pe!==_)&&(n.blendEquationSeparate(We[me],We[Pe]),x=me,_=Pe),(he!==b||qe!==M||ke!==E||ot!==y)&&(n.blendFuncSeparate(B[he],B[qe],B[ke],B[ot]),b=he,M=qe,E=ke,y=ot),(Rt.equals(S)===!1||Ge!==C)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Ge),S.copy(Rt),C=Ge),g=k,R=!1}function Z(k,me){k.side===vn?we(n.CULL_FACE):L(n.CULL_FACE);let he=k.side===yi;me&&(he=!he),Se(he),k.blending===ma&&k.transparent===!1?Q(hi):Q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let qe=k.stencilWrite;a.setTest(qe),qe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?L(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function ue(k){k!==Em?(L(n.CULL_FACE),k!==F&&(k===Pf?n.cullFace(n.BACK):k===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),F=k}function _e(k){k!==V&&(X&&n.lineWidth(k),V=k)}function de(k,me,he){k?(L(n.POLYGON_OFFSET_FILL),(D!==me||G!==he)&&(D=me,G=he,o.getReversed()&&(me=-me,he=-he),n.polygonOffset(me,he))):we(n.POLYGON_OFFSET_FILL)}function W(k){k?L(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Me(k){k===void 0&&(k=n.TEXTURE0+$-1),te!==k&&(n.activeTexture(k),te=k)}function Fe(k,me,he){he===void 0&&(te===null?he=n.TEXTURE0+$-1:he=te);let qe=le[he];qe===void 0&&(qe={type:void 0,texture:void 0},le[he]=qe),(qe.type!==k||qe.texture!==me)&&(te!==he&&(n.activeTexture(he),te=he),n.bindTexture(k,me||Ae[k]),qe.type=k,qe.texture=me)}function U(){let k=le[te];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(k){Ft("WebGLState:",k)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(k){Ft("WebGLState:",k)}}function Qe(){try{n.texSubImage2D(...arguments)}catch(k){Ft("WebGLState:",k)}}function ye(){try{n.texSubImage3D(...arguments)}catch(k){Ft("WebGLState:",k)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Ft("WebGLState:",k)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Ft("WebGLState:",k)}}function Xe(){try{n.texStorage2D(...arguments)}catch(k){Ft("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){Ft("WebGLState:",k)}}function T(){try{n.texImage2D(...arguments)}catch(k){Ft("WebGLState:",k)}}function Y(){try{n.texImage3D(...arguments)}catch(k){Ft("WebGLState:",k)}}function be(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function z(k,me){u[k]!==me&&(n.pixelStorei(k,me),u[k]=me)}function ae(k){oe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function ge(k){Oe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Oe.copy(k))}function ne(k,me){let he=c.get(me);he===void 0&&(he=new WeakMap,c.set(me,he));let qe=he.get(k);qe===void 0&&(qe=n.getUniformBlockIndex(me,k.name),n.uniformBlockBinding(me,qe,qe),he.set(k,qe))}function se(k,me,he){let Pe=c.get(me).get(k);l[Pe]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,he),l[Pe]=he)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,le={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,b=null,M=null,_=null,E=null,y=null,S=new ut(0,0,0),C=0,R=!1,I=null,F=null,V=null,D=null,G=null,oe.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:we,bindFramebuffer:it,drawBuffers:Ue,useProgram:st,setBlending:Q,setMaterial:Z,setFlipSided:Se,setCullFace:ue,setLineWidth:_e,setPolygonOffset:de,setScissorTest:W,activeTexture:Me,bindTexture:Fe,unbindTexture:U,compressedTexImage2D:ht,compressedTexImage3D:Be,texImage2D:T,texImage3D:Y,pixelStorei:z,getParameter:be,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:Xe,texStorage3D:P,texSubImage2D:Qe,texSubImage3D:ye,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ye,scissor:ae,viewport:ge,reset:Ne}}function bb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):ia("canvas")}function x(P,T,Y){let be=1,z=Xe(P);if((z.width>Y||z.height>Y)&&(be=Y/Math.max(z.width,z.height)),be<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(be*z.width),ge=Math.floor(be*z.height);f===void 0&&(f=g(ae,ge));let ne=T?g(ae,ge):f;return ne.width=ae,ne.height=ge,ne.getContext("2d").drawImage(P,0,0,ae,ge),Ct("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ae+"x"+ge+")."),ne}else return"data"in P&&Ct("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),P;return P}function b(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,T,Y,be,z,ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge;be&&(ge=e.get("EXT_texture_norm16"),ge||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8),Y===n.UNSIGNED_SHORT&&ge&&(ne=ge.R16_EXT),Y===n.SHORT&&ge&&(ne=ge.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8),Y===n.UNSIGNED_SHORT&&ge&&(ne=ge.RG16_EXT),Y===n.SHORT&&ge&&(ne=ge.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&ge&&(ne=ge.RGB16_EXT),Y===n.SHORT&&ge&&(ne=ge.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),T===n.RGBA){let se=ae?ul:Kt.getTransfer(z);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=se===cn?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ge&&(ne=ge.RGBA16_EXT),Y===n.SHORT&&ge&&(ne=ge.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(P,T){let Y;return P?T===null||T===ws||T===gr?Y=n.DEPTH24_STENCIL8:T===Qi?Y=n.DEPTH32F_STENCIL8:T===xa&&(Y=n.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ws||T===gr?Y=n.DEPTH_COMPONENT24:T===Qi?Y=n.DEPTH_COMPONENT32F:T===xa&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zn&&P.minFilter!==Ui?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),v.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function I(P){V(P.target)}function F(P){D(P.target)}function V(P){P.removeEventListener("dispose",I),R(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",F),R(P),ce(P)}function G(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):V(T))}p.clear(),u.clear()}function $(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Y=P.source,be=d.get(Y);if(be){let z=be[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&X(P),Object.keys(be).length===0&&d.delete(Y)}i.remove(P)}function X(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Y=P.source,be=d.get(Y);delete be[T.__cacheKey],o.memory.textures--}function ce(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&V(Y),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let ae=0;ae<T.__webglFramebuffer[z].length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[z][ae]);else n.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)n.deleteFramebuffer(T.__webglFramebuffer[z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let be=P.textures;for(let z=0,ae=be.length;z<ae;z++){let ge=i.get(be[z]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(be[z])}i.remove(P)}let O=0;function te(){O=0}function le(){return O}function Ce(P){O=P}function Ve(){let P=O;return P>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function oe(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Oe(P,T){let Y=i.get(P);if(P.isVideoTexture&&rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let be=P.image;if(be===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ee(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Z(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function Ae(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Z(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function L(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Se(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let we={[Vi]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[Sh]:n.MIRRORED_REPEAT},it={[Zn]:n.NEAREST,[Wm]:n.NEAREST_MIPMAP_NEAREST,[Jl]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[eu]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},Ue={[$m]:n.NEVER,[Wf]:n.ALWAYS,[Zm]:n.LESS,[Gf]:n.LEQUAL,[Jm]:n.EQUAL,[Vf]:n.GEQUAL,[Km]:n.GREATER,[Qm]:n.NOTEQUAL};function st(P,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ui||T.magFilter===eu||T.magFilter===Jl||T.magFilter===mr||T.minFilter===Ui||T.minFilter===eu||T.minFilter===Jl||T.minFilter===mr)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,we[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,we[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,we[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,it[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zn||T.minFilter!==Jl&&T.minFilter!==mr||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let be=T.source,z=d.get(be);z===void 0&&(z={},d.set(be,z));let ae=oe(T);if(ae!==P.__cacheKey){z[ae]===void 0&&(z[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),z[ae].usedTimes++;let ge=z[P.__cacheKey];ge!==void 0&&(z[P.__cacheKey].usedTimes--,ge.usedTimes===0&&X(T)),P.__cacheKey=ae,P.__webglTexture=z[ae].texture}return Y}function B(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function Q(P,T,Y,be){let ae=P.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,be,T.data);else{ae.sort((k,me)=>k.start-me.start);let ge=0;for(let k=1;k<ae.length;k++){let me=ae[ge],he=ae[k],qe=me.start+me.count,Pe=B(he.start,T.width,4),ke=B(me.start,T.width,4);he.start<=qe+1&&Pe===ke&&B(he.start+he.count-1,T.width,4)===Pe?me.count=Math.max(me.count,he.start+he.count-me.start):(++ge,ae[ge]=he)}ae.length=ge+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,me=ae.length;k<me;k++){let he=ae[k],qe=Math.floor(he.start/4),Pe=Math.ceil(he.count/4),ke=qe%T.width,ot=Math.floor(qe/T.width),Rt=Pe,Ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,ot),t.texSubImage2D(n.TEXTURE_2D,0,ke,ot,Rt,Ge,Y,be,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function Z(P,T,Y){let be=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(be=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(be=n.TEXTURE_3D);let z=We(P,T),ae=T.source;t.bindTexture(be,P.__webglTexture,n.TEXTURE0+Y);let ge=i.get(ae);if(ae.version!==ge.__version||z===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ge=Kt.getPrimaries(Kt.workingColorSpace),mt=T.colorSpace===ji?null:Kt.getPrimaries(T.colorSpace),Pt=T.colorSpace===ji||Ge===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=x(T.image,!1,s.maxTextureSize);se=Ye(T,se);let Ne=r.convert(T.format,T.colorSpace),k=r.convert(T.type),me=E(T.internalFormat,Ne,k,T.normalized,T.colorSpace,T.isVideoTexture);st(be,T);let he,qe=T.mipmaps,Pe=T.isVideoTexture!==!0,ke=ge.__version===void 0||z===!0,ot=ae.dataReady,Rt=S(T,se);if(T.isDepthTexture)me=y(T.format===As,T.type),ke&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,me,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,me,se.width,se.height,0,Ne,k,null));else if(T.isDataTexture)if(qe.length>0){Pe&&ke&&t.texStorage2D(n.TEXTURE_2D,Rt,me,qe[0].width,qe[0].height);for(let Ge=0,mt=qe.length;Ge<mt;Ge++)he=qe[Ge],Pe?ot&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,he.width,he.height,Ne,k,he.data):t.texImage2D(n.TEXTURE_2D,Ge,me,he.width,he.height,0,Ne,k,he.data);T.generateMipmaps=!1}else Pe?(ke&&t.texStorage2D(n.TEXTURE_2D,Rt,me,se.width,se.height),ot&&Q(T,se,Ne,k)):t.texImage2D(n.TEXTURE_2D,0,me,se.width,se.height,0,Ne,k,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Pe&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,me,qe[0].width,qe[0].height,se.depth);for(let Ge=0,mt=qe.length;Ge<mt;Ge++)if(he=qe[Ge],T.format!==qi)if(Ne!==null)if(Pe){if(ot)if(T.layerUpdates.size>0){let Pt=i0(he.width,he.height,T.format,T.type);for(let tt of T.layerUpdates){let Lt=he.data.subarray(tt*Pt/he.data.BYTES_PER_ELEMENT,(tt+1)*Pt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,tt,he.width,he.height,1,Ne,Lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,0,he.width,he.height,se.depth,Ne,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ge,me,he.width,he.height,se.depth,0,he.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ot&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ge,0,0,0,he.width,he.height,se.depth,Ne,k,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ge,me,he.width,he.height,se.depth,0,Ne,k,he.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Pe&&ke&&t.texStorage2D(n.TEXTURE_2D,Rt,me,qe[0].width,qe[0].height);for(let Ge=0,mt=qe.length;Ge<mt;Ge++)he=qe[Ge],T.format!==qi?Ne!==null?Pe?ot&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ge,0,0,he.width,he.height,Ne,he.data):t.compressedTexImage2D(n.TEXTURE_2D,Ge,me,he.width,he.height,0,he.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ot&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,he.width,he.height,Ne,k,he.data):t.texImage2D(n.TEXTURE_2D,Ge,me,he.width,he.height,0,Ne,k,he.data)}else if(T.isDataArrayTexture)if(Pe){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,me,se.width,se.height,se.depth),ot)if(T.layerUpdates.size>0){let Ge=i0(se.width,se.height,T.format,T.type);for(let mt of T.layerUpdates){let Pt=se.data.subarray(mt*Ge/se.data.BYTES_PER_ELEMENT,(mt+1)*Ge/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,se.width,se.height,1,Ne,k,Pt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ne,k,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,se.width,se.height,se.depth,0,Ne,k,se.data);else if(T.isData3DTexture)Pe?(ke&&t.texStorage3D(n.TEXTURE_3D,Rt,me,se.width,se.height,se.depth),ot&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ne,k,se.data)):t.texImage3D(n.TEXTURE_3D,0,me,se.width,se.height,se.depth,0,Ne,k,se.data);else if(T.isFramebufferTexture){if(ke)if(Pe)t.texStorage2D(n.TEXTURE_2D,Rt,me,se.width,se.height);else{let Ge=se.width,mt=se.height;for(let Pt=0;Pt<Rt;Pt++)t.texImage2D(n.TEXTURE_2D,Pt,me,Ge,mt,0,Ne,k,null),Ge>>=1,mt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let Ge=n.canvas;if(Ge.hasAttribute("layoutsubtree")||Ge.setAttribute("layoutsubtree","true"),se.parentNode!==Ge){Ge.appendChild(se),u.add(T),Ge.onpaint=mt=>{let Pt=mt.changedElements;for(let tt of u)Pt.includes(tt.image)&&(tt.needsUpdate=!0)},Ge.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let Pt=n.RGBA,tt=n.RGBA,Lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pt,tt,Lt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Pe&&ke){let Ge=Xe(qe[0]);t.texStorage2D(n.TEXTURE_2D,Rt,me,Ge.width,Ge.height)}for(let Ge=0,mt=qe.length;Ge<mt;Ge++)he=qe[Ge],Pe?ot&&t.texSubImage2D(n.TEXTURE_2D,Ge,0,0,Ne,k,he):t.texImage2D(n.TEXTURE_2D,Ge,me,Ne,k,he);T.generateMipmaps=!1}else if(Pe){if(ke){let Ge=Xe(se);t.texStorage2D(n.TEXTURE_2D,Rt,me,Ge.width,Ge.height)}ot&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,k,se)}else t.texImage2D(n.TEXTURE_2D,0,me,Ne,k,se);b(T)&&T.mipmapsAutoUpdate===!0&&M(be),ge.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Se(P,T,Y){if(T.image.length!==6)return;let be=We(P,T),z=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let ae=i.get(z);if(z.version!==ae.__version||be===!0){t.activeTexture(n.TEXTURE0+Y);let ge=Kt.getPrimaries(Kt.workingColorSpace),ne=T.colorSpace===ji?null:Kt.getPrimaries(T.colorSpace),se=T.colorSpace===ji||ge===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,me=[];for(let tt=0;tt<6;tt++)!Ne&&!k?me[tt]=x(T.image[tt],!0,s.maxCubemapSize):me[tt]=k?T.image[tt].image:T.image[tt],me[tt]=Ye(T,me[tt]);let he=me[0],qe=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),ke=E(T.internalFormat,qe,Pe,T.normalized,T.colorSpace),ot=T.isVideoTexture!==!0,Rt=ae.__version===void 0||be===!0,Ge=z.dataReady,mt=S(T,he);st(n.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(ke=y(T.format===As,T.type),Rt)if(ot)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ke,he.width,he.height);else for(let tt=0;tt<6;tt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ke,he.width,he.height,0,qe,Pe,null)}else if(Ne){ot&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,ke,he.width,he.height);for(let tt=0;tt<6;tt++){Pt=me[tt].mipmaps;for(let Lt=0;Lt<Pt.length;Lt++){let gt=Pt[Lt];T.format!==qi?qe!==null?ot?Ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,gt.width,gt.height,qe,gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ke,gt.width,gt.height,0,gt.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,0,0,gt.width,gt.height,qe,Pe,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt,ke,gt.width,gt.height,0,qe,Pe,gt.data)}}}else{if(Pt=T.mipmaps,ot&&Rt){Pt.length>0&&mt++;let tt=Xe(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,ke,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(k){ot?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,me[tt].width,me[tt].height,qe,Pe,me[tt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ke,me[tt].width,me[tt].height,0,qe,Pe,me[tt].data);for(let Lt=0;Lt<Pt.length;Lt++){let re=Pt[Lt].image[tt].image;ot?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,re.width,re.height,qe,Pe,re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ke,re.width,re.height,0,qe,Pe,re.data)}}else{ot?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,qe,Pe,me[tt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ke,qe,Pe,me[tt]);for(let Lt=0;Lt<Pt.length;Lt++){let gt=Pt[Lt];ot?Ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,0,0,qe,Pe,gt.image[tt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Lt+1,ke,qe,Pe,gt.image[tt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ae.__version=z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,Y,be,z,ae){let ge=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),se=E(Y.internalFormat,ge,ne,Y.normalized,Y.colorSpace),Ne=i.get(T),k=i.get(Y);if(k.__renderTarget=T,!Ne.__hasExternalTextures){let me=Math.max(1,T.width>>ae),he=Math.max(1,T.height>>ae);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,ae,se,me,he,T.depth,0,ge,ne,null):t.texImage2D(z,ae,se,me,he,0,ge,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,z,k.__webglTexture,0,Qe(T)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,be,z,k.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let be=T.depthTexture,z=be&&be.isDepthTexture?be.type:null,ae=y(T.stencilBuffer,z),ge=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(T),ae,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(T),ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,P)}else{let be=T.textures;for(let z=0;z<be.length;z++){let ae=be[z],ge=r.convert(ae.format,ae.colorSpace),ne=r.convert(ae.type),se=E(ae.internalFormat,ge,ne,ae.normalized,ae.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(T),se,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(P,T,Y){let be=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(T.depthTexture);z.__renderTarget=T;let ae=be?T.depthTexture.image[0]:T.depthTexture.image;(!z.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),be?L(T.depthTexture,0):Oe(T.depthTexture,0);let ge=z.__webglTexture,ne=Qe(T),se=be?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ne=T.depthTexture.format===As?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===dr)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,se,ge,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,se,ge,0);else if(T.depthTexture.format===As)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,se,ge,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,se,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(P){let T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let be=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),be){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,be.removeEventListener("dispose",z)};be.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=be}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let be=0;be<6;be++)de(T.__webglFramebuffer[be],P,be);else P.texture.mipmaps.length>0?de(T.__webglFramebuffer[0],P,0):de(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[be]),T.__webglDepthbuffer[be]===void 0)T.__webglDepthbuffer[be]=n.createRenderbuffer(),_e(T.__webglDepthbuffer[be],P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[be];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_e(T.__webglDepthbuffer,P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(P,T,Y){let be=i.get(P);T!==void 0&&ue(be.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&W(P)}function Fe(P){let T=P.texture,Y=i.get(P),be=i.get(T);P.addEventListener("dispose",F),C(P);let z=P.textures,ae=P.isWebGLCubeRenderTarget===!0,ge=z.length>1;if(ge||(be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture()),be.__version=T.version,o.memory.textures++),ae){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)Y.__webglFramebuffer[ne][se]=n.createFramebuffer()}else Y.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ne=0,se=z.length;ne<se;ne++){let Ne=i.get(z[ne]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<z.length;ne++){let se=z[ne];Y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Ne=r.convert(se.format,se.colorSpace),k=r.convert(se.type),me=E(se.internalFormat,Ne,k,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),he=Qe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,be.__webglTexture),st(n.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ue(Y.__webglFramebuffer[ne][se],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ue(Y.__webglFramebuffer[ne],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ne=0,se=z.length;ne<se;ne++){let Ne=z[ne],k=i.get(Ne),me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,k.__webglTexture),st(me,Ne),ue(Y.__webglFramebuffer,P,Ne,n.COLOR_ATTACHMENT0+ne,me,0),b(Ne)&&M(me)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,be.__webglTexture),st(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ue(Y.__webglFramebuffer[se],P,T,n.COLOR_ATTACHMENT0,ne,se);else ue(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ne,0);b(T)?M(ne):T.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&W(P)}function U(P){let T=P.textures;for(let Y=0,be=T.length;Y<be;Y++){let z=T[Y];if(b(z)&&z.mipmapsAutoUpdate===!0){let ae=_(P),ge=i.get(z).__webglTexture;t.bindTexture(ae,ge),M(ae),t.unbindTexture()}}}let ht=[];function Be(P){if(P.samples>0){if(ye(P)===!1){let T=P.textures,Y=P.width,be=P.height,z=n.COLOR_BUFFER_BIT,ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(P),ne=T.length>1;if(ne)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]);let k=i.get(T[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,Y,be,0,0,Y,be,z,n.NEAREST),l===!0&&(ht.length=0,ht.push(n.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ht.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]);let k=i.get(T[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Qe(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ye(P,T){let Y=P.colorSpace,be=P.format,z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==hl&&Y!==ji&&(Kt.getTransfer(Y)===cn?(be!==qi||z!==ui)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",Y)),T}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=Ce,this.setTexture2D=Oe,this.setTexture2DArray=ee,this.setTexture3D=Ae,this.setTextureCube=L,this.rebindTextures=Me,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ye,this.dispose=G}function Sb(n,e){function t(i,s=ji){let r,o=Kt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===nu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===iu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Of)return n.BYTE;if(i===Ff)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===tu)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===zf)return n.RGB;if(i===qi)return n.RGBA;if(i===dr)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===su)return n.RED;if(i===ru)return n.RED_INTEGER;if(i===Or)return n.RG;if(i===ou)return n.RG_INTEGER;if(i===au)return n.RGBA_INTEGER;if(i===Kl||i===Ql||i===jl||i===ec)if(o===cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lu||i===cu||i===hu||i===uu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===du||i===fu||i===pu||i===mu||i===gu||i===tc||i===xu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===du||i===fu)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mu)return r.COMPRESSED_R11_EAC;if(i===gu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tc)return r.COMPRESSED_RG11_EAC;if(i===xu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yu||i===vu||i===_u||i===Mu||i===bu||i===Su||i===Eu||i===Tu||i===wu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_u)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Su)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Au)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ru)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Iu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lu||i===Du||i===Nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Lu)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uu||i===Ou||i===nc||i===Fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tb=`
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

}`,x0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:Eb,fragmentShader:Tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y0=class extends Bs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new x0,g={},x=t.getContextAttributes(),b=null,M=null,_=[],E=[],y=new xe,S=null,C=null,R=new Ti;R.viewport=new dn;let I=new Ti;I.viewport=new dn;let F=[R,I],V=new Yh,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new aa,_[oe]=Oe),Oe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new aa,_[oe]=Oe),Oe.getGripSpace()},this.getHand=function(oe){let Oe=_[oe];return Oe===void 0&&(Oe=new aa,_[oe]=Oe),Oe.getHandSpace()};function $(oe){let Oe=E.indexOf(oe.inputSource);if(Oe===-1)return;let ee=_[Oe];ee!==void 0&&(ee.update(oe.inputSource,oe.frame,c||o),ee.dispatchEvent({type:oe.type,data:oe.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ce);for(let oe=0;oe<_.length;oe++){let Oe=E[oe];Oe!==null&&(E[oe]=null,_[oe].disconnect(Oe))}D=null,G=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),C!==null){let oe=C.camera;oe.fov=C.fov,oe.zoom=C.zoom,oe.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Ae=null,L=null;x.depth&&(L=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?As:dr,Ae=x.stencil?gr:ws);let we={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Cn(f.textureWidth,f.textureHeight,{format:qi,type:ui,depthTexture:new Ts(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Cn(d.framebufferWidth,d.framebufferHeight,{format:qi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(oe){for(let Oe=0;Oe<oe.removed.length;Oe++){let ee=oe.removed[Oe],Ae=E.indexOf(ee);Ae>=0&&(E[Ae]=null,_[Ae].disconnect(ee))}for(let Oe=0;Oe<oe.added.length;Oe++){let ee=oe.added[Oe],Ae=E.indexOf(ee);if(Ae===-1){for(let we=0;we<_.length;we++)if(we>=E.length){E.push(ee),Ae=we;break}else if(E[we]===null){E[we]=ee,Ae=we;break}if(Ae===-1)break}let L=_[Ae];L&&L.connect(ee)}}function O(oe,Oe){Oe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Oe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Oe=oe.near,ee=oe.far;m.texture!==null&&(m.depthNear>0&&(Oe=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),V.near=I.near=R.near=Oe,V.far=I.far=R.far=ee,(D!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,G=V.far),V.layers.mask=oe.layers.mask|6,R.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let Ae=oe.parent,L=V.cameras;O(V,Ae);for(let we=0;we<L.length;we++)O(L[we],Ae);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&oe.isPerspectiveCamera&&(C={camera:oe,fov:oe.fov,zoom:oe.zoom}),te(oe,V,Ae)};function te(oe,Oe,ee){ee===null?oe.matrix.copy(Oe.matrixWorld):(oe.matrix.copy(ee.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Oe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Oe.projectionMatrix),oe.projectionMatrixInverse.copy(Oe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ra*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(oe){return g[oe]};let le=null;function Ce(oe,Oe){if(h=Oe.getViewerPose(c||o),p=Oe,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ae=!1;ee.length!==V.cameras.length&&(V.cameras.length=0,Ae=!0);for(let Ue=0;Ue<ee.length;Ue++){let st=ee[Ue],We=null;if(d!==null)We=d.getViewport(st);else{let Q=u.getViewSubImage(f,st);We=Q.viewport,Ue===0&&(e.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(M))}let B=F[Ue];B===void 0&&(B=new Ti,B.layers.enable(Ue),B.viewport=new dn,F[Ue]=B),B.matrix.fromArray(st.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(st.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(We.x,We.y,We.width,We.height),Ue===0&&(V.matrix.copy(B.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ae===!0&&V.cameras.push(B)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ue=u.getDepthInformation(ee[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(L&&L.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ue=0;Ue<ee.length;Ue++){let st=ee[Ue].camera;if(st){let We=g[st];We||(We=new Sl,g[st]=We);let B=u.getCameraImage(st);We.sourceTexture=B}}}}for(let ee=0;ee<_.length;ee++){let Ae=E[ee],L=_[ee];Ae!==null&&L!==void 0&&L.update(Ae,Oe,c||o)}le&&le(oe,Oe),Oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Oe}),p=null}let Ve=new Lg;Ve.setAnimationLoop(Ce),this.setAnimationLoop=function(oe){le=oe},this.dispose=function(){}}},wb=new Dt,Gg=new Ht;Gg.set(-1,0,0,0,1,0,0,0,1);function Ab(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,e0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),b=x.envMap,M=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rb(n,e,t,i){let s={},r={};function o(x,b){let M=b.program;i.uniformBlockBinding(x,M,s[x.id])}function a(x,b){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let _=b.program;i.updateUBOMapping(x,_);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let b=n.createBuffer(),M=x.__size,_=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,y=M.length;E<y;E++){let S=M[E];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],E,C,_);else h(S,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,b,M,_){if(f(x,b,M,_)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){let R=y[C],I=v(R,!0);u(R,x.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function u(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function f(x,b,M,_){let E=x.value,y=b+"_"+M;if(Array.isArray(E)){_[y]===void 0&&(_[y]=[]);let S=_[y],C=!1;for(let R=0;R<E.length;R++)d(E[R],S,R)===!0&&(C=!0);return C}return d(E,_,y)}function d(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let _=b[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function p(x){let b=x.uniforms,M=0,_=16;for(let y=0,S=b.length;y<S;y++){let C=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,I=C.length;R<I;R++){let F=C[R],V=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(b[y])||Array.isArray(F.value),G=M;for(let X=0,ce=V.length;X<ce;X++){let O=V[X],te=v(O,D),le=M%_,Ce=le%te.boundary,Ve=le+Ce;M+=Ce,Ve!==0&&_-Ve<te.storage&&(M+=_-Ve),X===0&&(G=M),M+=te.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let E=M%_;return E>0&&(M+=_-E),x.__size=M,x.__cache={},this}function v(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let b=x.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var Cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xs=null;function Pb(){return Xs===null&&(Xs=new Hs(Cb,16,16,Or,zn),Xs.name="DFG_LUT",Xs.minFilter=Ui,Xs.magFilter=Ui,Xs.wrapS=Os,Xs.wrapT=Os,Xs.generateMipmaps=!1,Xs.needsUpdate=!0),Xs}var zu=class{constructor(e={}){let{canvas:t=jm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ui}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,m=new Set([au,ou,ru]),g=new Set([ui,ws,xa,gr,nu,iu]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},_=null,E=null,y=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,V=null,D=null,G=null;this._outputColorSpace=rn;let $=0,X=0,ce=null,O=-1,te=null,le=new dn,Ce=new dn,Ve=null,oe=new ut(0),Oe=0,ee=t.width,Ae=t.height,L=1,we=null,it=null,Ue=new dn(0,0,ee,Ae),st=new dn(0,0,ee,Ae),We=!1,B=new Pr,Q=new Ch,Z=!1,Se=!1,ue=new Dt,_e=new A,de=new dn,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Fe(){return ce===null?L:1}let U=i;function ht(w,H){return t.getContext(w,H)}let Be,Qe,ye,rt,Ye,Xe,P,T,Y,be,z,ae,ge,ne,se,Ne,k,me,he,qe,Pe,ke,ot;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zh}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",tt,!1),U===null){let H="webgl2";if(U=ht(H,w),U===null)throw ht(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(w){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",tt,!1),Ft("WebGLRenderer: "+w.message),w}function Rt(){Be=new zM(U),Be.init(),Pe=new Sb(U,Be),Qe=new PM(U,Be,e,Pe),ye=new Mb(U,Be),Qe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),V=U.createFramebuffer(),D=U.createFramebuffer(),G=U.createFramebuffer(),rt=new WM(U),Ye=new ab,Xe=new bb(U,Be,ye,Ye,Qe,Pe,rt),P=new HM(R),T=new Xy(U),ke=new RM(U,T),Y=new GM(U,T,rt,ke),be=new XM(U,Y,T,ke,rt),me=new qM(U,Qe,Xe),se=new IM(Ye),z=new ob(R,P,Be,Qe,ke,se),ae=new Ab(R,Ye),ge=new cb,ne=new mb(Be),k=new AM(R,P,ye,be,p,l),Ne=new _b(R,be,Qe),ot=new Rb(U,rt,Qe,ye),he=new CM(U,Be,rt),qe=new VM(U,Be,rt),rt.programs=z.programs,R.capabilities=Qe,R.extensions=Be,R.properties=Ye,R.renderLists=ge,R.shadowMap=Ne,R.state=ye,R.info=rt}v!==ui&&(C=new $M(v,t.width,t.height,a,s,r));let Ge=new y0(R,U);this.xr=Ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(ee,Ae,!1))},this.getSize=function(w){return w.set(ee,Ae)},this.setSize=function(w,H,ie=!0){if(Ge.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=w,Ae=H,t.width=Math.floor(w*L),t.height=Math.floor(H*L),ie===!0&&(t.style.width=w+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ee*L,Ae*L).floor()},this.setDrawingBufferSize=function(w,H,ie){ee=w,Ae=H,L=ie,t.width=Math.floor(w*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(v===ui){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,H,ie,K){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,H,ie,K),ye.viewport(le.copy(Ue).multiplyScalar(Fe()).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,H,ie,K){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,H,ie,K),ye.scissor(Ce.copy(st).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(w){ye.setScissorTest(We=w)},this.setOpaqueSort=function(w){we=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,ie=!0){let K=0;if(w){let J=!1;if(ce!==null){let ze=ce.texture.format;J=m.has(ze)}if(J){let ze=ce.texture.type,N=g.has(ze),q=k.getClearColor(),fe=k.getClearAlpha(),Le=q.r,lt=q.g,ft=q.b;N?(x[0]=Le,x[1]=lt,x[2]=ft,x[3]=fe,U.clearBufferuiv(U.COLOR,0,x)):(b[0]=Le,b[1]=lt,b[2]=ft,b[3]=fe,U.clearBufferiv(U.COLOR,0,b))}else K|=U.COLOR_BUFFER_BIT}H&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",tt,!1),k.dispose(),ge.dispose(),ne.dispose(),Xe.dispose(),Ye.dispose(),P.dispose(),be.dispose(),Y.dispose(),ke.dispose(),ot.dispose(),z.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",kt),Ge.removeEventListener("sessionend",tn),Vt.stop()};function mt(w){w.preventDefault(),dl("WebGLRenderer: Context Lost."),I=!0}function Pt(){dl("WebGLRenderer: Context Restored."),I=!1;let w=rt.autoReset,H=Ne.enabled,ie=Ne.autoUpdate,K=Ne.needsUpdate,J=Ne.type;Rt(),rt.autoReset=w,Ne.enabled=H,Ne.autoUpdate=ie,Ne.needsUpdate=K,Ne.type=J}function tt(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let H=w.target;H.removeEventListener("dispose",Lt),gt(H)}function gt(w){re(w),Ye.remove(w)}function re(w){let H=Ye.get(w).programs;H!==void 0&&(H.forEach(function(ie){z.releaseProgram(ie)}),w.isShaderMaterial&&z.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,ie,K,J,ze){H===null&&(H=W);let N=J.isMesh&&J.matrixWorld.determinantAffine()<0,q=Mi(w,H,ie,K,J);ye.setMaterial(K,N);let fe=ie.index,Le=1;if(K.wireframe===!0){if(fe=Y.getWireframeAttribute(ie),fe===void 0)return;Le=2}let lt=ie.drawRange,ft=ie.attributes.position,je=lt.start*Le,Bt=(lt.start+lt.count)*Le;ze!==null&&(je=Math.max(je,ze.start*Le),Bt=Math.min(Bt,(ze.start+ze.count)*Le)),fe!==null?(je=Math.max(je,0),Bt=Math.min(Bt,fe.count)):ft!=null&&(je=Math.max(je,0),Bt=Math.min(Bt,ft.count));let an=Bt-je;if(an<0||an===1/0)return;ke.setup(J,K,q,ie,fe);let nn,sn=he;if(fe!==null&&(nn=T.get(fe),sn=qe,sn.setIndex(nn)),J.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*Fe()),sn.setMode(U.LINES)):sn.setMode(U.TRIANGLES);else if(J.isLine){let Nn=K.linewidth;Nn===void 0&&(Nn=1),ye.setLineWidth(Nn*Fe()),J.isLineSegments?sn.setMode(U.LINES):J.isLineLoop?sn.setMode(U.LINE_LOOP):sn.setMode(U.LINE_STRIP)}else J.isPoints?sn.setMode(U.POINTS):J.isSprite&&sn.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))sn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Nn=J._multiDrawStarts,pt=J._multiDrawCounts,Rn=J._multiDrawCount,$t=fe?T.get(fe).bytesPerElement:1,ys=Ye.get(K).currentProgram.getUniforms();for(let kn=0;kn<Rn;kn++)ys.setValue(U,"_gl_DrawID",kn),sn.render(Nn[kn]/$t,pt[kn])}else if(J.isInstancedMesh)sn.renderInstances(je,an,J.count);else if(ie.isInstancedBufferGeometry){let Nn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,pt=Math.min(ie.instanceCount,Nn);sn.renderInstances(je,an,pt)}else sn.render(je,an)};function Je(w,H,ie,K){F!==null&&w.isNodeMaterial&&F.setObject(K,w),Z===!0&&se.setState(w,ie,!1),w.transparent===!0&&w.side===vn&&w.forceSinglePass===!1?(w.side=yi,w.needsUpdate=!0,Sn(w,H,K),w.side=Ur,w.needsUpdate=!0,Sn(w,H,K),w.side=vn):Sn(w,H,K)}this.compile=function(w,H,ie=null){ie===null&&(ie=w),F!==null&&F.renderStart(w,H,ie),E=ne.get(ie),E.init(H),S.push(E),ie.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),w!==ie&&w.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Se=this.localClippingEnabled,Z=se.init(this.clippingPlanes,Se),Z===!0&&se.setGlobalState(this.clippingPlanes,H),F!==null&&Ne.render(E.state.shadowsArray,ie,H);let K=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ze=J.material;if(ze)if(Array.isArray(ze))for(let N=0;N<ze.length;N++){let q=ze[N];Je(q,ie,H,J),K.add(q)}else Je(ze,ie,H,J),K.add(ze)}),E=S.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(w,H,ie=null){let K=this.compile(w,H,ie);return new Promise(J=>{function ze(){if(K.forEach(function(N){let fe=Ye.get(N).currentProgram;(fe===void 0||fe.isReady())&&K.delete(N)}),K.size===0){J(w);return}setTimeout(ze,10)}Be.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let dt=null;function Et(w){dt&&dt(w)}function kt(){Vt.stop()}function tn(){Vt.start()}let Vt=new Lg;Vt.setAnimationLoop(Et),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(w){dt=w,Ge.setAnimationLoop(w),w===null?Vt.stop():Vt.start()},Ge.addEventListener("sessionstart",kt),Ge.addEventListener("sessionend",tn),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,H);let ie=Ge.enabled===!0&&Ge.isPresenting===!0,K=C!==null&&(ce===null||ie)&&C.begin(R,ce);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(H),H=Ge.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,H,ce),E=ne.get(w,S.length),E.init(H),E.state.textureUnits=Xe.getTextureUnits(),S.push(E),ue.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Q.setFromArrayCamera(H):B.setFromProjectionMatrix(ue,os,H.reversedDepth),Se=this.localClippingEnabled,Z=se.init(this.clippingPlanes,Se),_=ge.get(w,y.length),_.init(),y.push(_),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let N=R.xr.getDepthSensingMesh();N!==null&&on(N,H,-1/0,R.sortObjects)}on(w,H,0,R.sortObjects),_.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&_.sort(we,it),Me=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Me&&k.addToRenderList(_,w),this.info.autoReset===!0&&this.info.reset(),Z===!0&&se.beginShadows();let J=E.state.shadowsArray;if(Ne.render(J,w,H),Z===!0&&se.endShadows(),(K&&C.hasRenderPass())===!1){let N=_.opaque,q=_.transmissive;if(E.setupLights(),H.isArrayCamera){let fe=H.cameras;if(q.length>0)for(let Le=0,lt=fe.length;Le<lt;Le++){let ft=fe[Le];mi(N,q,w,ft)}Me&&k.render(w);for(let Le=0,lt=fe.length;Le<lt;Le++){let ft=fe[Le];Qn(_,w,ft,ft.viewport)}}else q.length>0&&mi(N,q,w,H),Me&&k.render(w),Qn(_,w,H)}ce!==null&&X===0&&(Xe.updateMultisampleRenderTarget(ce),Xe.updateRenderTargetMipmap(ce)),K&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,H),ke.resetDefaultState(),O=-1,te=null,S.pop(),S.length>0?(E=S[S.length-1],Xe.setTextureUnits(E.state.textureUnits),Z===!0&&se.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?_=y[y.length-1]:_=null,F!==null&&F.renderEnd()};function on(w,H,ie,K){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let N=H.isArrayCamera?Q:B;if(!w.frustumCulled||w.intersectsFrustum(N)){K&&de.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let q=be.update(w),fe=w.material;fe.visible&&_.push(w,q,fe,ie,de.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let N=H.isArrayCamera?Q:B;if(!w.frustumCulled||w.intersectsFrustum(N)){let q=be.update(w),fe=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),de.copy(w.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),de.copy(q.boundingSphere.center)),de.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(fe)){let Le=q.groups;for(let lt=0,ft=Le.length;lt<ft;lt++){let je=Le[lt],Bt=fe[je.materialIndex];Bt&&Bt.visible&&_.push(w,q,Bt,ie,de.z,je,H)}}else fe.visible&&_.push(w,q,fe,ie,de.z,null,H)}}}let ze=w.children;for(let N=0,q=ze.length;N<q;N++)on(ze[N],H,ie,K)}function Qn(w,H,ie,K){let{opaque:J,transmissive:ze,transparent:N}=w;E.setupLightsView(ie),Z===!0&&se.setGlobalState(R.clippingPlanes,ie),K&&ye.viewport(le.copy(K)),J.length>0&&Di(J,H,ie),ze.length>0&&Di(ze,H,ie),N.length>0&&Di(N,H,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function mi(w,H,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let je=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new Cn(1,1,{generateMipmaps:!0,type:je?zn:ui,minFilter:mr,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ze=E.state.transmissionRenderTarget[K.id],N=K.viewport||le;ze.setSize(N.z*R.transmissionResolutionScale,N.w*R.transmissionResolutionScale);let q=R.getRenderTarget(),fe=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(ze),R.getClearColor(oe),Oe=R.getClearAlpha(),Oe<1&&R.setClearColor(16777215,.5),R.clear(),Me&&k.render(ie);let lt=R.toneMapping;R.toneMapping=Ws;let ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),Z===!0&&se.setGlobalState(R.clippingPlanes,K),Di(w,ie,K),Xe.updateMultisampleRenderTarget(ze),Xe.updateRenderTargetMipmap(ze),Be.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Bt=0,an=H.length;Bt<an;Bt++){let nn=H[Bt],{object:sn,geometry:Nn,material:pt,group:Rn}=nn;if(pt.side===vn&&sn.layers.test(K.layers)){let $t=pt.side;pt.side=yi,pt.needsUpdate=!0,gi(sn,ie,K,Nn,pt,Rn),pt.side=$t,pt.needsUpdate=!0,je=!0}}je===!0&&(Xe.updateMultisampleRenderTarget(ze),Xe.updateRenderTargetMipmap(ze))}R.setRenderTarget(q,fe,Le),R.setClearColor(oe,Oe),ft!==void 0&&(K.viewport=ft),R.toneMapping=lt}function Di(w,H,ie){let K=H.isScene===!0?H.overrideMaterial:null;for(let J=0,ze=w.length;J<ze;J++){let N=w[J],{object:q,geometry:fe,group:Le}=N,lt=N.material;lt.allowOverride===!0&&K!==null&&(lt=K),q.layers.test(ie.layers)&&gi(q,H,ie,fe,lt,Le)}}function gi(w,H,ie,K,J,ze){F!==null&&J.isNodeMaterial&&F.setObject(w,J),w.onBeforeRender(R,H,ie,K,J,ze),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(R,H,ie,K,w,ze),J.transparent===!0&&J.side===vn&&J.forceSinglePass===!1?(J.side=yi,J.needsUpdate=!0,R.renderBufferDirect(ie,H,K,J,w,ze),J.side=Ur,J.needsUpdate=!0,R.renderBufferDirect(ie,H,K,J,w,ze),J.side=vn):R.renderBufferDirect(ie,H,K,J,w,ze),w.onAfterRender(R,H,ie,K,J,ze)}function Dn(w){let H=0;for(let ie of w)ie.texture!==null&&H++;return H}function Sn(w,H,ie){H.isScene!==!0&&(H=W);let K=Ye.get(w),J=E.state.lights,ze=E.state.shadowsArray,N=J.state.version,q=z.getParameters(w,J.state,ze,H,ie,E.state.lightProbeGridArray),fe=z.getProgramCacheKey(q),Le=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let lt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=P.get(w.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Lt),Le=new Map,K.programs=Le,K.programVariants=new Map);let ft=Le.get(fe);if(ft!==void 0){if(K.currentProgram===ft&&K.lightsStateVersion===N)return En(w,q),ft}else q.uniforms=z.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,ie,q),w.onBeforeCompile(q,R),ft=z.acquireProgram(q,fe),Le.set(fe,ft),K.uniforms=q.uniforms;let je=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(je.clippingPlanes=se.uniform),En(w,q),K.needsLights=$e(w),K.lightsStateVersion=N,K.needsLights&&(je.ambientLightColor.value=J.state.ambient,je.lightProbe.value=J.state.probe,je.sunLights.value=J.state.sun,je.sunLightShadows.value=J.state.sunShadow,je.directionalLights.value=J.state.directional,je.directionalLightShadows.value=J.state.directionalShadow,je.spotLights.value=J.state.spot,je.spotLightShadows.value=J.state.spotShadow,je.rectAreaLights.value=J.state.rectArea,je.ltc_1.value=J.state.rectAreaLTC1,je.ltc_2.value=J.state.rectAreaLTC2,je.pointLights.value=J.state.point,je.pointLightShadows.value=J.state.pointShadow,je.hemisphereLights.value=J.state.hemi,je.sunShadowMatrix.value=J.state.sunShadowMatrix,je.sunShadowCascade.value=J.state.sunShadowCascade,je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,je.spotLightMatrix.value=J.state.spotLightMatrix,je.spotLightMap.value=J.state.spotLightMap,je.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Dn(E.state.lightProbeGridArray),K.currentProgram=ft,K.uniformsList=null,ft}function Hi(w,H,ie,K,J){let ze=Ye.get(w),N=ze.currentProgram.id+","+K+","+J,q=ze.programVariants.get(N);return q===void 0?(q=Sn(w,H,ie),ze.programVariants.set(N,q)):(ze.currentProgram=q,ze.uniformsList=null,ze.outputColorSpace=K,ze.toneMapping=J),q}function gn(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=va.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function En(w,H){let ie=Ye.get(w);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function Mi(w,H,ie,K,J){H.isScene!==!0&&(H=W),Xe.resetTextureUnits();let ze=H.fog,N=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,q=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Kt.workingColorSpace,fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Le=P.get(K.envMap||N,fe),lt=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ft=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),je=!!ie.morphAttributes.position,Bt=!!ie.morphAttributes.normal,an=!!ie.morphAttributes.color,nn=Ws;K.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(nn=R.toneMapping);let sn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Nn=sn!==void 0?sn.length:0,pt=Ye.get(K),Rn=E.state.lights;if(Z===!0&&(Se===!0||w!==te)){let nt=w===te&&K.id===O;se.setState(K,w,nt)}let $t=!1,ys=!1;K.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Rn.state.version||J.isBatchedMesh&&pt.batching===!1||!J.isBatchedMesh&&pt.batching===!0||J.isBatchedMesh&&pt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&pt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&pt.instancing===!1||!J.isInstancedMesh&&pt.instancing===!0||J.isSkinnedMesh&&pt.skinning===!1||!J.isSkinnedMesh&&pt.skinning===!0||J.isInstancedMesh&&pt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&pt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&pt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&pt.instancingMorph===!1&&J.morphTexture!==null||pt.envMap!==Le||K.fog===!0&&pt.fog!==ze||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==se.numPlanes||pt.numIntersection!==se.numIntersection)||pt.vertexAlphas!==lt||pt.vertexTangents!==ft||pt.morphTargets!==je||pt.morphNormals!==Bt||pt.morphColors!==an||pt.morphTargetsCount!==Nn||pt.numLightProbeGrids!==Dn(E.state.lightProbeGridArray)?$t=!0:(pt.outputColorSpace!==q||pt.toneMapping!==nn)&&(ys=!0):($t=!0,pt.__version=K.version);let kn=pt.currentProgram;($t===!0||ys===!0)&&(kn=ys===!0?Hi(K,H,J,q,nn):Sn(K,H,J),F&&K.isNodeMaterial&&F.onUpdateProgram(K,kn,pt));let ii=!1,zi=!1,li=!1,Ut=kn.getUniforms(),ln=pt.uniforms;if(ye.useProgram(kn.program)&&(ii=!0,zi=!0,li=!0),K.id!==O&&(O=K.id,zi=!0),ii||te!==w){ye.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ut.setValue(U,"projectionMatrix",w.projectionMatrix),Ut.setValue(U,"viewMatrix",w.matrixWorldInverse);let Wt=Ut.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,_e.setFromMatrixPosition(w.matrixWorld)),Qe.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,zi=!0,li=!0)}if(pt.needsLights&&(Rn.state.sunShadowMap.length>0&&Ut.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,Xe),Rn.state.directionalShadowMap.length>0&&Ut.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,Xe),Rn.state.spotShadowMap.length>0&&Ut.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,Xe),Rn.state.pointShadowMap.length>0&&Ut.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,Xe)),J.isSkinnedMesh){Ut.setOptional(U,J,"bindMatrix"),Ut.setOptional(U,J,"bindMatrixInverse");let nt=J.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),Ut.setValue(U,"boneTexture",nt.boneTexture,Xe))}J.isBatchedMesh&&(Ut.setOptional(U,J,"batchingTexture"),Ut.setValue(U,"batchingTexture",J._matricesTexture,Xe),Ut.setOptional(U,J,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",J._indirectTexture,Xe),Ut.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",J._colorsTexture,Xe));let He=ie.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0)&&me.update(J,ie,kn),(zi||pt.receiveShadow!==J.receiveShadow)&&(pt.receiveShadow=J.receiveShadow,Ut.setValue(U,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Pb()),zi){if(Ut.setValue(U,"toneMappingExposure",R.toneMappingExposure),pt.needsLights&&j(ln,li),ze&&K.fog===!0&&ae.refreshFogUniforms(ln,ze),ae.refreshMaterialUniforms(ln,K,L,Ae,E.state.transmissionRenderTarget[w.id]),pt.needsLights&&pt.numLightProbeGrids>0){let nt=M,Wt=0;for(let Mn of E.state.lightProbeGridArray)Mn.texture!==null&&(nt.textures[Wt]=Mn.texture,nt.min[Wt]=Mn.boundingBox.min,nt.max[Wt]=Mn.boundingBox.max,nt.resolution[Wt]=Mn.resolution,Wt++);for(let Mn in nt)nt[Mn].length=Wt;ln.probesSH.value=nt.textures,ln.probesMin.value=nt.min,ln.probesMax.value=nt.max,ln.probesResolution.value=nt.resolution}va.upload(U,gn(pt),ln,Xe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(va.upload(U,gn(pt),ln,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(U,"center",J.center),Ut.setValue(U,"modelViewMatrix",J.modelViewMatrix),Ut.setValue(U,"normalMatrix",J.normalMatrix),Ut.setValue(U,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let nt=K.uniformsGroups;for(let Wt=0,Mn=nt.length;Wt<Mn;Wt++){let bi=nt[Wt];ot.update(bi,kn),ot.bind(bi,kn)}}return kn}function j(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function $e(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(w,H,ie){let K=Ye.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ye.get(w.texture).__webglTexture=H,Ye.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let ie=Ye.get(w);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,ie=0){ce=w,$=H,X=ie;let K=null,J=!1,ze=!1;if(w){let q=Ye.get(w);if(q.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(U.FRAMEBUFFER,q.__webglFramebuffer),le.copy(w.viewport),Ce.copy(w.scissor),Ve=w.scissorTest,ye.viewport(le),ye.scissor(Ce),ye.setScissorTest(Ve),O=-1;return}else if(q.__webglFramebuffer===void 0)Xe.setupRenderTarget(w);else if(q.__hasExternalTextures)Xe.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let lt=w.depthTexture;if(q.__boundDepthTexture!==lt){if(lt!==null&&Ye.has(lt)&&(w.width!==lt.image.width||w.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(w)}}let fe=w.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(ze=!0);let Le=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[H])?K=Le[H][ie]:K=Le[H],J=!0):w.samples>0&&Xe.useMultisampledRTT(w)===!1?K=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?K=Le[ie]:K=Le,le.copy(w.viewport),Ce.copy(w.scissor),Ve=w.scissorTest}else le.copy(Ue).multiplyScalar(L).floor(),Ce.copy(st).multiplyScalar(L).floor(),Ve=We;if(ie!==0&&(K=V),ye.bindFramebuffer(U.FRAMEBUFFER,K)&&ye.drawBuffers(w,K),ye.viewport(le),ye.scissor(Ce),ye.setScissorTest(Ve),J){let q=Ye.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,q.__webglTexture,ie)}else if(ze){let q=H;for(let fe=0;fe<w.textures.length;fe++){let Le=Ye.get(w.textures[fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+fe,Le.__webglTexture,ie,q)}}else if(w!==null&&ie!==0){let q=Ye.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,q.__webglTexture,ie)}O=-1};function at(w){let H=Ye.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=Qe.textureFormatReadable(w.format),H.__typeReadable=Qe.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,ie,K,J,ze,N,q=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&N!==void 0&&(fe=fe[N],Array.isArray(fe)&&(fe=fe[0])),fe){ye.bindFramebuffer(U.FRAMEBUFFER,fe);try{let Le=w.textures[q],lt=Le.format,ft=Le.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+q);let je=at(Le);if(je.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-K&&ie>=0&&ie<=w.height-J&&U.readPixels(H,ie,K,J,Pe.convert(lt),Pe.convert(ft),ze)}finally{let Le=ce!==null?Ye.get(ce).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,H,ie,K,J,ze,N,q=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&N!==void 0&&(fe=fe[N],Array.isArray(fe)&&(fe=fe[0])),fe)if(H>=0&&H<=w.width-K&&ie>=0&&ie<=w.height-J){ye.bindFramebuffer(U.FRAMEBUFFER,fe);let Le=w.textures[q],lt=Le.format,ft=Le.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+q);let je=at(Le);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,ze.byteLength,U.STREAM_READ),U.readPixels(H,ie,K,J,Pe.convert(lt),Pe.convert(ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let an=ce!==null?Ye.get(ce).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,an);let nn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await tg(U,nn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ze),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Bt),U.deleteSync(nn),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,ie=0){let K=Math.pow(2,-ie),J=Math.floor(w.image.width*K),ze=Math.floor(w.image.height*K),N=H!==null?H.x:0,q=H!==null?H.y:0;Xe.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,ie,0,0,N,q,J,ze),ye.unbindTexture()},this.copyTextureToTexture=function(w,H,ie=null,K=null,J=0,ze=0){let N,q,fe,Le,lt,ft,je,Bt,an,nn=w.isCompressedTexture?w.mipmaps[ze]:w.image;if(ie!==null)N=ie.max.x-ie.min.x,q=ie.max.y-ie.min.y,fe=ie.isBox3?ie.max.z-ie.min.z:1,Le=ie.min.x,lt=ie.min.y,ft=ie.isBox3?ie.min.z:0;else{let Ut=Math.pow(2,-J);N=Math.floor(nn.width*Ut),q=Math.floor(nn.height*Ut),w.isDataArrayTexture?fe=nn.depth:w.isData3DTexture?fe=Math.floor(nn.depth*Ut):fe=1,Le=0,lt=0,ft=0}K!==null?(je=K.x,Bt=K.y,an=K.z):(je=0,Bt=0,an=0);let sn=Pe.convert(H.format),Nn=Pe.convert(H.type),pt;H.isData3DTexture?(Xe.setTexture3D(H,0),pt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),pt=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),pt=U.TEXTURE_2D),ye.activeTexture(U.TEXTURE0),ye.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Rn=ye.getParameter(U.UNPACK_ROW_LENGTH),$t=ye.getParameter(U.UNPACK_IMAGE_HEIGHT),ys=ye.getParameter(U.UNPACK_SKIP_PIXELS),kn=ye.getParameter(U.UNPACK_SKIP_ROWS),ii=ye.getParameter(U.UNPACK_SKIP_IMAGES);ye.pixelStorei(U.UNPACK_ROW_LENGTH,nn.width),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nn.height),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),ye.pixelStorei(U.UNPACK_SKIP_ROWS,lt),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let zi=w.isDataArrayTexture||w.isData3DTexture,li=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Ut=Ye.get(w),ln=Ye.get(H),He=Ye.get(Ut.__renderTarget),nt=Ye.get(ln.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,He.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let Wt=0;Wt<fe;Wt++)zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,J,ft+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(H).__webglTexture,ze,an+Wt)),U.blitFramebuffer(Le,lt,Le+N,lt+q,je,Bt,je+N,Bt+q,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Ye.has(w)){let Ut=Ye.get(w),ln=Ye.get(H);ye.bindFramebuffer(U.READ_FRAMEBUFFER,D),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let He=0;He<fe;He++)zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,J,ft+He):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,J),li?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,ze,an+He):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,ze),J!==0?U.blitFramebuffer(Le,lt,Le+N,lt+q,je,Bt,je+N,Bt+q,U.COLOR_BUFFER_BIT,U.NEAREST):li?U.copyTexSubImage3D(pt,ze,je,Bt,an+He,Le,lt,N,q):U.copyTexSubImage2D(pt,ze,je,Bt,Le,lt,N,q);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else li?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(pt,ze,je,Bt,an,N,q,fe,sn,Nn,nn.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,ze,je,Bt,an,N,q,fe,sn,nn.data):U.texSubImage3D(pt,ze,je,Bt,an,N,q,fe,sn,Nn,nn):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ze,je,Bt,N,q,sn,Nn,nn.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ze,je,Bt,nn.width,nn.height,sn,nn.data):U.texSubImage2D(U.TEXTURE_2D,ze,je,Bt,N,q,sn,Nn,nn);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,ys),ye.pixelStorei(U.UNPACK_SKIP_ROWS,kn),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,ii),ze===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(pt),ye.unbindTexture()},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&Xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xe.setTextureCube(w,0):w.isData3DTexture?Xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xe.setTexture2DArray(w,0):Xe.setTexture2D(w,0),ye.unbindTexture()},this.resetState=function(){$=0,X=0,ce=null,ye.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};var $s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ib=new fo(-1,1,1,-1,0,1),v0=class extends xn{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},Lb=new v0,Zs=class{constructor(e){this._mesh=new Ee(Lb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ib)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wu=class extends Bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vi.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ac=class extends Bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qu=class extends Bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Xu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new xe);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wu($s),this.copyPass.material.blending=hi,this.timer=new zl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ac!==void 0&&(o instanceof ac?i=!0:o instanceof qu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yu=class extends Bi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var lc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new xe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Dt},cameraProjectionMatrixInverse:{value:new Dt},cameraWorldMatrix:{value:new Dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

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
		}`},cc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},$u={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Vg(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=Db(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Hs(s,e,e);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}function Db(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var hc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new xe},cameraProjectionMatrixInverse:{value:new Dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function _0(n,e,t){let i=Nb(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Nb(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new A(Math.cos(r),Math.sin(r),o))}return i}var Zu=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,v=t-d,m,g;p>v?(m=1,g=0):(m=0,g=1);let x=p-m+h,b=v-g+h,M=p-1+2*h,_=v-1+2*h,E=l&255,y=c&255,S=this.perm[E+this.perm[y]]%12,C=this.perm[E+m+this.perm[y+g]]%12,R=this.perm[E+1+this.perm[y+1]]%12,I=.5-p*p-v*v;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[S],p,v));let F=.5-x*x-b*b;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[C],x,b));let V=.5-M*M-_*_;return V<0?r=0:(V*=V,r=V*V*this._dot(this.grad3[R],M,_)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(i+c),d=1/6,p=(h+u+f)*d,v=h-p,m=u-p,g=f-p,x=e-v,b=t-m,M=i-g,_,E,y,S,C,R;x>=b?b>=M?(_=1,E=0,y=0,S=1,C=1,R=0):x>=M?(_=1,E=0,y=0,S=1,C=0,R=1):(_=0,E=0,y=1,S=1,C=0,R=1):b<M?(_=0,E=0,y=1,S=0,C=1,R=1):x<M?(_=0,E=1,y=0,S=0,C=1,R=1):(_=0,E=1,y=0,S=1,C=1,R=0);let I=x-_+d,F=b-E+d,V=M-y+d,D=x-S+2*d,G=b-C+2*d,$=M-R+2*d,X=x-1+3*d,ce=b-1+3*d,O=M-1+3*d,te=h&255,le=u&255,Ce=f&255,Ve=this.perm[te+this.perm[le+this.perm[Ce]]]%12,oe=this.perm[te+_+this.perm[le+E+this.perm[Ce+y]]]%12,Oe=this.perm[te+S+this.perm[le+C+this.perm[Ce+R]]]%12,ee=this.perm[te+1+this.perm[le+1+this.perm[Ce+1]]]%12,Ae=.6-x*x-b*b-M*M;Ae<0?s=0:(Ae*=Ae,s=Ae*Ae*this._dot3(this.grad3[Ve],x,b,M));let L=.6-I*I-F*F-V*V;L<0?r=0:(L*=L,r=L*L*this._dot3(this.grad3[oe],I,F,V));let we=.6-D*D-G*G-$*$;we<0?o=0:(we*=we,o=we*we*this._dot3(this.grad3[Oe],D,G,$));let it=.6-X*X-ce*ce-O*O;return it<0?a=0:(it*=it,a=it*it*this._dot3(this.grad3[ee],X,ce,O)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,v=(e+t+i+s)*l,m=Math.floor(e+v),g=Math.floor(t+v),x=Math.floor(i+v),b=Math.floor(s+v),M=(m+g+x+b)*c,_=m-M,E=g-M,y=x-M,S=b-M,C=e-_,R=t-E,I=i-y,F=s-S,V=C>R?32:0,D=C>I?16:0,G=R>I?8:0,$=C>F?4:0,X=R>F?2:0,ce=I>F?1:0,O=V+D+G+$+X+ce,te=o[O][0]>=3?1:0,le=o[O][1]>=3?1:0,Ce=o[O][2]>=3?1:0,Ve=o[O][3]>=3?1:0,oe=o[O][0]>=2?1:0,Oe=o[O][1]>=2?1:0,ee=o[O][2]>=2?1:0,Ae=o[O][3]>=2?1:0,L=o[O][0]>=1?1:0,we=o[O][1]>=1?1:0,it=o[O][2]>=1?1:0,Ue=o[O][3]>=1?1:0,st=C-te+c,We=R-le+c,B=I-Ce+c,Q=F-Ve+c,Z=C-oe+2*c,Se=R-Oe+2*c,ue=I-ee+2*c,_e=F-Ae+2*c,de=C-L+3*c,W=R-we+3*c,Me=I-it+3*c,Fe=F-Ue+3*c,U=C-1+4*c,ht=R-1+4*c,Be=I-1+4*c,Qe=F-1+4*c,ye=m&255,rt=g&255,Ye=x&255,Xe=b&255,P=a[ye+a[rt+a[Ye+a[Xe]]]]%32,T=a[ye+te+a[rt+le+a[Ye+Ce+a[Xe+Ve]]]]%32,Y=a[ye+oe+a[rt+Oe+a[Ye+ee+a[Xe+Ae]]]]%32,be=a[ye+L+a[rt+we+a[Ye+it+a[Xe+Ue]]]]%32,z=a[ye+1+a[rt+1+a[Ye+1+a[Xe+1]]]]%32,ae=.6-C*C-R*R-I*I-F*F;ae<0?h=0:(ae*=ae,h=ae*ae*this._dot4(r[P],C,R,I,F));let ge=.6-st*st-We*We-B*B-Q*Q;ge<0?u=0:(ge*=ge,u=ge*ge*this._dot4(r[T],st,We,B,Q));let ne=.6-Z*Z-Se*Se-ue*ue-_e*_e;ne<0?f=0:(ne*=ne,f=ne*ne*this._dot4(r[Y],Z,Se,ue,_e));let se=.6-de*de-W*W-Me*Me-Fe*Fe;se<0?d=0:(se*=se,d=se*se*this._dot4(r[be],de,W,Me,Fe));let Ne=.6-U*U-ht*ht-Be*Be-Qe*Qe;return Ne<0?p=0:(Ne*=Ne,p=Ne*Ne*this._dot4(r[z],U,ht,Be,Qe)),27*(h+u+f+d+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var _o=class n extends Bi{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Vg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Cn(this.width,this.height,{type:zn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new un({defines:Object.assign({},lc.defines),uniforms:vi.clone(lc.uniforms),vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,blending:hi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Nl,this.normalMaterial.blending=hi,this.pdMaterial=new un({defines:Object.assign({},hc.defines),uniforms:vi.clone(hc.uniforms),vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new un({defines:Object.assign({},cc.defines),uniforms:vi.clone(cc.uniforms),vertexShader:cc.vertexShader,fragmentShader:cc.fragmentShader,blending:hi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new un({uniforms:vi.clone($s.uniforms),vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Vl,blendDst:go,blendEquation:us,blendSrcAlpha:Gl,blendDstAlpha:go,blendEquationAlpha:us}),this.blendMaterial=new un({uniforms:vi.clone($u.uniforms),vertexShader:$u.vertexShader,fragmentShader:$u.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Jh,blendSrc:Vl,blendDst:go,blendEquation:us,blendSrcAlpha:Gl,blendDstAlpha:go,blendEquationAlpha:us}),this._fsQuad=new Zs(null),this._originalClearColor=new ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Ts;s.format=As,s.type=gr,this.normalRenderTarget=new Cn(this.width,this.height,{minFilter:Zn,magFilter:Zn,type:zn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Zu,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Hs(s,e,e,qi,ui);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}};_o.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Wg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ba=class n extends Bi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Cn(r,o,{type:zn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Cn(r,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Wg;this.highPassUniforms=vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vi.clone($s.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,premultipliedAlpha:!0,blending:Ai,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new Zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new un({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ba.BlurDirectionX=new xe(1,0);ba.BlurDirectionY=new xe(0,1);var uc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ju=class extends Bi{constructor(){super(),this.isOutputPass=!0,this.uniforms=vi.clone(uc.uniforms),this.material=new ha({name:uc.name,uniforms:this.uniforms,vertexShader:uc.vertexShader,fragmentShader:uc.fragmentShader}),this._fsQuad=new Zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===cn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$l&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ku=class extends ro{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new zs;e.deleteAttribute("uv");let t=new bt({side:yi}),i=new bt,s=new uo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ee(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new lo(e,i,6),a=new ei;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ee(e,Sa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ee(e,Sa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ee(e,Sa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ee(e,Sa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ee(e,Sa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ee(e,Sa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sa(n){return new Ul({color:0,emissive:16777215,emissiveIntensity:n})}function Ub(){let n=navigator.userAgent||"";return/iPhone|iPad|iPod/.test(n)||/Macintosh/.test(n)&&navigator.maxTouchPoints>1?"ios":/Android/i.test(n)?"android":"desktop"}var dc=null;function Ob(){if(dc!==null)return dc;try{let n=document.createElement("canvas"),e=n.getContext("webgl2")||n.getContext("webgl"),t=e&&e.getExtension("WEBGL_debug_renderer_info");dc=e?String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)):"",e?.getExtension("WEBGL_lose_context")?.loseContext()}catch{dc=""}return dc}function Fb(n=Ob()){let e=n.toLowerCase(),t=e.match(/adreno[^0-9]*(\d{3})/);return t?+t[1]>=730?"strong":+t[1]>=640?"unknown":"weak":/immortalis|xclipse|mali-g7[1-9]\d|mali-g6[2-9]\d|mali-g9\d\d/.test(e)?"strong":/mali-g(5\d|6\d|7[0-8])\b|mali-t|powervr|sgx/.test(e)?"weak":"unknown"}function M0(){let n=Ub(),e=!!navigator.connection?.saveData;if(n==="ios")return{platform:n,tier:e?"low":"mid",maxDpr:e?1.5:2,samples:4,cap30ok:!0};if(n==="android"){let t=Fb();return e||t==="weak"?{platform:n,gpu:t,tier:"low",maxDpr:1.5,samples:2,cap30ok:!0}:{platform:n,gpu:t,tier:"mid",maxDpr:t==="strong"?1.75:1.5,samples:4,cap30ok:!0}}return{platform:n,tier:null,maxDpr:null,samples:null,cap30ok:!1}}var qg=15722198;function Xg(){let n=new URLSearchParams(location.search).get("q");if(n==="high"||n==="mid"||n==="low")return n;let e=M0();if(e.tier)return e.tier;let t=matchMedia("(pointer: coarse)").matches,i=Math.min(screen.width,screen.height)<760;return t||i?"mid":"high"}function Yg(n,{tier:e="high"}={}){let t=new zu({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),i=M0(),s=i.maxDpr??(e==="high"?2:e==="mid"?1.75:1.25);t.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),t.shadowMap.enabled=!0,t.shadowMap.type=mo,t.toneMapping=xo,t.toneMappingExposure=.96,t.localClippingEnabled=!0;let r=new ro;r.background=new ut(qg),r.fog=new ml(qg,60,120);let o=new _a(t);r.environment=o.fromScene(new Ku,.04).texture,r.environmentIntensity=.22,o.dispose();let a=new pe;r.add(a);let l=new Bl(14674175,15390390,1.25);a.add(l);let c=new po(16771535,3);c.position.set(-3.4,7,4.6),c.castShadow=!0;let h=e==="high"?4096:2048;c.shadow.mapSize.set(h,h);let u=c.shadow.camera;u.left=-7.5,u.right=7.5,u.top=7.5,u.bottom=-7.5,u.near=.5,u.far=26,c.shadow.bias=-35e-5,c.shadow.normalBias=.018,c.shadow.radius=e==="high"?5:3,a.add(c,c.target);let f=new po(15134719,2.2);f.position.set(4.5,4.2,-6.5),a.add(f,f.target);let d=new po(16771012,.5);d.position.set(.5,-2,3),a.add(d,d.target);let p=[0,1,2].map(()=>{let G=new uo(16777215,0,2.6,2);return r.add(G),G});function v(G=[]){p.forEach(($,X)=>{let ce=G[X];if(!ce){$.intensity=0;return}$.position.copy(ce.pos),$.color.set(ce.color),$.intensity=ce.intensity,$.distance=ce.distance??2.6})}let m=new Ee(new Nt(600,600),new Dl({color:5981744,opacity:.3}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,m.renderOrder=-1,r.add(m);let g=new Ti(30,1,.1,200),x=new xe;t.getDrawingBufferSize(x);let b=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),M=new Cn(x.x,x.y,{type:b?zn:ui,samples:i.samples??(e==="low"?0:4)}),_=new Xu(t,M);_.addPass(new Yu(r,g));let E=null;if(e==="high"){E=new _o(r,g,x.x,x.y),E.blendIntensity=.9,E.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:1.2,distanceFallOff:1,scale:1,samples:16}),E.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});let G=E._overrideVisibility.bind(E);E._overrideVisibility=function(){G(),this.scene.traverse(X=>{if(!X.visible)return;let ce=X.material;(X.isSprite||X.userData.noAO||ce&&ce.transparent&&!ce.isShadowMaterial)&&(X.visible=!1,this._visibilityCache.push(X))})},_.addPass(E);let $=new URLSearchParams(location.search).get("ao");$&&(E.output=_o.OUTPUT[$]??_o.OUTPUT.AO)}let y=new ba(new xe(x.x,x.y),.6,.5,2);_.addPass(y),_.addPass(new Ju),new URLSearchParams(location.search).get("lights")==="key"&&(l.intensity=0,f.intensity=0,d.intensity=0,r.environmentIntensity=0);function C(G,$){t.setSize(G,$,!1),_.setPixelRatio(t.getPixelRatio()),_.setSize(G,$),g.aspect=G/$}function R(G){t.setPixelRatio(G)}function I(){E&&(E.enabled=!1)}function F(G){a.position.set(G.x,0,G.z),c.target.position.set(0,0,0),f.target.position.set(0,.6,0),d.target.position.set(0,.6,0),a.updateMatrixWorld(!0)}function V(){_.render()}function D(G,$){r.fog.near=G,r.fog.far=$}return{renderer:t,scene:r,camera:g,composer:_,gtao:E,bloom:y,key:c,rim:f,hemi:l,floor:m,setSize:C,setPixelRatio:R,dropAO:I,maxDpr:s,follow:F,render:V,setAccents:v,setFog:D,tier:e,profile:i}}var At={cream:16051681,paper:16513266,card:15327181,sand:14272941,ink:2367774,charcoal:3816256,slate:6053734,grey:10130830,mist:13223100,yellow:16702251,gold:15906844,blue:3108840,sky:9418495,red:14436922,wood:12158810},b0=new Map;function S0(n,e){return b0.has(n)||b0.set(n,e()),b0.get(n)}function De(n,e={}){let t=`p${n}_${e.rough??""}_${e.coat??""}`;return e.unique?new jt({color:n,roughness:e.rough??.34,metalness:0,clearcoat:e.coat??.6,clearcoatRoughness:.2}):S0(t,()=>new jt({color:n,roughness:e.rough??.34,metalness:0,clearcoat:e.coat??.6,clearcoatRoughness:.2}))}function mn(n,e={}){return e.unique?new bt({color:n,roughness:e.rough??.8,metalness:0}):S0(`m${n}_${e.rough??""}`,()=>new bt({color:n,roughness:e.rough??.8,metalness:0}))}function oi(n=13159635,e={}){return S0(`mt${n}_${e.rough??""}`,()=>new bt({color:n,roughness:e.rough??.3,metalness:1}))}function fc(n,e=4.5){return new bt({color:0,emissive:n,emissiveIntensity:e,roughness:1})}function en(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new yn(i);return s.colorSpace=rn,s.anisotropy=8,s.generateMipmaps=!0,s}var Qu=null;function E0(){return Qu||(Qu=en(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),Qu)}function di(n,e=.5,t=0){let i=new Es(new ls({map:E0(),color:n,transparent:!0,opacity:t,depthWrite:!1,blending:Ai,fog:!1}));return i.scale.setScalar(e),i.renderOrder=10,i.userData.glowFx=!0,i}var ed=1.65,An=.16,ju=null,T0=null;function Bb(){if(ju)return ju;let n=[],e=ed,t=An,i=.045;n.push(new xe(0,t)),n.push(new xe(e-i*1.6,t));for(let r=0;r<=8;r++){let o=r/8*(Math.PI/2);n.push(new xe(e-i+Math.sin(o)*i,t-i+Math.cos(o)*i))}let s=.028;for(let r=0;r<=6;r++){let o=r/6*(Math.PI/2);n.push(new xe(e-s+s*Math.cos(o),s-s*Math.sin(o)))}return n.push(new xe(0,0)),ju=new Oi(n.reverse(),160),ju}function kb(n=1){return en(1024,1024,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle="rgba(30,27,24,0.92)",e.lineCap="round",e.lineJoin="round";let i=n*9301,s=()=>(i=(i*9301+49297)%233280,i/233280);for(let r=0;r<2;r++){e.lineWidth=r?6:8,e.beginPath();let o=s()*Math.PI*2,a=Math.PI*2*(1.04+.03*r),l=220,c=s()*6,h=s()*6;for(let u=0;u<=l;u++){let f=o+u/l*a,d=470+6*Math.sin(f*2+c)+3*Math.sin(f*5+h)-r*5+u/l*4,p=t/2+Math.cos(f)*d,v=t/2+Math.sin(f)*d;u===0?e.moveTo(p,v):e.lineTo(p,v)}e.stroke()}})}function Gn(n={}){let e=new pe,t=new bt({color:n.color??15919836,roughness:.78,metalness:0}),i=new Ee(Bb(),t);i.castShadow=!0,i.receiveShadow=!0,e.add(i),T0||(T0=kb(3));let s=new Ee(new fn(ed*.985,96),new Pn({map:T0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return s.rotation.x=-Math.PI/2,s.position.y=An+.0015,s.renderOrder=1,s.userData.noAO=!0,s.userData.decal=!0,e.add(s),e.userData.top=An,e}var td=.42,Hb=ed*2,zb=2.7;function w0(n,e){return e>n*1.05}function $g(n,e){if(!w0(n,e)||n>=600)return{shrink:1,up:0};let t=e/n,i=o=>Math.min(1,Math.max(0,o)),s=i((2.05-t)/.35),r=i((1.7-t)/.3);return{shrink:(1-.14*s)*(1-.14*r),up:.04*s+.03*r}}function Zg(n,e,t){let i=w0(e,t),s=2*Math.tan(Qf.degToRad(n.fov/2)),r=$g(e,t).shrink,o=i?[.84*r,.4*r]:[.37,.58];return Math.max(Hb/(o[0]*s*(e/t)),zb/(o[1]*s))}function Jg(n,e,t,i={}){if(i.none){n.clearViewOffset();return}w0(e,t)?n.setViewOffset(e,t,0,t*(.14+$g(e,t).up),e,t):n.setViewOffset(e,t,-e*.155,-t*.02,e,t)}var Gb=new A;function Kg(n,e,t,i,s=td){n.position.set(e.x+Math.sin(i)*Math.cos(s)*t,e.y+Math.sin(s)*t,e.z+Math.cos(i)*Math.cos(s)*t),n.lookAt(Gb.copy(e))}var Qg=11,jg=()=>(Qg=Qg*16807%2147483647)/2147483647;function A0(n,e,t){let i=[(n[0]+e[0])/2+t[0],(n[1]+e[1])/2+t[1]],s=[];for(let O=0;O<=60;O++){let te=O/60,le=1-te;s.push([le*le*n[0]+2*le*te*i[0]+te*te*e[0],le*le*n[1]+2*le*te*i[1]+te*te*e[1]])}let r=.5,o=Math.min(...s.map(O=>O[0]))-r,a=Math.max(...s.map(O=>O[0]))+r,l=Math.min(...s.map(O=>O[1]))-r,c=Math.max(...s.map(O=>O[1]))+r,h=a-o,u=c-l,f=150,d=Math.min(2048,Math.ceil(h*f)),p=Math.min(2048,Math.ceil(u*f)),v=d/h,m=p/u,g=document.createElement("canvas");g.width=d,g.height=p;let x=g.getContext("2d");x.strokeStyle="rgba(28,25,22,0.95)",x.lineCap="round",x.lineJoin="round";let b=O=>[(O[0]-o)*v,(O[1]-l)*m],M=jg()*6,_=jg()*6;x.lineWidth=7,x.beginPath(),s.forEach((O,te)=>{let le=te/60,Ce=[-(s[Math.min(60,te+1)][1]-s[Math.max(0,te-1)][1]),s[Math.min(60,te+1)][0]-s[Math.max(0,te-1)][0]],Ve=Math.hypot(Ce[0],Ce[1])||1,oe=.025*Math.sin(le*7+M)+.015*Math.sin(le*17+_),Oe=b([O[0]+Ce[0]/Ve*oe,O[1]+Ce[1]/Ve*oe]);te===0?x.moveTo(Oe[0],Oe[1]):x.lineTo(Oe[0],Oe[1])}),x.stroke();let E=s[60],y=s[56],S=E[0]-y[0],C=E[1]-y[1],R=Math.hypot(S,C),I=S/R,F=C/R,V=.32,D=[E[0]-I*V-F*V*.62,E[1]-F*V+I*V*.62],G=[E[0]-I*V+F*V*.62,E[1]-F*V-I*V*.62];x.lineWidth=7.5,x.beginPath();let $=b(D);x.moveTo($[0],$[1]),$=b(E),x.lineTo($[0],$[1]),$=b(G),x.lineTo($[0],$[1]),x.stroke();let X=new yn(g);X.colorSpace=rn,X.anisotropy=8;let ce=new Ee(new Nt(h,u),new Pn({map:X,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return ce.rotation.x=-Math.PI/2,ce.position.set(o+h/2,.003,l+u/2),ce.renderOrder=1,ce.userData.noAO=!0,ce}var e1="https://www.linkedin.com/in/ali-alzahrani-one",pc="",Ci=[{id:"first-prompt",scene:"start",glyph:"spark",title:"My first AI prompt",year:"2022",tag:"My first AI prompt \xB7 2022",hero:["I direct machines.","Here's what we've built."],text:["In 2022 I typed my first AI prompt."],quiet:"24,000+ prompts later, AI is what I live for.",alt:"A toy laptop wakes up, types a prompt by itself and sends a small yellow spark into the air, where it becomes a field of sparks."},{id:"rfq-master",scene:"rfq",title:"RFQ Master",year:"2023 to now",tag:"Project 01 \xB7 2023 to now",text:["My live procurement platform connecting factories with industrial suppliers: best-match supplier ranking, spreadsheet import, approvals and savings reports."],quiet:"AI coding agents build, test and release it under my direction, and it runs on Azure.",cta:{label:"Visit rfqmaster.com",href:"https://rfqmaster.com"},alt:"The yellow RFQ Master stair logo picks up a spreadsheet and throws it into a glowing portal; three supplier factories rise and send quotes; the best one gets a tick and savings bars grow."},{id:"vallourec-agents",scene:"vallourec",title:"Vallourec AI agents",year:"2026",tag:"Project 02 \xB7 2026",text:["AI helpers I built that colleagues use at work: an IT support agent in Microsoft Teams and an IT inventory agent that registers, updates and removes assets by chat, both in Copilot Studio."],quiet:"Plus a purchasing data helper on Microsoft Fabric that answers delivery questions.",alt:"Three glowing chat-bubble agents at work: one revives a broken laptop, one tags a new laptop and sends an old monitor to the bin, one marks a late delivery on a calendar."},{id:"investment-team",scene:"invest",title:"Investment research team",year:"2026",tag:"Project 03 \xB7 2026",text:["A team of AI agents I designed for my own investment research. Specialists follow the news, market direction, seasonal effects and trends, and a lead agent combines their views into one direction."],quiet:"Now starting a paper-trading test.",alt:"Four agent bubbles around a round table send their cards to a lead agent, which turns them into one card with one arrow and files it in a notebook marked Paper trading."},{id:"nourish",scene:"nourish",title:"Nourish",year:"2026",tag:"Project 04 \xB7 2026",text:["An Android app I built that estimates the calories in a meal from a photo and tracks your day, in Arabic and English."],quiet:"It runs on OpenAI vision models, with model choice and a spending cap built in.",alt:"A phone hops to a breakfast plate, scans it, and calorie tags float up from the food into the phone, filling a ring."},{id:"image-generation",scene:"imagegen",title:"Local image generation",year:"2026",tag:"Project 05 \xB7 2026",text:["I run AI image models on my own RTX 5090 through ComfyUI workflows: private, fast and with no cloud service needed."],alt:"A big graphics card spins up its fans, a prompt runs through a chain of workflow boxes, and a picture clears from noise step by step, then flies onto a small gallery wall."},{id:"pixel-zone",scene:"pixelzone",title:"Pixel Zone",year:"2026",tag:"Project 06 \xB7 2026",text:["My AI Arabic newsroom. Every 10 minutes it gathers news from the web and writes each story with OpenAI into a 4K vertical card."],quiet:"An editor reviews every card, and the system learns from what gets skipped.",alt:"An alarm clock rings, news sheets fly into a little newsroom machine, and it prints tall story cards; a blue pencil ticks one, which flies away as a paper plane, and shakes its head at another, which hops back into the machine so it can learn."},{id:"digital-twin",scene:"twin",title:"Alexron, my digital twin",year:"2026",tag:"Project 07 \xB7 2026",text:["A working personal AI system on my own Linux workstation with an RTX 5090. I talk to it, it remembers, and it runs Llama and Qwen locally, routing work between them, ChatGPT and Claude."],quiet:"I designed it in a 50-page spec with 51 acceptance tests.",alt:"A person and a see-through blue digital twin mirror each other across a glass pane and touch palms with a glow."},{id:"ai-films",scene:"films",title:"AI films",year:"2026",tag:"Project 08 \xB7 2026",text:["I direct cinematic short films made entirely with AI tools such as Higgsfield, Kling, Seedance and ElevenLabs, from the idea to the final cut."],cta:{label:"Watch on YouTube",href:"https://www.youtube.com/playlist?list=PLBSVL6v3qAuc"},alt:"A clapperboard hops off a director's chair and claps, red curtains open, a film projector throws its beam, and on screen sand rises from a dune and becomes stars."},{id:"together",scene:"next",glyph:"empty",title:"Next: what we build together",year:"",tag:"Next",text:[],end:!0,alt:"An empty pedestal with a hand-drawn circle and one small yellow spark waiting."}],es=[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2],[5,2],[6,2],[6,3]];var Re=n=>Math.min(1,Math.max(0,n)),Mt=(n,e,t)=>n+(e-n)*t,Ke=(n,e,t)=>{let i=Re((t-n)/(e-n));return i*i*(3-2*i)};var Tt=(n,e,t)=>Math.sin(Math.PI*Re((n-e)/t)),id=1.70158,nd=id*1.525,t1=id+1,Te={lin:n=>n,in2:n=>n*n,out2:n=>1-(1-n)*(1-n),io2:n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,in3:n=>n*n*n,out3:n=>1-Math.pow(1-n,3),io3:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,io5:n=>n*n*n*(n*(n*6-15)+10),sine:n=>.5-.5*Math.cos(Math.PI*n),outBack:n=>1+t1*Math.pow(n-1,3)+id*Math.pow(n-1,2),inBack:n=>t1*n*n*n-id*n*n,ioBack:n=>n<.5?Math.pow(2*n,2)*((nd+1)*2*n-nd)/2:(Math.pow(2*n-2,2)*((nd+1)*(n*2-2)+nd)+2)/2,outElastic:n=>n===0||n===1?n:Math.pow(2,-9*n)*Math.sin((n*10-.75)*(2*Math.PI/3.2))+1,hold:n=>n<1?0:1};function Js(n){return e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let i=n[t];if(e<=i[0]){let s=n[t-1],r=(e-s[0])/(i[0]-s[0]||1),o=(Te[i[2]]||Te.io3)(r),a=s[1],l=i[1];return Array.isArray(a)?a.map((c,h)=>c+(l[h]-c)*o):a+(l-a)*o}}return n[n.length-1][1]}}function Zt(n,e,t=3,i=5){let s=n-e;return s<0?0:Math.exp(-i*s)*Math.sin(2*Math.PI*t*s)}function Qt(n,e,t,i,s={}){let r=s.ant??.18,o=s.crouch??.22,a=s.stretch??.14,l=s.land??.2,c=s.settle??.5,h={y:0,sq:1,u:-1};if(n<e-r||n>e+t+c)return h;if(n<e)return h.sq=1-o*Te.out2((n-e+r)/r),h;if(n<=e+t){let p=(n-e)/t;h.u=p,h.y=4*i*p*(1-p);let v=1+a*Math.pow(1-2*p,2);return h.sq=Mt(1-o,v,Ke(0,.16,p)),h}let u=n-e-t,f=.045;if(u<f)return h.sq=Mt(1+a,1-l,Te.out2(u/f)),h;let d=u-f;return h.sq=1-l*Math.exp(-d*9)*Math.cos(d*21),h}var R0=new A;function sd(n,e,t,i,s){n.updateWorldMatrix(!0,!0);let r=1/0,o=e.matrixWorld;for(let l of t)R0.copy(l).applyMatrix4(o),R0.y<r&&(r=R0.y);let a=n.parent?n.parent.matrixWorld.elements[13]:0;n.position.y+=s+a-(r-i),n.updateWorldMatrix(!1,!0)}function rd(n,e=.3){let t=n.geometry;t.computeBoundingBox();let i=t.boundingBox.min.y,s=i+(t.boundingBox.max.y-i)*e,r=t.attributes.position,o=[],a=new Set;for(let l=0;l<r.count;l++){let c=r.getY(l);if(c>s)continue;let h=`${r.getX(l).toFixed(4)},${c.toFixed(4)},${r.getZ(l).toFixed(4)}`;a.has(h)||(a.add(h),o.push(new A(r.getX(l),c,r.getZ(l))))}return o}var Vb="http://www.w3.org/2000/svg",C0="#171512",Fr="#f6cf2e",P0="#2f6fe8",n1="#dc4a3a",Mo="#fbf7ef",Wb={start:[["path",{d:"M0,-14 L3.4,-3.6 L14,0 L3.4,3.6 L0,14 L-3.4,3.6 L-14,0 L-3.4,-3.6 Z",fill:Fr}]],rfq:[["rect",{x:-12.5,y:4,width:25,height:7.5,rx:1.8,fill:Fr}],["rect",{x:-5.5,y:-3.5,width:18,height:7.5,rx:1.8,fill:Fr}],["rect",{x:1.5,y:-11,width:11,height:7.5,rx:1.8,fill:Fr}]],vallourec:[["path",{d:"M-12,-10.5 H12 Q14,-10.5 14,-8.5 V4 Q14,6 12,6 H-3 L-9,11.5 L-8.2,6 H-12 Q-14,6 -14,4 V-8.5 Q-14,-10.5 -12,-10.5 Z",fill:"#cfdcf7"}],["circle",{cx:-6,cy:-2.3,r:1.7,fill:C0,stroke:"none"}],["circle",{cx:0,cy:-2.3,r:1.7,fill:C0,stroke:"none"}],["circle",{cx:6,cy:-2.3,r:1.7,fill:P0,stroke:"none"}]],invest:[["path",{d:"M-13,12 H13",fill:"none"}],["path",{d:"M-11,7 L-4,0 L1,4 L10,-8",fill:"none"}],["path",{d:"M4.5,-8.6 L10.4,-8.6 L10.4,-2.8",fill:"none"}],["circle",{cx:-4,cy:0,r:2.1,fill:Fr}],["circle",{cx:1,cy:4,r:2.1,fill:Fr}]],nourish:[["circle",{cx:0,cy:0,r:12.5,fill:Mo}],["circle",{cx:0,cy:0,r:8,fill:"none"}],["circle",{cx:-2.4,cy:.6,r:3.2,fill:Fr}],["circle",{cx:3.6,cy:-2.6,r:1.9,fill:n1}]],imagegen:[["rect",{x:-13,y:-10.5,width:26,height:21,rx:1.6,fill:Mo}],["path",{d:"M-9.5,7 L-3,-0.5 L1.2,3.6 L5,-1.2 L9.5,7 Z",fill:"#cfdcf7"}],["circle",{cx:5.4,cy:-5.2,r:2.4,fill:Fr}]],pixelzone:[["path",{d:"M-13,1.5 L13,-10.5 L4.5,12 L0.5,4.2 Z",fill:Mo}],["path",{d:"M13,-10.5 L0.5,4.2 L-1.5,10.5 L2.6,6.6",fill:"none"}]],twin:[["path",{d:"M0,-13 V13",fill:"none","stroke-dasharray":"2.2 2.6"}],["circle",{cx:-7.5,cy:-5,r:3.6,fill:Mo}],["path",{d:"M-13.5,9 Q-13.5,1.2 -7.5,1.2 Q-1.5,1.2 -1.5,9",fill:Mo}],["circle",{cx:7.5,cy:-5,r:3.6,fill:"#cfdcf7",stroke:P0}],["path",{d:"M1.5,9 Q1.5,1.2 7.5,1.2 Q13.5,1.2 13.5,9",fill:"#cfdcf7",stroke:P0}]],films:[["rect",{x:-12.5,y:-2.5,width:25,height:14.5,rx:1.4,fill:Mo}],["path",{d:"M-12.5,-2.5 L-11.2,-9.6 L12.4,-12.8 L12.2,-5.8 Z",fill:C0}],["path",{d:"M-5.2,-10.5 L-6.6,-3.6 M2.6,-11.6 L1.2,-4.6",fill:"none",stroke:Mo,"stroke-width":2.2}],["circle",{cx:0,cy:5,r:2.2,fill:n1,stroke:"none"}]]};function xr(n,e,t){let i=document.createElementNS(Vb,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i}var L0=7,mc=()=>(L0=L0*16807%2147483647)/2147483647;function qb(n,e,t){let i=mc()*6.28,s=72,r=mc()*6,o=mc()*6,a="";for(let l=0;l<=s;l++){let c=i+l/s*Math.PI*2.08,h=1.2*Math.sin(c*3+r)+.8*Math.sin(c*5+o)+l/s*2.2;a+=(l?"L":"M")+(n+Math.cos(c)*(t+h)).toFixed(1)+","+(e+Math.sin(c)*(t+h)).toFixed(1)}return a}function I0(n,e,t,i,s){let r=(n+t)/2+s[0],o=(e+i)/2+s[1],a=t-r,l=i-o,c=Math.hypot(a,l),h=a/c,u=l/c,f=9;return[`M${n.toFixed(1)},${e.toFixed(1)} Q${r.toFixed(1)},${o.toFixed(1)} ${t.toFixed(1)},${i.toFixed(1)}`,`M${(t-h*f-u*f*.6).toFixed(1)},${(i-u*f+h*f*.6).toFixed(1)} L${t.toFixed(1)},${i.toFixed(1)} L${(t-h*f+u*f*.6).toFixed(1)},${(i-u*f-h*f*.6).toFixed(1)}`]}function Xb(n,e){let t=[],i="";for(let s of n.split(" "))(i+" "+s).trim().length>e&&i?(t.push(i),i=s):i=(i+" "+s).trim();return t.push(i),t}function i1(n,e,t,i,s){for(;n.firstChild;)n.removeChild(n.firstChild);L0=7;let r=n.parentNode,o=r?getComputedStyle(r):null,a=Math.max(280,r?r.clientWidth-parseFloat(o.paddingLeft)-parseFloat(o.paddingRight):1e3),l=a<760,c=l?31:40,h;if(l)h=e.map((p,v)=>[c+14,46+v*112]);else{let p=n.getBoundingClientRect().top+(n.closest("#home")?.scrollTop||0),v=innerHeight-p-24,m=Math.min(172,Math.max(158,(v-52-92)/3)),g=Math.min(184,(a-150)/6.4),x=Math.max(c+34,(a-g*6)/2);h=t.map(([b,M])=>[x+b*g,52+M*m])}let u=h[h.length-1][1]+(l?70:96);n.setAttribute("viewBox",`0 0 ${a} ${u}`);let f=1;if(!l){let p=n.getBoundingClientRect().top+(n.closest("#home")?.scrollTop||0);f=Math.max(.8,Math.min(1,(innerHeight-p-14)/u))}n.style.height=u*f+"px",n.style.width=a*f+"px",n.style.margin="0 auto";let d=xr("g",{class:"arrows","aria-hidden":"true"},n);for(let p=0;p<h.length-1;p++){let[v,m]=h[p],[g,x]=h[p+1],b;l?b=I0(v+2,m+c+9,g+1,x-c-11,[9+mc()*5,0]):Math.abs(x-m)<1?b=I0(v+c+9,m-2,g-c-11,x-2,[0,-10-mc()*6]):b=I0(v+c+6,m+12,g+c*.76+8,x-c*.7-7,[58,4]);for(let M of b)xr("path",{d:M,class:"arr"},d)}e.forEach((p,v)=>{let[m,g]=h[v],x=xr("a",{href:`#${p.id}`,class:"stop"+(p.end?" end":""),"aria-label":`${p.title}${p.year?", "+p.year:""}${i.has(p.id)?", visited":""}`},n);x.addEventListener("click",S=>{S.preventDefault(),s(v)}),xr("path",{d:qb(m,g,c),class:"ring"},x);let b=Wb[p.scene];if(b){let S=xr("g",{class:"icon",transform:`translate(${m},${g}) scale(${(c/40).toFixed(3)})`},x);for(let[C,R]of b)xr(C,R,S)}i.has(p.id)&&!p.end&&xr("path",{d:`M${m+c*.58},${g-c*.96} c3,2 5,4 6.5,6.5 c3.5,-6 7,-10.5 11.5,-14.5`,class:"tickmark"},x);let M=l?m+c+20:m,_=l?g-3:g+c+25,E=l?"start":"middle",y=Xb(p.title,l?30:17);if(y.forEach((S,C)=>{let R=xr("text",{x:M,y:_+C*18,"text-anchor":E,class:"title"},x);R.textContent=S,x.append(" ")}),p.year){let S=xr("text",{x:M,y:_+y.length*18+1,"text-anchor":E,class:"year"},x);S.textContent=p.year,x.append(" ")}})}var D0={"rfq-master":{title:"RFQ Master",lede:"A live platform on Microsoft Azure: one container image running as three apps inside a private network, a database that is never public, and outside services joined by APIs.",levels:[[{id:"users",label:"Buyers and suppliers",sub:"in the browser",icon:"users",kind:"user"}],[{id:"site",label:"rfqmaster.com",sub:"Azure DNS, managed HTTPS",icon:"globe",group:"door"},{id:"captcha",label:"Google reCAPTCHA",sub:"guards sign-up and login",icon:"shield",kind:"svc",group:"door"}],[{id:"web",label:"Web",sub:"Laravel 12, Vue 3; 2 to 4 copies",icon:"server",kind:"app",group:"aca"},{id:"queue",label:"Queue worker",sub:"emails, SMS, spreadsheet imports",icon:"queue",kind:"app",group:"aca"},{id:"sched",label:"Scheduler",sub:"renewals, closing expired RFQs",icon:"clock",kind:"app",group:"aca"}],[{id:"pay",label:"PayTabs",sub:"card payments, renewals",icon:"card",kind:"svc",group:"api"},{id:"sms",label:"Taqnyat",sub:"SMS verification codes",icon:"sms",kind:"svc",group:"api"},{id:"mail",label:"Microsoft 365",sub:"email through Microsoft Graph",icon:"mail",kind:"svc",group:"api"},{id:"db",label:"MySQL 8.4",sub:"private endpoint only",icon:"db",kind:"data",group:"data"},{id:"blob",label:"Blob Storage",sub:"RFQ documents, company files",icon:"folder",kind:"data",group:"data"},{id:"vault",label:"Key Vault",sub:"protected settings",icon:"key",kind:"data",group:"data"}]],groups:{door:"The way in",aca:"Azure Container Apps, private network",api:"Outside services",data:"Azure data"},edges:[["users","door"],["door","aca"],["aca","api","APIs"],["aca","data"]],strips:[{label:"How it ships",chain:[{t:"Code on GitHub",icon:"code"},{t:"14 automated workflows: tests, security scan, release checks",icon:"check"},{t:"One image in Azure Container Registry",icon:"archive"},{t:"Staged, then controlled release",icon:"containers"}]},{label:"Who builds it",chain:[{t:"My direction",icon:"compass"},{t:"Claude or Codex builds",icon:"spark"},{t:"The other one checks it independently",icon:"check"},{t:"Released under my review",icon:"containers"}]},{label:"Security",chips:[{t:"Private network and endpoints",icon:"shield"},{t:"Managed identities: no passwords in code",icon:"key"},{t:"Network security groups",icon:"lock"},{t:"Azure-managed certificates",icon:"lock"}]},{label:"Watching it",chips:[{t:"Log Analytics and Azure Monitor",icon:"gauge"},{t:"Database alerts to the owner",icon:"bolt"}]},{label:"Then and now",chain:[{t:"2023: two servers behind a load balancer",icon:"lb"},{t:"2026: three container apps and MySQL 8.4",icon:"containers"},{t:"Old servers retired",icon:"check"}]}],note:"Best-match supplier ranking is rule-based. A general view: no internal names, keys or addresses are shown."},"vallourec-agents":{title:"Vallourec AI agents",lede:"AI helpers that colleagues use at work, built with Microsoft tools.",levels:[[{id:"staff",label:"Colleagues",sub:"ask by chat",icon:"chat",kind:"user"},{id:"buyers",label:"Purchasing team",sub:"delivery questions",icon:"users",kind:"user"}],[{id:"support",label:"IT support agent",sub:"in Microsoft Teams",icon:"spark",kind:"ai",group:"cs"},{id:"inventory",label:"IT inventory agent",sub:"works by chat",icon:"spark",kind:"ai",group:"cs"},{id:"fabric",label:"Purchasing data helper",sub:"answers delivery questions",icon:"spark",kind:"ai",group:"fab"}],[{id:"help",label:"IT help",sub:"answers in the chat",icon:"check"},{id:"assets",label:"IT inventory",sub:"register, update, remove",icon:"db",kind:"data"},{id:"records",label:"Purchasing records",sub:"orders and deliveries",icon:"db",kind:"data"}]],groups:{cs:"Copilot Studio",fab:"Microsoft Fabric"},edges:[["staff","support"],["staff","inventory"],["buyers","fabric"],["support","help"],["inventory","assets","","both"],["fabric","records"]],note:"A general view only: no company data, systems or numbers are shown."},"investment-team":{title:"Investment research team",lede:"A team of AI agents I designed with ChatGPT for my own investment research.",levels:[[{id:"news",label:"News",sub:"reads the headlines",icon:"news",kind:"ai",group:"spec"},{id:"market",label:"Market direction",sub:"rising or falling",icon:"updown",kind:"ai",group:"spec"},{id:"season",label:"Seasonal effects",sub:"holidays and the calendar",icon:"calendar",kind:"ai",group:"spec"},{id:"trends",label:"Trends",sub:"the bigger picture",icon:"telescope",kind:"ai",group:"spec"}],[{id:"lead",label:"Lead agent",sub:"combines the four views",icon:"spark",kind:"ai"}],[{id:"view",label:"One direction",sub:"a single, combined view",icon:"compass"}],[{id:"paper",label:"Paper-trading test",sub:"starting now, no real money",icon:"book",kind:"data"}]],groups:{spec:"Specialist agents"},edges:[["news","lead"],["market","lead"],["season","lead"],["trends","lead"],["lead","view"],["view","paper"]],note:"Built for research and scenario analysis."},nourish:{title:"Nourish",lede:"An Android app I built: log a meal by photo, voice or text, and OpenAI estimates its nutrition. It tracks calories, water and weight, in Arabic and English.",levels:[[{id:"photo",label:"Photo",sub:"camera or gallery",icon:"camera",kind:"user",group:"log"},{id:"voice",label:"Voice",sub:"Arabic or English speech",icon:"mic",kind:"user",group:"log"},{id:"text",label:"Text",sub:"typed in",icon:"pen",kind:"user",group:"log"}],[{id:"app",label:"Nourish app",sub:"Kotlin, Jetpack Compose",icon:"phone",kind:"app"}],[{id:"worker",label:"AI worker",sub:"WorkManager, retries with backoff",icon:"queue",kind:"app",group:"bg"},{id:"cap",label:"Spending cap",sub:"checked before every call",icon:"gauge",kind:"app",group:"bg"}],[{id:"ai",label:"OpenAI",sub:"nutrition as structured JSON",icon:"spark",kind:"ai"}],[{id:"room",label:"Room database",sub:"meals, weight, AI costs",icon:"db",kind:"data",group:"store"},{id:"prefs",label:"Settings",sub:"DataStore",icon:"sliders",kind:"data",group:"store"}]],groups:{log:"Log a meal",bg:"In the background",store:"Kept on the phone"},edges:[["log","app"],["app","bg"],["bg","ai","API"],["ai","store"]],strips:[{label:"Model choice",chips:[{t:"Economy",icon:"sliders"},{t:"Balanced (default)",icon:"sliders"},{t:"Best",icon:"sliders"},{t:"Monthly cap; every call logged",icon:"gauge"}]},{label:"Security",chips:[{t:"API key encrypted in the Android Keystore",icon:"key"},{t:"App backups switched off",icon:"lock"},{t:"Release code shrunk and obfuscated",icon:"shield"}]},{label:"Under the hood",chips:[{t:"Screens: Today, History, Insights, Weight"},{t:"24 Kotlin files"},{t:"Arabic and English, right to left"},{t:"Android 9 and up"}]},{label:"Then and now",chain:[{t:"First version on the Claude API",icon:"spark"},{t:"Now on the OpenAI Responses API",icon:"spark"}]}]},"image-generation":{title:"Local image generation",lede:"AI image models running on my own RTX 5090 through ComfyUI. I wired the text-to-image workflow myself, node by node.",frame:"All on my own PC",levels:[[{id:"pos",label:"My prompt",sub:"what I want to see",icon:"pen",kind:"user",group:"words"},{id:"neg",label:"Negative prompt",sub:"what to leave out",icon:"pen",kind:"user",group:"words"}],[{id:"ckpt",label:"Model loader",sub:"SDXL checkpoint",icon:"box",kind:"ai",group:"graph"},{id:"clip",label:"Text encoder",sub:"CLIP turns both prompts into guidance",icon:"layers",kind:"ai",group:"graph"},{id:"latent",label:"Empty latent",sub:"a 1024 \xD7 1024 starting canvas",icon:"grain",group:"graph"}],[{id:"ks",label:"Sampler",sub:"starts from noise and clears it step by step",icon:"chip",kind:"ai"}],[{id:"vae",label:"Decoder",sub:"VAE turns the result into pixels",icon:"image",kind:"ai"}],[{id:"pics",label:"Finished pictures",sub:"saved on my PC",icon:"folder",kind:"data"}]],groups:{words:"I write",graph:"ComfyUI workflow"},edges:[["words","clip"],["graph","ks"],["ks","vae"],["vae","pics"]],strips:[{label:"First run settings",chips:[{t:"25 steps",icon:"sliders"},{t:"Guidance scale 7",icon:"gauge"},{t:"Euler sampler",icon:"flow"}]},{label:"Why local",chips:[{t:"Private",icon:"lock"},{t:"No cloud service",icon:"cloudoff"},{t:"No per-image fees",icon:"check"},{t:"Runs on the RTX 5090",icon:"chip"}]}]},"pixel-zone":{title:"Pixel Zone",lede:"My AI Arabic newsroom for games, tech, AI and film news. A Python engine on my PC gathers news every 10 minutes, writes each story with OpenAI and renders 4K vertical cards; an editor reviews them in my Android app.",levels:[[{id:"rss",label:"RSS feeds",sub:"tried first",icon:"rss",group:"col"},{id:"sites",label:"News websites",sub:"read directly",icon:"globe",group:"col"},{id:"browser",label:"Headless browser",sub:"Playwright, for harder pages",icon:"browser",group:"col"}],[{id:"extract",label:"Article text",sub:"Trafilatura",icon:"news",kind:"app",group:"prep"},{id:"dedupe",label:"Duplicate check",sub:"SQLite, fuzzy matching",icon:"db",kind:"data",group:"prep"}],[{id:"ai",label:"OpenAI",sub:"writes and scores each story",icon:"spark",kind:"ai"}],[{id:"media",label:"Picture finder",sub:"article image first",icon:"image",kind:"app",group:"make"},{id:"cards",label:"4K vertical cards",sub:"HTML templates, Playwright",icon:"layers",kind:"app",group:"make"}],[{id:"app",label:"Publisher app",sub:"Android: approve or skip",icon:"phone",kind:"user",group:"pub"},{id:"snap",label:"Snapchat",sub:"via Snap Creative Kit",icon:"send",group:"pub"}]],groups:{col:"Collector, every 10 min",prep:"Clean up",make:"Card maker",pub:"Editor's phone"},edges:[["col","prep"],["prep","ai","API"],["ai","make"],["make","pub"],["pub","prep","learns from skips"]],strips:[{label:"Under the hood",chips:[{t:"Python 3.11: about 4,000 lines in 12 modules"},{t:"Android app in Java: about 3,000 lines"},{t:"86 automated tests"},{t:"Starts on its own when the PC boots"},{t:"OpenAI Responses API, output checked by Pydantic"}]},{label:"Editorial rules",chips:[{t:"Only stories scoring 60 of 100 or more",icon:"gauge"},{t:"Near-duplicates dropped",icon:"layers"},{t:"3 similar skips block a topic",icon:"check"},{t:"Breaking and official news is never blocked",icon:"news"}]},{label:"Security",chips:[{t:"Token-protected bridge to the phone",icon:"key"},{t:"One-time pairing codes",icon:"lock"},{t:"Phone reaches the PC by Cloudflare Tunnel or Tailscale",icon:"shield"},{t:"No keys in code or logs",icon:"lock"}]},{label:"Next version, in design",chain:[{t:"n8n runs the flow",icon:"flow"},{t:"FastAPI core: scores and confidence labels",icon:"server"},{t:"Remotion renders video",icon:"film"},{t:"Postgres with pgvector, in Docker",icon:"db"}]}]},"digital-twin":{title:"Alexron, my digital twin",lede:"A working personal AI system on my own Linux workstation. I talk to it, it remembers, and it sends each job to the right model.",levels:[[{id:"voice",label:"My voice",sub:"one voice in, one voice out",icon:"mic",kind:"user",group:"me"},{id:"desk",label:"Custom desktop",sub:"changes on command",icon:"monitor",kind:"user",group:"me"}],[{id:"coord",label:"Coordinator",sub:"OpenClaw with a Hermes agent",icon:"route",kind:"app"}],[{id:"archive",label:"Original archive",sub:"every talk and file, never overwritten",icon:"archive",kind:"data",group:"mem"},{id:"notes",label:"Dated notes",sub:"what it learns, with the source",icon:"book",kind:"data",group:"mem"},{id:"index",label:"Search and link map",sub:"rebuilt from the archive",icon:"search",kind:"data",group:"mem"}],[{id:"local",label:"Local models",sub:"Llama and Qwen, also offline",icon:"chip",kind:"ai",group:"models"},{id:"gpt",label:"ChatGPT",sub:"in the cloud",icon:"spark",kind:"ai",group:"models"},{id:"claude",label:"Claude",sub:"in the cloud",icon:"spark",kind:"ai",group:"models"}],[{id:"reply",label:"Answer",sub:"spoken and on screen",icon:"speaker",kind:"user",group:"out"},{id:"act",label:"Actions",sub:"desktop, apps and local images",icon:"bolt",group:"out"}]],groups:{me:"I talk to it",mem:"Its own memory",models:"Thinks with",out:"Then"},edges:[["me","coord"],["coord","mem","","both"],["mem","models"],["models","out"]],strips:[{label:"How it picks a model",chips:[{t:"Kind of job",icon:"flow"},{t:"Speed needed",icon:"bolt"},{t:"Cost",icon:"gauge"},{t:"Private topics stay on the PC",icon:"lock"},{t:"No internet: works locally",icon:"cloudoff"}]},{label:"Memory rules in my spec",chain:[{t:"The original is never overwritten",icon:"archive"},{t:"New conclusions are added with a date and a source",icon:"book"},{t:"Indexes can be rebuilt from the archive",icon:"search"},{t:"Encrypted backup in Google Drive",icon:"lock"}]},{label:"The machine",chips:[{t:"Pop!_OS Linux",icon:"monitor"},{t:"RTX 5090, 32 GB",icon:"chip"},{t:"64 GB RAM",icon:"ram"},{t:"Encrypted disk",icon:"lock"}]}],note:"Designed in a 50-page spec with 27 requirements and 51 acceptance tests, so any model can be swapped without losing a memory. Claude and ChatGPT help me test and improve the local models\u2019 answers."},"ai-films":{title:"AI films",lede:"Short cinematic films made entirely with AI. I direct each one from the idea to the final cut: image models set the look, video models make the shots, and the edit is built in code.",levels:[[{id:"idea",label:"Idea and story",sub:"mine",icon:"bulb",kind:"user",group:"pre"},{id:"keys",label:"Keyframes",sub:"best of 6 image models",icon:"image",kind:"ai",group:"pre"}],[{id:"shots",label:"Video shots",sub:"Kling, Seedance, MAGI-2",icon:"film",kind:"ai",group:"hf"},{id:"sound",label:"Music and voice",sub:"ElevenLabs score and voice-over",icon:"wave",kind:"ai",group:"hf"}],[{id:"review",label:"Shot review",sub:"I check every take",icon:"check",kind:"user"}],[{id:"comp",label:"Compositor",sub:"Python: ramps, dissolves, grain",icon:"layers",kind:"app",group:"code"},{id:"titles",label:"Titles",sub:"HTML drawn frame by frame",icon:"browser",kind:"app",group:"code"},{id:"ff",label:"ffmpeg",sub:"1080p masters",icon:"scissors",kind:"app",group:"code"}],[{id:"yt",label:"YouTube",sub:"the finished films",icon:"play",kind:"data"}]],groups:{pre:"Pre-production",hf:"Made on Higgsfield",code:"Edit built in code"},edges:[["pre","hf"],["hf","review"],["review","hf","retake"],["review","code"],["code","yt"]],strips:[{label:"Who builds it",chain:[{t:"My direction",icon:"compass"},{t:"An AI coding agent assembles the edit",icon:"spark"},{t:"I review every cut",icon:"check"}]},{label:"One film in numbers",chips:[{t:"42 video takes, 36 in the final cut",icon:"film"},{t:"6 image models compared",icon:"image"},{t:"39 edit drafts, 3 masters",icon:"scissors"}]},{label:"Under the hood",chips:[{t:"Frames piped from Python into ffmpeg"},{t:"Titles rendered by Playwright"},{t:"Sound decoded and compared with the source"}]}]}};var s1={users:'<circle cx="9" cy="8.2" r="3.1"/><path d="M3.6 19c.7-3.3 2.8-5.1 5.4-5.1s4.7 1.8 5.4 5.1"/><circle cx="16.6" cy="9.2" r="2.5"/><path d="M15.9 14.1c2.4-.2 4.1 1.4 4.6 4.4"/>',globe:'<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.5 2.4 3.7 5.3 3.7 8.6s-1.2 6.2-3.7 8.6c-2.5-2.4-3.7-5.3-3.7-8.6s1.2-6.2 3.7-8.6z"/>',server:'<rect x="4" y="4.2" width="16" height="6.6" rx="2"/><rect x="4" y="13.2" width="16" height="6.6" rx="2"/><path d="M7.6 7.5h1.2M7.6 16.5h1.2M12 7.5h4.4M12 16.5h4.4"/>',queue:'<rect x="3.6" y="4.4" width="11.4" height="4" rx="1.4"/><rect x="3.6" y="10" width="11.4" height="4" rx="1.4"/><rect x="3.6" y="15.6" width="11.4" height="4" rx="1.4"/><path d="M18.6 5.4v12.4M16.4 15.6l2.2 2.4 2.2-2.4"/>',clock:'<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 2.1"/>',card:'<rect x="3" y="5.8" width="18" height="12.6" rx="2.2"/><path d="M3 9.8h18M6.6 14.8h4.2"/>',sms:'<path d="M4 6.4c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-7l-4.1 3.4v-3.4H6c-1.1 0-2-.9-2-2z"/><path d="M8.4 10.4h.1M12 10.4h.1M15.6 10.4h.1"/>',mail:'<rect x="3" y="5.4" width="18" height="13.2" rx="2.2"/><path d="M3.8 7.2 12 13.1l8.2-5.9"/>',db:'<ellipse cx="12" cy="6.2" rx="7" ry="2.8"/><path d="M5 6.2v11.6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.2M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8"/>',folder:'<path d="M3.5 7.4c0-1.1.9-2 2-2h3.9l2.1 2.3h7c1.1 0 2 .9 2 2v7.9c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2z"/>',code:'<path d="M8.4 7.6 4.2 12l4.2 4.4M15.6 7.6l4.2 4.4-4.2 4.4M13.4 5.2l-2.8 13.6"/>',box:'<path d="M12 3.4l8 4.3v8.6l-8 4.3-8-4.3V7.7z"/><path d="M4.2 7.8 12 12l7.8-4.2M12 12v8.4"/>',archive:'<rect x="3.4" y="4" width="17.2" height="4.6" rx="1.3"/><path d="M5 8.6v9.4c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V8.6M10 12.6h4"/>',containers:'<rect x="2.8" y="8.6" width="5.2" height="10.2" rx="1.3"/><rect x="9.4" y="5.2" width="5.2" height="13.6" rx="1.3"/><rect x="16" y="8.6" width="5.2" height="10.2" rx="1.3"/><path d="M5.4 12h.1M12 9h.1M18.6 12h.1"/>',lb:'<circle cx="12" cy="5.6" r="2.4"/><path d="M12 8v3.2M12 11.2 6 15.6M12 11.2l6 4.4"/><rect x="3" y="15.6" width="6" height="4.4" rx="1.2"/><rect x="15" y="15.6" width="6" height="4.4" rx="1.2"/>',shield:'<path d="M12 3.4l7 2.6v5.6c0 4.3-2.9 7.8-7 9-4.1-1.2-7-4.7-7-9V6z"/><path d="M9 12.2l2.1 2.1 4-4.1"/>',lock:'<rect x="5" y="10.4" width="14" height="10" rx="2.2"/><path d="M8 10.4V8a4 4 0 0 1 8 0v2.4M12 14.4v2"/>',key:'<circle cx="8" cy="14.6" r="4"/><path d="M10.9 11.8 19.4 3.6M16.4 6.4l2.4 2.4M14.2 8.6l1.8 1.8"/>',chat:'<path d="M3.6 5.6c0-1 .8-1.8 1.8-1.8h9.4c1 0 1.8.8 1.8 1.8v6c0 1-.8 1.8-1.8 1.8H9.2l-3.6 3v-3h-.2c-1 0-1.8-.8-1.8-1.8z"/><path d="M19.2 8.6c.8 0 1.4.6 1.4 1.4v5.8c0 .9-.7 1.5-1.5 1.5h-.8v2.8l-3.3-2.8h-3.5"/>',spark:'<path d="M12 3.2c.6 4.5 2.6 7 7.4 8.8-4.8 1.8-6.8 4.3-7.4 8.8-.6-4.5-2.6-7-7.4-8.8 4.8-1.8 6.8-4.3 7.4-8.8z"/>',check:'<circle cx="12" cy="12" r="8.6"/><path d="M8 12.4l2.8 2.8 5.4-5.8"/>',news:'<rect x="3.4" y="4.4" width="14" height="15.2" rx="1.8"/><path d="M17.4 8.4h2.2c.6 0 1 .4 1 1v8.2c0 1.1-.9 2-2 2h-1.2M6.8 8.4h7.2M6.8 12h7.2M6.8 15.6h4.4"/>',updown:'<path d="M8 19.4V4.8M4.6 8.2 8 4.8l3.4 3.4M16 4.6v14.6M12.6 15.8l3.4 3.4 3.4-3.4"/>',calendar:'<rect x="3.4" y="5" width="17.2" height="15.2" rx="2.2"/><path d="M3.4 9.6h17.2M8 3v3.8M16 3v3.8M7.6 13.4h.1M12 13.4h.1M16.4 13.4h.1M7.6 17h.1M12 17h.1"/>',telescope:'<path d="M3.8 12.6l10.6-5 1.9 4-10.6 5z"/><path d="M14.4 7.6l3.6-1.7 1.9 4-3.6 1.7"/><path d="M10.4 15.2 8 20.6M10.4 15.2l2.4 5.4"/>',compass:'<circle cx="12" cy="12" r="8.6"/><path d="M15.6 8.4 13.4 13.4 8.4 15.6l2.2-5z"/>',book:'<path d="M5 4.6h11.4c1.1 0 2 .9 2 2v12.8c0 .3-.2.5-.5.5H7c-1.1 0-2-.9-2-2z"/><path d="M5 17.9c0-1.1.9-2 2-2h11.4M9 8.6h6"/>',camera:'<path d="M4 8.6c0-1.1.9-2 2-2h2l1.5-2.1h5L16 6.6h2c1.1 0 2 .9 2 2v8.6c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2z"/><circle cx="12" cy="12.6" r="3.5"/>',phone:'<rect x="6.6" y="2.8" width="10.8" height="18.4" rx="2.4"/><path d="M10.6 18h2.8"/>',ring:'<circle cx="12" cy="12" r="8.2"/><path d="M12 3.8a8.2 8.2 0 0 1 7.9 10.4" stroke-width="3.2"/>',sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.1"/><circle cx="9" cy="17" r="2.1"/>',gauge:'<path d="M4.4 17.4a8.6 8.6 0 1 1 15.2 0"/><path d="M12 13.4l4-4.6"/><circle cx="12" cy="14" r="1.3"/>',pen:'<path d="M4.2 19.8l1-4.4L15.4 5.2a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M13.6 7l3.4 3.4"/>',flow:'<rect x="3" y="4" width="7" height="5" rx="1.5"/><rect x="14" y="9.6" width="7" height="5" rx="1.5"/><rect x="3" y="15" width="7" height="5" rx="1.5"/><path d="M10 6.5h1.6c1.1 0 2 .9 2 2v1.1M10 17.5h1.6c1.1 0 2-.9 2-2v-.9"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.4" y="9.4" width="5.2" height="5.2" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',image:'<rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.2"/><circle cx="9" cy="9.6" r="1.8"/><path d="M4 17.2l5-4.6 3.6 3 3-2.6 4.6 4.2"/>',rss:'<path d="M5 4.6a14.4 14.4 0 0 1 14.4 14.4M5 10.4a8.6 8.6 0 0 1 8.6 8.6"/><circle cx="6.2" cy="17.8" r="1.4"/>',browser:'<rect x="3" y="4.4" width="18" height="15.2" rx="2.2"/><path d="M3 9h18M6.2 6.7h.1M8.6 6.7h.1M8 14.2l2.2-2 2.2 2M13.4 15.4h3"/>',send:'<path d="M20.6 3.4 3.4 10.4l7 2.6 2.6 7z"/><path d="M20.6 3.4l-10.2 9.6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21M9 21h6"/>',route:'<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="5.4" r="1.8"/><circle cx="19" cy="5.4" r="1.8"/><circle cx="5" cy="18.6" r="1.8"/><circle cx="19" cy="18.6" r="1.8"/><path d="M6.4 6.7l3.7 3.5M17.6 6.7l-3.7 3.5M6.4 17.3l3.7-3.5M17.6 17.3l-3.7-3.5"/>',layers:'<path d="M12 3.6l8.4 4.4-8.4 4.4L3.6 8z"/><path d="M3.6 12l8.4 4.4 8.4-4.4M3.6 16l8.4 4.4 8.4-4.4"/>',speaker:'<path d="M4 9.4h3.4L12 5.4v13.2l-4.6-4H4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a7.8 7.8 0 0 1 0 11.2"/>',bulb:'<path d="M8.4 14.6a6 6 0 1 1 7.2 0c-.8.6-1.2 1.4-1.2 2.3V18H9.6v-1.1c0-.9-.4-1.7-1.2-2.3z"/><path d="M9.8 21h4.4"/>',film:'<rect x="3.4" y="4" width="17.2" height="16" rx="2"/><path d="M7.6 4v16M16.4 4v16M3.4 8.2h4.2M3.4 12h4.2M3.4 15.8h4.2M16.4 8.2h4.2M16.4 12h4.2M16.4 15.8h4.2"/>',wave:'<path d="M3.4 12h1.6M7 8.4v7.2M10.4 5.4v13.2M13.8 8.8v6.4M17.2 6.8v10.4M20.6 10.8v2.4"/>',scissors:'<circle cx="6.4" cy="7" r="2.6"/><circle cx="6.4" cy="17" r="2.6"/><path d="M8.6 8.4 20 16.6M8.6 15.6 20 7.4"/>',play:'<rect x="3" y="5.4" width="18" height="13.2" rx="3.6"/><path d="M10.2 9.2v5.6l4.8-2.8z"/>',monitor:'<rect x="3" y="4" width="18" height="12.4" rx="2"/><path d="M9 20.4h6M12 16.4v4"/>',ram:'<rect x="3" y="7.4" width="18" height="8.6" rx="1.6"/><path d="M7 16v3M11 16v3M15 16v3M7 10.6v2M11 10.6v2M15 10.6v2"/>',bolt:'<path d="M13.4 3 5.6 13.4h5.8L10.6 21l7.8-10.4h-5.8z"/>',cloudoff:'<path d="M7.2 18.4h9.6a4 4 0 0 0 1.1-7.8 6 6 0 0 0-11.2-1.4A4.6 4.6 0 0 0 7.2 18.4z"/><path d="M4 4l16 16"/>',dot:'<circle cx="12" cy="12" r="3"/>',search:'<circle cx="10.4" cy="10.4" r="6.2"/><path d="M15 15l5.4 5.4"/>',link:'<path d="M10.4 13.6a3.6 3.6 0 0 0 5.1 0l3-3a3.6 3.6 0 0 0-5.1-5.1l-1.2 1.2"/><path d="M13.6 10.4a3.6 3.6 0 0 0-5.1 0l-3 3a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2"/>',grain:'<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.4"/><path d="M8 8.2h.1M12.2 7.4h.1M16 8.8h.1M7.6 12.4h.1M11.4 11.8h.1M15.8 12.8h.1M8.6 16.2h.1M12.6 16h.1M16.2 16.6h.1"/>'},xc=(n,e="ic")=>`<svg class="${e}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${s1[n]||s1.dot}</svg>`,Pi=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]).replace(/RTX 5090/g,"RTX&nbsp;5090"),r1={ai:"AI model or agent",data:"Data",svc:"Outside service",app:"App or code"},h1=n=>!!D0[n],u1=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Vn=null,Br=null,ld=null,Ta=null,cd=null,o1=0,d1=0;function Yb(){Vn||(Vn=document.createElement("dialog"),Vn.id="tech",Vn.setAttribute("aria-labelledby","tech-title"),Vn.innerHTML=`<button class="tech-close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 6.6c4 3.4 7.6 7 11.4 11"/><path d="M17.8 6.2c-3.8 3.8-7.6 7.6-11.4 11.4"/></svg></button>
    <div class="tech-sheet"></div>`,document.body.appendChild(Vn),Br=Vn.querySelector(".tech-sheet"),Br.addEventListener("scroll",()=>Vn.classList.toggle("scrolled",Br.scrollTop>6),{passive:!0}),Vn.querySelector(".tech-close").addEventListener("click",gc),Vn.addEventListener("cancel",n=>{n.preventDefault(),gc()}),Vn.addEventListener("click",n=>{n.target===Vn&&gc()}),cd=new ResizeObserver(()=>N0()))}function a1(n,e){return`<div class="tn${n.kind?` k-${n.kind}`:""}" data-id="${Pi(n.id)}" style="--i:${e}"><span class="tn-ic">${xc(n.icon)}</span><span class="tn-tx"><b>${Pi(n.label)}</b>${n.sub?`<small>${Pi(n.sub)}</small>`:""}</span></div>`}function $b(n,e,t){let i=`<div class="tl" data-l="${e}" style="--i:${e}">`;for(let s=0;s<n.length;s++){let r=n[s];if(!r.group){i+=a1(r,e);continue}if(!(s>0&&n[s-1].group===r.group)){i+=`<div class="tg" data-id="${Pi(r.group)}" style="--i:${e}"><span class="tg-label">${Pi(t.groups[r.group])}</span><div class="tg-body">`;for(let o=s;o<n.length&&n[o].group===r.group;o++)i+=a1(n[o],e);i+="</div></div>"}}return i+"</div>"}function Zb(n,e){let t='<span class="ch-arr" aria-hidden="true"><svg viewBox="0 0 30 12"><path d="M1 6.6c8-1.6 17-1.8 26-.6"/><path d="M22.4 1.8 27.6 6l-5.4 4.2"/></svg></span>';return n.map((i,s)=>`<li class="ch-item">${e&&s?t:""}<span class="chip">${i.icon?xc(i.icon):""}<span>${Pi(i.t)}</span></span></li>`).join("")}var l1=(n,e)=>n.groups?.[e]||n.levels.flat().find(t=>t.id===e)?.label||e;function Jb(n){let e=new Set(n.levels.flat().map(s=>s.kind).filter(s=>r1[s])),t=n.edges.map(([s,r,o])=>`${l1(n,s)} to ${l1(n,r)}${o?` (${o})`:""}`).join("; "),i=`<header class="tech-head">
      <div class="tag tech-tag">${xc("flow","tag-ic")}<span>How it's built</span></div>
      <h2 id="tech-title" tabindex="-1">${Pi(n.title)}</h2>
      <p class="tech-lede">${Pi(n.lede)}</p>
    </header>
    <div class="tech-chart intro${n.edges.some(([s,r])=>hd(n,r)<=hd(n,s))?" has-loop":""}">
      <svg class="tech-wires" aria-hidden="true"></svg>
      <div class="tech-flow${n.frame?" framed":""}">${n.frame?`<span class="tf-label">${Pi(n.frame)}</span>`:""}${n.levels.map((s,r)=>$b(s,r,n)).join("")}</div>
      <div class="tech-wl" aria-hidden="true"></div>
    </div>
    <p class="sr-only">How the parts connect: ${Pi(t)}.</p>`;if(n.strips?.length||n.note||e.size){i+='<div class="tech-foot">';for(let s of n.strips||[])i+=`<div class="strip"><h3 class="strip-label">${Pi(s.label)}</h3><ol class="chain${s.chain?"":" chips"}">${Zb(s.chain||s.chips,!!s.chain)}</ol></div>`;i+='<div class="tech-end">',n.note&&(i+=`<p class="tech-note">${Pi(n.note)}</p>`),e.size&&(i+=`<ul class="tech-legend" aria-label="Colour key">${[...e].map(s=>`<li><i class="k-${s}"></i>${r1[s]}</li>`).join("")}</ul>`),i+="</div></div>"}return i}function hd(n,e){for(let t=0;t<n.levels.length;t++)if(n.levels[t].some(i=>i.id===e||i.group===e))return t;return-1}function od(n,e){let t=0,i=0,s=n;for(;s&&s!==e;)t+=s.offsetLeft,i+=s.offsetTop,s=s.offsetParent;return{x:t,y:i,w:n.offsetWidth,h:n.offsetHeight}}function N0(){cancelAnimationFrame(o1),o1=requestAnimationFrame(Kb)}function Kb(){if(!Vn?.open||!Ta)return;let n=Br.querySelector(".tech-chart"),e=n.querySelector(".tech-wires"),t=n.querySelector(".tech-wl"),i=n.querySelector(".tech-flow"),s=matchMedia("(max-width: 860px), (max-aspect-ratio: 1/1)").matches;n.classList.toggle("stack",s),!s&&i.scrollWidth>i.clientWidth+1&&n.classList.add("stack");let r=n.classList.contains("stack"),o=g=>n.querySelector(`[data-id="${CSS.escape(g)}"]`),a=[...n.querySelectorAll(".tl")].map(g=>{let x=[...g.children].map(_=>od(_,n)),b=Math.min(...x.map(_=>_.x)),M=Math.min(...x.map(_=>_.y));return{x:b,y:M,w:Math.max(...x.map(_=>_.x+_.w))-b,h:Math.max(...x.map(_=>_.y+_.h))-M}}),l=od(i,n),c=n.offsetWidth,h=n.offsetHeight,u=u1(),f="",d="",p="",v="",m=Ta.edges.map(([g,x,b,M])=>{let _=o(g),E=o(x),y=hd(Ta,g),S=hd(Ta,x);return{A:od(_,n),B:od(E,n),label:b,both:M==="both",loop:S<=y,la:y,lb:S}});if(r){let g=new Map;for(let b of m){if(b.loop)continue;let M=`${b.la}>${b.lb}`,_=g.get(M);g.set(M,_?{..._,both:_.both&&b.both,label:_.label||b.label}:{...b})}let x=0;for(let b of g.values()){let M=a[b.la],_=a[b.lb],E=l.x+l.w/2,y=M.y+M.h+6,S=_.y-8,C=`M${E} ${y} C${E} ${y+(S-y)*.5} ${E} ${S-(S-y)*.5} ${E} ${S}`;f+=ad(C,x),d+=Ea(E,S,Math.PI/2,x),b.both&&(d+=Ea(E,y-2,-Math.PI/2,x)),b.label&&(v+=`<span style="left:${E+12}px;top:${(y+S)/2}px" class="side">${Pi(b.label)}</span>`),u||(p+=c1(C,x,Math.abs(S-y))),x++}for(let b of m)if(b.loop){let M=a[b.la],_=a[b.lb],E=M.x+M.w+4,y=M.y+M.h/2,S=_.x+_.w+4,C=_.y+_.h/2,R=Math.min(c-8,Math.max(E,S)+30),I=(R-.25*(E+S)/2)/.75,F=`M${E} ${y} C${I} ${y} ${I} ${C} ${S+6} ${C}`;f+=ad(F,x,"loop"),d+=Ea(S+6,C,Math.PI,x),b.label&&(v+=`<span class="loop-l v" style="left:${R}px;top:${(y+C)/2}px">${Pi(b.label)}</span>`),x++}}else{let g=new Map,x=(_,E)=>`${_.x},${_.y},${E}`;for(let _ of m)if(!_.loop)for(let[E,y,S]of[[_.A,"out",_.B],[_.B,"in",_.A]]){let C=x(E,y);g.has(C)||g.set(C,[]),g.get(C).push({e:_,s:y,oy:S.y+S.h/2})}for(let _ of g.values()){_.sort((S,C)=>S.oy-C.oy);let E=_[0].s==="out"?_[0].e.A:_[0].e.B,y=_.length>1?Math.min(9,E.h*.56/(_.length-1)):0;_.forEach((S,C)=>{S.e[S.s==="out"?"oa":"ob"]=(C-(_.length-1)/2)*y})}let b=0,M=Math.max(...a.map(_=>_.y+_.h));for(let _ of m){let{A:E,B:y}=_;if(_.loop){let S=E.x+E.w/2,C=E.y+E.h+3,R=y.x+y.w/2,I=y.y+y.h+8,F=Math.min(h-6,M+30),V=(F-.125*(C+I))/.75,D=`M${S} ${C} C${S} ${V} ${R} ${V} ${R} ${I}`;f+=ad(D,_.la,"loop"),d+=Ea(R,I-1,-Math.PI/2,_.la),_.label&&(v+=`<span class="loop-l" style="left:${(S+R)/2}px;top:${F}px">${Pi(_.label)}</span>`)}else{let S=E.x+E.w+3,C=E.y+E.h/2+(_.oa||0),R=y.x-7,I=y.y+y.h/2+(_.ob||0),F=Math.max(16,(R-S)*.5),V=`M${S} ${C} C${S+F} ${C} ${R-F} ${I} ${R} ${I}`;f+=ad(V,_.la),d+=Ea(R+1,I,0,_.la),_.both&&(d+=Ea(S-1,C,Math.PI,_.la)),_.label&&(v+=`<span style="left:${(S+R)/2}px;top:${(C+I)/2}px">${Pi(_.label)}</span>`),u||(p+=c1(V,b,Math.hypot(R-S,I-C)))}b++}}if(e.setAttribute("viewBox",`0 0 ${c} ${h}`),e.setAttribute("width",c),e.setAttribute("height",h),e.innerHTML=f+d+p,t.innerHTML=v,!n.dataset.drawn){n.dataset.drawn="1";try{e.setCurrentTime(0)}catch{}setTimeout(()=>n.classList.remove("intro"),2600)}}function ad(n,e,t=""){return`<path class="w ${t}" d="${n}"${t==="loop"?"":' pathLength="1"'} style="--i:${e}"/>`}function Ea(n,e,t,i){let o=[n-7.2*Math.cos(t-.52),e-7.2*Math.sin(t-.52)],a=[n-7.2*Math.cos(t+.52),e-7.2*Math.sin(t+.52)];return`<path class="wh" d="M${o[0].toFixed(1)} ${o[1].toFixed(1)} L${n.toFixed(1)} ${e.toFixed(1)} L${a[0].toFixed(1)} ${a[1].toFixed(1)}" style="--i:${i}"/>`}function c1(n,e,t){let i=Math.max(1.4,t/70).toFixed(2),s=(1.1+e*.37).toFixed(2);return`<circle class="wd" r="2.7" opacity="0"><animateMotion dur="${i}s" begin="${s}s" repeatCount="indefinite" path="${n}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.18;.82;1" dur="${i}s" begin="${s}s" repeatCount="indefinite"/></circle>`}function f1(n,e){let t=D0[n];t&&(Yb(),clearTimeout(d1),Vn.classList.remove("closing"),Ta=t,ld=e||document.activeElement,Br.innerHTML=Jb(t),Br.scrollTop=0,Vn.classList.remove("scrolled"),Vn.open||Vn.showModal(),document.dispatchEvent(new CustomEvent("techlayer",{detail:{open:!0}})),cd.disconnect(),cd.observe(Br.querySelector(".tech-chart")),Br.querySelector("#tech-title").focus({preventScroll:!0}),N0(),document.fonts&&document.fonts.ready.then(N0))}function gc(){!Vn?.open||Vn.classList.contains("closing")||(Vn.classList.add("closing"),d1=setTimeout(()=>{Vn.close(),Vn.classList.remove("closing"),cd.disconnect(),Ta=null,document.dispatchEvent(new CustomEvent("techlayer",{detail:{open:!1}})),ld&&ld.isConnected&&ld.focus({preventScroll:!0})},u1()?0:230))}var U0={};vs(U0,{build:()=>jb,meta:()=>Qb});var yc=new A;function ds(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yc.copy(e),yc[i]=0,yc.normalize();let c=.5*o/(o+a),h=1-yc.angleTo(n)/l;return Math.sign(yc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ts=class n extends zs{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,h=new A(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new A,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[x+0]=ds(v,c,"z","y",r,i),d[x+1]=1-ds(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-ds(v,c,"z","y",r,i),d[x+1]=1-ds(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-ds(v,c,"x","z",r,e),d[x+1]=ds(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-ds(v,c,"x","z",r,e),d[x+1]=1-ds(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-ds(v,c,"x","y",r,e),d[x+1]=1-ds(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=ds(v,c,"x","y",r,e),d[x+1]=1-ds(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ud(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=e*.5,d=Math.log10(1/e),p=Math.pow(10,d),v=f*p;for(let g=0;g<r;g++){let x=i?i.getX(g):g,b="";for(let M=0,_=a.length;M<_;M++){let E=a[M],y=n.getAttribute(E),S=y.itemSize;for(let C=0;C<S;C++)b+=`${Math.trunc(y[u[C]](x)*p+v)},`}b in t?h.push(t[b]):(l.push(x),t[b]=o,h.push(o),o++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,p1(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(x=>p1(x,l,c));return m.setIndex(h),m}function p1(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function pn(n,e,t={}){let i=new Ee(n,e);return i.castShadow=t.cast??!0,i.receiveShadow=t.receive??!0,i}function Ze(n,e,t,i,s,r=5,o){return pn(new ts(n,e,t,r,Math.min(i,n/2,e/2,t/2)*.999),s,o)}function St(n,e,t,i,s=48,r){return pn(new cs(n,e,t,s),i,r)}function Wn(n,e,t=40,i){return pn(new Fi(n,t,Math.round(t*.7)),e,i)}function ti(n,e,t,i=Math.PI*2,s){return pn(new Vs(n,e,20,96,i),t,s)}function Ks(n,e,t){let i=new wn,s=-n/2,r=-e/2;return t=Math.min(t,n/2,e/2),i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function vc(n,e,t){let i=new pr,s=-n/2,r=-e/2;return t=Math.min(t,n/2,e/2),i.moveTo(s+t,r),i.quadraticCurveTo(s,r,s,r+t),i.lineTo(s,r+e-t),i.quadraticCurveTo(s,r+e,s+t,r+e),i.lineTo(s+n-t,r+e),i.quadraticCurveTo(s+n,r+e,s+n,r+e-t),i.lineTo(s+n,r+t),i.quadraticCurveTo(s+n,r,s+n-t,r),i.lineTo(s+t,r),i}function qn(n,e,t,i={}){let s=i.bevel??Math.min(.02,e*.3),r=i.bevelSize??s,o=new Gs(n,{depth:Math.max(1e-4,e-2*s),bevelEnabled:!0,bevelThickness:s,bevelSize:r,bevelOffset:i.inset?-r:0,bevelSegments:i.seg??5,curveSegments:i.curve??24});return o.translate(0,0,-(e-2*s)/2),i.smooth&&(o.deleteAttribute("normal"),o.deleteAttribute("uv"),o=ud(o,1e-5)),o.computeVertexNormals(),pn(o,t,i)}function wa(n,e,t=48,i=72,s){let o=new fr(n.map(([l,c])=>new xe(l,c))).getPoints(t).map(l=>new xe(Math.max(0,l.x),l.y)),a=new Oi(o,i);return pn(a,e,s)}function Aa(n,e,t,i={}){let s=new xi(n.map(r=>r.isVector3?r:new A(...r)),!!i.closed,"centripetal");return pn(new hs(s,i.seg??64,e,i.radial??12,!!i.closed),t,i)}var Qb={LOOP:6,targetY:.5,stillAt:1};function jb(){let n=new pe;n.add(Gn());let e=new pe;e.position.set(0,An,0),n.add(e);let t=De(At.wood,{rough:.55,coat:.2});for(let a of[-1,1]){let l=St(.018,.022,.86,t,12);l.position.set(a*.2,.42,.04),l.rotation.z=a*.12,e.add(l)}let i=St(.016,.02,.84,t,12);i.position.set(0,.4,-.16),i.rotation.x=-.32,e.add(i);let s=en(512,360,(a,l,c)=>{a.fillStyle="#fbf8f2",a.fillRect(0,0,l,c),a.fillStyle="#24211e",a.font='600 64px Caveat, "Segoe Print", cursive',a.textAlign="center",a.textBaseline="middle",a.fillText("In production",l/2,c/2)}),r=Ze(.62,.44,.03,.02,new bt({map:s,roughness:.7}),3);r.position.set(0,.6,.07),r.rotation.x=-.1,e.add(r);let o=Ze(.56,.03,.08,.01,t,2);return o.position.set(0,.36,.09),e.add(o),{group:n,update(a){e.rotation.y=.05*Math.sin(a*1.2)}}}var H0={};vs(H0,{build:()=>lS,meta:()=>sS});var g1=new ho(1,3);function Ii(n,e,t={}){let i=mn(t.color??16447214,{rough:.95}),s=e.map(r=>{let o=r.n??6,a=[];for(let c=0;c<o;c++){let h=new Ee(g1,i);h.castShadow=!1,h.receiveShadow=!1,h.visible=!1,h.userData.noAO=!0,h.userData.puff=!0,n.add(h),a.push(h)}let l=a.map((c,h)=>nS(r,h,o));return{ev:r,meshes:a,plan:l}});return function(o){for(let{ev:a,meshes:l,plan:c}of s){let h=a.dur??.7,u=(o-a.t)/h;if(t.loop&&!(u>0&&u<1)){let d=(o+t.loop-a.t)/h;d>0&&d<1&&(u=d)}let f=u>0&&u<1;l.forEach((d,p)=>{let v=c[p];if(d.visible=f&&!v.skip,!d.visible)return;let m=Te.out3(u),g=v.r0+v.dr*m,x=v.size*Math.sin(Math.PI*Math.min(1,u*1.15))*(1-.35*u);d.position.set(v.cx+v.dx*g,a.pos[1]+x+(a.rise??.08)*m+.02*(p%3)*m,v.cz+v.dz*g),d.scale.setScalar(Math.max(1e-4,x))})}}}var m1=1.1;function eS(n,e,t){return n?n.r!==void 0?n.r:Math.abs(e)*n.hx+Math.abs(t)*n.hz:0}function tS(n,e,t){let i=n-t.x,s=e-t.z;if(t.r!==void 0)return Math.hypot(i,s)-t.r;let r=Math.cos(t.yaw??0),o=Math.sin(t.yaw??0),a=i*r-s*o,l=i*o+s*r,c=Math.abs(a)-t.hx,h=Math.abs(l)-t.hz;return Math.hypot(Math.max(c,0),Math.max(h,0))+Math.min(Math.max(c,h),0)}function nS(n,e,t){let i=e/t*Math.PI*2+(n.rot??0)+e%2*.4,s=(n.size??.05)*(.7+.5*(e*53%5)/5),r=.85+.3*(e*37%7)/7,o=(n.spread??.22)*r,a=n.foot,l=a?.yaw??0,c=Math.cos(l),h=Math.sin(l),u=Math.cos(i),f=Math.sin(i)*(n.flat??1),d=Math.hypot(u,f)||1,p,v;a?(p=eS(a,u/d,f/d)+s*m1+.004,v=o*.75):(p=o*.25,v=o*.75);let m=u/d*c+f/d*h,g=-(u/d)*h+f/d*c,x=a?.ox??0,b=a?.oz??0,M=n.pos[0]+x*c+b*h,_=n.pos[2]-x*h+b*c,E=!1;for(let y of n.avoid??[])for(let S=0;S<=6&&!E;S++){let C=p+v*(S/6);tS(M+m*C,_+g*C,y)<s*m1+.006&&(E=!0)}return{cx:M,cz:_,dx:m,dz:g,r0:p,dr:v,size:s,skip:E}}function x1(n,e,t={}){let i=mn(t.color??15986664,{rough:1}),s=t.n??5,r=t.period??2.4,o=[];for(let a=0;a<s;a++){let l=new Ee(g1,i);l.castShadow=!1,l.userData.noAO=!0,l.userData.gas=!0,n.add(l),o.push(l)}return function(l,c=1){o.forEach((h,u)=>{let f=((l/r+u/s)%1+1)%1;h.visible=c>.01;let d=t.wiggle??1,p=t.height??.32;h.position.set(e[0]+d*.03*f*Math.sin(f*4+u*1.3)+(t.drift??.05)*(.4*f+.9*f*f),e[1]+p*f*(1.15-.15*f),e[2]+d*.02*f*Math.cos(f*3+u));let v=Math.min(1,f/.06),m=v*v*(3-2*v),g=.62+.38*Math.min(1,f/.25),x=Math.min(1,Math.max(0,(f-.7)/.285)),b=1-x*x*(3-2*x),M=Math.max(1e-4,(t.size??.035)*(.55+1.5*f)*m*g*b*c);h.scale.set(M,M*.88,M)})}}function fi(n,e,t={}){let i=e.map(s=>{let r=s.n??8,o=[];for(let a=0;a<r;a++){let l=di(s.color??t.color??16771488,.1,0);n.add(l),o.push(l)}return{ev:s,sprites:o}});return function(r){for(let{ev:o,sprites:a}of i){let l=o.dur??.8,c=(r-o.t)/l;a.forEach((h,u)=>{let f=c>0&&c<1;if(h.visible=f,!f)return;let d=a.length,p=u/d*Math.PI*2,v=u*41%9/9-.3,m=(o.spread??.3)*Te.out3(c);h.position.set(o.pos[0]+Math.cos(p)*m*Math.cos(v),o.pos[1]+Math.sin(v)*m+.1*c,o.pos[2]+Math.sin(p)*m*Math.cos(v)),h.material.opacity=Math.sin(Math.PI*Re(c*1.2))*(o.alpha??1),h.scale.setScalar((o.size??.09)*(1-.5*c))})}}}var _c=null;function iS(){if(_c)return _c;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,0.9)"),t.addColorStop(.45,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),_c=new yn(n),_c.colorSpace=rn,_c}function y1(n,e,t={}){let i=t.n??9,s=t.period??3,r=[];for(let o=0;o<i;o++){let a=new Es(new ls({map:iS(),color:t.color??16777215,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=8,n.add(a),r.push(a)}return function(a,l=1){r.forEach((c,h)=>{let u=((a/s+h/i)%1+1)%1,f=Math.sin(u*5+h*.7)*.03*(.4+u);c.position.set(e[0]+f,e[1]+u*(t.height??.3),e[2]+.015*Math.cos(u*4+h));let d=(t.size??.07)*(.5+1.4*u);c.scale.set(d,d*1.25,1),c.material.opacity=l*(t.alpha??.55)*Math.pow(Math.sin(Math.PI*u),1.4),c.visible=l>.01})}}function v1(n=.1,e=.034,t=4){let i=new wn,s=t*2;for(let r=0;r<=s;r++){let o=r/s*Math.PI*2+Math.PI/2,a=r%2?e:n,l=Math.cos(o)*a,c=Math.sin(o)*a;if(r===0)i.moveTo(l,c);else{let h=(r-.5)/s*Math.PI*2+Math.PI/2,u=(n+e)*.34;i.quadraticCurveTo(Math.cos(h)*u,Math.sin(h)*u,l,c)}}return i}var O0=null;function dd(){if(O0)return O0;let n=new Gs(v1(.1,.03),{depth:.026,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:5,curveSegments:12});return n.translate(0,0,-.013),n.computeVertexNormals(),O0=n,n}function _1(n){let e=new pe,t=[],i=(a,l,c,h,u,f)=>{for(let d=0;d<=f;d++){let p=h+(u-h)*(d/f);t.push(new xe(a+Math.cos(p)*c,l+Math.sin(p)*c))}};t.push(new xe(0,.0016)),t.push(new xe(.05,.0016)),i(.064,.0105,.0105,-Math.PI/2-.35,-.12,10),t.push(new xe(.0795,.06),new xe(.0828,.12)),i(.0795,.1632,.0042,-.05,Math.PI+.05,14),t.push(new xe(.0738,.12),new xe(.0705,.05),new xe(.066,.03),new xe(0,.03));let s=new Oi(t,96);e.add(pn(s,n));let r=new Ee(new fn(.0742,64),new jt({color:3876376,roughness:.18,clearcoat:1,clearcoatRoughness:.08}));r.rotation.x=-Math.PI/2,r.position.y=.141,r.receiveShadow=!0,e.add(r);let o=Aa([[.0805,.122,0],[.112,.128,0],[.139,.104,0],[.141,.07,0],[.122,.042,0],[.0805,.04,0]],.0118,n,{seg:72,radial:18});return e.add(o),e}var F0=null;function M1(){if(F0)return F0;let n=new Gs(v1(.1,.03),{depth:.026,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:5});return n.translate(0,0,-.013),n.computeVertexNormals(),F0=n,n}function Mc(n=.7){return new jt({color:At.yellow,emissive:16761370,emissiveIntensity:n,roughness:.25,clearcoat:1,clearcoatRoughness:.15})}function bc(n={}){let e=n.w??.78,t=n.d??.54,i=.058,s=n.lidH??.5,r=.032,o=De(n.body??14276045,{rough:.36,coat:.5}),a=De(n.keys??3816256,{rough:.5,coat:.3}),l=new pe,c=new pe;l.add(c);let h=Ze(e,i,t,.035,o,5);h.position.y=i/2,h.name="laptopBase",c.add(h);let u=Ze(e*.86,.01,t*.56,.012,mn(2895153,{rough:.7}),2);u.position.set(0,i-.002,-t*.07),c.add(u);let f=[],d=11,p=4,v=e*.84/d,m=t*.44/p;for(let G=0;G<p;G++)for(let $=0;$<d;$++){let X=G===2&&$===d-1,ce=Ze(v*.8,.017,m*.78,.006,X?De(At.yellow,{rough:.3,coat:.8}):a,2);ce.castShadow=!1,ce.position.set(-e*.42+v*($+.5),i+.003+.0085,-t*.12-t*.22+m*(G+.5)),ce.userData.y0=ce.position.y,c.add(ce),f.push(ce)}let g=Ze(v*4.6,.017,m*.7,.006,a,2);g.castShadow=!1,g.position.set(0,i+.003+.0085,-t*.12+t*.22+m*.55),g.userData.y0=g.position.y,c.add(g),f.push(g);let x=Ze(e*.3,.006,t*.2,.012,De(13288892,{rough:.3}),2);x.position.set(0,i,t*.34),c.add(x);let b=new Ee(new Fi(.008,12,8),fc(16777215,0));b.position.set(e*.38,i*.55,t/2+.002),c.add(b);let M=new pe;M.position.set(0,i+r/2+.001,-t/2+r/2),c.add(M);let _=new pe;M.add(_);let E=Ze(e,s,r,.03,o,5);E.position.set(0,s/2,0),E.userData.joint="lapHingeL",_.add(E),h.userData.joint="lapHingeB";let y=De(n.body??14276045,{rough:.3,coat:.6});for(let G of[-1,1]){let $=G*e*.34,X=M.position.z,ce=M.position.y,O=.03,te=ce-.007-O,le=Ze(.06,te,.014,.006,y,2);le.position.set($,O+te/2,X-.008),le.userData.joint="lapHingeB",c.add(le);let Ce=St(r/2+.004,r/2+.004,.07,y,20);Ce.rotation.z=Math.PI/2,Ce.position.set($,ce,X),Ce.userData.joint=["lapHingeB","lapHingeL"],c.add(Ce)}let S=Ze(e*.95,s*.92,.006,.02,De(2500395,{rough:.18,coat:1}),2);S.position.set(0,s/2,r/2+.001),_.add(S);let C=e*.88,R=s*.82,I=document.createElement("canvas");I.width=640,I.height=Math.round(640*R/C);let F=new yn(I);F.colorSpace=rn,F.anisotropy=8;let V=new bt({color:0,emissive:16777215,emissiveMap:F,emissiveIntensity:0,roughness:.25,metalness:0}),D=new Ee(new Nt(C,R),V);return D.position.set(0,s/2+.004,r/2+.0043),D.userData.noAO=!0,D.userData.decal=!0,_.add(D),{root:l,baseG:c,base:h,lidPivot:M,lid:_,keys:f,space:g,led:b,screen:D,screenMat:V,screenTex:F,screenCanvas:I,W:e,D:t,T:i,LH:s,LT:r,setLid(G){M.rotation.x=Math.PI/2-G},screenCentre:new A(0,s/2,r/2+.01)}}function bo(n={}){let e=n.color??At.blue,t=n.size??1,i=new pe,s=new pe;i.add(s);let r=n.material??De(e,{rough:.26,coat:.9}),o=.36,a=.27,l=.11,c=.17,h=Ks(o,a,l),u=qn(h,c,r,{bevel:.05,seg:10,curve:40,smooth:!0}),f=a/2+.05+5e-4;u.position.y=f,s.add(u);let d=new wn;d.moveTo(-.03,.115),d.quadraticCurveTo(-.052,.04,-.138,.012),d.quadraticCurveTo(-.162,.004,-.156,.026),d.quadraticCurveTo(-.13,.062,-.128,.115),d.lineTo(-.03,.115);let p=qn(d,c*.72,r,{bevel:.026,seg:8,curve:28,smooth:!0});p.geometry.computeBoundingBox(),p.position.y=5e-4-p.geometry.boundingBox.min.y,s.add(p);let v=n.dotMaterial??De(16513266,{rough:.3,coat:.6}),m=[-1,0,1].map(g=>{let x=Wn(.03,v,24);return x.position.set(g*.085,f,c/2+.012),x.scale.set(1,1,.6),x.userData.inlay=!0,s.add(x),x.userData.y0=x.position.y,x});return i.scale.setScalar(t),{root:i,body:s,dots:m,shell:u,tail:p,H:f+a/2,talk(g,x=1){m.forEach((b,M)=>{let _=Math.max(0,Math.sin(g*9-M*.9));b.position.y=b.userData.y0+.028*_*x,b.scale.set(1,1+.25*_*x,.6)})}}}function Sc(n,e,t,i={}){let s=en(Math.round(256*n/Math.max(n,e))*2,Math.round(256*e/Math.max(n,e))*2,t),r=new bt({map:s,roughness:.65}),o=mn(i.edge??15986146,{rough:.7}),a=i.t??.012,l=Math.min(Math.min(n,e)*.08,a/2)*.999,c=Ze(n,e,a,l,o,2),h=new Ee(new Nt(Math.min(n*.96,n-2*l),Math.min(e*.96,e-2*l)),r);h.position.z=a/2+3e-4,h.userData.noAO=!0,h.userData.decal=!0;let u=new pe;return u.add(c,h),{g:u,tex:s,face:h,card:c}}var B0=null;function Ec(n=.25){let e=new pe,t=new pe;e.add(t),B0||(B0=en(256,256,(f,d)=>{let p=f.createRadialGradient(d/2,d/2,0,d/2,d/2,d/2);p.addColorStop(0,"#060504"),p.addColorStop(.62,"#0f0d0b"),p.addColorStop(.9,"#2b251e"),p.addColorStop(1,"#3b342b"),f.fillStyle=p,f.fillRect(0,0,d,d)}));let i=new Ee(new fn(n*1.02,72),new bt({map:B0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-2}));i.rotation.x=-Math.PI/2,i.position.y=.002,i.receiveShadow=!0,i.userData.decal=!0,t.add(i);let s=n*1.048,r=ti(s,Math.max(.006,n*.036),De(At.charcoal,{rough:.45}));r.rotation.x=Math.PI/2,r.position.y=.004,r.userData.pit=!0,t.add(r);let o=De(At.charcoal,{rough:.38,coat:.5}),a=n*.985,l=Math.asin(Math.min(1,.12/a)),c=new wn;c.absarc(0,0,a,Math.PI/2,Math.PI*1.5,!1),c.lineTo(0,a);let h=[-1,1].map(f=>{let d=new pe;d.position.set(f*s,.012,0),e.add(d);let p=qn(c,.018,o,{bevel:.005,seg:2,curve:40,inset:!0});return p.rotation.x=-Math.PI/2,p.position.x=-f*(s-.004),f>0&&(p.rotation.z=Math.PI),p.castShadow=!0,p.receiveShadow=!0,p.userData.pit=!0,d.add(p),{pivot:d,side:f}});e.visible=!1;function u(f,d){let p=Math.max(1e-4,f),v=d??Math.min(1,Math.max(0,(f-.55)/.4));t.scale.set(p,1,p),e.visible=f>.002;for(let m of h)m.pivot.scale.setScalar(p),m.pivot.position.x=m.side*s*p,m.pivot.rotation.z=m.side*l*v,m.pivot.visible=v<.985}return{g:e,set:u}}var sS={LOOP:12,targetY:.56,stillAt:7.4},yr=An,Ca=Math.PI*2,vt={wake:[1.15,1.75],shake:1.95,type:[2.45,4.35],lean:[4.55,4.82],enter:4.86,launch:[5.02,5.95],burst:6.45,look:[5.1,5.7],happy:[6.62,7.1],fade:[9.3,10.6],home:[9.7,10.8],close:[10.1,11.4]},Ra=new A(.04,yr+1.42,-.02),rS=Js([[0,.34],[vt.wake[0],.3,"io2"],[vt.wake[1],1.86,"outBack"],[vt.lean[0],1.86],[vt.lean[1],1.78,"io2"],[vt.enter+.08,1.9,"out2"],[vt.look[0],1.9],[vt.look[1],2.12,"io3"],[vt.close[0],2.12],[vt.close[1],.34,"io3"],[12,.34]]),k0=[];{let n=11,e=vt.type[0],t=()=>(n=n*16807%2147483647)/2147483647;for(;e<vt.type[1];)k0.push([e,Math.floor(t()*44)%44]),e+=.075+t()*.07+(t()<.12?.16:0)}var oS=2*11+10;function aS(n,e,t,i){n.fillStyle="#f6f1e6",n.fillRect(0,0,e,t),n.fillStyle="#e6dfd1",n.fillRect(0,0,e,34),["#c9c2b5","#c9c2b5","#c9c2b5"].forEach((c,h)=>{n.fillStyle=c,n.beginPath(),n.arc(22+h*20,17,6,0,Ca),n.fill()});let s=(c,h,u,f,d)=>{n.beginPath(),n.moveTo(c+d,h),n.arcTo(c+u,h,c+u,h+f,d),n.arcTo(c+u,h+f,c,h+f,d),n.arcTo(c,h+f,c,h,d),n.arcTo(c,h,c+u,h,d),n.closePath()};if(i.sent>0){let c=Mt(t-92,70,Te.out3(i.sent));if(n.fillStyle="#2f6fe8",s(e-330,c,290,58,22),n.fill(),n.fillStyle="rgba(255,255,255,0.9)",[[e-306,120],[e-176,70],[e-96,30]].forEach(([h,u])=>{s(h,c+22,u,14,7),n.fill()}),i.reply>0){n.save(),n.globalAlpha=i.reply,n.fillStyle="#fedb2b",n.strokeStyle="#171512",n.lineWidth=3;let h=64,u=c+112,f=22,d=7;n.beginPath();for(let p=0;p<=8;p++){let v=p/8*Ca-Math.PI/2,m=p%2?d:f;n.lineTo(h+Math.cos(v)*m,u+Math.sin(v)*m)}n.closePath(),n.fill(),n.stroke(),n.fillStyle="#d9d1c2",[0,1,2].forEach(p=>{n.beginPath(),n.arc(112+p*26,u,8+3*Math.max(0,Math.sin(i.time*7-p)),0,Ca),n.fill()}),n.restore()}}n.fillStyle="#ffffff",s(28,t-92,e-56,62,26),n.fill(),n.strokeStyle="#d4ccbd",n.lineWidth=3,s(28,t-92,e-56,62,26),n.stroke();let r=[70,38,96,54,82,44,66],o=56,a=i.sent>0?0:i.typed,l=a*470;n.fillStyle="#4b463f";for(let c of r){if(l<=0)break;let h=Math.min(c,l);s(o,t-70,h,18,9),n.fill(),o+=c+14,l-=c+14}i.cursor&&(n.fillStyle="#171512",n.fillRect(Math.min(o,e-120)+(a>0?-8:0),t-76,4,30)),n.fillStyle=a>.95&&i.sent===0?"#171512":"#cfc7b8",n.beginPath(),n.arc(e-64,t-61,20,0,Ca),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(e-64,t-52),n.lineTo(e-64,t-70),n.moveTo(e-72,t-63),n.lineTo(e-64,t-71),n.lineTo(e-56,t-63),n.stroke()}function lS(){let n=new pe;n.add(Gn());let e=bc(),t=-.2,i=.14,s=.3,r=1.72;e.root.position.set(t,yr,i),e.root.rotation.y=s,e.root.scale.setScalar(r),n.add(e.root);let o=e.screenCanvas.getContext("2d"),a="",l=new pe;l.position.set(.96,yr,.5),l.rotation.y=-.5,l.scale.setScalar(1.45),n.add(l);let c=De(At.blue,{rough:.28,coat:.8});l.add(_1(c));let h=y1(l,[0,.19,0],{period:3.4,n:10,height:.3,size:.075,alpha:.5}),u=Mc(.8),f=new Ee(dd(),u);f.castShadow=!1,f.userData.noAO=!0,n.add(f);let d=di(16765498,.7,0);n.add(d);let p=72,v=new lo(M1(),Mc(1.1),p);v.castShadow=!1,v.userData.noAO=!0,n.add(v);let m=[],g=[],x=[],b=[];for(let O=0;O<p;O++){let te=1-O/(p-1)*1.25,le=Math.sqrt(Math.max(0,1-te*te)),Ce=O*2.39996;m.push(new A(Math.cos(Ce)*le,te*.75+.1,Math.sin(Ce)*le).normalize()),g.push(.6+O*37%11/11*.65),x.push(.22+O*53%7/7*.26),b.push(O*1.7%Ca)}let M=new Dt,_=new Xt,E=new A,y=new A,S=new On,C=rd(e.base,.5),R={hx:e.W/2*r*1.14+.045,hz:e.D/2*r*1.14+.03,yaw:s},I={x:.96,z:.5,r:.17},F=Ii(n,[{t:vt.enter+.3,pos:[t,yr,i],n:12,spread:.16,size:.045,dur:.6,rise:.05,foot:R,avoid:[I]},{t:vt.happy[0]+.24,pos:[t,yr,i],n:10,spread:.14,size:.04,dur:.55,rise:.05,foot:R,avoid:[I]}]),V=fi(n,[{t:vt.launch[0]+.05,pos:[t,yr+.6,i-.14],n:8,spread:.3,color:16769674,size:.09},{t:vt.burst,pos:[Ra.x,Ra.y,Ra.z],n:16,spread:.75,color:16773296,size:.14,dur:1}]),D=new A,G=new A,$=new Xt,X=.112;function ce(O,te){let le=1-Ke(vt.wake[0]-.2,vt.wake[0],O)+Ke(vt.close[1]-.3,vt.close[1]+.3,O),Ce=Math.sin(te*2.2)*.5+.5,Ve=1-.025*Ce*le,oe=0,Oe=0,ee=Tt(O,vt.wake[0]-.18,.36);Ve-=.07*ee;let Ae=0;for(let[_e]of k0)Ae=Math.max(Ae,Tt(O,_e,.12));Ve-=.012*Ae,Oe+=.07*Ke(vt.lean[0],vt.lean[1],O)*(1-Ke(vt.enter-.04,vt.enter+.04,O));let L=Qt(O,vt.enter+.02,.32,.07,{crouch:.12,stretch:.1}),we=Qt(O,vt.happy[0],.26,.06),it=Qt(O,vt.happy[0]+.3,.24,.045);oe+=L.y+we.y+it.y,Ve*=L.sq*we.sq*it.sq,Ve-=.035*Tt(O,vt.close[1]-.25,.5),e.root.position.y=yr+oe,e.baseG.scale.set(1/Math.sqrt(Ve),Ve,1/Math.sqrt(Ve)),e.root.rotation.x=-Oe,e.root.rotation.z=.06*Zt(O,vt.wake[1],3.2,4)+.03*Math.sin(Math.PI*Re((O-vt.shake)/.4))*Math.sin(O*40),e.root.rotation.y=s+.05*Zt(O,vt.shake,4,5),sd(e.root,e.base,C,0,yr+oe),e.setLid(rS(O)+.025*Ce*le+.06*Zt(O,vt.wake[1],3.6,5)-.04*Tt(O,vt.enter,.2)),e.keys.forEach((_e,de)=>{let W=0;for(let[Fe,U]of k0)U===de&&(W=Math.max(W,Tt(O,Fe,.11)));de===oS&&(W=Math.max(W,Ke(vt.enter-.06,vt.enter,O)*(1-Ke(vt.enter+.18,vt.enter+.3,O))*1.5));let Me=1-.45*Math.min(1,W);_e.scale.y=Me,_e.position.y=_e.userData.y0-(1-Me)*.0085}),e.led.material.emissiveIntensity=le>.5?1.2+1.6*Ce:0;let Ue=Ke(vt.wake[0]+.25,vt.wake[1],O)*(1-Ke(vt.close[0]+.4,vt.close[1]-.2,O)),st=O>vt.wake[0]+.25&&O<vt.wake[0]+.5?.6+.4*Math.sin(O*90):1;e.screenMat.emissiveIntensity=1.15*Ue*st;let We={typed:Re((O-vt.type[0])/(vt.type[1]-vt.type[0])),sent:Re((O-vt.enter)/.45),reply:Ke(vt.burst-.2,vt.burst+.3,O),cursor:O<vt.enter&&Math.floor(te*2.4)%2===0,time:te},B=`${We.typed.toFixed(2)}|${We.sent.toFixed(2)}|${We.reply.toFixed(2)}|${We.cursor}|${We.reply>0?Math.floor(te*12):0}`;B!==a&&Ue>.001&&(aS(o,e.screenCanvas.width,e.screenCanvas.height,We),e.screenTex.needsUpdate=!0,a=B),e.root.updateMatrixWorld(!0),D.copy(e.screenCentre),e.lid.localToWorld(D),n.worldToLocal(D),e.lid.getWorldQuaternion($),G.set(0,0,1).applyQuaternion($);let Q=Re((O-vt.launch[0])/(vt.launch[1]-vt.launch[0])),Z=0;if(O>=vt.launch[0]&&O<vt.home[1]){let _e=Te.io3(Q);Z=Te.outBack(Re(Q*2.2));let de=G.clone().multiplyScalar(X*1.7*Math.max(Z,0)+.012),W=D.clone().add(de),Me=W.clone().lerp(Ra,.5);Me.x+=.32,Me.y+=.25;let Fe=W.clone().lerp(Me,_e),U=Me.clone().lerp(Ra,_e);f.position.lerpVectors(Fe,U,_e),Z*=1-.25*Tt(O,vt.burst-.3,.3)+.35*Tt(O,vt.burst,.35),f.position.y+=.03*Math.sin(te*2)*Ke(vt.launch[1],vt.launch[1]+.4,O);let ht=Te.io3(Re((O-vt.home[0])/(vt.home[1]-vt.home[0])));ht>0&&(f.position.lerp(D,ht),Z*=1-ht)}f.visible=Z>.001,f.scale.setScalar(Math.max(1e-4,Z*1.7)),f.rotation.set(.2*Math.sin(te*1.3),te*1.6+Q*Ca,.15*Math.sin(te*1.7)),d.position.copy(f.position),d.material.opacity=.5*Math.min(1,Z)*(.8+.2*Math.sin(te*5)),d.scale.setScalar(.75+.45*Tt(O,vt.burst,.5));let Se=0;for(let _e=0;_e<p;_e++){let de=vt.burst+_e%9*.02,W=(O-de)/3.6,Me=0;if(W>0&&W<1.6){let Fe=Te.out3(Re(W*1.6)),U=1-Ke(vt.fade[0]+_e%7*.08,vt.fade[1],O);y.copy(m[_e]).multiplyScalar(g[_e]*Fe).add(Ra),y.y+=.12*W+.02*Math.sin(te*1.6+b[_e]),Me=x[_e]*Te.outBack(Re(W*5))*U*(.8+.2*Math.sin(te*6+b[_e]))}if(Me<=.002){M.makeScale(0,0,0),v.setMatrixAt(_e,M);continue}S.set(.3*Math.sin(b[_e]),te*(1.2+_e%5*.2)+b[_e],0),_.setFromEuler(S),E.setScalar(Me),M.compose(y,_,E),v.setMatrixAt(_e,M),Se++}v.instanceMatrix.needsUpdate=!0,v.visible=Se>0,h(te,1),F(O),V(O);let ue=Math.min(1,Z)*(f.visible?1:0);return[{pos:f.position.clone(),color:16764746,intensity:.22*ue+.25*Tt(O,vt.burst,.8),distance:2.2},{pos:new A(t,yr+.6,i+.5),color:16773590,intensity:.09*Ue,distance:1.4}]}return{group:n,update:ce}}var q0={};vs(q0,{build:()=>SS,meta:()=>T1});var T1={LOOP:13,targetY:.52,stillAt:10},cS=new ut(10469631),hS=new ut(2761240),pi=An,fs=Math.PI*2,et={bow:[1.46,1.72],slide:[1.6,1.86],unbow:[1.86,2.16],wind:[3.56,3.82],fling:[3.82,3.92],release:3.89,fly:[3.89,4.42],suck:[4.42,4.82],lids:[4.62,4.88],rise:[4.92,5.1,5.28],gather:[5.78,6.06,5.92],tags:[6.5,6.66,6.82],tagFly:.55,scan:[7.34,7.86],best:7.92,bump:8.9,tick:8.98,cheer:9.1,bars:[9.4,9.55,9.7,9.85],tagsOut:[10.85,11.25],back:[11,11.14,11.28],sink:.5,lidsShut:[11.95,12.2],barsDown:[11.35,11.95],newSheet:[12.18,12.5]},Ia=1.25,Pa=[.5,.38,.26].map(n=>n*Ia),So=.15*Ia,pd=.21*Ia,z0=.036*Ia,uS=0,W0=.19*Ia,Tc=.034*Ia;function dS(n,e,t,i,s,r){let o=Ks(n,e,s);return o.holes.push(vc(n-2*i,e-2*i,Math.max(.006,s-i*.75))),qn(o,t,r,{bevel:.011,seg:6,curve:24,smooth:!0,inset:!0})}function fS(){let n=new pe,e=new pe;n.add(e);let t=De(At.yellow,{rough:.27,coat:.8}),i=mn(16578540,{rough:.5}),s=[],r=e,o=0;for(let a=0;a<3;a++){let l=Pa[a],c=W0-l/2,h=new pe;h.userData.base=new A(c-o,a===0?0:So+uS,0),h.userData.half=l/2,h.position.copy(h.userData.base),r.add(h);let u=dS(l,So,pd,z0,Tc,t);u.position.y=So/2,h.add(u);let f=Ze(l-2*z0+.006,So-2*z0+.006,pd-.055,.012,i,3);f.position.y=So/2,h.add(f),s.push(h),r=h,o=c}return{root:n,body:e,levels:s}}function b1(n,e,t,i,s=1,r=1){let o=(i<0?1:-1)*(t-Tc)*s,a=Tc*r,l=Math.cos(i),c=Math.sin(i);n.position.set(e.x+o-(o*l-a*c),e.y+a-(o*c+a*l),e.z),n.rotation.z=i}var kr={home:[-.5,.86],a:[-.6,.62],tray:[-.54,.38],b:[-.4,.2],toss:[-.46,.02],tap:[-.42,.12],c:[-.47,.44]},V0=[[.36,.42,"home","a",.16],[.98,.42,"a","tray",.15],[2.42,.46,"tray","b",.19],[3.04,.46,"b","toss",.19],[8.1,.34,"toss","tap",.05],[8.62,.58,"tap","tap",.19,{stretch:.22,crouch:.3}],[10.05,.62,"tap","tap",.17],[11.7,.46,"tap","c",.18],[12.32,.46,"c","home",.16]],w1=Js([[0,2.36],[.3,2.36],[.95,2.3,"io2"],[1.3,2.3],[1.46,2.7,"io2"],[2.12,2.7],[2.4,.92,"io3"],[3,.92],[3.06,.79,"io2"],[3.3,.79],[3.46,.9,"io2"],[7.98,.9],[8.1,.62,"io2"],[10.02,.62],[10.67,.62+fs,"io3"],[11.72,.62+fs],[12.02,3.72+fs,"io3"],[12.26,3.72+fs],[12.34,3.46+fs,"io2"],[12.8,3.46+fs],[13,2.36+fs,"io3"]]),pS=Js([[0,0],[et.bow[0],0],[et.bow[1],.36,"out2"],[et.unbow[0],.36],[et.unbow[1],-.08,"io2"],[2.32,0,"io2"],[et.wind[0],0],[et.wind[1],-.36,"io2"],[et.fling[1],.42,"out2"],[4.25,-.06,"io2"],[4.5,0,"io2"],[13,0]]),mS=Js([[0,0],[1.4,0],[1.56,.42,"io2"],[2.04,.42],[2.28,0,"io2"],[4.3,0],[4.5,-.12,"io2"],[4.95,-.12],[5.15,.05,"io2"],[7.85,.05],[8,-.1,"io2"],[8.55,-.1],[8.7,0,"io2"],[13,0]]);function fd(n){let e=kr.home,t=0,i=1,s=0,r=null;for(let u of V0){let[f,d,p,v]=u;if(n>=f+d){e=kr[v];continue}if(n>=f){let m=(n-f)/d;e=[Mt(kr[p][0],kr[v][0],m),Mt(kr[p][1],kr[v][1],m)],r=u}break}let o=0,a=0,l=0,c=0;for(let u of V0){let f=u[5]||{},d=Qt(n,u[0],u[1],u[4],f);d.u>=0&&(t=d.y);let p=d.sq-1;p>o&&(o=p),p<a&&(a=p);let v=f.ant??.18,m=f.settle??.5;if(u[2]!==u[3]&&n>=u[0]-v&&n<=u[0]+u[1]+m){let g=-.07*(f.crouch??.22)/.22,x;if(n<u[0])x=-.07*(1-d.sq)/.22;else if(d.u>=0)x=Mt(g,.16*Math.cos(Math.PI*d.u),Ke(0,.15,d.u));else{let b=n-u[0]-u[1];x=-.16*Math.exp(-b*7)*Math.cos(b*16)}x>l&&(l=x),x<c&&(c=x)}}i=1+o+a,s=l+c;let h=1-Ke(12.8,13,n);return i=1+(i-1)*h,s*=h,i*=1+.014*Math.sin(n*fs*6/13),{x:e[0],z:e[1],y:t,sq:i,lean:s+pS(n),yaw:w1(n),head:mS(n)}}function G0(n,e,t){e.root.position.set(n.x,pi+n.y,n.z),e.root.rotation.y=n.yaw;let i=1/Math.sqrt(n.sq);e.body.scale.set(i,n.sq,i);let s=-n.lean*.42,o=(W0-Pa[0]/2+(s<0?1:-1)*(Pa[0]/2-Tc))*i,a=Tc*n.sq,l=Math.cos(s),c=Math.sin(s);e.body.position.set(o-(o*l-a*c),a-(o*c+a*l),0),e.body.rotation.z=s;let h=S1(t-.05),u=S1(t-.1),d=.05*(Zt(t,.78,3.2,6)+Zt(t,1.4,3.2,6)+Zt(t,2.88,3.2,6)+Zt(t,3.5,3.2,6)+Zt(t,3.92,2.6,4)+Zt(t,9.2,3,5)+Zt(t,10.67,3,5)+Zt(t,12.16,3.2,6)+Zt(t,12.78,3.2,6))*(1-Ke(12.8,13,t)),p=e.levels[1],v=e.levels[2];b1(p,p.userData.base,p.userData.half,-(h*.25+d*.6)),b1(v,v.userData.base,v.userData.half,-(u*.3+n.head+d))}function S1(n){return fd(Math.max(0,n)).lean}function gS(){return en(300,400,(n,e,t)=>{n.fillStyle="#fdfbf6",n.fillRect(0,0,e,t),n.fillStyle="#2f6fe8",n.fillRect(0,0,e,54),n.fillStyle="#ffffff",n.fillRect(22,18,120,16),n.strokeStyle="#d6cfc3",n.lineWidth=3;for(let i=0;i<9;i++){let s=76+i*34;n.beginPath(),n.moveTo(16,s),n.lineTo(e-16,s),n.stroke()}for(let i=0;i<4;i++){let s=16+i*89;n.beginPath(),n.moveTo(s,76),n.lineTo(s,76+8*34),n.stroke()}n.fillStyle="#cfe0ff",n.fillRect(18,78,87,30),n.fillStyle="#fff1a8",n.fillRect(196,180,86,30),n.fillStyle="#8f8a83";for(let i=1;i<8;i++)n.fillRect(28,88+i*34,40+i*23%30,8),n.fillRect(118,88+i*34,50,8)})}function E1(n){let e=new Nt(.3,.4,10,10),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),l=t.getY(o);t.setZ(o,.009*Math.pow(a/.15,2)+.007*Math.pow(l/.2,2))}e.computeVertexNormals();let i=new bt({map:n,roughness:.75,side:vn}),s=new Ee(e,i);s.castShadow=!0,s.receiveShadow=!0;let r=new pe;return s.rotation.x=-Math.PI/2,r.add(s),r}function xS(){let n=new pe,e=De(At.blue,{rough:.33}),t=Ze(.44,.03,.54,.012,e,3);t.position.y=.015,n.add(t);let i=Ks(.44,.54,.05);i.holes.push(vc(.38,.48,.03));let s=qn(i,.06,e,{bevel:.008,seg:5,curve:24,smooth:!0});return s.rotation.x=-Math.PI/2,s.position.y=.03+.03-.008,n.add(s),n}function yS(){let n=new pe,e=Ze(.66,.15,.03,.012,mn(16513006,{rough:.55}),3);n.add(e);let t=new Fl().load("./assets/rfq-logo.png");t.colorSpace=rn,t.anisotropy=8;let i=new Ee(new Nt(.6,.11),new bt({map:t,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-1}));return i.position.z=.0155,i.userData.noAO=!0,n.add(i),n}function vS(){return new un({uniforms:{uTime:{value:0},uBoost:{value:0}},transparent:!0,depthWrite:!1,blending:Ai,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`})}function _S(){let n=new pe,e=De(At.charcoal,{rough:.35}),t=Ze(.74,.11,.36,.045,e,4);t.position.y=.055,n.add(t);let i=Ze(.8,.025,.42,.012,De(4868945,{rough:.5}),3);i.position.y=.0125,n.add(i);let s=new pe,r=.11+.46;s.position.y=r,n.add(s);let o=ti(.4,.064,e);s.add(o);let a=ti(.336,.017,De(At.yellow,{rough:.25}));a.position.z=.02,s.add(a);for(let d=0;d<10;d++){let p=d/10*fs,v=Wn(.016,oi(14146271,{rough:.25}),16);v.position.set(Math.cos(p)*.4,Math.sin(p)*.4,.058),s.add(v)}let l=vS(),c=new Ee(new fn(.33,96),l);c.position.z=.004,c.renderOrder=5,c.userData.noAO=!0,c.userData.glowFx=!0,s.add(c);let h=new Ee(new fn(.335,64),new bt({color:461596,roughness:1,side:vn}));h.position.z=-.012,s.add(h);let u=di(3107839,1.1,.1);u.position.z=-.02,s.add(u);let f=yS();return f.position.set(0,.025+.075,.196),n.add(f),{g:n,ringG:s,vmat:l,halo:u,RC:r}}function MS(n){let e=new pe,t=[new Hn(new A(0,1,0),-pi)],i=d=>(d.clippingPlanes=t,d.clipShadows=!0,d),s=i(De(16249318,{rough:.5,coat:.25,unique:!0})),r=i(De(n,{rough:.32,unique:!0})),o=i(De(At.charcoal,{rough:.4,unique:!0})),a=i(new bt({color:10469631,roughness:.2,emissive:16762938,emissiveIntensity:0})),l=Ze(.32,.2,.26,.03,s,4);l.position.y=.1,e.add(l);let c=Ze(.35,.025,.29,.01,o,3);c.position.y=.0125,e.add(c);for(let d=0;d<3;d++){let p=new wn;p.moveTo(0,0),p.lineTo(.106,0),p.lineTo(.106,.075),p.lineTo(0,0);let v=qn(p,.27,r,{bevel:.006,seg:2});v.position.set(-.16+d*.106,.198,0),e.add(v);let m=Ze(.006,.05,.22,.0025,a,1);m.position.set(-.16+d*.106+.106+.006+.003-5e-4,.198+.042,0),e.add(m)}let h=St(.03,.034,.17,r,24);h.position.set(.1,.3,-.07),e.add(h);let u=St(.039,.039,.022,o,24);u.position.set(.1,.385,-.07),e.add(u);let f=Ze(.075,.11,.02,.012,o,3);f.position.set(-.075,.055,.128),e.add(f);for(let d of[.035,.105]){let p=Ze(.05,.05,.016,.008,a,2);p.position.set(d,.12,.128),e.add(p)}return{g:e,winM:a,chimTop:[.1,.4,-.07]}}function bS(n){let e=new pe,t=new wn;t.moveTo(-.11,0),t.lineTo(-.055,.062),t.lineTo(.095,.062),t.quadraticCurveTo(.11,.062,.11,.047),t.lineTo(.11,-.047),t.quadraticCurveTo(.11,-.062,.095,-.062),t.lineTo(-.055,-.062),t.lineTo(-.11,0);let i=new pr;i.absarc(-.068,0,.012,0,fs,!0),t.holes.push(i);let s=new jt({color:16644332,roughness:.55,clearcoat:.2,emissive:16765770,emissiveIntensity:0}),r=qn(t,.014,s,{bevel:.004,seg:2,curve:12});e.add(r);let o=Ze(.045,.118,.018,.006,De(n,{rough:.35}),2);o.position.x=.083,e.add(o);for(let[u,f]of[[.024,.07],[0,.05],[-.024,.06]]){let d=Ze(f,.011,.02,.004,mn(9275263),1);d.position.set(-.003+(f-.07)/2,u,0),e.add(d)}let a=ti(.026,.0035,mn(At.charcoal),fs);a.position.set(-.068-.022,0,0),a.rotation.y=Math.PI/2,e.add(a);let l=new pe;l.position.set(.03,.035,.022),e.add(l);let c=St(.042,.042,.014,De(At.blue,{rough:.28}),32);c.rotation.x=Math.PI/2,l.add(c);let h=Aa([[-.018,0,.009],[-.004,-.014,.009],[.021,.016,.009]],.0058,De(16777215,{rough:.3}),{seg:24,radial:8});return l.add(h),l.scale.setScalar(1e-4),{g:e,paperM:s,badge:l}}function SS(){let n=new pe;n.add(Gn());let e=xS();e.position.set(-1.16,pi,.33),e.rotation.y=.38,n.add(e);let t=gS(),i=[0,1].map(B=>{let Q=E1(t);return Q.position.set(0,.0305+B*8e-4,0),Q.rotation.y=(B-.5)*.07,e.add(Q),Q}),s=E1(t);n.add(s);let r=new A;e.updateMatrixWorld(!0),r.set(0,.0305+2*8e-4,0),e.localToWorld(r);let o=_S();o.g.position.set(-.04,pi,-.52),n.add(o.g);let a=new A(-.04,pi+o.RC,-.52+.01),l=[At.blue,At.red,7172216],c=[[.64,.7],[1.12,.16],[.84,-.54]],h=[[.4,.4],[.76,.03],[.65,-.465]],u=[-.55,-.85,-1.05],f=(B,Q)=>{let Z=et.lids[0]+Q*.12,Se=et.back[Q]+.1,ue=Be=>Te.outBack(Re((B-Be)/.2)),_e=(Be,Qe)=>Te.inBack(Re((B-Be)/Qe)),de=(Be,Qe)=>Te.outBack(Re((B-Be)/Qe)),W=(Be,Qe)=>Te.in3(Re((B-Be)/Qe)),Me=et.gather[Q]+.02,Fe=et.back[Q]+1.02,U=Math.max(ue(Z)*(1-_e(Me+.16,.2)),ue(Se)*(1-_e(Fe+.32,.24))),ht=Math.max(de(Z+.1,.24)*(1-W(Me,.16)),de(Se+.04,.2)*(1-W(Fe,.2)));return{s:U,o:ht,c1:Me,c2:Fe}},d=.305,p=c.map(([B,Q],Z)=>{let Se=Ec(d);return Se.g.position.set(B,pi,Q),Se.g.rotation.y=u[Z],n.add(Se.g),Se}),v=1.18,m=l.map(B=>{let Q=MS(B);return n.add(Q.g),Q}),g=m.map(B=>x1(B.g,B.chimTop,{period:3.4,n:9,height:.3,size:.036,wiggle:.75,drift:.05})),x=[[-.36,.8,-.04],[.02,.84,-.12],[.38,.8,-.16]],b=l.map(B=>{let Q=bS(B);return n.add(Q.g),Q}),M=di(16766554,.55,0);n.add(M);let _=new pe;_.position.set(-.98,pi,-.7),_.rotation.y=.35,n.add(_);let E=Ze(.62,.03,.2,.012,De(15327958,{rough:.5}),3);E.position.y=.015,_.add(E);let S=[.16,.26,.38,.52].map((B,Q)=>{let Z=Ze(.1,B,.11,.03,De(At.blue,{rough:.3}),4);return Z.geometry.translate(0,B/2,0),Z.position.set(-.225+Q*.15,.03,0),_.add(Z),Z}),C=fS();n.add(C.root);let R=d*1.048+d*.036,I={tray:{x:-1.16,z:.33,hx:.23,hz:.28,yaw:.38},portal:{x:-.04,z:-.52,hx:.4,hz:.21,yaw:0},bars:{x:-.98,z:-.7,hx:.31,hz:.1,yaw:.35},hatch:c.map(([B,Q])=>({x:B,z:Q,r:R})),spot:h.map(([B,Q])=>({x:B,z:Q,r:.27}))},F=1.12,V=B=>({ox:(W0-Pa[0]/2)*F,oz:0,hx:Pa[0]/2*F+.004,hz:pd/2*F+.004,yaw:B}),D=B=>({hx:.175*v*1.2,hz:.145*v*1.2,yaw:u[B]}),G=Ii(n,[...V0.map(B=>({t:B[0]+B[1],pos:[kr[B[3]][0],pi,kr[B[3]][1]],n:7,spread:.16,size:.036,dur:.6,rise:.05,foot:V(w1(B[0]+B[1])),avoid:[I.tray,I.portal,I.bars]})),...c.map(([B,Q],Z)=>({t:et.rise[Z]+.12,pos:[B,pi,Q],n:9,spread:.22,size:.045,dur:.75,foot:{r:R},avoid:I.hatch.filter((Se,ue)=>ue!==Z)})),...h.map(([B,Q],Z)=>({t:et.gather[Z]+.42,pos:[B,pi,Q],n:7,spread:.18,size:.036,dur:.6,rise:.05,foot:D(Z),avoid:[...I.spot.filter((Se,ue)=>ue!==Z),...I.hatch,I.portal]})),...c.map(([B,Q],Z)=>({t:f(0,Z).c2+.2,pos:[B,pi,Q],n:6,spread:.2,size:.032,dur:.5,rise:.04,foot:{r:R},avoid:I.hatch.filter((Se,ue)=>ue!==Z)}))],{loop:T1.LOOP}),$=fi(n,[{t:et.suck[1]-.05,pos:[a.x,a.y,a.z+.05],n:12,spread:.45,color:12375295,size:.1},{t:et.tick,pos:[x[0][0],pi+x[0][1]+.08,x[0][2]+.05],n:10,spread:.3,color:16769674,size:.09},{t:et.tagsOut[0]+.25,pos:[x[1][0],pi+x[1][1],x[1][2]],n:10,spread:.4,color:16772784,size:.08}]),X=new A,ce=new Xt,O=new A,te=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([B,Q])=>new A(B*Pa[2]/2,So,Q*pd/2)),le=()=>{let B=-1/0,Q=0,Z=0;for(let Se of te)X.copy(Se),C.levels[2].localToWorld(X),B=Math.max(B,X.y),Q+=X.x/4,Z+=X.z/4;return{y:B,cx:Q,cz:Z}},Ce=new A,Ve=new Xt,oe=(B,Q,Z)=>{G0(fd(B),C,B),C.root.updateMatrixWorld(!0);let Se=C.levels[2];Q.set(0,So-.0015,0),Se.localToWorld(Q),Se.getWorldQuaternion(Z)},Oe=new A,ee=new Xt;oe(et.release,Oe,ee);let Ae=.1,L=.5,we=new A(a.x+Ae,a.y,a.z+.2),it=new Xt().setFromEuler(new On(Math.PI/2-.2,0,0)),Ue=new Xt,st=new A(0,0,1);function We(B,Q){let Z=Math.exp(-Math.max(0,B-et.suck[1])*3.5)*Ke(et.suck[0],et.suck[1],B)+.35*Tt(B,et.scan[0],et.scan[1]-et.scan[0])+.6*Tt(B,et.tagsOut[0],.6);o.vmat.uniforms.uTime.value=Q,o.vmat.uniforms.uBoost.value=Z,o.halo.material.opacity=.08+.2*Z;let Se=Zt(B,et.suck[1]-.04,2.5,4);o.g.scale.set(1+.012*Se,1-.024*Se,1+.012*Se),G0(fd(B),C,B),C.root.updateMatrixWorld(!0);let ue=!0;if(B<et.slide[0]||B>=et.newSheet[0]){if(s.position.copy(r),s.quaternion.setFromAxisAngle(new A(0,1,0),.38+.05),B>=et.newSheet[0]){let de=Re((B-et.newSheet[0])/(et.newSheet[1]-et.newSheet[0])),W=.4*(1-de)*Math.sin(de*9);s.rotation.z=W,s.position.y+=.35*(1-Te.out3(de))+.16*Math.abs(Math.sin(W))}}else if(B<et.release)if(oe(B,Ce,Ve),G0(fd(B),C,B),C.root.updateMatrixWorld(!0),B<et.slide[1]){let de=Te.io3(Re((B-et.slide[0])/(et.slide[1]-et.slide[0]))),W=Ce.y+.3,Me=de<.5?Mt(r.y,W,Te.out2(de/.5)):Mt(W,Ce.y,Te.in2((de-.5)/.5)),Fe=Te.io3(Re((de-.25)/.75));s.position.set(Mt(r.x,Ce.x,Fe),Me,Mt(r.z,Ce.z,Fe)),s.quaternion.setFromAxisAngle(new A(0,1,0),.43).slerp(Ve,de)}else s.position.copy(Ce),s.quaternion.copy(Ve);else if(B<et.fly[1]){let de=Re((B-et.fly[0])/(et.fly[1]-et.fly[0])),W=new A().lerpVectors(Oe,we,.5);W.y+=.36;let Me=new A().lerpVectors(Oe,W,de),Fe=new A().lerpVectors(W,we,de);s.position.lerpVectors(Me,Fe,de),s.quaternion.slerpQuaternions(ee,it,Te.io2(de)),s.quaternion.multiply(Ue.setFromAxisAngle(st,.7*Math.sin(Math.PI*de))),s.scale.setScalar(1-(1-L)*de)}else if(B<et.suck[1]){let de=Re((B-et.suck[0])/(et.suck[1]-et.suck[0])),W=de*5.5,Me=Ae*(1-de);s.position.set(a.x+Math.cos(W)*Me,a.y+Math.sin(W)*Me,Mt(we.z,a.z+.004,Te.in2(de))),s.quaternion.setFromEuler(new On(Math.PI/2-.2,0,W)),s.scale.setScalar(Math.max(.001,L*(1-Te.in2(de))))}else ue=!1;s.visible=ue,B<et.fly[0]?s.scale.setScalar(1):B>=et.newSheet[0]&&s.scale.setScalar(Math.max(.001,Te.outBack(Re((B-et.newSheet[0])/.16)))),m.forEach((de,W)=>{let Me=f(B,W);p[W].set(Me.s,Me.o);let[Fe,U]=c[W],[ht,Be]=h[W],Qe=Re((B-et.rise[W])/.5),ye=Mt(-.5,0,Te.outBack(Qe)),rt=Qt(B,et.gather[W],.42,.1,{crouch:.18}),Ye=Qt(B,et.back[W],.42,.1,{crouch:.18}),Xe=Fe,P=U;if(B>=et.gather[W]){let ne=Re((B-et.gather[W])/.42);Xe=Mt(Fe,ht,ne),P=Mt(U,Be,ne)}if(B>=et.back[W]){let ne=Re((B-et.back[W])/.42);Xe=Mt(ht,Fe,ne),P=Mt(Be,U,ne)}let T=Re((B-et.back[W]-.5)/et.sink);B>et.back[W]+.5&&(ye=Mt(0,-.5,Te.in3(T)));let Y=W===0?Qt(B,et.cheer,.4,.12):{y:0,sq:1},be=rt.sq*Ye.sq*Y.sq*(Qe<1?1+.12*Math.sin(Math.PI*Qe):1);de.g.position.set(Xe,pi+ye+rt.y+Ye.y+Y.y,P);let z=v/Math.sqrt(be);de.g.scale.set(z,v*be,z),de.g.rotation.y=u[W]+.12*Zt(B,et.rise[W]+.5,2,3),de.g.visible=B>et.rise[W]-.05&&!(B>et.back[W]+.5+et.sink+.02);let ae=W===0?Ke(et.best,et.best+.2,B)*(1-Ke(et.tagsOut[0],et.tagsOut[1],B)):0;de.winM.emissiveIntensity=1.45*ae,de.winM.color.copy(cS).lerp(hS,ae);let ge=Ke(et.tags[W]-.4,et.tags[W]-.1,B)*(1-Ke(et.tags[W]+.6,et.tags[W]+1,B));g[W](Q,de.g.visible?Ke(-.3,-.08,ye)*(1-ge):0)});let _e=Ke(et.best,et.best+.25,B)*(1-Ke(et.tagsOut[0],et.tagsOut[0]+.3,B));return b.forEach((de,W)=>{let Me=et.tags[W],Fe=B>Me&&B<et.tagsOut[1]+.05;if(de.g.visible=Fe,!Fe)return;let U=m[W].g,ht=new A(h[W][0],pi+.6,h[W][1]),Be=new A(...x[W]);Be.y+=pi;let Qe=Re((B-Me-.18)/et.tagFly),ye=Te.outBack(Re((B-Me)/.2)),rt=ht.clone().lerp(Be,.5);rt.y+=.32;let Ye=ht.clone().lerp(rt,Qe).lerp(rt.clone().lerp(Be,Qe),Qe);de.g.position.copy(Qe>0?Ye:ht);let Xe=.06*Math.sin(Q*2.1+W*1.7),P=1.4*ye*(.9+.1*Qe),T=Xe,Y=.012*Math.sin(Q*2.6+W);if(W===0?(P*=1+.22*_e,Y+=.09*_e,T*=1-_e):(P*=1-.12*_e,T+=.25*_e*(W===1?1:-1),Y-=.04*_e),W===0){let ae=Re((B-et.bump)/.45);Y+=.12*Math.sin(Math.PI*ae),de.g.rotation.set(0,Te.io3(ae)*fs,0)}else de.g.rotation.set(0,0,0);de.g.position.y+=Y,de.g.rotateZ(T);let be=Re((B-et.tagsOut[0])/(et.tagsOut[1]-et.tagsOut[0]));if(be>0&&(W===0?(de.g.position.lerp(a,Te.in3(be)),P*=1-.8*Te.in3(be)):P*=1-Te.inBack(be)),be===0){let ae=P*(.066*Math.abs(Math.cos(T))+.114*Math.abs(Math.sin(T))),ge=le();if(Math.hypot(de.g.position.x-ge.cx,de.g.position.z-ge.cz)<.22+.114*P){let ne=ge.y+.004-(de.g.position.y-ae);ne>0&&(de.g.position.y+=ne)}}de.g.scale.setScalar(Math.max(1e-4,P));let z=Tt(B,et.scan[0]+W*.16,.3);de.paperM.emissive.setHex(W===0&&_e>.01?16765770:12572415),de.paperM.emissiveIntensity=W===0?Math.max(.55*_e,.45*z):.45*z,W===0&&de.badge.scale.setScalar(Math.max(1e-4,Te.outBack(Re((B-et.tick)/.25))*(1-be)))}),M.position.copy(b[0].g.position),M.material.opacity=.75*_e,S.forEach((de,W)=>{let Me=Te.outBack(Re((B-et.bars[W])/.45)),Fe=Te.in3(Re((B-et.barsDown[0]-W*.05)/(et.barsDown[1]-et.barsDown[0]))),U=Math.max(1e-4,Me*(1-Fe));de.scale.set(1,U,1),de.visible=U>.002}),G(B),$(B),[{pos:new A(a.x,pi+.22,a.z+.3),color:5213439,intensity:.05+.18*Z,distance:1.6},{pos:new A(x[0][0],pi+x[0][1],x[0][2]+.25),color:16764762,intensity:.12*_e,distance:1.2}]}return{group:n,update:We}}var Y0={};vs(Y0,{build:()=>DS,meta:()=>A1});var A1={LOOP:15.5,targetY:.5,stillAt:12.7},_n=An,vr=Math.PI*2,X0=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},ve={aHop:.55,aTalk:[1.15,2.15],rings:[2.1,2.3,2.5],ringFly:.5,shiver:[2.85,3.3],lidUp:3.32,fixed:3.45,joy:3.85,aSpin:[3.95,4.55],aGlitch:13.55,aSlump:[13.7,14.5],aBack:14.6,bOpen:4,bRise:4.25,bLand:4.85,bTalk:[4.85,5.5],tagOut:5.35,tagFly:[5.55,6.05],bTalk2:[6.75,7.25],flip:[7.25,7.75],crtHops:[7.8,8.2,8.6],binOpen:8.55,crtJump:9.15,binShut:9.78,bSink:13.3,crtBack:13.85,drive:[9.3,10.65],ask:10.8,cTalk:[11,11.7],pageFlip:[11.7,12.1],circle:[12.1,12.55],answered:12.55,honk:12.85,driveBack:[13.2,14.75]},Xn={agent:[-1.32,.22],lap:[-.56,.6],agentNear:[-1.22,.3]},zt={agent:[.3,.98],lap:[.74,.56],crt0:[1.27,.02],bin:[1,-.82]},ps={agent:[-.42,-.5],cal:[-.05,-.9],park:[-1.18,-.42],stop:[.48,-1.15]},md=[ps.park,[-.85,-1.3],[0,-1.5],ps.stop],ES=.6,gd=(Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1])-ES)/3;function TS(n,e,t,i){i.fixed<.5?(n.fillStyle="#4a4d55",n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=5,n.lineJoin="round",n.beginPath(),n.moveTo(e*.62,0),n.lineTo(e*.55,t*.3),n.lineTo(e*.66,t*.45),n.lineTo(e*.57,t*.72),n.lineTo(e*.63,t),n.stroke(),n.beginPath(),n.moveTo(e*.55,t*.3),n.lineTo(e*.42,t*.38),n.stroke(),n.fillStyle="#dc4a3a",n.beginPath(),n.arc(e*.3,t*.5,34,0,vr),n.fill(),n.fillStyle="#ffffff",n.fillRect(e*.3-5,t*.5-20,10,26),n.fillRect(e*.3-5,t*.5+12,10,10)):(n.fillStyle="#f6f1e6",n.fillRect(0,0,e,t),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(e/2,t*.46,48,0,vr),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=12,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e/2-22,t*.47),n.lineTo(e/2-4,t*.47+18),n.lineTo(e/2+24,t*.47-16),n.stroke(),n.fillStyle="#d6cebf",X0(n,e/2-90,t*.75,180,14,7),n.fill())}function wS(){let n=en(256,144,(o,a,l)=>{o.fillStyle="#fedb2b",X0(o,0,0,a,l,18),o.fill(),o.fillStyle="#171512";for(let c=0,h=26;h<a-30;c++){let u=[4,8,3,6,10,4,3][c%7];o.fillRect(h,30,u,62),h+=u+[5,4,7,4,5,6][c%6]}o.fillRect(26,104,120,12)}),e=en(256,144,(o,a,l)=>{o.fillStyle="#fedb2b",X0(o,0,0,a,l,18),o.fill(),o.fillStyle="#2f6fe8",o.beginPath(),o.arc(70,72,38,0,vr),o.fill(),o.strokeStyle="#fff",o.lineWidth=10,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(52,73),o.lineTo(66,87),o.lineTo(90,58),o.stroke(),o.fillStyle="#171512",o.fillRect(126,50,100,12),o.fillRect(126,80,72,12)}),t=new pe,i=Ze(.17,.096,.008,.012,De(16106776,{rough:.4}),2);t.add(i);let s=new Ee(new Nt(.162,.088),new bt({map:n,roughness:.5}));s.position.z=.0043,s.userData.noAO=!0,s.userData.decal=!0,t.add(s);let r=new Ee(new Nt(.162,.088),new bt({map:e,roughness:.5}));return r.position.z=-.0043,r.rotation.y=Math.PI,r.userData.noAO=!0,r.userData.decal=!0,t.add(r),t}function AS(){let n=new pe,e=new pe;n.add(e);let t=De(13222580,{rough:.5,coat:.2}),i=Ze(.34,.29,.3,.06,t,4);i.position.y=.2,e.add(i);let s=Ze(.24,.2,.16,.06,t,4);s.position.set(0,.2,-.17),s.userData.inlay=!0,e.add(s);let r=Ze(.285,.225,.02,.04,De(12169634,{rough:.45,coat:.3}),4);r.position.set(0,.215,.146),r.userData.inlay=!0,e.add(r);let o=Ze(.245,.185,.02,.036,De(2961720,{rough:.1,coat:1}),4);o.position.set(0,.215,.152),o.userData.inlay=!0,e.add(o);let a=new Ee(new Nt(.09,.022),new Pn({color:16777215,transparent:!0,opacity:.18,depthWrite:!1}));a.position.set(-.05,.27,.1625),a.rotation.z=.5,a.userData.noAO=!0,a.userData.decal=!0,e.add(a);let l=St(.016,.016,.012,De(7172216),16);l.rotation.x=Math.PI/2,l.position.set(.12,.085,.152),l.userData.inlay=!0,e.add(l);let c=.0545;for(let[h,u]of[[-.1,.07],[.1,.07],[-.1,-.08],[.1,-.08]]){let f=St(.022,.026,c,De(7172216,{rough:.6}),16);f.position.set(h,5e-4+c/2,u),e.add(f)}return{g:n,body:e}}function RS(){let n=new pe,e=De(At.blue,{rough:.32,coat:.6}),t=[[0,0],[.14,0],[.155,.02],[.175,.3],[.165,.3],[.148,.03],[0,.03]],i=pn(new Oi(t.map(([m,g])=>new xe(m,g)),48),e);n.add(i);let s=pn(new fn(.15,32),mn(1712960));s.rotation.x=-Math.PI/2,s.position.y=.035,s.userData.decal=!0,n.add(s);let r=.185,o=r+.003,a=new pe;a.position.set(0,.3005,-o),n.add(a);let l=St(r,r,.028,e,48);l.position.set(0,.014,o),a.add(l);let c=Ze(.08,.02,.03,.01,De(16513266),2);c.position.set(0,.0385,o+.15),a.add(c);let h=en(128,128,(m,g)=>{m.strokeStyle="#ffffff",m.lineWidth=11,m.lineCap="round",m.beginPath(),m.arc(g/2,g/2,36,.3,vr-.9),m.stroke(),m.fillStyle="#ffffff",m.beginPath(),m.moveTo(g/2+44,g/2-34),m.lineTo(g/2+20,g/2-42),m.lineTo(g/2+40,g/2-10),m.closePath(),m.fill()}),u=m=>.155+(m-.02)*(.02/.28)+.0012,f=.13,d=.16,p=f/.165,v=new Ee(new cs(u(d+f/2),u(d-f/2),f,24,1,!0,-p/2,p),new bt({map:h,transparent:!0,roughness:.6,depthWrite:!1}));return v.position.y=d,v.userData.noAO=!0,v.userData.decal=!0,n.add(v),{g:n,hinge:a}}function CS(){let n=new pe,e=new pe;n.add(e);let t=De(At.red,{rough:.3,coat:.8}),i=De(16183524,{rough:.4,coat:.4}),s=.095,r=Ze(.5,.05,.22,.02,De(3816256,{rough:.6}),2);r.position.set(.02,s-.025,0),e.add(r);let o=Ze(.2,.2,.24,.05,t,4);o.position.set(.17,s+.1,0),e.add(o);let a=Ze(.06,.08,.2,.02,De(2765120,{rough:.1,coat:1}),2);a.position.set(.245,s+.145,0),a.userData.inlay=!0,e.add(a);let l=Ze(.34,.26,.26,.04,i,4);l.position.set(-.11,s+.13,0),e.add(l);let c=Ze(.3,.05,.262,.02,De(At.blue,{rough:.3}),2);c.position.set(-.11,s+.13,0),c.userData.inlay=!0,e.add(c);let h=Wn(.018,fc(16773575,2.5),12);h.position.set(.272,s+.05,.08),h.userData.inlay=!0,e.add(h);let u=h.clone();u.position.z=-.08,u.userData.inlay=!0,e.add(u);let f=.04,d=.018,p=f+d+5e-4,v=.152,m=De(2829360,{rough:.6}),g=[];for(let[x,b]of[[.17,v],[.17,-v],[-.16,v],[-.16,-v]]){let M=new pe;M.position.set(x,p,b),n.add(M);let _=ti(f,d,De(2829360,{rough:.85,coat:0}));M.add(_);let E=St(.026,.026,.03,De(15328216,{rough:.3}),20);E.rotation.x=Math.PI/2,E.userData.inlay=!0,M.add(E);let y=St(.012,.012,v-.015-.11,m,12);y.rotation.x=Math.PI/2,y.position.set(x,p,Math.sign(b)*(.11+(v-.015-.11)/2)),n.add(y),g.push(M)}return{g:n,body:e,wheels:g}}function PS(n,e){let t=new wn,i=n.length;for(let s=0;s<i;s++){let r=n[s],o=n[(s+i-1)%i],a=n[(s+1)%i],l=e[s],c=Math.hypot(o[0]-r[0],o[1]-r[1]),h=Math.hypot(a[0]-r[0],a[1]-r[1]),u=[r[0]+(o[0]-r[0])/c*l,r[1]+(o[1]-r[1])/c*l],f=[r[0]+(a[0]-r[0])/h*l,r[1]+(a[1]-r[1])/h*l];s===0?t.moveTo(u[0],u[1]):t.lineTo(u[0],u[1]),t.quadraticCurveTo(r[0],r[1],f[0],f[1])}return t.closePath(),t}function IS(){let n=new pe,e=De(3816256,{rough:.45}),t=.28,i=.32,s=.36,r=.34,o=.022,a=s*Math.tan(t),l=-s*Math.tan(i),c=qn(PS([[l,0],[a,0],[0,s]],[.012,.012,o]),r,e,{bevel:.007,seg:3,curve:16,inset:!0});c.rotation.y=-Math.PI/2,c.position.y=5e-4,n.add(c);let h=s+5e-4-.25*o*(Math.cos(t)+Math.cos(i)),u=.016,f=.0045,d=h+u+f+1e-4,p=d-(s+5e-4);for(let Ve of[-.09,.09]){let oe=ti(u,f,De(10130830,{rough:.3}));oe.position.set(Ve,d,0),oe.rotation.y=Math.PI/2,oe.userData.inlay=!0,n.add(oe)}let v=.3,m=.004,g=v+m,x=-(t-Math.asin(p*Math.sin(t)/g)),b=new pe;b.position.set(0,d,0),b.rotation.x=x,n.add(b);let M=document.createElement("canvas");M.width=256,M.height=256;let _=new yn(M);_.colorSpace=rn,_.anisotropy=8;let E=new bt({map:_,roughness:.7}),y=new Ee(new Nt(v,v),E);y.position.set(0,-m-v/2,0),y.userData.noAO=!0,b.add(y);let S=.0015,C=new pe;C.position.set(0,0,S),b.add(C);let R=document.createElement("canvas");R.width=256,R.height=256;let I=new yn(R);I.colorSpace=rn;let F=new pe;C.add(F);let V=new Ee(new Nt(v,v),new bt({map:I,roughness:.7}));V.position.y=-m-v/2,V.userData.noAO=!0,F.add(V);let D=new Ee(new Nt(v,v),mn(15854818,{rough:.8}));D.position.set(0,-m-v/2,-3e-4),D.rotation.y=Math.PI,D.userData.noAO=!0,F.add(D);let G=d-S*Math.sin(x),$=S*Math.cos(x),X=[Math.sin(i),-Math.cos(i)],ce=X[0]*(G-(s+5e-4))+X[1]*$,te=i+Math.asin((.001-ce)/g)-x-vr,le=(Ve,oe,Oe)=>{let ee=Ve.getContext("2d");ee.fillStyle="#fbf8f2",ee.fillRect(0,0,256,256),ee.fillStyle="#dc4a3a",ee.fillRect(0,0,256,54),ee.fillStyle="#ffffff";for(let Ae=0;Ae<oe;Ae++)ee.fillRect(24+Ae*24,22,14,10);ee.fillStyle="#cfc7b8";for(let Ae=0;Ae<4;Ae++)for(let L=0;L<5;L++)ee.beginPath(),ee.arc(40+L*44,92+Ae*44,9,0,vr),ee.fill();if(ee.fillStyle="#2f6fe8",ee.beginPath(),ee.arc(40+3*44,92+2*44,11,0,vr),ee.fill(),Oe>0){ee.strokeStyle="#dc4a3a",ee.lineWidth=7,ee.lineCap="round",ee.beginPath();let Ae=40+3*44,L=92+2*44;for(let we=0;we<=40*Oe;we++){let it=-1.9+we/40*vr*1.1,Ue=26+3*Math.sin(it*3),st=Ae+Math.cos(it)*Ue,We=L+Math.sin(it)*Ue*.9;we===0?ee.moveTo(st,We):ee.lineTo(st,We)}ee.stroke()}};le(R,2,0),I.needsUpdate=!0;let Ce="";return{g:n,flipPivot:C,flip:F,FLIP_END:te,setCircle(Ve){let oe=Ve.toFixed(2);oe!==Ce&&(Ce=oe,le(M,3,Ve),_.needsUpdate=!0)}}}function LS(){let n=ti(.05,.014,fc(7315711,3.2));return n.castShadow=!1,n.userData.noAO=!0,n}function DS(){let n=new pe;n.add(Gn());let e=De(At.blue,{rough:.24,coat:.95}),t=(L,[we,it],Ue=0)=>(L.position.set(we,_n,it),L.rotation.y=Ue,n.add(L),L),i=bo({material:e});t(i.root,Xn.agent,.9);let s=bc({w:.6,d:.42,lidH:.4});t(s.root,Xn.lap,.32);let r=rd(s.base,.5),o=s.screenCanvas.getContext("2d"),a="",l=ve.rings.map(()=>{let L=LS();return n.add(L),L}),c=bo({material:e});t(c.root,zt.agent,-.2);let h=Ec(.38);t(h.g,zt.lap);let u=bc({w:.56,d:.4,lidH:.38,body:15131354});t(u.root,zt.lap,-.45),u.setLid(0);let f=[new Hn(new A(0,1,0),-_n)];u.root.traverse(L=>{L.material&&(L.material=L.material.clone(),L.material.clippingPlanes=f,L.material.clipShadows=!0)});let d=wS();n.add(d),d.traverse(L=>{L.material&&(L.material=L.material.clone(),L.material.clippingPlanes=f,L.material.clipShadows=!0)});let p=AS();t(p.g,zt.crt0,-.35);let v=[new Hn(new A(0,1,0),-_n)];p.g.traverse(L=>{L.material&&(L.material=L.material.clone(),L.material.clippingPlanes=v,L.material.clipShadows=!0)});let m=Ec(.3);t(m.g,zt.crt0);let g=RS();t(g.g,zt.bin,-.5);let x=new A(zt.bin[0],_n+.33,zt.bin[1]),b=bo({material:e});t(b.root,ps.agent,.5);let M=IS();t(M.g,ps.cal,.12);let _=CS();n.add(_.g);let E=([L,we])=>new A(L,0,we),y=new Ir(E(md[0]),E(md[1]),E(md[2]),E(md[3])),S=y.getLength(),C=y.getTangent(1),R=Math.atan2(-C.z,C.x),I=(()=>{let L=new pe,we=De(16513266,{rough:.35,coat:.6}),it=qn(Ks(.24,.18,.07),.08,we,{bevel:.03,seg:8,curve:32,smooth:!0});it.position.y=.13,L.add(it);let Ue=new wn;Ue.moveTo(-.02,.078),Ue.quadraticCurveTo(-.035,.03,-.092,.012),Ue.quadraticCurveTo(-.108,.006,-.104,.021),Ue.quadraticCurveTo(-.087,.046,-.086,.078),Ue.lineTo(-.02,.078);let st=qn(Ue,.08*.72,we,{bevel:.017,seg:8,curve:28,smooth:!0});L.add(st);let We=en(128,128,Z=>{Z.fillStyle="#171512",Z.font="800 104px Manrope, Arial, sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText("?",64,70)}),B=en(128,128,Z=>{Z.strokeStyle="#2f6fe8",Z.lineWidth=16,Z.lineCap="round",Z.lineJoin="round",Z.beginPath(),Z.moveTo(30,68),Z.lineTo(54,92),Z.lineTo(100,38),Z.stroke()}),Q=new Ee(new Nt(.15,.15),new bt({map:We,transparent:!0,roughness:.5}));return Q.position.set(0,.13,.042),Q.userData.noAO=!0,L.add(Q),n.add(L),{g:L,face:Q,q:We,tk:B}})(),F=L=>({hx:.245,hz:.1,yaw:L}),V={hx:.19,hz:.22,oz:-.05,yaw:-.35},D={x:zt.bin[0],z:zt.bin[1],r:.19},G=Ii(n,[{t:ve.aHop+.42,pos:[Xn.agentNear[0],_n+.01,Xn.agentNear[1]],n:5,spread:.16,size:.035,dur:.5,foot:F(.9)},{t:ve.joy+.36,pos:[Xn.lap[0],_n+.01,Xn.lap[1]],n:7,spread:.3,size:.045,dur:.6,foot:{hx:.33,hz:.27,yaw:.32},avoid:[{x:Xn.agentNear[0],z:Xn.agentNear[1],r:.26}]},{t:ve.bLand,pos:[zt.lap[0],_n+.01,zt.lap[1]],n:8,spread:.3,size:.05,dur:.7,foot:{hx:.31,hz:.23,yaw:-.45},avoid:[{x:zt.agent[0],z:zt.agent[1],hx:.25,hz:.1,yaw:-.2}]},...ve.crtHops.map((L,we)=>{let it=(we+1)*gd/Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1]);return{t:L+.36,pos:[Mt(zt.crt0[0],zt.bin[0],it),_n+.01,Mt(zt.crt0[1],zt.bin[1],it)],n:5,spread:.16,size:.035,dur:.5,foot:V,avoid:[D]}}),{t:ve.binShut+.05,pos:[zt.bin[0],_n+.3,zt.bin[1]],n:6,spread:.2,size:.035,dur:.5,rise:.1,foot:{r:.205}},{t:ve.drive[1],pos:[ps.stop[0],_n+.01,ps.stop[1]],n:6,spread:.2,size:.035,dur:.5,foot:{hx:.3,hz:.19,yaw:R},avoid:[{x:ps.cal[0],z:ps.cal[1]-.008,hx:.18,hz:.12,yaw:.12},D]},{t:ve.crtBack+.75,pos:[zt.crt0[0],_n+.01,zt.crt0[1]],n:7,spread:.26,size:.045,dur:.6,foot:V}]),$=fi(n,[{t:ve.fixed,pos:[Xn.lap[0],_n+.42,Xn.lap[1]],n:10,spread:.32,color:12375295,size:.08},{t:ve.tagFly[1],pos:[zt.lap[0],_n+.12,zt.lap[1]],n:8,spread:.22,color:16769674,size:.07},{t:ve.flip[1],pos:[zt.lap[0],_n+.16,zt.lap[1]],n:8,spread:.22,color:12375295,size:.07},{t:ve.answered,pos:[ps.cal[0],_n+.42,ps.cal[1]],n:9,spread:.26,color:16767392,size:.07}]),X=new A,ce=new A,O=new xi([new A,new A,new A,new A,new A],!1,"centripetal"),te=new A(1,0,0),le=new A(0,1,0),Ce=new Xt,Ve=new Xt,oe=new Xt;function Oe(L,we,it){let Ue=Math.sin(we*2.4+it);L.body.position.set(0,0,0),L.body.rotation.x=0,L.body.scale.set(1+.014*Ue,1-.02*Ue,1+.014*Ue)}function ee(L,we){L.body.rotation.x=we,L.body.position.y=.05-(.05*Math.cos(we)-.035*Math.sin(we)),L.body.position.z=.035-(.05*Math.sin(we)+.035*Math.cos(we))}function Ae(L,we){Oe(i,we,0);let it=Qt(L,ve.aHop,.42,.13),Ue=Qt(L,ve.aBack,.42,.13),st=Xn.agent[0],We=Xn.agent[1];if(L>=ve.aHop){let gt=Re((L-ve.aHop)/.42);st=Mt(Xn.agent[0],Xn.agentNear[0],gt),We=Mt(Xn.agent[1],Xn.agentNear[1],gt)}if(L>=ve.aBack){let gt=Re((L-ve.aBack)/.42);st=Mt(Xn.agentNear[0],Xn.agent[0],gt),We=Mt(Xn.agentNear[1],Xn.agent[1],gt)}let B=Te.io3(Re((L-ve.aSpin[0])/(ve.aSpin[1]-ve.aSpin[0])));i.root.position.set(st,_n+it.y+Ue.y+.06*Math.sin(Math.PI*B),We),i.root.rotation.y=.9+B*vr,i.body.scale.y*=it.sq*Ue.sq,i.talk(we,Ke(ve.aTalk[0],ve.aTalk[0]+.1,L)*(1-Ke(ve.aTalk[1]-.1,ve.aTalk[1],L))),s.root.updateMatrixWorld(!0);let Q=s.screenCentre.clone();Q.z+=.004,s.lid.localToWorld(Q),n.worldToLocal(Q);let Z=new A(0,0,1).transformDirection(s.lid.matrixWorld);l.forEach((gt,re)=>{let Je=(L-ve.rings[re])/ve.ringFly;if(gt.visible=Je>0&&Je<1,!gt.visible)return;let dt=Q.x-st,Et=Q.z-We,kt=Math.hypot(dt,Et)||1,tn=new A(st+dt/kt*.3,_n+.2,We+Et/kt*.3),Vt=new A(-.52,.27,.06),on=new A(-.14,.22,.3);s.root.localToWorld(Vt),n.worldToLocal(Vt),s.root.localToWorld(on),n.worldToLocal(on);let Qn=Q.clone().addScaledVector(Z,.1);O.points=[tn,Vt,on,Qn,Q];let mi=Te.io2(Je);O.getPoint(mi,gt.position),O.getPoint(Math.min(1,mi+.02),ce),mi<.97?gt.lookAt(ce):gt.lookAt(gt.position.x-Z.x,gt.position.y-Z.y,gt.position.z-Z.z),gt.scale.setScalar(Math.sin(Math.PI*Math.min(1,Je*1.05))*(1-.45*Ke(.45,.8,Je))*1.1+.001)});let Se=L>=ve.fixed&&L<ve.aGlitch,ue=L>=ve.aGlitch&&L<ve.aGlitch+.25&&Math.floor(L*30)%2===0,_e=Js([[0,.92],[ve.shiver[1],.92],[ve.lidUp+.42,1.9,"outBack"],[ve.aSlump[0],1.9],[ve.aSlump[1],.92,"io3"],[15.5,.92]])(L),de=L>ve.shiver[0]&&L<ve.shiver[1]?.03*Math.sin(L*70):0,W=Qt(L,ve.joy,.36,.1);s.root.position.y=_n+W.y,s.baseG.scale.set(1/Math.sqrt(W.sq),W.sq,1/Math.sqrt(W.sq)),s.root.rotation.z=de+.05*Zt(L,ve.lidUp+.4,3,4),s.root.rotation.x=.06*(1-Ke(ve.shiver[1],ve.lidUp+.3,L)+Ke(ve.aSlump[0],ve.aSlump[1],L)),sd(s.root,s.base,r,0,_n+W.y),s.setLid(_e+.05*Zt(L,ve.lidUp+.42,3.4,5));let Me={fixed:Se&&!ue?1:0},Fe=`${Me.fixed}`;Fe!==a&&(TS(o,s.screenCanvas.width,s.screenCanvas.height,Me),s.screenTex.needsUpdate=!0,a=Fe),s.screenMat.emissiveIntensity=Me.fixed?1.1:.55+.1*Math.sin(we*9),Oe(c,we,1.3),c.talk(we,Math.max(Ke(ve.bTalk[0],ve.bTalk[0]+.1,L)*(1-Ke(ve.bTalk[1]-.1,ve.bTalk[1],L)),Ke(ve.bTalk2[0],ve.bTalk2[0]+.1,L)*(1-Ke(ve.bTalk2[1]-.1,ve.bTalk2[1],L))));let U=Tt(L,ve.binShut+.1,.4)+Tt(L,ve.tagFly[1]+.05,.35);ee(c,.18*U);let ht=Qt(L,ve.tagOut-.25,.3,.05);c.body.scale.y*=ht.sq;let Be=Te.out3(Re((L-ve.bOpen)/.25))*(1-Te.in3(Re((L-ve.bRise-.25)/.25))),Qe=Te.out3(Re((L-ve.bSink-.08)/.25))*(1-Te.in3(Re((L-ve.bSink-.8)/.28)));h.set(Math.max(Be,Qe));let ye=-.3,rt=1;if(L>=ve.bRise&&L<ve.bSink-.2){let gt=Re((L-ve.bRise)/(ve.bLand-ve.bRise)),re=L-ve.bLand;ye=-.14*(1-gt)+.64*gt*(1-gt),rt=re<0?1+.08*Math.sin(Math.PI*gt):1-.16*Math.exp(-re*9)*Math.cos(re*21)}else if(L>=ve.bSink-.2){let gt=(L-ve.bSink)/.5;ye=gt<0?0:Math.max(-.5,4*.12*gt*(1-gt)),rt=gt<1?Qt(L,ve.bSink,.5,0,{crouch:.18}).sq:1}u.root.position.y=_n+ye,u.root.visible=L>ve.bRise&&L<ve.bSink+.75,u.baseG.scale.set(1/Math.sqrt(rt),rt,1/Math.sqrt(rt)),u.root.rotation.y=-.45+.08*Zt(L,ve.bLand,2.4,4);let Ye=L>ve.tagOut&&L<ve.bSink+.75;if(d.visible=Ye,Ye){u.root.updateMatrixWorld(!0);let gt=new A(.04,u.T+u.LT+.001+.0052,.02);u.baseG.localToWorld(gt),n.worldToLocal(gt);let re=new A(zt.agent[0],_n+.5,zt.agent[1]),Je=Re((L-ve.tagFly[0])/(ve.tagFly[1]-ve.tagFly[0]));if(L<ve.tagFly[0]){let dt=Te.outBack(Re((L-ve.tagOut)/.2));d.position.copy(re),d.position.y+=.06*dt,d.scale.setScalar(Math.max(.001,1.3*dt)),d.quaternion.setFromAxisAngle(le,Mt(-.2+.2*Math.sin(we*5),-.45,Ke(ve.tagOut+.06,ve.tagFly[0],L)))}else{let dt=Te.io3(Je);re.y+=.06;let Et=re.clone().lerp(gt,.5);Et.y+=.3,d.position.copy(re.clone().lerp(Et,dt).lerp(Et.clone().lerp(gt,dt),dt));let kt=Re((L-ve.flip[0])/(ve.flip[1]-ve.flip[0])),tn=Te.ioBack(kt);Ce.setFromAxisAngle(le,-.45),Ve.setFromAxisAngle(te,-Math.PI/2*dt),oe.setFromAxisAngle(le,Math.PI*tn),d.quaternion.copy(Ce).multiply(Ve).multiply(oe),d.position.y+=.1105*Math.abs(Math.sin(Math.PI*tn))+.03*Math.sin(Math.PI*kt);let Vt=Tt(L,ve.tagFly[1],.18);d.scale.set(1.3*(1+.08*Vt),1.3*(1+.08*Vt),1.3*(1-.35*Vt)),d.position.y-=.0052*.35*Vt}}let Xe=Math.hypot(zt.bin[0]-zt.crt0[0],zt.bin[1]-zt.crt0[1]),P=0,T=0,Y=1,be=1;ve.crtHops.forEach((gt,re)=>{let Je=Qt(L,gt,.36,.06,{crouch:.16});L>=gt&&(P=Mt(re*gd,(re+1)*gd,Re((L-gt)/.36))),T+=Je.y,Y*=Je.sq});let z=.6,ae=Re((L-ve.crtJump)/z);Y*=Qt(L,ve.crtJump,z,0,{crouch:.16,stretch:.16}).sq,L>=ve.crtJump&&(P=Mt(3*gd,Xe,ae),T=4*.44*ae*(1-ae)+.1*ae,be=1-.85*Ke(.1,.9,ae));let ge=L>ve.crtJump+z&&L<ve.crtBack;if(L>=ve.crtBack){let gt=Re((L-ve.crtBack)/.75),re=L-ve.crtBack-.75;P=0,be=1,T=-.42*(1-gt)+1.2*gt*(1-gt),Y=re<0?1+.1*Math.sin(Math.PI*gt):1-.16*Math.exp(-re*9)*Math.cos(re*21)}let ne=zt.crt0[0]+(zt.bin[0]-zt.crt0[0])*P/Xe,se=zt.crt0[1]+(zt.bin[1]-zt.crt0[1])*P/Xe,Ne=(L>ve.crtHops[0]-.1&&L<ve.crtJump?1:0)*(1-Ke(ve.crtHops[2]+.3,ve.crtJump-.1,L));p.g.rotation.y=-.35+.12*Math.sin(L*9)*Ne,p.g.rotation.z=.08*Math.sin(L*9+1)*Ne,p.body.scale.set(be/Math.sqrt(Y),be*Y,be/Math.sqrt(Y)),p.g.position.set(ne,_n+T+.126*be/Math.sqrt(Y)*Math.abs(Math.sin(p.g.rotation.z)),se),p.g.visible=!ge,m.set(Te.out3(Re((L-ve.crtBack+.32)/.25))*(1-Te.in3(Re((L-ve.crtBack-.3)/.25))));let k=Te.outBack(Re((L-ve.binOpen)/.3))*(1-Te.in2(Re((L-ve.binShut)/.12)));g.hinge.rotation.x=-1.6*k-.12*Math.abs(Zt(L,ve.binShut+.12,4,6)),g.g.scale.y=1-.08*Tt(L,ve.binShut+.08,.25),g.g.rotation.z=.05*Zt(L,ve.binShut+.1,3.5,5),g.g.position.y=_n+.14*Math.abs(Math.sin(g.g.rotation.z)),Oe(b,we,2.6),b.talk(we,Ke(ve.cTalk[0],ve.cTalk[0]+.1,L)*(1-Ke(ve.cTalk[1]-.1,ve.cTalk[1],L)));let me=Qt(L,ve.cTalk[0]-.4,.36,.1);b.root.position.y=_n+me.y,b.body.scale.y*=me.sq;let he=Te.io3(Re((L-ve.drive[0])/(ve.drive[1]-ve.drive[0]))),qe=Te.io3(Re((L-ve.driveBack[0])/(ve.driveBack[1]-ve.driveBack[0]))),Pe=L<ve.driveBack[0]?he:1-qe;y.getPoint(Pe,X);let ke=y.getTangent(Math.min(.999,Math.max(.001,Pe))),ot=L>ve.drive[0]&&L<ve.drive[1]||L>ve.driveBack[0]&&L<ve.driveBack[1],Rt=Tt(L,ve.drive[1]-.05,.3)+Tt(L,ve.driveBack[1]-.05,.3),Ge=Qt(L,ve.honk,.26,.05);_.g.position.set(X.x,_n+Ge.y,X.z),_.body.position.y=ot?-.004*Math.abs(Math.sin(L*22)):0,_.g.rotation.y=Math.atan2(-ke.z,ke.x)+(L>=ve.driveBack[0]&&L<ve.driveBack[1]+.3,0),L>=ve.drive[1]&&L<ve.driveBack[0]&&(_.g.rotation.y=Math.atan2(-ke.z,ke.x)),_.body.rotation.z=-.07*Rt*(L<ve.driveBack[0]?1:-1)+.03*Math.sin(Math.PI*Re((L-ve.drive[0])/.3))*(L<ve.drive[0]+.3?1:0),_.body.scale.y=Ge.sq;let mt=Pe*S;_.wheels.forEach(gt=>{gt.rotation.z=-mt/.058});let Pt=Te.outBack(Re((L-ve.ask)/.3))*(1-Te.inBack(Re((L-ve.driveBack[0]+.25)/.25)));I.g.visible=Pt>.001,I.g.position.set(ps.stop[0]-.05,_n+.48+.02*Math.sin(we*3),ps.stop[1]+.05),I.g.scale.setScalar(Math.max(.001,Pt*(1+.15*Tt(L,ve.answered,.3)))),I.g.rotation.y=-.2+.1*Math.sin(we*1.7),I.face.material.map=L>=ve.answered?I.tk:I.q;let tt=Te.io3(Re((L-ve.pageFlip[0])/(ve.pageFlip[1]-ve.pageFlip[0]))),Lt=Te.io3(Re((L-(A1.LOOP-.5))/.42));return M.flipPivot.rotation.x=M.FLIP_END*(tt-Lt),M.setCircle(Ke(ve.circle[0],ve.circle[1],L)*(1-Ke(ve.driveBack[1]+.2,ve.driveBack[1]+.5,L))),G(L),$(L),[{pos:new A(Xn.lap[0],_n+.4,Xn.lap[1]+.3),color:8038143,intensity:.12*Tt(L,ve.fixed,.9),distance:1.2}]}return{group:n,update:Ae}}var Z0={};vs(Z0,{build:()=>kS,meta:()=>NS});var NS={LOOP:10.2,targetY:.5,stillAt:5.9},Rs=An,wc=Math.PI*2,ms=Rs+.34,C1=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},Gt={think:[.9,1.65,2.4,3.15],cardOut:.42,slide:.62,leadTalk:[4.05,4.9],gather:[4.55,5.15],merge:5.2,verdict:5.35,bookOpen:6.35,file:[6.55,7.05],bookShut:7.1,cheer:[7.6,7.75,7.9,8.05,8.2]},Hr=[[-.86,.6],[-1.16,-.12],[1.16,-.12],[.86,.6]],$0=(n,e)=>{let t=Math.atan2(-n,-e);return t+(0-t)*.38},xd=[0,-1.08],La=.22,Xi=new A(0,ms+8e-4+.0065,-.38),zr=[-.1,.3];function R1(n){return(e,t,i)=>{e.fillStyle="#fbf8f2",e.fillRect(0,0,t,i),e.lineCap="round",e.lineJoin="round";let s=t/2,r=i*.46;if(n==="news"){e.fillStyle="#dc4a3a",e.fillRect(t*.16,i*.16,t*.68,i*.08),e.fillStyle="#9a958e";for(let o=0;o<6;o++)e.fillRect(t*.16,i*(.34+o*.085),t*(o%3===2?.42:.68),i*.035)}else if(n==="market")e.strokeStyle="#2f6fe8",e.lineWidth=t*.06,e.beginPath(),e.moveTo(t*.18,i*.66),e.lineTo(t*.4,i*.44),e.lineTo(t*.56,i*.56),e.lineTo(t*.8,i*.3),e.stroke(),e.beginPath(),e.moveTo(t*.62,i*.29),e.lineTo(t*.81,i*.29),e.lineTo(t*.81,i*.45),e.stroke();else if(n==="season"){e.fillStyle="#dc4a3a",C1(e,t*.2,i*.2,t*.6,i*.12,8),e.fill(),e.fillStyle="#cfc7b8";for(let o=0;o<3;o++)for(let a=0;a<4;a++)e.beginPath(),e.arc(t*(.28+a*.15),i*(.44+o*.12),t*.035,0,wc),e.fill();e.fillStyle="#fedb2b",e.beginPath(),e.arc(t*.58,i*.56,t*.05,0,wc),e.fill()}else n==="trend"?(e.strokeStyle="#3a3b40",e.lineWidth=t*.09,e.beginPath(),e.moveTo(t*.24,i*.62),e.lineTo(t*.7,i*.34),e.stroke(),e.strokeStyle="#fedb2b",e.lineWidth=t*.11,e.beginPath(),e.moveTo(t*.56,i*.42),e.lineTo(t*.6,i*.4),e.stroke(),e.strokeStyle="#9a958e",e.lineWidth=t*.025,e.beginPath(),e.moveTo(t*.42,i*.52),e.lineTo(t*.32,i*.78),e.moveTo(t*.42,i*.52),e.lineTo(t*.52,i*.78),e.stroke()):n==="verdict"&&(e.fillStyle="#2f6fe8",e.beginPath(),e.moveTo(s,i*.16),e.lineTo(t*.8,i*.46),e.lineTo(t*.61,i*.46),e.lineTo(t*.61,i*.8),e.lineTo(t*.39,i*.8),e.lineTo(t*.39,i*.46),e.lineTo(t*.2,i*.46),e.closePath(),e.fill())}}function US(){let n=new pe,e=en(256,192,(o,a,l)=>{o.fillStyle="#fbf8f2",o.fillRect(0,0,a,l),o.fillStyle="#dc4a3a",o.fillRect(18,16,a-36,22),o.fillStyle="#a49e95";for(let c=0;c<6;c++)o.fillRect(18,56+c*20,(a-48)/2,9),o.fillRect(a/2+6,56+c*20,(a-48)/2,9)}),t=new bt({map:e,roughness:.75,side:vn}),i=new Nt(.2,.15,12,1),s=i.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o);s.setZ(o,-.05*(Math.abs(a)/.1)**1.5)}i.computeVertexNormals();let r=new Ee(i,t);return r.castShadow=!0,n.add(r),n}function OS(){let n=new wn;[[-.09,-.05],[-.03,.01],[.01,-.02],[.06,.03],[.04,.05],[.1,.06],[.09,0],[.075,.015],[.01,-.05],[-.03,-.02],[-.075,-.07]].forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.closePath();let t=qn(n,.03,De(At.blue,{rough:.25,coat:.9}),{bevel:.008,seg:3});t.scale.setScalar(1.2);let i=new pe;return i.add(t),i}function FS(){let n=new pe,e=en(128,128,(s,r,o)=>{s.fillStyle="#fbf8f2",s.fillRect(0,0,r,o),s.fillStyle="#dc4a3a",s.fillRect(0,0,r,32),s.fillStyle="#cfc7b8";for(let a=0;a<3;a++)for(let l=0;l<4;l++)s.beginPath(),s.arc(22+l*28,52+a*26,7,0,wc),s.fill();s.fillStyle="#fedb2b",s.beginPath(),s.arc(22+2*28,78,9,0,wc),s.fill()}),t=Ze(.15,.15,.03,.018,mn(15986146,{rough:.6}),3);n.add(t);let i=new Ee(new Nt(.14,.14),new bt({map:e,roughness:.6}));i.position.z=.0155,i.userData.noAO=!0,n.add(i);for(let s of[-.04,.04]){let r=ti(.014,.005,De(7172216,{rough:.3}));r.position.set(s,.076,0),r.rotation.y=Math.PI/2,n.add(r)}return n}function BS(){let n=new pe,e=De(3092790,{rough:.3,coat:.8}),t=De(14264622,{rough:.26,coat:.9}),i=new pe;i.rotation.z=.5,n.add(i);let s=(o,a)=>(o.rotation.z=Math.PI/2,o.position.x=a,i.add(o),o);s(St(.019,.019,.07,e,40),-.082),s(St(.025,.025,.08,e,40),-.01),s(St(.031,.031,.085,e,40),.07),s(St(.031,.0365,.03,e,40),.126),s(St(.011,.012,.03,e,24),-.13);for(let[o,a]of[[.0205,-.047],[.0265,.03],[.0325,.111],[.0372,.141],[.0125,-.145]]){let l=ti(o,.0042,t);l.rotation.y=Math.PI/2,l.position.x=a,i.add(l)}let r=new Ee(new fn(.031,40),new jt({color:3108840,roughness:.06,clearcoat:1,clearcoatRoughness:.04,metalness:.1}));return r.rotation.y=Math.PI/2,r.position.x=.1395,i.add(r),i.scale.setScalar(1.08),n}function kS(){let n=new pe;n.add(Gn());let e=De(6964520,{rough:.38,coat:.9}),t=new pe;n.add(t);let i=wa([[0,0],[.7,0],[.76,.012],[.775,.03],[.76,.048],[.7,.056],[0,.056]],e,24,96);i.position.y=ms-.056,t.add(i);let s=en(1024,1024,(ee,Ae,L)=>{ee.fillStyle="#704a2c",ee.fillRect(0,0,Ae,L);let we=5,it=Ae/we;for(let Ue=0;Ue<we;Ue++){ee.fillStyle=["rgba(255,226,190,.05)","rgba(40,20,8,.07)","rgba(255,226,190,.08)","rgba(40,20,8,.04)","rgba(255,226,190,.03)"][Ue],ee.fillRect(Ue*it,0,it,L);let st=Ue*977+13,We=()=>(st=st*16807%2147483647)/2147483647;for(let B=0;B<46;B++){let Q=Ue*it+We()*it,Z=2+We()*7,Se=We()*6,ue=We()<.62;ee.strokeStyle=ue?`rgba(48,26,10,${.08+We()*.16})`:`rgba(255,222,180,${.05+We()*.08})`,ee.lineWidth=.8+We()*2.6,ee.beginPath();for(let _e=0;_e<=L;_e+=16){let de=Q+Math.sin(_e/(90+We()*4)+Se)*Z;_e?ee.lineTo(de,_e):ee.moveTo(de,_e)}ee.stroke()}ee.fillStyle="rgba(30,16,6,.35)",ee.fillRect(Ue*it-1,0,2,L)}}),r=new jt({map:s,roughness:.4,metalness:0,clearcoat:.85,clearcoatRoughness:.14}),o=new Ee(new fn(.704,96),r);o.rotation.set(-Math.PI/2,0,.35),o.position.y=ms+8e-4,o.receiveShadow=!0,o.userData.decal=!0,t.add(o);let a=new Ee(new Wi(.632,.641,128),De(14723618,{rough:.22,coat:1}));a.rotation.x=-Math.PI/2,a.position.y=ms+.0016,a.userData.noAO=!0,a.userData.decal=!0,t.add(a);let l=.035,c=ms-.056-(Rs+l),h=St(.06,.08,c,De(3816256,{rough:.4}),32);h.position.y=Rs+l+c/2,t.add(h);let u=St(.26,.3,l,De(3816256,{rough:.4}),48);u.position.y=Rs+5e-4+l/2-5e-4,t.add(u);let f=De(3421756,{rough:.26,coat:1}),d=De(16513266,{rough:.3,coat:.6}),p=De(2895153,{rough:.3}),v=Hr.map(([ee,Ae])=>{let L=bo({material:f,dotMaterial:d,size:.95});return L.root.position.set(ee,Rs,Ae),L.root.rotation.y=$0(ee,Ae),n.add(L.root),L}),m=bo({material:De(At.yellow,{rough:.24,coat:1}),dotMaterial:p,size:1.25});m.root.position.set(xd[0],Rs+La,xd[1]),n.add(m.root);let g=new fr([[0,0],[.27,0],[.285,.015],[.29,La-.02],[.275,La],[0,La]].map(([ee,Ae])=>new xe(ee,Ae))).getPoints(32).map(ee=>new xe(Math.max(0,ee.x),Math.min(La,Math.max(5e-4,ee.y)))),x=pn(new Oi(g,64),De(3421756,{rough:.35,coat:.7}));x.position.set(xd[0],Rs,xd[1]),n.add(x);let b=[US(),OS(),FS(),BS()];b.forEach((ee,Ae)=>{n.add(ee),ee.userData.seat=Hr[Ae]});let _=["news","market","season","trend"].map(ee=>{let Ae=Sc(.19,.25,R1(ee));return Ae.g.rotation.order="YXZ",n.add(Ae.g),Ae}),E=Sc(.25,.34,R1("verdict"));E.g.rotation.order="YXZ",n.add(E.g);let y=new pe;y.position.set(zr[0],ms,zr[1]),y.rotation.y=.12,n.add(y);let S=.5,C=.34,R=.055,I=De(At.blue,{rough:.38,coat:.5}),F=.008,V=R-2*F,D=Ze(S-.02,V,C-.02,.01,mn(16513266,{rough:.85}),2);D.position.set(.005,F+V/2,0),y.add(D);let G=Ze(S,F,C,.006,I,2);G.position.y=F/2,y.add(G);let $=Ze(.016,V,C,.006,I,2);$.position.set(-S/2+.008,F+V/2,0),y.add($);let X=new pe;X.position.set(-S/2,F+V+F/2,0),y.add(X);let ce=Ze(S,.008,C,.006,I,2);ce.position.set(S/2,0,0),X.add(ce);let O=new Ee(new Nt(.36,.142),new bt({map:en(512,204,(ee,Ae,L)=>{ee.fillStyle="#fbf8f2",C1(ee,4,4,Ae-8,L-8,26),ee.fill(),ee.fillStyle="#171512",ee.textAlign="center",ee.textBaseline="middle";let we=88;do ee.font=`600 ${we}px Caveat, "Segoe Print", cursive`,we-=4;while(ee.measureText("Paper trading").width>Ae-70&&we>40);ee.fillText("Paper trading",Ae/2,L/2+4)}),roughness:.6}));O.rotation.x=-Math.PI/2,O.position.set(S/2-.005,.0043,.01),O.userData.noAO=!0,O.userData.decal=!0,X.add(O);let te=Ze(.012,.01,C+.004,.004,De(At.yellow,{rough:.3}),2);te.position.set(S*.925,.002,0),te.userData.inlay=!0,X.add(te);let le=Ii(n,[{t:Gt.bookShut+.02,pos:[zr[0],ms+.002,zr[1]],n:7,spread:.22,size:.035,dur:.55,rise:.05,foot:{hx:.27,hz:.19,yaw:.12}},...Hr.map(([ee,Ae],L)=>({t:Gt.cheer[L]+.3,pos:[ee,Rs+.01,Ae],n:5,spread:.16,size:.03,dur:.45,foot:{hx:.235,hz:.1,yaw:$0(ee,Ae)}}))]),Ce=fi(n,[{t:Gt.merge,pos:[Xi.x,Xi.y+.42,Xi.z+.1],n:14,spread:.42,color:12375295,size:.1},{t:Gt.bookShut,pos:[zr[0],ms+.08,zr[1]],n:9,spread:.3,color:16769674,size:.08}]),Ve=new A,oe=new A;function Oe(ee,Ae){v.forEach((Q,Z)=>{let Se=Math.sin(Ae*2.3+Z*1.4),ue=Gt.think[Z],_e=Qt(ee,ue+Gt.cardOut-.18,.3,.05),de=Qt(ee,Gt.cheer[Z],.3,.09);Q.root.position.y=Rs+_e.y+de.y;let W=_e.sq*de.sq*(1-.02*Se);Q.body.scale.set(1/Math.sqrt(W),W,1/Math.sqrt(W)),Q.talk(Ae,Ke(ue,ue+.1,ee)*(1-Ke(ue+Gt.cardOut,ue+Gt.cardOut+.1,ee)));let Me=Tt(ee,ue+Gt.cardOut,Gt.slide+.3),Fe=$0(Hr[Z][0],Hr[Z][1]);Q.root.rotation.y=Fe+.25*Me*(Hr[Z][0]<0?1:-1);let U=.1*Me;Q.body.rotation.x=U,Q.body.position.set(0,.05-(.05*Math.cos(U)-.035*Math.sin(U)),.035-(.05*Math.sin(U)+.035*Math.cos(U)))});{let Q=Math.sin(Ae*2+.7),Z=Qt(ee,Gt.verdict-.2,.34,.08),Se=Qt(ee,Gt.cheer[4],.34,.1);m.root.position.y=Rs+La+Z.y+Se.y;let ue=Z.sq*Se.sq*(1-.018*Q);m.body.scale.set(1/Math.sqrt(ue),ue,1/Math.sqrt(ue)),m.talk(Ae,Ke(Gt.leadTalk[0],Gt.leadTalk[0]+.1,ee)*(1-Ke(Gt.leadTalk[1]-.1,Gt.leadTalk[1],ee))),m.root.rotation.y=.12*Math.sin(Ae*.9)+.35*Tt(ee,Gt.file[0]-.1,.9)}b.forEach((Q,Z)=>{let[Se,ue]=Hr[Z],_e=Gt.think[Z],de=Tt(ee,_e,.6);Q.position.set(Se*1,Rs+.74+.025*Math.sin(Ae*1.8+Z)+.06*de,ue),Q.rotation.set(.15*Math.sin(Ae*1.1+Z),.45*Math.sin(Ae*.7+Z*2)+de*wc*.5,0),Q.scale.setScalar(1.45*(1+.25*de))});let L=Te.io3(Re((ee-Gt.gather[0])/(Gt.gather[1]-Gt.gather[0]))),we=Re((ee-Gt.gather[1])/(Gt.merge-Gt.gather[1])),it=Te.io3(Ke(0,.75,we));_.forEach((Q,Z)=>{let Se=Gt.think[Z]+Gt.cardOut,[ue,_e]=Hr[Z],de=ee>Se-.02&&ee<Gt.merge+.07;if(Q.g.visible=de,!de)return;let W=Ve.set(ue*.72,ms+.02,_e*.72),Me=(Z-1.5)*.18,Fe=oe.set(Xi.x+(Z-1.5)*.24,Xi.y,Xi.z+.1-Math.abs(Z-1.5)*.035),U=Re((ee-Se-.18)/Gt.slide),ht=Te.outBack(Re((ee-Se)/.22)),Be=Te.io3(U);if(Q.g.position.lerpVectors(W,Fe,Be),Q.g.position.y+=.16*ht*(1-Be)+.05*Math.sin(Math.PI*Be),Q.g.rotation.set(Mt(-.2,-Math.PI/2,Ke(0,.5,U)),Math.atan2(-ue,-_e)*(1-Be)+Me*Be,0),L>0){let Qe=new A(Xi.x+(Z-1.5)*.215*(1-it),Xi.y+.42,Xi.z+.1+(Z-1.5)*.02);Q.g.position.lerp(Qe,L),Q.g.rotation.x=Mt(Q.g.rotation.x,-.12,L),Q.g.rotation.y=Mt(Q.g.rotation.y,0,L)}Q.g.scale.setScalar(Math.max(.001,ht*(1-Ke(Gt.merge-.1,Gt.merge+.05,ee))))});let Ue=Te.outBack(Re((ee-Gt.bookOpen)/.3))*(1-Te.in3(Re((ee-Gt.bookShut+.06)/.12))),st=ee>Gt.merge-.02&&(ee<Gt.file[1]+.004||ee<Gt.bookShut+.1&&1.9*Ue>.07);E.g.visible=st;let We=0;if(st){let Q=Te.outBack(Re((ee-Gt.merge)/.35)),Z=new A(Xi.x,Xi.y+.44+.02*Math.sin(Ae*2.5),Xi.z+.12),Se=Te.io3(Re((ee-Gt.file[0])/(Gt.file[1]-Gt.file[0]))),ue=new A(zr[0]+.02,ms+(R-.008)+.0049+.001,zr[1]),_e=Z.clone().lerp(ue,.5);_e.y+=.22,E.g.position.copy(Z.clone().lerp(_e,Se).lerp(_e.clone().lerp(ue,Se),Se)),E.g.rotation.set(Mt(-.1,-Math.PI/2,Ke(0,.75,Se)),.25*Math.sin(Ae*1.2)*(1-Se)+.12*Se,0),We=Q*(1-.3*Se),E.g.scale.setScalar(Math.max(.001,We*1.15))}X.rotation.z=1.9*Ue+.1*Math.abs(Zt(ee,Gt.bookShut+.06,4,6));let B=Qt(ee,Gt.bookShut+.15,.3,.05);return y.position.y=ms+B.y,y.scale.set(1+.08*Tt(ee,Gt.bookShut+.04,.18),1-.18*Tt(ee,Gt.bookShut+.04,.18),1),le(ee),Ce(ee),[{pos:new A(Xi.x,ms+.5,Xi.z+.4),color:9417983,intensity:.14*(st?We:0)+.1*Tt(ee,Gt.merge,.6),distance:1.4}]}return{group:n,update:Oe}}var K0={};vs(K0,{build:()=>qS,meta:()=>J0});var J0={LOOP:11.5,targetY:.52,stillAt:6.6},Jn=An,In=Math.PI*2,Vr=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},yt={crouch:.75,fly:[1.05,1.75],scan:[2,3],tags:[3,3.25,3.5,3.75],tagRise:.65,land:[4.45,5.05],ring:[5.15,6.15],lang:6.75,joy:7.55,home:[8.6,9.1]},ni=[-.4,.22],Gr=1.45,gs=[1,-.12],Yi=[.68,.36],P1=[.2,-.9],HS=1.25,Li=new A(ni[0],Jn+.98,ni[1]),Wr=[["egg",[-.06,-.06],90,"#f2b81c"],["toast",[.15,.1],160,"#c98a46"],["tomato",[-.17,.14],20,"#dc4a3a"],["berries",[.15,-.19],40,"#2f4fb8"]];function zS(n,e,t,i){n.save(),n.translate(e,t),n.fillStyle="#ffffff",n.beginPath(),n.arc(0,0,i,0,In),n.fill(),n.strokeStyle="#e8e1d4",n.lineWidth=i*.05,n.beginPath(),n.arc(0,0,i*.8,0,In),n.stroke();let s=i/.43,r=(o,a)=>[o*s,a*s];{let[o,a]=r(-.06,-.06);n.fillStyle="#fffdf6",n.strokeStyle="#efe7d8",n.lineWidth=3,n.beginPath();for(let l=0;l<=48;l++){let c=l/48*In,h=.13*s*(1+.12*Math.sin(c*3+1)+.06*Math.sin(c*5));n.lineTo(o+Math.cos(c)*h,a-Math.sin(c)*h)}n.fill(),n.stroke(),n.fillStyle="#ffb81f",n.beginPath(),n.arc(o+.012*s,a-.01*s,.052*s,0,In),n.fill()}{let[o,a]=r(.15,.1);[[0,0,.25],[.05,.03,-.35]].forEach(([l,c,h])=>{n.save(),n.translate(o+l*s,a+c*s),n.rotate(-h),n.fillStyle="#c98a46",Vr(n,-.085*s,-.08*s,.17*s,.16*s,.03*s),n.fill(),n.fillStyle="#f0cf8e",Vr(n,-.072*s,-.067*s,.144*s,.134*s,.022*s),n.fill(),n.restore()})}{let[o,a]=r(-.17,.14);[[0,0],[.07,.03],[.02,.075]].forEach(([l,c])=>{n.fillStyle="#c8321f",n.beginPath(),n.arc(o+l*s,a+c*s,.045*s,0,In),n.fill(),n.fillStyle="#ec6a4f",n.beginPath(),n.arc(o+l*s,a+c*s,.032*s,0,In),n.fill()})}{let[o,a]=r(.15,-.19);n.fillStyle="#2f4fb8",[[0,0],[.045,.012],[.018,.045],[-.03,.03],[.06,.055]].forEach(([l,c])=>{n.beginPath(),n.arc(o+l*s,a+c*s,.024*s,0,In),n.fill()})}n.restore()}function GS(n,e,t){let i=e/2,s=e/2;n.fillStyle="#b8291a",n.beginPath(),n.arc(i,i,s,0,In),n.fill(),n.fillStyle="#d8401c",n.beginPath(),n.arc(i,i,s*.9,0,In),n.fill();for(let r=0;r<6;r++){let o=r/6*In+.3,a=i+Math.cos(o)*s*.5,l=i+Math.sin(o)*s*.5;n.save(),n.translate(a,l),n.rotate(o),n.fillStyle="#e8682a",n.beginPath(),n.ellipse(0,0,s*.25,s*.17,0,0,In),n.fill(),n.fillStyle="#f7cf6e";for(let c=-1;c<=1;c++)n.beginPath(),n.ellipse(s*.02*c,s*.07*c,s*.04,s*.025,.6,0,In),n.fill();n.restore()}n.fillStyle="#e25a28",n.beginPath(),n.arc(i,i,s*.17,0,In),n.fill()}function VS(n,e,t,i){n.fillStyle="#f7f2e8",n.fillRect(0,0,e,t),n.fillStyle="#171512",n.font="500 44px Newsreader, Georgia, serif",n.textBaseline="middle",n.textAlign="left",n.fillText("Nourish",34,64),n.fillStyle="#171512",Vr(n,e-128,40,96,50,25),n.fill(),n.fillStyle="#ffffff",n.textAlign="center",i.ar?(n.font='700 34px "Noto Naskh Arabic", "Geeza Pro", Tahoma, Arial, sans-serif',n.fillText("\u0639",e-80,66)):(n.font="700 26px Manrope, Arial, sans-serif",n.fillText("EN",e-80,66));let s=e/2,r=t*.42,o=e*.3;if(i.mode==="scan"){let a=o*1.32,l=o*.4;n.fillStyle="#e4dccd",Vr(n,s-a,r-a,2*a,2*a,22),n.fill(),zS(n,s,r,o*1.12),n.strokeStyle="#171512",n.lineWidth=10,n.lineCap="round",[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([c,h])=>{n.beginPath(),n.moveTo(s+c*a,r+h*(a-l)),n.lineTo(s+c*a,r+h*a),n.lineTo(s+c*(a-l),r+h*a),n.stroke()}),i.scanK>0&&(n.fillStyle="rgba(47,111,232,0.9)",Vr(n,s-a+8,r-a+6+i.scanK*(2*a-20),2*a-16,9,4),n.fill());for(let c=0;c<4;c++)i.got[c]>0&&(n.globalAlpha=i.got[c],n.fillStyle=Wr[c][3],n.beginPath(),n.arc(s-66+c*44,t*.82,15,0,In),n.fill(),n.globalAlpha=1)}else{if(n.lineCap="round",n.strokeStyle="#e6dfd2",n.lineWidth=34,n.beginPath(),n.arc(s,r,o,0,In),n.stroke(),n.strokeStyle="#f2b81c",n.beginPath(),n.arc(s,r,o,-Math.PI/2,-Math.PI/2+In*.72*i.ring),n.stroke(),n.fillStyle="#171512",n.font="700 74px Manrope, Arial, sans-serif",n.textAlign="center",n.fillText(String(Math.round(310*i.ring)),s,r-6),n.fillStyle="#7b7468",n.font="600 26px Manrope, Arial, sans-serif",n.fillText(i.ar?"\u0633\u0639\u0631\u0629":"kcal",s,r+46),i.mode==="home"){n.save(),n.translate(s,t*.8);let l=1-.12*i.tap;n.scale(l,l),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,0,54,0,In),n.fill(),n.fillStyle="#ffffff",Vr(n,-26,-17,52,36,8),n.fill(),Vr(n,-10,-24,20,10,4),n.fill(),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,1,11,0,In),n.fill(),n.restore()}let a=Wr.map(l=>l[3]);for(let l=0;l<4&&i.mode==="result";l++){let c=t*.7+l*46,h=Re(i.ring*4-l);n.globalAlpha=h,n.fillStyle=a[l],n.beginPath(),n.arc(i.ar?e-56:56,c,13,0,In),n.fill(),n.fillStyle="#d9d1c2",Vr(n,i.ar?e-92-[150,190,110,130][l]:92,c-8,[150,190,110,130][l],16,8),n.fill(),n.globalAlpha=1}i.check>0&&(n.save(),n.translate(s+o*.82,r-o*.82),n.scale(i.check,i.check),n.fillStyle="#2f6fe8",n.beginPath(),n.arc(0,0,30,0,In),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.lineJoin="round",n.beginPath(),n.moveTo(-13,1),n.lineTo(-3,11),n.lineTo(14,-10),n.stroke(),n.restore())}}function WS(n,e){return(t,i,s)=>{t.fillStyle="#fffdf8",t.fillRect(0,0,i,s),t.fillStyle=e,t.beginPath(),t.arc(s*.5,s*.5,s*.2,0,In),t.fill(),t.fillStyle="#171512",t.font=`800 ${Math.round(s*.46)}px Manrope, Arial, sans-serif`,t.textBaseline="middle",t.textAlign="left";let r=String(n);t.fillText(r,s*.9,s*.54);let o=t.measureText(r).width;t.fillStyle="#7b7468",t.font=`700 ${Math.round(s*.3)}px Manrope, Arial, sans-serif`,t.fillText("kcal",s*.9+o+s*.12,s*.58)}}function qS(){let n=new pe;n.add(Gn());let e=.007,t=en(256,256,(W,Me,Fe)=>{W.fillStyle="#9b9389",W.fillRect(0,0,Me,Fe);for(let U=0;U<Me;U+=4)W.fillStyle=U/4%2?"rgba(255,248,236,.10)":"rgba(60,48,34,.08)",W.fillRect(U,0,2,Fe),W.fillStyle=U/4%2?"rgba(60,48,34,.07)":"rgba(255,248,236,.08)",W.fillRect(0,U,Me,2)});t.wrapS=t.wrapT=Vi,t.repeat.set(2.4,2.4);let i=1.66,s=.86,r=.11,o=ni[0]-.02,a=ni[1]+.03,l=new wn;l.moveTo(-i/2+r,-s/2),l.lineTo(i/2-r,-s/2),l.quadraticCurveTo(i/2,-s/2,i/2,-s/2+r),l.lineTo(i/2,s/2-r),l.quadraticCurveTo(i/2,s/2,i/2-r,s/2),l.lineTo(-i/2+r,s/2),l.quadraticCurveTo(-i/2,s/2,-i/2,s/2-r),l.lineTo(-i/2,-s/2+r),l.quadraticCurveTo(-i/2,-s/2,-i/2+r,-s/2);let c=qn(l,e,new bt({map:t,roughness:.92,metalness:0}),{bevel:.002,seg:2,curve:12});c.rotation.set(-Math.PI/2,0,.04),c.position.set(o,Jn+e/2,a),c.castShadow=!1,c.receiveShadow=!0,n.add(c);let h=new pe;h.position.set(ni[0],Jn+e,ni[1]),h.scale.setScalar(Gr),n.add(h);let u=new jt({color:16579318,roughness:.18,clearcoat:1,clearcoatRoughness:.08}),f=wa([[0,.012],[.2,.012],[.3,.02],[.4,.05],[.425,.058],[.43,.05],[.33,.012],[.22,0],[0,0]].reverse(),u,40,96);f.geometry.computeBoundingBox();let d=-f.geometry.boundingBox.min.y;f.position.y=d,h.add(f);let p={};{let W=new pe,Me=new wn;for(let Be=0;Be<=120;Be++){let Qe=Be/120*In,ye=.118*(1+.09*Math.sin(Qe*3+1)+.045*Math.sin(Qe*5+.4)+.02*Math.sin(Qe*9)),rt=Math.cos(Qe)*ye*1.05,Ye=Math.sin(Qe)*ye;Be===0?Me.moveTo(rt,Ye):Me.lineTo(rt,Ye)}let Fe=qn(Me,.022,new jt({color:16776695,roughness:.35,clearcoat:.6,clearcoatRoughness:.2}),{bevel:.0095,seg:6,curve:12,smooth:!0});Fe.rotation.x=-Math.PI/2,Fe.position.y=.01124,W.add(Fe);let U=new jt({color:16758815,roughness:.15,clearcoat:1,clearcoatRoughness:.05,emissive:16751872,emissiveIntensity:0}),ht=pn(new Fi(.052,40,20,0,In,0,Math.PI/2),U);ht.scale.y=.75,ht.position.set(.012,.01874,-.01),W.add(ht),p.egg={g:W,flash:[U]}}{let W=new pe,Me=De(13208134,{rough:.7,coat:.1}),Fe=mn(15781774,{rough:.9}),ht=((Be,Qe)=>{let ye=Be/2,rt=Qe/2,Ye=.018,Xe=new wn;return Xe.moveTo(-ye+Ye,-rt),Xe.lineTo(ye-Ye,-rt),Xe.quadraticCurveTo(ye,-rt,ye,-rt+Ye),Xe.lineTo(ye,rt*.12),Xe.bezierCurveTo(ye+.03,rt*.32,ye+.026,rt+.004,ye*.52,rt),Xe.bezierCurveTo(ye*.2,rt+.016,-ye*.2,rt+.016,-ye*.52,rt),Xe.bezierCurveTo(-ye-.026,rt+.004,-ye-.03,rt*.32,-ye,rt*.12),Xe.lineTo(-ye,-rt+Ye),Xe.quadraticCurveTo(-ye,-rt,-ye+Ye,-rt),Xe})(.15,.15);[[[0,.01743,0],[-.0278,.2498,.0124]],[[.05,.0508,.03],[-.0207,-.3501,.0124]]].forEach(([Be,Qe])=>{let ye=new pe;ye.position.set(...Be),ye.rotation.set(...Qe),W.add(ye);let rt=qn(ht,.03,Me,{bevel:.008,seg:5,curve:24,smooth:!0});rt.rotation.x=-Math.PI/2,ye.add(rt);let Ye=qn(ht,.032,Fe,{bevel:.004,seg:2,curve:24,smooth:!0});Ye.scale.set(.83,.83,1),Ye.rotation.x=-Math.PI/2,ye.add(Ye)}),p.toast={g:W,flash:[Me]}}{let W=new pe,Me=De(At.red,{rough:.25,coat:.9}),Fe=new jt({map:en(256,256,GS),roughness:.42,clearcoat:.35,clearcoatRoughness:.3});[[[0,.0083,0],[-.0236,3e-4,-.0281]],[[.07,.01564,.03],[.6466,1.2362,-.6183]],[[.02,.02839,.075],[-2.8046,.5184,2.9838]]].forEach(([U,ht])=>{let Be=St(.045,.045,.014,Me,32);Be.position.set(...U),Be.rotation.set(...ht),W.add(Be);let Qe=new Ee(new fn(.0445,40),Fe);Qe.rotation.x=-Math.PI/2,Qe.position.y=.0072,Qe.receiveShadow=!0,Be.add(Qe)}),p.tomato={g:W,flash:[Me]}}{let W=new pe,Me=De(3100600,{rough:.3,coat:.6});[[0,.02537,0],[.05,.02756,.008],[.02,.02457,.05],[-.035,.0239,.035],[.0233,.0655,.0193]].forEach(([Fe,U,ht])=>{let Be=Wn(.024,Me,20);Be.position.set(Fe,U,ht),W.add(Be)}),p.berries={g:W,flash:[Me]}}Wr.forEach(([W,[Me,Fe]])=>{p[W].g.position.set(Me,.012+d,Fe),h.add(p[W].g)});let v=oi(14014685,{rough:.22}),m=new pe;m.position.set(ni[0]-.52*Gr,Jn+e,ni[1]+.02),m.rotation.y=.12,m.scale.setScalar(1.3),n.add(m);let g=Ze(.03,.012,.26,.006,v,2);g.position.set(0,.006,.06),m.add(g);for(let W=0;W<4;W++){let Me=Ze(.006,.008,.08,.003,v,1);Me.position.set(-.012+W*.008,.004,-.12),m.add(Me)}let x=Ze(.04,.014,.46,.008,v,2);x.position.set(ni[0]+.53*Gr,Jn+e+.007,ni[1]+.02),x.rotation.y=-.1,n.add(x);let b=new pe;b.position.set(P1[0],Jn,P1[1]),b.scale.setScalar(HS),n.add(b);let M=new jt({color:15962624,emissive:16742912,emissiveIntensity:.2,roughness:.32,clearcoat:.35,clearcoatRoughness:.15}),_=pn(new cs(.0884,.0774,.2,64,1,!0),M);_.position.y=.128,b.add(_);let E=new Ee(new fn(.0884,64),new jt({color:16756258,emissive:16747520,emissiveIntensity:.12,roughness:.14,clearcoat:1}));E.rotation.x=-Math.PI/2,E.position.y=.228,b.add(E);let y=Aa([[.03,.06,.012],[.034,.25,.006],[.04,.34,0],[.06,.375,0],[.1,.39,0]],.0085,De(At.blue,{rough:.3,coat:.8}));b.add(y);let S=new jt({color:16054527,roughness:.04,transparent:!0,opacity:.1,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1,side:vn}),C=[[0,0],[.078,0],[.085,.007],[.1,.3],[.098,.307],[.093,.302],[.078,.028],[0,.028]].map(([W,Me])=>new xe(W,Me)),R=new Ee(new Oi(C,64),S);R.renderOrder=4,R.userData.noAO=!0,b.add(R);let I=new pe;I.scale.setScalar(1.22),n.add(I);let F=new pe;I.add(F);let V=.34,D=.66,G=.05,$=De(At.blue,{rough:.26,coat:.9}),X=Ze(V,D,G,.06,$,5);X.position.y=D/2,F.add(X);let ce=De(1908516,{rough:.1,coat:1}),O=Ze(V-.03,D-.03,.006,.048,ce,3);O.position.set(0,D/2,G/2+.001),F.add(O);let te=document.createElement("canvas");te.width=340,te.height=640;let le=new yn(te);le.colorSpace=rn,le.anisotropy=8;let Ce=new bt({color:0,emissive:16777215,emissiveMap:le,emissiveIntensity:1.05,roughness:.3}),Ve=new Ee(new Nt(V-.05,D-.06),Ce);Ve.position.set(0,D/2,G/2+.0055),Ve.userData.noAO=!0,F.add(Ve);let oe=Ze(.12,.12,.02,.03,De(2447296,{rough:.3}),3);oe.position.set(-.07,D-.11,-G/2-.006),F.add(oe);let Oe=De(1381914,{rough:.05,coat:1});[[-.095,D-.085],[-.045,D-.135]].forEach(([W,Me])=>{let Fe=St(.02,.02,.014,Oe,24);Fe.rotation.x=Math.PI/2,Fe.position.set(W,Me,-G/2-.016),F.add(Fe)});let ee=Wn(.009,new bt({color:0,emissive:16774877,emissiveIntensity:0}),12);ee.position.set(-.045,D-.085,-G/2-.017),F.add(ee);let Ae=te.getContext("2d"),L="",we=new Pn({color:7314687,transparent:!0,opacity:0,blending:Ai,depthWrite:!1,side:vn,fog:!1}),it=new Ee(new El(.62,.8,48,1,!0),we);it.userData.noAO=!0,it.userData.glowFx=!0,it.renderOrder=6,n.add(it);let Ue=new Ee(new Wi(0,.03,4,1),new Pn({color:9417983,transparent:!0,opacity:0,blending:Ai,depthWrite:!1,fog:!1}));Ue.geometry=new Nt(.035,1.18),Ue.rotation.x=-Math.PI/2,Ue.userData.noAO=!0,Ue.userData.glowFx=!0,n.add(Ue);let st=di(16777215,.5,0);n.add(st);let We=Wr.map(([,,W,Me])=>{let Fe=Sc(.3,.125,WS(W,Me));return n.add(Fe.g),Fe}),B=[{x:ni[0],z:ni[1],r:.43*Gr+.01}],Q=Ii(n,[{t:yt.fly[0]+.02,pos:[gs[0],Jn+.01,gs[1]],n:6,spread:.22,size:.04,dur:.5,foot:{hx:.19,hz:.035,yaw:-.3},avoid:B},{t:yt.land[1],pos:[Yi[0],Jn+.01,Yi[1]],n:7,spread:.26,size:.045,dur:.55,foot:{hx:.19,hz:.035,yaw:-.18},avoid:B},{t:yt.joy+.42,pos:[Yi[0],Jn+.01,Yi[1]],n:6,spread:.22,size:.04,dur:.5,foot:{r:.195},avoid:B},{t:yt.home[1],pos:[gs[0],Jn+.01,gs[1]],n:6,spread:.22,size:.04,dur:.5,foot:{hx:.19,hz:.035,yaw:-.3},avoid:B}]),Z=fi(n,[{t:yt.ring[1],pos:[Yi[0]+.1,Jn+.75,Yi[1]],n:10,spread:.3,color:16769674,size:.08},...Wr.map(([,[W,Me]],Fe)=>({t:yt.tags[Fe]-.05,pos:[ni[0]+W*Gr,Jn+.12,ni[1]+Me*Gr],n:5,spread:.14,color:12375295,size:.06,dur:.5}))]),Se=new A,ue=new On,_e=Js([[0,-.3],[yt.fly[0],-.3],[yt.fly[1],0,"io3"],[yt.land[0],0],[yt.land[1],-.18,"io3"],[yt.home[0],-.18],[yt.home[1],-.3,"io3"],[11.5,-.3]]);function de(W,Me){let Fe=Se.set(gs[0],Jn,gs[1]),U=0,ht=1,Be=0,Qe=Tt(W,yt.crouch,.3);if(ht-=.12*Qe,W>=yt.fly[0]&&W<yt.land[0]){let T=Te.io3(Re((W-yt.fly[0])/(yt.fly[1]-yt.fly[0]))),Y=new A(gs[0],Jn,gs[1]),be=new A((gs[0]+Li.x)/2,Li.y+.35,(gs[1]+Li.z)/2);Fe=Y.lerp(be,T).lerp(be.clone().lerp(Li,T),T),U=Te.io3(Re((W-yt.fly[0]-.15)/.55)),Fe.y+=.03*Math.sin(Me*3.2)*Ke(yt.fly[1],yt.fly[1]+.3,W),ht+=.1*Math.sin(Math.PI*Re((W-yt.fly[0])/.25))*(W<yt.fly[0]+.25?1:0)}else if(W>=yt.land[0]&&W<yt.home[0]){let T=Te.io3(Re((W-yt.land[0])/(yt.land[1]-yt.land[0]))),Y=new A(Yi[0],Jn,Yi[1]),be=new A((Li.x+Yi[0])/2,Li.y+.18,(Li.z+Yi[1])/2);Fe=Li.clone().lerp(be,T).lerp(be.clone().lerp(Y,T),T),U=1-Te.io3(Re((W-yt.land[0])/.45));let z=Tt(W,yt.land[1],.22);ht-=.16*z,ht+=.06*Zt(W,yt.land[1]+.2,3,4);let ae=Qt(W,yt.joy,.42,.16,{crouch:.14,stretch:.12});Fe.y+=ae.y,ht*=ae.sq,Be=Te.io3(Re((W-yt.joy-.04)/.38))*In}else if(W>=yt.home[0]){let T=Re((W-yt.home[0])/(yt.home[1]-yt.home[0])),Y=Qt(W,yt.home[0],yt.home[1]-yt.home[0],.12);Fe=new A(Mt(Yi[0],gs[0],T),Jn+Y.y,Mt(Yi[1],gs[1],T)),ht*=Y.sq}I.position.copy(Fe),ue.set(-U*Math.PI/2,_e(W)+Be,.04*Math.sin(Me*2.1)*U),I.quaternion.setFromEuler(ue),F.scale.set(1/Math.sqrt(ht),ht,1/Math.sqrt(ht)),F.position.set(0,-U*D/2,0);let ye=Ke(yt.scan[0]-.15,yt.scan[0]+.1,W)*(1-Ke(yt.scan[1]+.6,yt.scan[1]+.9,W)),rt=Re((W-yt.scan[0])/(yt.scan[1]-yt.scan[0]));it.position.set(Li.x,Jn+.06+.4,Li.z),we.opacity=.11*ye*(.85+.15*Math.sin(Me*14)),it.visible=ye>.01,Ue.position.set(ni[0]-.58+1.16*Te.io2(rt),Jn+.1,ni[1]),Ue.material.opacity=.9*ye*Ke(0,.07,rt)*(1-Ke(.93,1,rt)),Ue.visible=Ue.material.opacity>.01,ee.material.emissiveIntensity=6*Tt(W,yt.scan[0]-.12,.2),I.updateMatrixWorld(!0),st.position.set(Li.x,Li.y-.03,Li.z),st.material.opacity=.7*Tt(W,yt.scan[0]-.12,.22),Wr.forEach(([T,[Y]],be)=>{let z=yt.scan[0]+(yt.scan[1]-yt.scan[0])*Re((Y+.4)/.8),ae=Tt(W,z-.1,.35);p[T].g.position.y=.012+d+.02*ae+.012*Tt(W,yt.tags[be]-.1,.3),p[T].g.scale.setScalar(1+.08*ae+.05*Zt(W,yt.ring[1]+.3+be*.08,3,4))}),We.forEach((T,Y)=>{let[,[be,z]]=Wr[Y],ae=yt.tags[Y],ge=Re((W-ae-.12)/yt.tagRise),ne=W>ae&&ge<1;if(T.g.visible=ne,!ne)return;let se=new A(ni[0]+be*Gr,Jn+.27,ni[1]+z*Gr),Ne=new A(Li.x,Li.y-.06,Li.z),k=Te.in2(ge);T.g.position.lerpVectors(se,Ne,k),T.g.position.x+=.06*Math.sin(ge*5+Y)*(1-ge),T.g.rotation.set(-.15,.2*Math.sin(Me*2+Y),.12*Math.sin(ge*6+Y)),T.g.scale.setScalar(Math.max(.001,Te.outBack(Re((W-ae)/.22))*(1-Te.in3(Ke(.65,1,ge)))))});let Ye=W<yt.fly[0]-.1?"home":W<yt.land[0]+.25?"scan":W<yt.home[1]+.3?"result":"home",Xe={mode:Ye,scanK:Ye==="scan"&&W>yt.scan[0]-.2&&W<yt.scan[1]+.2?Me*1.4%1:0,ring:Ke(yt.ring[0],yt.ring[1],W)*(1-Ke(J0.LOOP-1.5,J0.LOOP-.5,W)),check:Ye==="result"?Te.outBack(Re((W-yt.ring[1])/.3)):0,ar:W>yt.lang&&W<yt.lang+1.6,tap:Tt(W,.45,.32),got:Wr.map((T,Y)=>Te.outBack(Re((W-yt.tags[Y]-.12-yt.tagRise*.9)/.2)))},P=`${Ye}|${Xe.scanK.toFixed(2)}|${Xe.ring.toFixed(3)}|${Xe.check.toFixed(2)}|${Xe.ar}|${Xe.tap.toFixed(2)}|${Xe.got.map(T=>T.toFixed(2)).join(",")}`;return P!==L&&(VS(Ae,te.width,te.height,Xe),le.needsUpdate=!0,L=P),Ce.emissiveIntensity=1.05,Q(W),Z(W),[{pos:new A(ni[0],Jn+.3,ni[1]+.2),color:8037119,intensity:.22*ye,distance:1.2},{pos:new A(Yi[0],Jn+.5,Yi[1]+.4),color:16773590,intensity:.06,distance:1.2}]}return{group:n,update:de}}var ip={};vs(ip,{build:()=>JS,meta:()=>Md});var Md={LOOP:11.2,targetY:.6,stillAt:6.4},To=An,Cs=Math.PI*2,_t={type:[.4,1.15],beadP:[1.2,1.65],model:1.65,beadM:[1.75,2.2],samp:2.2,beadS:[2.3,2.8],wake:2.8,rise:[3,3.4],steps:[3.4,6.05],pop:6.1,fly:[6.48,7.3],hook:.12,spinDown:[7,8.2],leave:[9.25,9.65],move:[9.55,10.37]},Ac=10,Da={x:-.5,z:-.26,yaw:.22},yd={x:.86,z:-.24,yaw:-.5},Kn={w:1.16,h:.44,d:.1,y0:.062},Na=.36,Eo=.27,vd=.028,Cc=.028,Qs=[-.42,0,.42],D1=.026,Rc=.543,Q0=.0065,j0=D1+Cc/2+.004,Xr=-.106,ep=Xr+Eo/2+.006,XS=Eo+.012,I1=.022,tp=.026,L1={prompt:[-1.02,To+.36,.7],model:[-.3,To+.3,1.12],sampler:[.5,To+.36,.88]},js=1.22,er=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()};function qr(n,e,t,i){let s=n.createLinearGradient(0,e,0,t);return i.forEach(([r,o])=>s.addColorStop(r,o)),s}function Ua(n,e,t,i,s,r,o,a){n.fillStyle=a,n.beginPath(),n.moveTo(0,t);for(let l=0;l<=e;l+=4)n.lineTo(l,i-s*(.6*Math.sin(l/e*r+o)+.4*Math.sin(l/e*r*2.3+o*1.7)));n.lineTo(e,t),n.closePath(),n.fill()}var Oa=7,tr=()=>(Oa=Oa*16807%2147483647,Oa/2147483647),np=[{prompt:"desert dunes under a starry night",draw(n,e,t){let i=qr(n,0,t*.75,[[0,"#0d1838"],[1,"#2c4486"]]);n.fillStyle=i,n.fillRect(0,0,e,t),Oa=11;for(let a=0;a<70;a++){let l=tr()<.12?2.4:1+tr();n.fillStyle=`rgba(255,244,214,${.5+tr()*.5})`,n.beginPath(),n.arc(tr()*e,tr()*t*.62,l,0,Cs),n.fill()}let s=e*.74,r=t*.24,o=t*.1;n.save(),n.beginPath(),n.arc(s,r,o,0,Cs),n.clip(),n.fillStyle="#f9d77a",n.fillRect(s-o,r-o,o*2,o*2),n.fillStyle=i,n.beginPath(),n.arc(s+o*.48,r-o*.22,o*.88,0,Cs),n.fill(),n.restore(),Ua(n,e,t,t*.66,t*.06,5,.4,"#7b4f27"),Ua(n,e,t,t*.76,t*.07,4,2.1,"#a8713a"),Ua(n,e,t,t*.88,t*.06,3,4,"#d09650")}},{prompt:"blue mountains and a lake at sunrise",draw(n,e,t){n.fillStyle=qr(n,0,t*.6,[[0,"#8fb3f5"],[1,"#fde6ae"]]),n.fillRect(0,0,e,t*.62);let i=n.createRadialGradient(e*.5,t*.5,0,e*.5,t*.5,t*.3);i.addColorStop(0,"rgba(255,236,150,0.9)"),i.addColorStop(1,"rgba(255,236,150,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.5,t*.5,t*.085,0,Cs),n.fill();let s=(r,o,a)=>{n.fillStyle=o,n.beginPath(),n.moveTo(0,t*.62),r.forEach(([l,c])=>n.lineTo(l*e,c*t)),n.lineTo(e,t*.62),n.closePath(),n.fill(),a&&(n.fillStyle="#f7f3ea",r.forEach(([l,c],h)=>{h%2||c>.4||(n.beginPath(),n.moveTo(l*e,c*t),n.lineTo(l*e-e*.035,c*t+t*.07),n.lineTo(l*e+e*.035,c*t+t*.07),n.closePath(),n.fill())}))};s([[0,.5],[.16,.3],[.3,.46],[.46,.26],[.62,.44],[.8,.28],[1,.46]],"#7f9fdc",!0),s([[0,.56],[.12,.44],[.26,.55],[.4,.42],[.56,.56],[.72,.45],[.9,.55],[1,.5]],"#3e63b5",!1),n.fillStyle=qr(n,t*.62,t,[[0,"#7d9fe0"],[1,"#2f4f9e"]]),n.fillRect(0,t*.62,e,t*.38),n.fillStyle="rgba(254,219,43,0.75)";for(let r=0;r<6;r++){let o=e*(.16-r*.022);n.fillRect(e*.5-o/2,t*(.66+r*.05),o,t*.012)}}},{prompt:"a red sun setting over a calm sea",draw(n,e,t){n.fillStyle=qr(n,0,t*.62,[[0,"#2d4c9a"],[.6,"#f0b55a"],[1,"#f8e2b0"]]),n.fillRect(0,0,e,t*.62),n.save(),n.beginPath(),n.rect(0,0,e,t*.62),n.clip(),n.fillStyle="#dc4a3a",n.beginPath(),n.arc(e*.56,t*.62,t*.17,0,Cs),n.fill(),n.restore(),n.fillStyle=qr(n,t*.62,t,[[0,"#2f4f9f"],[1,"#172b63"]]),n.fillRect(0,t*.62,e,t*.38),n.fillStyle="rgba(232,96,60,0.8)";for(let i=0;i<7;i++){let s=e*(.2-i*.022);n.fillRect(e*.56-s/2+i%2*6,t*(.65+i*.045),s,t*.01)}n.fillStyle="#24211e",n.beginPath(),n.moveTo(e*.2,t*.6),n.lineTo(e*.32,t*.6),n.lineTo(e*.3,t*.63),n.lineTo(e*.22,t*.63),n.closePath(),n.fill(),n.fillStyle="#f7f1e4",n.beginPath(),n.moveTo(e*.26,t*.45),n.lineTo(e*.26,t*.59),n.lineTo(e*.31,t*.59),n.closePath(),n.fill(),n.strokeStyle="#24211e",n.lineWidth=2.5,n.lineCap="round",[[.7,.2],[.78,.26]].forEach(([i,s])=>{n.beginPath(),n.moveTo(i*e-9,s*t-4),n.quadraticCurveTo(i*e-4,s*t-7,i*e,s*t),n.quadraticCurveTo(i*e+4,s*t-7,i*e+9,s*t-4),n.stroke()})}},{prompt:"a red balloon over soft blue hills",draw(n,e,t){n.fillStyle=qr(n,0,t,[[0,"#bcd3ff"],[1,"#f6efe2"]]),n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.95)",[[.2,.24,1],[.78,.16,.8]].forEach(([o,a,l])=>{[[0,0,22],[20,4,17],[-20,5,15],[8,-10,16]].forEach(([c,h,u])=>{n.beginPath(),n.arc(o*e+c*l,a*t+h*l,u*l,0,Cs),n.fill()})}),Ua(n,e,t,t*.7,t*.07,4,1,"#9ab6ea"),Ua(n,e,t,t*.8,t*.06,3,2.6,"#6b8fd6"),Ua(n,e,t,t*.92,t*.05,2.5,4.4,"#3d62b8");let i=e*.56,s=t*.36,r=t*.15;n.fillStyle="#dc4a3a",n.beginPath(),n.arc(i,s,r,Math.PI*.85,Math.PI*.15),n.lineTo(i+r*.28,s+r*1.25),n.lineTo(i-r*.28,s+r*1.25),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,0.28)",n.beginPath(),n.ellipse(i-r*.42,s-r*.3,r*.22,r*.38,.4,0,Cs),n.fill(),n.strokeStyle="#6b4a2b",n.lineWidth=1.6,n.beginPath(),n.moveTo(i-r*.26,s+r*1.25),n.lineTo(i-r*.2,s+r*1.55),n.moveTo(i+r*.26,s+r*1.25),n.lineTo(i+r*.2,s+r*1.55),n.stroke(),n.fillStyle="#b9875a",er(n,i-r*.24,s+r*1.55,r*.48,r*.32,3),n.fill()}},{prompt:"a lighthouse on a cliff at dusk",draw(n,e,t){n.fillStyle=qr(n,0,t*.66,[[0,"#1f3570"],[1,"#eaa95a"]]),n.fillRect(0,0,e,t),Oa=5;for(let i=0;i<24;i++)n.fillStyle="rgba(255,244,214,0.8)",n.beginPath(),n.arc(tr()*e,tr()*t*.35,1+tr(),0,Cs),n.fill();n.fillStyle=qr(n,t*.66,t,[[0,"#2a4688"],[1,"#14244f"]]),n.fillRect(0,t*.66,e,t*.34),n.fillStyle="rgba(254,219,43,0.28)",n.beginPath(),n.moveTo(e*.7,t*.3),n.lineTo(0,t*.12),n.lineTo(0,t*.34),n.closePath(),n.fill(),n.fillStyle="#4b463f",n.beginPath(),n.moveTo(e*.52,t),n.lineTo(e*.58,t*.66),n.lineTo(e*.66,t*.58),n.lineTo(e,t*.55),n.lineTo(e,t),n.closePath(),n.fill(),n.fillStyle="#f4ede1",n.beginPath(),n.moveTo(e*.66,t*.6),n.lineTo(e*.68,t*.33),n.lineTo(e*.72,t*.33),n.lineTo(e*.74,t*.6),n.closePath(),n.fill(),n.fillStyle="#fedb2b",n.fillRect(e*.675,t*.27,e*.05,t*.06),n.fillStyle="#dc4a3a",n.beginPath(),n.moveTo(e*.665,t*.27),n.lineTo(e*.7,t*.21),n.lineTo(e*.735,t*.27),n.closePath(),n.fill()}}],wo=384,Ao=288,_d=null;function YS(){return _d||(_d=np.map(n=>{let e=document.createElement("canvas");return e.width=wo,e.height=Ao,n.draw(e.getContext("2d"),wo,Ao),e}),_d)}function $S(n,e){let t=document.createElement("canvas");t.width=48,t.height=36;let i=t.getContext("2d");i.drawImage(n,0,0,48,36);let s=i.getImageData(0,0,48,36),r=s.data,o=new Uint8ClampedArray(r);Oa=101+e*17;for(let a=0;a<48*36;a++){let l=Math.floor(tr()*48*36)*4,c=(tr()-.5)*90;r[a*4]=o[l]+c,r[a*4+1]=o[l+1]+c,r[a*4+2]=o[l+2]+c,r[a*4+3]=255}return i.putImageData(s,0,0),t}function ZS(n,e,t,i,s){if(n.save(),i<0){n.fillStyle="#f6f0e4",n.fillRect(0,0,wo,Ao),n.restore();return}let r=(1-i)*22;if(r>.4){n.filter=`blur(${r.toFixed(1)}px)`;let a=r*1.6;n.drawImage(e,-a,-a,wo+2*a,Ao+2*a),n.filter="none"}else n.drawImage(e,0,0,wo,Ao);let o=Math.pow(1-i,1.35);o>.01&&(n.globalAlpha=o,n.imageSmoothingEnabled=!1,n.drawImage(t[s%t.length],0,0,wo,Ao)),n.restore()}function JS(){let n=new pe;n.add(Gn());let e=YS(),t=e.map(j=>{let $e=new yn(j);return $e.colorSpace=rn,$e.anisotropy=8,$e}),i=e.map(j=>[0,1,2].map($e=>$S(j,$e))),s=new pe;s.position.set(Da.x,To,Da.z),s.rotation.y=Da.yaw,n.add(s);let r=De(2829361,{rough:.5,coat:.3}),o=Ze(1.02,.075,.2,.025,r,3);o.position.y=.0375,o.userData.joint="seat",s.add(o);let a=new Ll(Ks(.97,.124,.02),6);a.rotateX(-Math.PI/2);let l=new Ee(a,mn(987155,{rough:.9}));l.position.y=.0757,l.receiveShadow=!0,l.userData.decal=!0,s.add(l);let c=new pe;c.position.y=Kn.y0+Kn.h/2,s.add(c);let h=new jt({color:3158584,roughness:.38,metalness:.25,clearcoat:.5,clearcoatRoughness:.25}),u=Ze(Kn.w,Kn.h,Kn.d,.045,h,5);u.userData.joint="seat",c.add(u);let f=Ze(Kn.w+.01,Kn.h+.006,.014,.014,oi(8422540,{rough:.35}),3);f.position.z=-Kn.d/2-.006,f.userData.joint="seat",c.add(f);let d=oi(12896463,{rough:.25}),p=Ze(.022,Kn.h+.07,.12,.006,d,2);p.position.set(Kn.w/2+.0105,.01,0),c.add(p);let v=De(1381914,{rough:.5});[.13,.03,-.07].forEach(j=>{let $e=Ze(.008,.05,.07,.004,v,2);$e.position.set(Kn.w/2+.025,j,0),c.add($e)});let m=Ze(.09,.035,.045,.008,v,2);m.position.set(.36,Kn.h/2+.012,-.005),c.add(m);let g=Ze(Na*js+.06,.008,.046,.004,De(987154,{rough:.6}),2);g.position.set(-.08,Kn.h/2+.001,0),c.add(g);let x=new bt({color:0,emissive:At.blue,emissiveIntensity:.6,roughness:.4}),b=Ze(Kn.w-.16,.014,.012,.006,x,2);b.position.set(-.02,Kn.h/2-.028,Kn.d/2+.002),b.userData.noAO=!0,c.add(b);let M=oi(10922673,{rough:.3}),_=mn(1447707,{rough:.9}),E=De(4869461,{rough:.38,coat:.5}),y=De(2500395,{rough:.4}),S=De(15327698,{rough:.35}),C=new wn;C.moveTo(.036,-.014),C.quadraticCurveTo(.1,-.04,.15,-.016),C.quadraticCurveTo(.162,.024,.142,.05),C.quadraticCurveTo(.092,.03,.036,.022),C.closePath();let R=new Gs(C,{depth:.006,bevelEnabled:!0,bevelThickness:.002,bevelSize:.003,bevelSegments:2,curveSegments:10}),I=en(256,256,(j,$e)=>{j.clearRect(0,0,$e,$e),j.translate($e/2,$e/2);for(let at=0;at<9;at++){j.save(),j.rotate(at/9*Cs);let w=j.createLinearGradient(0,0,$e*.48,0);w.addColorStop(.2,"rgba(70,74,82,0.0)"),w.addColorStop(.35,"rgba(70,74,82,0.55)"),w.addColorStop(1,"rgba(70,74,82,0.35)"),j.fillStyle=w,j.beginPath(),j.moveTo(0,0),j.arc(0,0,$e*.48,-.05,.42),j.closePath(),j.fill(),j.restore()}}),F=[-.385,0,.385].map(j=>{let $e=new pe;$e.position.set(j,-.005,Kn.d/2),c.add($e);let at=ti(.176,.013,M);at.position.z=.006,$e.add(at);let w=new Ee(new fn(.172,64),_);w.position.z=.0015,$e.add(w);let H=new pe;H.position.z=.018,$e.add(H);for(let N=0;N<9;N++){let q=new pe;q.rotation.z=N/9*Cs;let fe=pn(R,E);fe.rotation.x=.38,q.add(fe),H.add(q)}let ie=St(.046,.05,.03,y,32);ie.rotation.x=Math.PI/2,ie.position.z=.016,H.add(ie);let K=new Ee(new fn(.031,32),S);K.position.z=.0315,H.add(K);let J=new bt({map:I,transparent:!0,opacity:0,depthWrite:!1,roughness:.6}),ze=new Ee(new Wi(.054,.168,48,1),J);return ze.position.z=.047,ze.userData.noAO=!0,ze.renderOrder=3,$e.add(ze),{rotor:H,blurD:ze,blurM:J}}),V=2400,D=Md.LOOP/V,G=new Float32Array(V+1),$=1.1,X=30,ce=j=>Mt($,X,Ke(_t.wake,_t.wake+.7,j)*(1-Ke(_t.spinDown[0],_t.spinDown[1],j)));for(let j=1;j<=V;j++)G[j]=G[j-1]+ce((j-.5)*D)*D;let O=Cs/9,te=Math.ceil(G[V]/O)*O/G[V];for(let j=0;j<=V;j++)G[j]*=te;let le=j=>{let $e=Re(j/Md.LOOP)*V,at=Math.min(V-1,Math.floor($e));return Mt(G[at],G[at+1],$e-at)},Ce=new pe;Ce.position.set(yd.x,To,yd.z),Ce.rotation.y=yd.yaw,n.add(Ce);let Ve=mn(15985888,{rough:.85}),oe=Ze(1.32,.6,.05,.03,Ve,4);oe.position.y=.38,Ce.add(oe);let Oe=De(12750424,{rough:.55,coat:.3});[-.5,.5].forEach(j=>{let $e=Ze(.16,.08,.22,.02,Oe,3);$e.position.set(j,.04,0),Ce.add($e)});let ee=oi(10330536,{rough:.3});Qs.forEach(j=>{let $e=St(Q0,Q0,.0035,ee,20);$e.rotation.x=Math.PI/2,$e.position.set(j,Rc-Q0,.025+.00175),Ce.add($e)});let Ae=new Ee(new Nt(Na+.05,Eo+.05),new Pn({transparent:!0,depthWrite:!1,map:en(400,300,(j,$e,at)=>{j.clearRect(0,0,$e,at),j.strokeStyle="rgba(36,33,30,0.8)",j.lineWidth=10,j.lineCap="round",j.setLineDash([22,18]),er(j,12,12,$e-24,at-24,18),j.stroke()})}));Ae.position.set(Qs[0],Rc+Xr,D1+.0015),Ae.userData.noAO=!0,Ae.userData.decal=!0,Ce.add(Ae);let L=Ks(Na,Eo,.02);L.holes.push(vc(Na-2*vd,Eo-2*vd,.008));let we=document.createElement("canvas");we.width=wo,we.height=Ao;let it=we.getContext("2d"),Ue=new yn(we);Ue.colorSpace=rn,Ue.anisotropy=8;let st=oi(5593183,{rough:.4}),We=[0,1,2].map(j=>{let $e=new pe;n.add($e);let at=new pe;at.position.y=Xr,$e.add(at),at.add(qn(L,Cc,Oe,{bevel:.006,curve:12}));let w=Ze(Na-.012,Eo-.012,.006,.006,mn(14998733),2);w.position.z=-Cc/2+.003,at.add(w);let H=Ze(.05,.008,.0035,.0015,st,2);H.position.set(0,-Xr+.004,-Cc/2-.00175),H.userData.inlay=!0,at.add(H);let ie=new bt({map:j===0?Ue:t[j],emissive:16777215,emissiveMap:j===0?Ue:t[j],emissiveIntensity:.22,roughness:.7}),K=new Ee(new Nt(Na-2*vd+.006,Eo-2*vd+.006),ie);return K.position.z=-Cc/2+.0075,K.receiveShadow=!0,K.userData.noAO=!0,at.add(K),{g:$e,body:at,picM:ie}}),B=new Hn(new A(0,1,0),1e3);We[0].g.traverse(j=>{j.isMesh&&(j.material=j.material.clone(),j.material.clippingPlanes=[B],j.material.clipShadows=!0)});let Q=.44,Z=.27,Se=De(16513266,{rough:.5,coat:.3});function ue(j,$e){let at=new pe;at.position.set(...L1[j]),n.add(at);let w=new pe;w.rotation.x=-.28,at.add(w),w.add(Ze(Q,Z,.045,.03,Se,4));let H=document.createElement("canvas");H.width=512,H.height=310;let ie=new yn(H);ie.colorSpace=rn,ie.anisotropy=8;let K=new Ee(new Nt(Q-.02,Z-.02),new bt({map:ie,roughness:.6,emissive:16777215,emissiveMap:ie,emissiveIntensity:.12}));K.position.z=.0235,K.userData.noAO=!0,w.add(K);let J=Wn(.017,De($e,{rough:.3}),16);J.position.set(-Q/2-.004,-.02,0),w.add(J);let ze=Wn(.017,De($e,{rough:.3}),16);return ze.position.set(Q/2+.004,-.02,0),w.add(ze),{g:at,tilt:w,c:H,ctx:H.getContext("2d"),tex:ie,portIn:J,portOut:ze,key:""}}let _e={prompt:ue("prompt",At.gold),model:ue("model",At.blue),sampler:ue("sampler",15327698)};_e.prompt.portIn.visible=!1,_e.prompt.g.rotation.y=.36,_e.model.g.rotation.y=.08,_e.sampler.g.rotation.y=-.22;function de(j,$e,at,w){j.fillStyle="#fbf8f2",j.fillRect(0,0,512,310),j.fillStyle=at>.5?w:"#3a3b40",er(j,0,0,512,78,22),j.fill(),j.fillRect(0,40,512,38),j.fillStyle=at>.5&&w==="#f2b81c"?"#24211e":"#ffffff",j.font="700 40px Manrope, Arial, sans-serif",j.textBaseline="middle",j.textAlign="left",j.fillText($e,30,41)}function W(j,$e,at,w,H,ie){let K=$e.split(" "),J="",ze=w;for(let N of K){let q=J?J+" "+N:N;j.measureText(q).width>H&&J?(j.fillText(J,at,ze),J=N,ze+=ie):J=q}return j.fillText(J,at,ze),[J,ze]}let Me=new A,Fe=new A;n.updateMatrixWorld(!0);let U=(j,$e)=>{j.g.updateMatrixWorld(!0);let at=j[$e].getWorldPosition(new A);return n.worldToLocal(at)},ht=U(_e.sampler,"portIn"),Be=U(_e.sampler,"portOut"),Qe=U(_e.prompt,"portOut"),ye=U(_e.model,"portOut"),rt=U(_e.model,"portIn"),Ye=(j,$e,at=.22)=>new Ir(j,j.clone().add(new A(at,0,0)),$e.clone().add(new A(-at,0,0)),$e),Xe=Ye(Qe,rt,.22),P=Ye(ye,ht,.22);s.updateMatrix();let T=new A(.52,.04,.11).applyMatrix4(s.matrix),Y=To+.0115,be=new xi([Be,Be.clone().add(new A(.06,-.006,-.012)),Be.clone().add(new A(.115,-.1,-.05)),new A(Be.x+.12,Y+.025,Be.z-.2),new A(Be.x-.04,Y,Be.z-.44),new A(Mt(Be.x,T.x,.6),Y,Mt(Be.z,T.z,.6)+.05),new A(T.x+.05,Y,T.z+.17),new A(T.x+.01,Y+.014,T.z+.06),T],!1,"centripetal"),z=Ze(.06,.045,.04,.01,v,2);z.position.set(.52,.04,.105),z.userData.joint="wireS",s.add(z),_e.prompt.portOut.userData.joint="wireP",_e.model.portIn.userData.joint="wireP",_e.model.portOut.userData.joint="wireM",_e.sampler.portIn.userData.joint="wireM",_e.sampler.portOut.userData.joint="wireS";let ae=j=>De(j,{rough:.35,coat:.6}),ge=document.createElement("canvas");ge.width=128,ge.height=2;{let j=ge.getContext("2d"),$e=j.createImageData(128,2);for(let at=0;at<128;at++){let w=(at+.5)/128,H=at<2||at>125?0:Math.exp(-((w-.5)**2)/(2*.11*.11));for(let ie=0;ie<2;ie++){let K=(ie*128+at)*4;$e.data[K]=$e.data[K+1]=$e.data[K+2]=Math.round(255*H),$e.data[K+3]=255}}j.putImageData($e,0,0)}let ne=new yn(ge);ne.colorSpace=ji;let se=13,Ne=j=>j*j*(3-2*j);function k(j,$e,at,w,H,ie,K){let J=new hs(j,$e,.009,se-1,!1);J.userData.deforming=!0;let ze=J.attributes.position;ze.setUsage(Xf),J.computeBoundingSphere(),J.boundingSphere.radius+=.06;let N=new Float32Array($e+1),q=new Float32Array($e+1);for(let ft=0;ft<=$e;ft++)N[ft]=H(ft/$e),q[ft]=ie(ft/$e);let fe=ne.clone();fe.repeat.x=.11*j.getLength()/.03,fe.needsUpdate=!0;let Le=ae(at);Le.emissive=new ut(w),Le.emissiveMap=fe,Le.emissiveIntensity=0;let lt=pn(J,Le);return lt.userData.joint=K,n.add(lt),{curve:j,n:$e,P:ze,rest:Float32Array.from(ze.array),wa:N,wb:q,tex:fe,mat:Le,m:lt,dA:new A,dB:new A}}let me=.3;for(let j=1;j<=400;j++)if(be.getPointAt(j/400,Me).y<=Y+.0015){me=j/400;break}let he=k(Xe,64,At.gold,16766810,j=>1-Ne(j),j=>Ne(j),"wireP"),qe=k(P,64,At.blue,8038143,j=>1-Ne(j),j=>Ne(j),"wireM"),Pe=k(be,160,3816256,16773570,j=>1-Ne(Math.min(1,j/me)),()=>0,"wireS");function ke(j){let $e=j.P.array,at=j.rest,w=j.dA,H=j.dB;for(let ie=0;ie<=j.n;ie++){let K=w.x*j.wa[ie]+H.x*j.wb[ie],J=w.y*j.wa[ie]+H.y*j.wb[ie],ze=w.z*j.wa[ie]+H.z*j.wb[ie];for(let N=0,q=ie*se*3;N<se;N++,q+=3)$e[q]=at[q]+K,$e[q+1]=at[q+1]+J,$e[q+2]=at[q+2]+ze}j.P.needsUpdate=!0}let ot=j=>{let $e=di(j,.16,0);return n.add($e),$e},Rt=[{s:ot(16766810),cable:he,span:_t.beadP},{s:ot(8038143),cable:qe,span:_t.beadM},{s:ot(16773570),cable:Pe,span:_t.beadS}],Ge=(j,$e,at)=>(Ce.updateMatrix(),new A(j,$e,at).applyMatrix4(Ce.matrix)),mt=new A(-.08,Kn.y0+Kn.h+.25,0).applyMatrix4(s.matrix),Pt=Ge(Qs[0],Rc+Xr+.06,j0+.05),tt=Ge(Qs[2],Rc+Xr+tp,j0+.05),Lt=fi(n,[{t:_t.pop+.05,pos:[mt.x,mt.y+.1,mt.z],n:12,spread:.36,color:16769674,size:.09},{t:_t.fly[1]+_t.hook+.02,pos:[Pt.x,Pt.y,Pt.z],n:9,spread:.26,color:16771488,size:.075},{t:_t.leave[0]+.25,pos:[tt.x,tt.y,tt.z],n:10,spread:.3,color:16771488,size:.08}]),gt=0,re=-1,Je=-1,dt=-2,Et=new Xt,kt=new Xt,tn=new On,Vt=new A(0,1,0),on=new Xt().setFromAxisAngle(Vt,Da.yaw),Qn=new Xt().setFromAxisAngle(Vt,yd.yaw);Ce.updateMatrix();let mi=Ce.matrix.clone(),Di=(j,$e)=>$e.set(j,Rc,j0).applyMatrix4(mi),gi=new A,Dn=new A,Sn=new A;function Hi(j,$e,at,w,H,ie,K,J,ze){j.g.quaternion.copy(at),j.g.scale.set(w,H,ie),gi.set(K*w,J*H,ze*ie).applyQuaternion(at),j.g.position.copy($e).sub(gi)}function gn(j,$e,at,w,H=1){tn.set(0,0,w),kt.setFromEuler(tn),Et.copy(Qn).multiply(kt),Di($e,Sn),Sn.y+=at,H===1?Hi(j,Sn,Et,1,1,1,0,0,0):(Sn.y+=Xr,Hi(j,Sn,Et,H,H,H,0,Xr,0))}function En(j){let[$e,at]=_t.move,w=$e+.15,H=at-.12,ie=tp*(Te.io2(Re((j-$e)/.15))-Te.in2(Re((j-H)/.12))),K=Re((j-w)/(H-w));return{lift:ie,x:Te.io3(K),sw:-.06*Math.sin(2*Math.PI*K)+.05*Zt(j,at,1.3,4.5)}}function Mi(j,$e){j<re-Md.LOOP/2&&gt++,re=j;let at=np.length,w=(gt%at+at)%at,H=(w+at-1)%at,ie=(w+at-2)%at;w!==Je&&(We[1].picM.map=t[H],We[1].picM.emissiveMap=t[H],We[2].picM.map=t[ie],We[2].picM.emissiveMap=t[ie],Je=w,dt=-2);let K=Re((j-_t.steps[0])/(_t.steps[1]-_t.steps[0])),J=j<_t.rise[0]?-1:Math.min(Ac,Math.floor(K*Ac+1e-6));J!==dt&&(ZS(it,e[w],i[w],J<0?-1:J/Ac,Math.max(0,J)),Ue.needsUpdate=!0,dt=J);let ze=Re((j-_t.type[0])/(_t.type[1]-_t.type[0])),N=Ke(_t.type[0]-.1,_t.type[0]+.05,j)*(1-Ke(_t.spinDown[0],_t.spinDown[1],j)),q=Ke(_t.model-.05,_t.model+.05,j)*(1-Ke(_t.spinDown[0],_t.spinDown[1],j)),fe=Ke(_t.samp-.05,_t.samp+.05,j)*(1-Ke(_t.spinDown[0]+.3,_t.spinDown[1],j)),Le=np[w].prompt,lt=Math.round(Le.length*ze),ft=ze>0&&ze<1||j>_t.type[0]&&j<_t.beadP[0]&&Math.floor($e*3)%2===0?1:0,je=_e.prompt,Bt=`${w}|${lt}|${ft}|${N>.5}`;if(Bt!==je.key){let He=je.ctx;de(He,"Prompt",N,"#f2b81c"),He.fillStyle="#24211e",He.font="600 34px Manrope, Arial, sans-serif",He.textBaseline="top",He.textAlign="left";let[nt,Wt]=W(He,Le.slice(0,lt),30,104,452,48);ft&&(He.fillStyle="#2f6fe8",He.fillRect(30+He.measureText(nt).width+4,Wt+2,4,36)),je.tex.needsUpdate=!0,je.key=Bt}let an=_e.model,nn=`${q>.5}`;if(nn!==an.key){let He=an.ctx;de(He,"Model",q,"#2f6fe8"),He.save(),He.translate(120,196);let nt=58;He.fillStyle="#2f6fe8",He.beginPath(),He.moveTo(0,-nt),He.lineTo(nt*.87,-nt/2),He.lineTo(0,0),He.lineTo(-nt*.87,-nt/2),He.closePath(),He.fill(),He.fillStyle="#2557c0",He.beginPath(),He.moveTo(-nt*.87,-nt/2),He.lineTo(0,0),He.lineTo(0,nt),He.lineTo(-nt*.87,nt/2),He.closePath(),He.fill(),He.fillStyle="#1d4499",He.beginPath(),He.moveTo(nt*.87,-nt/2),He.lineTo(0,0),He.lineTo(0,nt),He.lineTo(nt*.87,nt/2),He.closePath(),He.fill(),He.restore(),He.fillStyle="#d9d1c2",er(He,230,150,220,22,11),He.fill(),er(He,230,196,170,22,11),He.fill(),er(He,230,242,200,22,11),He.fill(),an.tex.needsUpdate=!0,an.key=nn}let sn=_e.sampler,Nn=J<0?0:J/Ac,pt=`${fe>.5}|${Nn}|${w}`;if(pt!==sn.key){let He=sn.ctx;de(He,"Sampler",fe,"#f2b81c"),He.fillStyle="#e4dccd",er(He,30,102,176,132,14),He.fill(),J>=0&&(He.save(),er(He,30,102,176,132,14),He.clip(),He.drawImage(we,30,102,176,132),He.restore()),He.fillStyle="#e6dfd2",er(He,232,150,250,30,15),He.fill(),Nn>0&&(He.fillStyle="#f2b81c",er(He,232,150,Math.max(30,250*Nn),30,15),He.fill()),He.fillStyle="#7b7468",He.font="700 30px Manrope, Arial, sans-serif",He.textBaseline="middle",He.textAlign="left",He.fillText(`${Math.max(0,J)} / ${Ac}`,232,222),sn.tex.needsUpdate=!0,sn.key=pt}Object.entries(_e).forEach(([He,nt],Wt)=>{let Mn=L1[He];nt.g.position.set(Mn[0],Mn[1]+.012*Math.sin($e*1.7+Wt*2.1),Mn[2]);let bi=He==="prompt"?Tt(j,_t.type[0]-.05,.25):He==="model"?Tt(j,_t.model,.25):Tt(j,_t.samp,.25)+.6*Tt(j,_t.steps[1],.22);nt.tilt.scale.setScalar(1+.08*bi),nt.g.updateMatrix(),nt.tilt.updateMatrix()});let Rn=(He,nt,Wt)=>Wt.copy(He[nt].position).applyMatrix4(He.tilt.matrix).applyMatrix4(He.g.matrix);Rn(_e.prompt,"portOut",he.dA).sub(Qe),Rn(_e.model,"portIn",he.dB).sub(rt),ke(he),Rn(_e.model,"portOut",qe.dA).sub(ye),Rn(_e.sampler,"portIn",qe.dB).sub(ht),ke(qe),Rn(_e.sampler,"portOut",Pe.dA).sub(Be),ke(Pe),Rt.forEach(He=>{let nt=He.cable,Wt=Re((j-He.span[0])/(He.span[1]-He.span[0])),Mn=j>He.span[0]&&j<He.span[1];if(He.s.visible=Mn,!Mn){nt.mat.emissiveIntensity=0;return}let bi=Te.io2(Wt),sr=Math.min(1,Wt/.06,(1-Wt)/.06);nt.tex.offset.x=.5-bi*nt.tex.repeat.x,nt.mat.emissiveIntensity=2.8*sr;let Ya=Math.round(bi*nt.n);nt.curve.getPointAt(bi,Me).addScaledVector(nt.dA,nt.wa[Ya]).addScaledVector(nt.dB,nt.wb[Ya]),He.s.position.copy(Me),He.s.material.opacity=(.75*Math.sin(Math.PI*Wt)+.25)*sr});let $t=Ke(_t.wake,_t.wake+.5,j)*(1-Ke(_t.spinDown[0],_t.spinDown[1],j)),ys=le(j);F.forEach((He,nt)=>{He.rotor.rotation.z=-(ys+nt*.7),He.blurM.opacity=.85*Ke(8,22,ce(j)),He.blurD.rotation.z=-(ys*.15)}),x.emissiveIntensity=.45+.15*Math.sin($e*1.6)+2.4*$t;let kn=Zt(j,_t.wake,7,6)*.03+.0025*$t*Math.sin($e*61);c.position.x=kn*.1,c.rotation.z=kn*.4,c.scale.set(1,1+.03*Tt(j,_t.pop-.08,.2),1);let ii=We[0],zi=j<_t.rise[0]?0:j<_t.rise[1]?.42*Te.outBack(Re((j-_t.rise[0])/(_t.rise[1]-_t.rise[0]))):Mt(.42,.86,Ke(_t.rise[1],_t.steps[1],j)),li=Kn.y0+Kn.h,Ut=XS*js+.0155,ln=li-.01;if(j<_t.fly[0]?(g.updateWorldMatrix(!0,!1),Dn.set(0,1,0).transformDirection(g.matrixWorld),Sn.set(0,.004,0).applyMatrix4(g.matrixWorld),B.setFromNormalAndCoplanarPoint(Dn,Sn)):B.set(Vt,1e3),j<_t.pop)ii.g.visible=zi>.001,Me.set(-.08,ln+zi*Ut,0).applyMatrix4(s.matrix),Hi(ii,Me,on,js,js,js,0,ep,0);else if(j<_t.fly[0]){let He=Re((j-_t.pop)/(_t.fly[0]-_t.pop)),nt=1+.06*Tt(j,_t.pop,.2);Me.set(-.08,ln+Mt(.86,1,Te.out3(He))*Ut+.16*Math.sin(Math.PI*Math.min(1,He*1.3)),0).applyMatrix4(s.matrix),ii.g.visible=!0,Hi(ii,Me,on,js/Math.sqrt(nt),js*nt,js,0,ep,0)}else if(j<_t.fly[1]){let He=Re((j-_t.fly[0])/(_t.fly[1]-_t.fly[0])),nt=Te.io3(He),Wt=Fe.set(-.08,ln+Ut,0).applyMatrix4(s.matrix);Wt.y-=ep*js;let Mn=Di(Qs[0],Sn);Mn.y+=I1;let bi=Dn.copy(Wt).lerp(Mn,.5);bi.y=Math.max(Wt.y,Mn.y)+.4,Me.copy(Wt).multiplyScalar((1-nt)*(1-nt)).addScaledVector(bi,2*nt*(1-nt)).addScaledVector(Mn,nt*nt),Et.copy(on).slerp(Qn,nt),tn.set(0,0,.16*Math.sin(Math.PI*nt)),kt.setFromEuler(tn),Et.multiply(kt);let sr=Mt(js,1,nt);ii.g.visible=!0,Hi(ii,Me,Et,sr,sr,sr,0,0,0)}else{let He=Te.in2(Re((j-_t.fly[1])/_t.hook)),nt=En(j);ii.g.visible=!0,gn(ii,Mt(Qs[0],Qs[1],nt.x),I1*(1-He)+nt.lift,.2*Zt(j,_t.fly[1]+_t.hook,1.25,2.4)+nt.sw)}{let[He,nt]=_t.leave,Wt=1-Te.in3(Re((j-He-.1)/(nt-He-.1)));We[2].g.visible=Wt>.002,gn(We[2],Qs[2],tp*Te.io2(Re((j-He)/.15)),0,Math.max(.001,Wt));let Mn=En(j);We[1].g.visible=!0,gn(We[1],Mt(Qs[1],Qs[2],Mn.x),Mn.lift,Mn.sw)}return Lt(j),[{pos:new A(Da.x+.1,To+.4,Da.z+.45),color:7314687,intensity:.05+.3*$t,distance:1.6},{pos:new A(mt.x,mt.y+.1,mt.z+.3),color:16769696,intensity:.22*Tt(j,_t.pop,.6),distance:1.2}]}return{group:n,update:Mi}}var ap={};vs(ap,{build:()=>KS,meta:()=>rp});var rp={LOOP:12.5,targetY:.55,stillAt:5.95},_r=An,is=Math.PI*2,Ie={ring:.45,sheets:[.9,1.32,1.74],sheetDur:1.1,work:[2.6,3.75],outA:[3.8,4.3],hopA:[4.3,4.75],penA:[4.82,5.22],drawA:[5.25,5.85],penAway:[5.95,6.3],fold:6.2,fly:[6.38,7.9],outB:[6.5,7],hopB:[7,7.45],penB:[7.6,7.98],shake:[8,8.6],penHome:[8.65,9.15],crumple:[8.95,9.1],ballHop:[9.12,9.5],ballDrop:[9.5,9.68],learn:9.65},Yr={x:-.62,z:-.1,yaw:.25,s:1.3},Fa={x:.34,z:-.84,yaw:-.16,s:1.25},ns={x:.6,z:.5,yaw:-.22,tilt:-.14,s:1.3},bd=[1.1,.14],op=.26,$r=.46,sp=.4275,Pc=(n,e,t,i,s,r)=>{n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},Ic=(n,e,t,i)=>{let s=n.createLinearGradient(0,e,0,t);return i.forEach(([r,o])=>s.addColorStop(r,o)),s},Ed=[(n,e,t)=>{n.fillStyle=Ic(n,0,t,[[0,"#f2b45a"],[1,"#2f4f9e"]]),n.fillRect(0,0,e,t),n.fillStyle="#24211e",[[.08,.5,.12],[.24,.32,.1],[.38,.58,.14],[.56,.22,.1],[.7,.44,.12],[.84,.36,.1]].forEach(([i,s,r])=>n.fillRect(i*e,s*t,r*e,t)),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.72,t*.2,t*.08,0,is),n.fill()},(n,e,t)=>{n.fillStyle=Ic(n,0,t*.62,[[0,"#9cc0ff"],[1,"#e9f0ff"]]),n.fillRect(0,0,e,t),n.fillStyle=Ic(n,t*.62,t,[[0,"#3e63b5"],[1,"#1d3471"]]),n.fillRect(0,t*.62,e,t),n.fillStyle="#dc4a3a",n.fillRect(e*.18,t*.5,e*.62,t*.12),n.fillStyle="#24211e",n.fillRect(e*.16,t*.6,e*.66,t*.06),n.fillStyle="#f4ede1",n.fillRect(e*.56,t*.36,e*.16,t*.14)},(n,e,t)=>{n.fillStyle=Ic(n,0,t,[[0,"#2f6fe8"],[1,"#bcd3ff"]]),n.fillRect(0,0,e,t),n.fillStyle="#ffffff",[[.25,.3,.12],[.7,.22,.1]].forEach(([i,s,r])=>{n.beginPath(),n.arc(i*e,s*t,r*e,0,is),n.arc(i*e+r*e,s*t+4,r*e*.8,0,is),n.fill()}),n.fillStyle="#f4ede1",n.save(),n.translate(e*.5,t*.62),n.rotate(-.3),n.beginPath(),n.ellipse(0,0,e*.26,t*.05,0,0,is),n.fill(),n.fillRect(-e*.06,-t*.2,e*.1,t*.4),n.restore()},(n,e,t)=>{n.fillStyle=Ic(n,0,t*.6,[[0,"#1f3570"],[1,"#f0b55a"]]),n.fillRect(0,0,e,t),n.fillStyle="#fedb2b",n.beginPath(),n.arc(e*.5,t*.62,t*.14,0,is),n.fill(),n.fillStyle="#c98a46",n.beginPath(),n.moveTo(0,t),n.quadraticCurveTo(e*.3,t*.5,e*.6,t*.72),n.quadraticCurveTo(e*.85,t*.6,e,t*.7),n.lineTo(e,t),n.closePath(),n.fill()}];function Sd(n,e,t,i,s){if(n.fillStyle="#fbf8f2",n.fillRect(0,0,e,t),n.save(),Pc(n,14,14,e-28,t*.5,16),n.clip(),Ed[i%Ed.length](n,e,t*.5+14),n.restore(),n.fillStyle="#dc4a3a",Pc(n,e-128,t*.56,114,40,20),n.fill(),n.fillStyle="#ffffff",n.font='700 26px "Noto Naskh Arabic", "Geeza Pro", Tahoma, Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u0639\u0627\u062C\u0644",e-71,t*.56+21),n.fillStyle="#24211e",[[.66,.86],[.725,.7],[.79,.8]].forEach(([r,o])=>{Pc(n,e-14-(e-28)*o,t*r,(e-28)*o,20,10),n.fill()}),n.fillStyle="#b8b0a2",[[.87,.6],[.91,.45]].forEach(([r,o])=>{Pc(n,e-14-(e-28)*o,t*r,(e-28)*o,12,6),n.fill()}),n.fillStyle="#fedb2b",Pc(n,14,t-30,46,12,6),n.fill(),s>0){let r=_i.map(([l,c])=>[(l/op+.5)*e,(1-c/$r)*t]);n.strokeStyle="#2f6fe8",n.lineWidth=15,n.lineCap="round",n.lineJoin="round",n.beginPath();let o=[Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])],a=(o[0]+o[1])*s;n.moveTo(...r[0]);for(let l=0;l<2&&a>0;l++){let c=Math.min(1,a/o[l]);n.lineTo(Mt(r[l][0],r[l+1][0],c),Mt(r[l][1],r[l+1][1],c)),a-=o[l]}n.stroke()}}var _i=[[-.078,.26],[-.026,.2],[.088,.35]];function N1(n,e){let t=Math.hypot(_i[1][0]-_i[0][0],_i[1][1]-_i[0][1]),i=Math.hypot(_i[2][0]-_i[1][0],_i[2][1]-_i[1][1]),s=n*(t+i);return s<=t?e.set(Mt(_i[0][0],_i[1][0],s/t),Mt(_i[0][1],_i[1][1],s/t),0):(s-=t,e.set(Mt(_i[1][0],_i[2][0],s/i),Mt(_i[1][1],_i[2][1],s/i),0))}function KS(){let n=new pe;n.add(Gn());let e=new A(0,1,0),t=new pe;t.position.set(Yr.x,_r,Yr.z),t.rotation.y=Yr.yaw,t.scale.setScalar(Yr.s),n.add(t);let i=new pe;t.add(i);let s=De(15854044,{rough:.42,coat:.5}),r=De(At.blue,{rough:.3,coat:.8}),o=De(1776672,{rough:.5});[[-.26,-.15],[.26,-.15],[-.26,.15],[.26,.15]].forEach(([N,q])=>{let fe=St(.045,.05,.06,o,20);fe.position.set(N,.03,q),i.add(fe)});let a=Ze(.72,.42,.46,.1,s,5);a.position.y=.27,i.add(a);let l=Ze(.75,.1,.49,.05,r,4);l.position.y=.49,l.userData.joint="antenna",i.add(l);let c=wa([[.072,0],[.08,.02],[.115,.095],[.163,.163],[.181,.182],[.185,.19],[.179,.197],[.168,.188],[.152,.17],[.107,.104],[.073,.046],[.057,.03]],new jt({color:At.blue,roughness:.3,clearcoat:.8,clearcoatRoughness:.12}),72,72),h=new pe;h.position.set(-.12,.535,-.02),h.add(c),i.add(h);let u=new Ee(new fn(.06,40),mn(1381914));u.rotation.x=-Math.PI/2,u.position.y=.031,u.userData.decal=!0,h.add(u);let f=oi(12896463,{rough:.25}),d=De(At.red,{rough:.3,coat:.8}),p=pn(new Fi(.034,28,14,0,is,0,Math.PI/2),o);p.position.set(.2,.54,-.14),p.userData.joint="antenna",i.add(p);let v=[-1,1].map(N=>{let q=new pe;q.position.set(.2,.54,-.14),q.rotation.z=-N*.38,i.add(q);let fe=St(.007,.009,.32,f,10);fe.position.y=.16,fe.userData.joint="antenna",q.add(fe);let Le=Wn(.026,d,20);return Le.position.y=.33,q.add(Le),q}),m=St(.03,.034,.045,f,20);m.position.set(.22,.56,.1),i.add(m);let g=new jt({color:16776694,roughness:.05,transparent:!0,opacity:.45,clearcoat:1,depthWrite:!1}),x=new Ee(new Fi(.058,32,20),g);x.position.set(.22,.635,.1),x.renderOrder=3,i.add(x);let b=new bt({color:0,emissive:16763210,emissiveIntensity:.15}),M=new Ee(new Vs(.018,.004,8,24),b);M.position.set(.22,.63,.1),M.userData.noAO=!0,i.add(M);let _=di(16766810,.42,0);_.position.set(.22,.635,.1),i.add(_);let E=Ze(.3,.028,.02,.01,o,2);E.position.set(.1,.12,.232),i.add(E);let y=[];for(let N=0;N<8;N++){let q=N/8*is,fe=new bt({color:3816256,emissive:16766810,emissiveIntensity:0,roughness:.4}),Le=Wn(.017,fe,14);Le.position.set(-.17+Math.cos(q)*.065,.31+Math.sin(q)*.065,.232),Le.userData.noAO=!0,i.add(Le),y.push(fe)}let S=new pe;S.position.set(.14,.31,.232),i.add(S),[-.035,0,.035].forEach(N=>{let q=Ze(.17,.012,.01,.005,De(14208959,{rough:.5}),2);q.position.y=N,S.add(q)});let C=new pe;C.position.set(Fa.x,_r,Fa.z),C.rotation.y=Fa.yaw,C.scale.setScalar(Fa.s),n.add(C);let R=new pe;R.position.y=.33,C.add(R);let I=St(.215,.215,.1,r,64);I.rotation.x=Math.PI/2,I.userData.joint="striker",R.add(I);let F=ti(.19,.016,oi(14014685,{rough:.22}));F.position.z=.052,R.add(F);let V=new Ee(new fn(.188,64),new bt({roughness:.6,map:en(512,512,(N,q)=>{N.fillStyle="#fbf8f2",N.fillRect(0,0,q,q),N.translate(q/2,q/2);for(let fe=0;fe<60;fe++){N.save(),N.rotate(fe/60*is);let Le=fe%5===0,lt=fe%15===0;N.fillStyle="#24211e",N.fillRect(-(lt?7:Le?4.5:2),-238,lt?14:Le?9:4,lt?44:Le?30:14),N.restore()}})}));V.position.z=.051,R.add(V);let D=De(2367774,{rough:.4}),G=(N,q,fe,Le)=>{let lt=new pe;lt.position.z=Le,R.add(lt);let ft=Ze(q,N,.008,q*.45,fe,2);return ft.position.y=N/2-.02,lt.add(ft),lt},$=G(.11,.022,D,.058),X=G(.16,.016,D,.066),ce=G(.18,.006,De(At.red,{rough:.35}),.074);[$,X,ce].forEach(N=>{N.children[0].userData.joint="arbor"});let O=St(.016,.016,.008,D,20);O.rotation.x=Math.PI/2,O.position.z=.0822,O.userData.joint="arbor",R.add(O);let te=St(.005,.005,.03,D,12);te.rotation.x=Math.PI/2,te.position.z=.0632,te.userData.joint="arbor",R.add(te);let le=oi(15251786,{rough:.25}),Ce=[-1,1].map(N=>{let q=new pe;q.position.set(N*.12,.17,0),q.rotation.z=-N*.55,R.add(q);let fe=pn(new Fi(.075,32,16,0,is,0,Math.PI/2),le);fe.position.y=.035,q.add(fe);let Le=Wn(.014,le,12);return Le.position.y=.112,q.add(Le),q}),Ve=new pe;Ve.position.set(0,.21,0),R.add(Ve);{let N=St(.006,.006,.08,f,8);N.position.y=.04,N.userData.joint="striker",Ve.add(N);let q=Wn(.016,le,12);q.position.y=.085,Ve.add(q)}[-1,1].forEach(N=>{let q=St(.016,.022,.16,D,12);q.position.set(N*.12,-.21,0),q.rotation.z=N*.45,R.add(q)});let oe=De(2367774,{rough:.6}),Oe=[];[-1,1].forEach(N=>[.27,.33].forEach((q,fe)=>{let Le=[];for(let ft=0;ft<=10;ft++){let je=-.55+ft/10*1.1;Le.push(new A(N*(Math.cos(je)*q-q),Math.sin(je)*q,0))}let lt=pn(new hs(new xi(Le),20,.008,6),oe,{cast:!1});lt.position.x=N*q,lt.userData.mark=!0,R.add(lt),Oe.push({m:lt,j:fe})}));let ee=new pe;ee.position.set(ns.x,_r,ns.z),ee.rotation.y=ns.yaw,ee.scale.setScalar(ns.s),n.add(ee);let Ae=De(12750424,{rough:.55,coat:.3}),L=Ze(.3,.045,.12,.018,Ae,3);L.position.y=.0225,ee.add(L);let we=Ze(.24,.006,.022,.003,De(7031339,{rough:.6}),2);we.position.set(0,.046,.005),we.userData.joint="slot",ee.add(we);let it=1e3,Ue=new Hn(new A(0,1,0),it),st=new Hn(new A(0,1,0),it),We=new Hn(new A(0,1,0),it),B=(N,q)=>(N.clippingPlanes=[q],N.clipShadows=!0,N),Q=N=>{let q=document.createElement("canvas");q.width=256,q.height=456;let fe=q.getContext("2d");Sd(fe,256,456,N,0);let Le=new yn(q);Le.colorSpace=rn,Le.anisotropy=8;let lt=new pe;n.add(lt);let ft=new pe;lt.add(ft);let je=Ze(op,$r,.008,.012,B(mn(15986146,{rough:.7}),Ue),2);je.position.y=$r/2,je.userData.joint="slot",ft.add(je);let Bt=B(new bt({map:Le,roughness:.65,emissive:16777215,emissiveMap:Le,emissiveIntensity:.1}),Ue),an=new Ee(new Nt(op*.97,$r*.97),Bt);return an.position.set(0,$r/2,.0045),an.userData.noAO=!0,ft.add(an),{grp:lt,pivot:ft,g:fe,tex:Le,variant:N,key:""}},Z=Q(0),Se=Q(1),ue=new pe;n.add(ue);let _e=1.35,de=new Float32Array([.2,0,0,-.12,.012,-.13,-.12,0,0,.2,0,0,-.12,0,0,-.12,.012,.13,.2,0,0,-.12,-.055,0,-.12,0,0]),W=new xn;W.setAttribute("position",new Gi(de,3)),W.computeVertexNormals();let Me=new Ee(W,new bt({color:16513266,roughness:.7,side:vn}));Me.castShadow=!1,ue.add(Me);let Fe=pn(new cs(.003,.003,.32,6),De(At.blue,{rough:.4}),{cast:!1});Fe.rotation.z=Math.PI/2,Fe.position.set(.04,.001,0),ue.add(Fe);let U=[];for(let N=0;N<12;N++){let q=Wn(1,mn(16447214,{rough:.95}),10,{cast:!1});q.userData.noAO=!0,n.add(q),U.push(q)}let ht=new ho(.05,2);{let N=ht.attributes.position,q=new A;for(let fe=0;fe<N.count;fe++){q.fromBufferAttribute(N,fe);let Le=Math.sin(q.x*91.7+q.y*37.3)*Math.sin(q.y*53.1-q.z*71.9)*Math.sin(q.z*67.3+q.x*29.1);q.multiplyScalar(1+.16*Le),N.setXYZ(fe,q.x,q.y,q.z)}ht.computeVertexNormals()}let Be=pn(ht,B(new bt({color:15986146,roughness:.82,flatShading:!0}),We));Be.visible=!1,n.add(Be);let Qe=new pe;n.add(Qe);{let N=St(.0298,.0092,.048,De(15784373,{rough:.6}),6);N.position.y=.022+.024,Qe.add(N);let q=St(.0092,6e-4,.022,De(At.blue,{rough:.4}),12);q.position.y=.011,Qe.add(q);let fe=St(.03,.03,.28,De(At.blue,{rough:.3,coat:.8}),6);fe.position.y=.07+.14,Qe.add(fe);let Le=St(.032,.032,.04,oi(12896463,{rough:.25}),24);Le.position.y=.37,Qe.add(Le);let lt=St(.03,.03,.035,De(At.red,{rough:.5}),24);lt.position.y=.4,Qe.add(lt);let ft=Wn(.03,De(At.red,{rough:.5}),20);ft.scale.y=.35,ft.position.y=.417,Qe.add(ft)}let ye=en(128,168,(N,q,fe)=>{N.fillStyle="#fbf8f2",N.fillRect(0,0,q,fe),N.fillStyle="#24211e",N.fillRect(10,10,q-20,18),N.fillStyle="#9ab6ea",N.fillRect(10,36,54,40),N.fillStyle="#b8b0a2";for(let Le=0;Le<9;Le++)N.fillRect(72,38+Le*9,q-82,4),N.fillRect(10,84+Le*9,q-20,4)}),rt=B(new bt({map:ye,roughness:.75,side:vn}),st),Ye=Ie.sheets.map(()=>{let N=new Ee(new Nt(.2,.26),rt);return N.castShadow=!0,N.userData.noAO=!0,n.add(N),N});t.updateMatrix(),ee.updateMatrix();let Xe=(N,q,fe)=>new A(N,q,fe).applyMatrix4(t.matrix),P=Xe(-.12,.76,-.02),T=Xe(-.12,.6,-.02),Y=Xe(.1,.12,.2),be=Xe(.1,.012,.6),z=new A(0,.045,.005).applyMatrix4(ee.matrix),ae=new Xt().setFromAxisAngle(e,Yr.yaw),ge=new Xt().setFromEuler(new On(ns.tilt,ns.yaw,0,"YXZ")),ne=new Xt().setFromEuler(new On(-Math.PI/2,Yr.yaw,0,"YXZ")),se=new xi([z.clone().add(new A(0,.26,0)),new A(1.05,.75,.25),new A(1.35,1.1,-.45),new A(1,1.45,-1.2),new A(.1,1.75,-1.9)],!1,"centripetal"),Ne=new A(bd[0],_r+sp+5e-4,bd[1]),k=.242,me=$r/Yr.s,he=.32,qe=Xe(.1,0,k+me+.008);qe.y=_r+.0042;let Pe=new Dt,ke=(N,q,fe,Le)=>Le.set(N,q,fe).applyMatrix4(Pe),ot=N=>{let q=[[.03,.057],[.046,.073],[.104,.107],[.17,.152],[.188,.168],[.197,.179]];if(N>=.197)return .179;if(N<=.03)return .057;for(let fe=1;fe<q.length;fe++)if(N<=q[fe][0])return Mt(q[fe-1][1],q[fe][1],(N-q[fe-1][0])/(q[fe][0]-q[fe-1][0]));return .179},Rt=.5*Math.hypot(.2,.26),Ge=.535,mt=new A,Pt=new A,tt=(N,q,fe,Le,lt,ft,je,Bt)=>{N.updateWorldMatrix(!0,!1),mt.set(q,fe,Le).transformDirection(N.matrixWorld),Pt.set(lt,ft,je).applyMatrix4(N.matrixWorld),Bt.setFromNormalAndCoplanarPoint(mt,Pt)},Lt=new Xt().setFromUnitVectors(e,new A(0,-1,0)),gt={hx:.15*ns.s,hz:.06*ns.s,yaw:ns.yaw},re=z.clone().add(new A(0,$r/2,0).applyQuaternion(ge)),Je=Ii(n,[{t:Ie.fold-.02,pos:[z.x,z.y+.26,z.z],n:9,spread:.2,size:.055,dur:.5,rise:.06,foot:{r:.3}},{t:Ie.hopA[1],pos:[ns.x,_r,ns.z],n:6,spread:.16,size:.035,dur:.45,foot:gt},{t:Ie.hopB[1],pos:[ns.x,_r,ns.z],n:6,spread:.16,size:.035,dur:.45,foot:gt},{t:Ie.crumple[0]+.05,pos:[re.x,re.y-.05,re.z],n:7,spread:.13,size:.04,dur:.4,rise:.05,foot:{r:.15}}]),dt=fi(n,[{t:Ie.drawA[1]-.05,pos:[z.x,z.y+.3,z.z+.06],n:9,spread:.28,color:12375295,size:.08},{t:Ie.learn,pos:[P.x+.32,P.y-.05,P.z+.1],n:10,spread:.26,color:16769674,size:.08}]),Et=new A,kt=new A,tn=new Xt,Vt=new Xt,on=new On(0,0,0,"YXZ"),Qn=0,mi=-1;function Di(N,q,fe,Le,lt){let ft=q>fe[0]&&q<lt;if(N.grp.visible=ft,!!ft)if(N.grp.scale.setScalar(1),q<fe[0]+he){let je=Te.out2(Re((q-fe[0])/he));ke(.1,.12,Mt(k-.01,k+me+.008,je),N.grp.position),N.grp.quaternion.copy(ne),N.pivot.quaternion.identity()}else if(q<fe[1]){let je=Te.in2(Re((q-fe[0]-he)/(fe[1]-fe[0]-he)));ke(.1,.12,k+me+.008,kt),N.grp.position.lerpVectors(kt,qe,je),N.grp.quaternion.copy(ne),N.pivot.quaternion.identity()}else if(q<Le[1]){let je=Re((q-Le[0])/(Le[1]-Le[0])),Bt=Te.io3(je);N.grp.position.lerpVectors(qe,z,Bt),N.grp.position.y+=.28*Math.sin(Math.PI*je)*(q>Le[0]?1:0),N.grp.quaternion.copy(ne).slerp(ge,Te.io3(Re((q-Le[0])/(Le[1]-Le[0])*1.2)))}else N.grp.position.copy(z),N.grp.quaternion.copy(ge),on.set(.06*Zt(q,Le[1],2.4,5),0,0),N.pivot.quaternion.setFromEuler(on)}function gi(N,q){return q.copy(N).applyQuaternion(ge).add(z)}let Dn=new A(0,0,1).applyQuaternion(ge),Sn=new A(0,1,0).applyQuaternion(ge),Hi=new A(1,0,0).applyQuaternion(ge),gn=Dn.clone().multiplyScalar(.55).add(Sn.clone().multiplyScalar(.32)).add(Hi.clone().multiplyScalar(.8)).normalize(),En=new Xt().setFromUnitVectors(e,gn),Mi=(N,q,fe)=>gi(new A(N,q,fe),new A),j=(N,q)=>gi(N1(N,new A),new A).addScaledVector(Dn,q),$e=Ne.clone().add(new A(0,.12,0)),at=Mi(.05,.3,.12),w=N=>new xi(N,!1,"centripetal"),H=w([Ne,$e,Mi(.34,.44,.2),j(0,.036)]),ie=w([j(1,.066),Mi(.34,.46,.2),$e,Ne]),K=w([Ne,$e,Mi(.34,.44,.22),at]),J=w([at,Mi(.34,.46,.22),$e,Ne]);function ze(N,q){N<mi-rp.LOOP/2&&Qn++,mi=N;let fe=Qn*2%Ed.length,Le=(Qn*2+1)%Ed.length,lt=Te.outBack(Re((N-Ie.ring)/.35)),ft=(Qn+lt)*10;X.rotation.z=-ft/60*is,$.rotation.z=-ft/720*is-1.1,ce.rotation.z=-(N/rp.LOOP)*is;let je=Re((N-Ie.ring)/.05)*(1-Ke(Ie.ring+.6,Ie.ring+.9,N)),Bt=Math.sin(q*70)*je;R.rotation.z=.05*Bt,Ve.rotation.z=.5*Math.sin(q*90)*je,Ce.forEach((xt,It)=>{xt.rotation.z=(It?-1:1)*.55+.06*Bt});let an=Qt(N,Ie.ring+.05,.3,.06,{crouch:.1,stretch:.08});R.position.y=.33+an.y,R.scale.set(1/Math.sqrt(an.sq),an.sq,1),Oe.forEach(({m:xt,j:It})=>{let $n=Tt(N,Ie.ring+.05+It*.08,.6);xt.visible=$n>.005,xt.scale.setScalar(Math.max(.001,1.1*Te.out2($n)))});let nn=Ke(Ie.work[0]-.1,Ie.work[0]+.1,N)*(1-Ke(Ie.work[1]-.05,Ie.work[1]+.1,N));y.forEach((xt,It)=>{let $n=((q*1.6-It/8)%1+1)%1;xt.emissiveIntensity=nn*(.3+2.4*Math.pow(1-$n,4))});let sn=Ie.sheets.reduce((xt,It)=>xt+Tt(N,It+Ie.sheetDur-.08,.25),0)+Tt(N,Ie.ballDrop[1]-.08,.25),Nn=Qt(N,Ie.work[1]+.02,.24,.05,{crouch:.08,stretch:.06}),pt=Tt(N,Ie.learn-.05,1.4),Rn=Qt(N,Ie.learn+.25,.28,.06,{crouch:.1,stretch:.08}),$t=(1-.05*sn)*Nn.sq*Rn.sq*(1+.012*nn*Math.sin(q*28));i.scale.set(1/Math.sqrt($t),$t,1/Math.sqrt($t)),i.position.y=Nn.y+Rn.y,v.forEach((xt,It)=>{xt.rotation.z=(It?.38:-.38)+.08*Zt(N,Ie.ring+.6,3,3)*(It?-1:1)+.12*Zt(N,Ie.work[1],2.5,3)+.04*nn*Math.sin(q*9+It)}),b.emissiveIntensity=.15+3.2*pt,_.material.opacity=.9*pt,i.updateMatrix(),Pe.multiplyMatrices(t.matrix,i.matrix),tt(u,0,0,1,0,0,0,st),N>Ie.outA[0]&&N<Ie.outA[0]+he||N>Ie.outB[0]&&N<Ie.outB[0]+he?tt(E,0,0,1,0,0,.01,Ue):Ue.set(e,it),Ye.forEach((xt,It)=>{let $n=(N-Ie.sheets[It])/Ie.sheetDur;if(xt.visible=$n>0&&$n<1,!xt.visible)return;let Ns=.78;if($n<Ns){let ss=$n/Ns,Do=Te.io2(ss),No=Ke(.55,1,ss);ke(-.12,Ge+.3,-.02,kt),xt.position.set(-1.55+It*.22,1.35+It*.1,-.55-It*.18).lerp(kt,Do),xt.position.x+=.14*Math.sin(ss*6+It*2)*(1-Do),xt.position.y+=.06*Math.sin(ss*9+It)*(1-Do),xt.rotation.set(Mt(-.35+.55*Math.sin(ss*7+It),-Math.PI/2,No),.5*Math.sin(ss*5+It*1.7)*(1-No),.6*Math.sin(ss*6+It*2)*(1-No)),xt.scale.setScalar(Ke(0,.15,ss)+.001)}else{let ss=($n-Ns)/(1-Ns),Do=.45*ss+.55*ss*ss,No=Mt(.3,-.03,Do);ke(-.12,Ge+No,-.02,xt.position),xt.rotation.set(-Math.PI/2,0,5*Do),xt.scale.setScalar(Math.max(.001,Math.min(1,(ot(No)-.012)*Yr.s/Rt)))}});let kn=`${fe}|0`;N<Ie.drawA[0]&&Z.key!==kn&&(Sd(Z.g,256,456,fe,0),Z.tex.needsUpdate=!0,Z.key=kn),Se.key!==`${Le}`&&(Sd(Se.g,256,456,Le,0),Se.tex.needsUpdate=!0,Se.key=`${Le}`);let ii=Re((N-Ie.drawA[0])/(Ie.drawA[1]-Ie.drawA[0]));if(N>=Ie.drawA[0]){let xt=`${fe}|${ii.toFixed(2)}`;Z.key!==xt&&(Sd(Z.g,256,456,fe,Te.io2(ii)),Z.tex.needsUpdate=!0,Z.key=xt)}let zi=(xt,It)=>{let $n=Math.max(.001,1-It);xt.grp.scale.setScalar($n),xt.grp.position.copy(z).addScaledVector(Sn,$r/2*(1-$n)),xt.pivot.quaternion.identity()};if(Di(Z,N,Ie.outA,Ie.hopA,Ie.fold+.05),Z.grp.visible&&N>Ie.fold-.1&&zi(Z,Ke(Ie.fold-.1,Ie.fold+.04,N)),Di(Se,N,Ie.outB,Ie.hopB,Ie.crumple[1]),Se.grp.visible&&N>Ie.crumple[0]&&zi(Se,Te.in2(Re((N-Ie.crumple[0])/(Ie.crumple[1]-Ie.crumple[0])))),Be.visible=N>Ie.crumple[1]-.005&&N<Ie.ballDrop[1],We.set(e,it),Be.visible){let xt=Te.outBack(Re((N-Ie.crumple[1]+.005)/.12));if(ke(-.12,Ge+.197+.11,-.02,kt),N<Ie.ballHop[0])Be.position.copy(re);else if(N<Ie.ballHop[1]){let $n=Re((N-Ie.ballHop[0])/(Ie.ballHop[1]-Ie.ballHop[0])),Ns=Te.io2($n);Be.position.lerpVectors(re,kt,Ns),Be.position.y+=.42*Math.sin(Math.PI*Ns)}else{let $n=Te.in2(Re((N-Ie.ballDrop[0])/(Ie.ballDrop[1]-Ie.ballDrop[0])));ke(-.12,Mt(Ge+.197+.11,Ge-.06,$n),-.02,Be.position),We.copy(st)}Be.scale.setScalar(Math.max(.001,xt));let It=Re((N-Ie.ballHop[0])/(Ie.ballDrop[1]-Ie.ballHop[0]));Be.rotation.set(It*7.5,It*2.2,It*4.1)}let li=Re((N-Ie.fly[0])/(Ie.fly[1]-Ie.fly[0]));if(ue.visible=N>Ie.fold+.045&&N<Ie.fly[1],ue.visible){let xt=Te.outBack(Re((N-Ie.fold-.045)/.22)),It=Te.in2(li)*.65+Te.io3(li)*.35;se.getPointAt(It,Et),se.getTangentAt(Math.min(.999,It+.001),kt),ue.position.copy(Et),N<Ie.fly[0]&&(ue.position.y=z.y+.26+.02*Math.sin(q*9));let $n=new Dt().lookAt(new A,N<Ie.fly[0]?new A(1,.1,-.3).normalize().negate():kt.clone().negate(),e);ue.quaternion.setFromRotationMatrix($n),ue.rotateY(-Math.PI/2),ue.rotateX(.5*Math.sin(li*5)*(1-li)),ue.scale.setScalar(Math.max(.001,_e*xt*(1-Ke(.85,1,li))))}U.forEach((xt,It)=>{let $n=Te.in2(li)*.65+Te.io3(li)*.35,Ns=$n-.065-It*.022;xt.visible=ue.visible&&N>Ie.fly[0]&&Ns>0,xt.visible&&(se.getPointAt(Ns,Et),xt.position.copy(Et),xt.scale.setScalar(.022*(1-It/U.length)*(1-Ke(.8,1,li))+1e-4))});let Ut=Et.copy(Ne),ln=tn.copy(Lt),He=1,nt=!0,Wt=xt=>gi(N1(xt,kt),new A).add(Dn.clone().multiplyScalar(.006)),Mn=gi(new A(.05,.3,0),new A).add(Dn.clone().multiplyScalar(.12)),bi=(xt,It)=>xt.getPointAt(It,new A);if(N>=Ie.penA[0]&&N<Ie.penHome[1]&&(nt=!1),N>=Ie.penAway[1]&&N<Ie.penB[0]&&(nt=!0),N>=Ie.penA[0]&&N<Ie.drawA[0]){let xt=Te.io3(Re((N-Ie.penA[0])/(Ie.penA[1]-Ie.penA[0])));Ut=bi(H,xt),ln=tn.copy(Lt).slerp(En,xt),N>Ie.penA[1]&&(Ut=Wt(0).add(Dn.clone().multiplyScalar(.03*(1-Ke(Ie.penA[1],Ie.drawA[0],N)))))}else if(N>=Ie.drawA[0]&&N<Ie.penAway[0])Ut=Wt(Te.io2(ii)),ln=tn.copy(En),on.set(.05*Math.sin(q*30)*(ii<1?1:0),0,0),Vt.setFromEuler(on),ln.multiply(Vt),ii>=1&&Ut.add(Dn.clone().multiplyScalar(.06*Ke(Ie.drawA[1],Ie.penAway[0],N)));else if(N>=Ie.penAway[0]&&N<Ie.penAway[1]){let xt=Te.io3(Re((N-Ie.penAway[0])/(Ie.penAway[1]-Ie.penAway[0])));Ut=bi(ie,xt),ln=tn.copy(En).slerp(Lt,xt)}else if(N>=Ie.penB[0]&&N<Ie.penHome[0]){let xt=Te.io3(Re((N-Ie.penB[0])/(Ie.penB[1]-Ie.penB[0])));Ut=bi(K,xt),ln=tn.copy(Lt).slerp(En,xt);let It=Re((N-Ie.shake[0])/(Ie.shake[1]-Ie.shake[0]));It>0&&It<1&&(on.set(0,.55*Math.sin(It*is*3)*Math.sin(Math.PI*It),0),Vt.setFromEuler(on),ln.premultiply(Vt))}else if(N>=Ie.penHome[0]&&N<Ie.penHome[1]){let xt=Te.io3(Re((N-Ie.penHome[0])/(Ie.penHome[1]-Ie.penHome[0])));Ut=bi(J,xt),ln=tn.copy(En).slerp(Lt,xt)}let sr=xt=>{if(N<xt-.18||N>xt+.45)return 1;if(N<xt)return 1-.16*Te.out2((N-xt+.18)/.18);let It=N-xt;return It<.06?Mt(.84,1.08,Te.out2(It/.06)):1+.08*Math.exp(-(It-.06)*10)*Math.cos((It-.06)*18)},Ya=xt=>{if(N<xt)return 1;let It=N-xt;return It<.045?Mt(1,.84,Te.out2(It/.045)):1-.16*Math.exp(-(It-.045)*9)*Math.cos((It-.045)*21)},Wd=He*sr(Ie.penA[0])*sr(Ie.penB[0])*Ya(Ie.penAway[1])*Ya(Ie.penHome[1]);if(!nt)for(let xt of[Ie.penA[0],Ie.penB[0]]){let It=1-Ke(xt+.04,xt+.16,N);N>=xt&&It>0&&(Ut=Ut.clone().setY(Ut.y-sp*(1-Wd)*It))}if(nt){let xt=(1-Ke(Ie.penA[0]-.45,Ie.penA[0]-.15,N))*(N<Ie.penA[0]?1:0)+Ke(Ie.penAway[1]+.1,Ie.penAway[1]+.4,N)*(1-Ke(Ie.penB[0]-.45,Ie.penB[0]-.15,N))*(N>Ie.penAway[1]&&N<Ie.penB[0]?1:0)+Ke(Ie.penHome[1]+.1,Ie.penHome[1]+.4,N);on.set(0,0,.035*Math.sin(q*2.2)*xt),Vt.setFromEuler(on),ln=tn.copy(Vt).multiply(Lt),Ut=kt.set(0,sp*Wd,0).applyQuaternion(ln).negate().add(Et.set(bd[0],_r+5e-4,bd[1]))}return Qe.position.copy(Ut),Qe.quaternion.copy(ln),Qe.scale.set(1,Wd,1),Je(N),dt(N),[{pos:Xe(-.17,.32,.45),color:16766810,intensity:.16*nn,distance:1},{pos:Xe(.22,.8,.25),color:16766810,intensity:.35*pt,distance:1.3},{pos:new A(Fa.x,_r+.6,Fa.z+.45),color:16773590,intensity:.12*je,distance:1.3}]}return{group:n,update:ze}}var fp={};vs(fp,{build:()=>eE,meta:()=>dp});var dp={LOOP:13,targetY:.58,stillAt:8.6},Td=An,lp=Math.PI*2,wt={up1:.55,open1:[1,1.2],snap1:1.25,back1:[1.5,1.9],lamp:1.45,curtainsOpen:[1.75,2.75],leader:2.1,film:3.1,up2:9.5,open2:[9.95,10.15],snap2:10.2,back2:[10.45,10.85],curtainsClose:[10.3,11.2],lampOff:[10.55,11.15]},Zr=.4,cp={x:.02,z:-.86,yaw:.18},wd={x:.86,z:.42},Ad={x:-.74,z:.46},hp=1,up=.5625,Rd=.48,QS="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",jS=`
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
}`;function eE(){let n=new pe;n.add(Gn());let e=new A(0,1,0),t=De(12158810,{rough:.55,coat:.3}),i=oi(15251786,{rough:.25}),s=De(2763568,{rough:.45,coat:.4}),r=new pe;r.position.set(cp.x,Td,cp.z),r.rotation.y=cp.yaw,n.add(r);let o=Ze(1.46,.09,.36,.03,t,4);o.position.y=.045,r.add(o),[-.7,.7].forEach(re=>{let Je=St(.018,.022,.98,i,16);Je.position.set(re,.09+.49,-.1),r.add(Je);let dt=Wn(.032,i,16);dt.position.set(re,1.085,-.1),r.add(dt)});let a=St(.012,.012,1.4,i,12);a.rotation.z=Math.PI/2,a.position.set(0,1.03,-.1),r.add(a);let l=Ze(hp+.07,up+.07,.035,.012,s,3);l.position.set(0,.09+Rd,-.13),r.add(l),[-.4,.4].forEach(re=>{let Je=Ze(.04,.2,.06,.012,s,2);Je.position.set(re,.09+.1,-.13),r.add(Je)});let c={uF:{value:-1},uLight:{value:0},uTime:{value:0}},h=new un({uniforms:c,vertexShader:QS,fragmentShader:jS,toneMapped:!0,fog:!1}),u=new Ee(new Nt(hp,up),h);u.position.set(0,.09+Rd,-.11),u.userData.noAO=!0,r.add(u);let f=new jt({color:11743274,roughness:.75,sheen:1,sheenRoughness:.35,sheenColor:new ut(16763304),side:vn}),d=.72,p=.93,v=.71/d,m=(()=>{let re=new Nt(d,p,56,12);re.translate(d/2,-p/2,0);let Je=re.attributes.position;for(let dt=0;dt<Je.count;dt++){let Et=Je.getX(dt),kt=Je.getY(dt),tn=-kt/p;Je.setZ(dt,(.022+.012*tn)*Math.sin(Et/d*7*lp)+.01*Math.sin(Et/d*3*lp+1))}return re.computeVertexNormals(),re})(),g=[-1,1].map(re=>{let Je=new pe;Je.position.set(re*.71,1.02,-.044),r.add(Je);let dt=pn(m,f);return dt.scale.x=re<0?1:-1,Je.add(dt),Je}),x=(()=>{let re=new Nt(1.5,.17,80,6),Je=re.attributes.position;for(let dt=0;dt<Je.count;dt++){let Et=Je.getX(dt),kt=Je.getY(dt),tn=Math.abs(Math.sin(Et/1.5*5*Math.PI));kt<-.04&&Je.setY(dt,kt-.035*tn),Je.setZ(dt,.018*Math.sin(Et/1.5*22*Math.PI))}return re.computeVertexNormals(),re})(),b=pn(x,f);b.position.set(0,1,.01),r.add(b),r.updateMatrix();let M=(re,Je,dt)=>new A(re,Je,dt).applyMatrix4(r.matrix),_=new pe;_.position.set(wd.x,Td,wd.z),n.add(_);let E=M(0,.09+Rd,-.11);_.rotation.y=Math.atan2(E.x-wd.x,E.z-wd.z);let y=Ze(.42,.24,.42,.03,t,3);y.position.y=.12,_.add(y),[-.07,.07].forEach(re=>{let Je=Ze(.43,.008,.43,.004,De(9397312,{rough:.6}),2);Je.position.y=.12+re,_.add(Je)});let S=new pe;S.position.y=.24,_.add(S);let C=De(3816515,{rough:.32,coat:.7}),R=oi(14014685,{rough:.18}),I=Ze(.26,.2,.42,.05,C,4);I.position.y=.1,S.add(I);let F=St(.055,.06,.14,R,32);F.rotation.x=Math.PI/2,F.position.set(0,.1,.27),S.add(F);let V=ti(.056,.01,De(2369067,{rough:.4}));V.position.set(0,.1,.335),S.add(V);let D=new bt({color:1778224,emissive:16773584,emissiveIntensity:0,roughness:.1}),G=new Ee(new fn(.046,32),D);G.position.set(0,.1,.341),G.userData.noAO=!0,S.add(G);let $=di(16773324,.34,0);$.position.set(0,.1,.36),S.add($);let X=Wn(.012,new bt({color:0,emissive:At.red,emissiveIntensity:.2}),12);X.position.set(.08,.15,-.212),S.add(X);let ce=new pe;ce.position.set(-.131,.1,0),S.add(ce),[-.08,-.03,.02,.07].forEach(re=>{let Je=Ze(.006,.09,.022,.004,De(2369067,{rough:.5}),2);Je.position.z=re,ce.add(Je)});let O=oi(12172740,{rough:.3}),te=De(2762274,{rough:.5}),le=(re,Je,dt)=>{let Et=St(.008,.01,Je-.2,R,8);Et.position.set(-.045,.2+(Je-.2)/2,re),Et.userData.joint="axle",S.add(Et);let kt=St(.008,.008,.026,R,12);kt.rotation.z=Math.PI/2,kt.position.set(-.034,Je,re),kt.userData.joint="axle",S.add(kt);let tn=new pe;tn.position.set(0,Je,re),S.add(tn);let Vt=new pe;tn.add(Vt);let on=ti(.125,.011,O);on.rotation.y=Math.PI/2,Vt.add(on);for(let gi=0;gi<5;gi++){let Dn=Ze(.012,.11,.022,.005,O,2);Dn.position.y=.06;let Sn=new pe;Sn.rotation.x=gi/5*lp,Sn.add(Dn),Vt.add(Sn)}let Qn=St(.026,.026,.05,O,20);Qn.rotation.z=Math.PI/2,Qn.userData.joint="axle",Vt.add(Qn);let mi=St(dt,dt,.03,te,40);mi.rotation.z=Math.PI/2,Vt.add(mi);let Di=St(dt*.32,dt*.32,.032,O,20);return Di.rotation.z=Math.PI/2,Vt.add(Di),Vt},Ce=[le(.12,.47,.06),le(-.16,.45,.095)],Ve=new pe;Ve.position.set(.135,.1,-.05),S.add(Ve);{let re=Ze(.012,.012,.08,.005,R,2);re.position.set(.01,0,.035),Ve.add(re);let Je=St(.012,.012,.035,De(At.red,{rough:.4}),12);Je.rotation.z=Math.PI/2,Je.position.set(.03,0,.07),Ve.add(Je)}_.updateMatrix(),S.updateMatrix();let oe=new A(0,.1,.345).applyMatrix4(S.matrix).applyMatrix4(_.matrix),Oe=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([re,Je])=>M(re*hp/2*.98,.09+Rd+Je*up/2*.98,-.1)),ee=E.clone().sub(oe).normalize(),Ae=new A().crossVectors(ee,e).normalize(),L=new A().crossVectors(Ae,ee).normalize(),we=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([re,Je])=>oe.clone().add(Ae.clone().multiplyScalar(-re*.035)).add(L.clone().multiplyScalar(Je*.03))),it=[],Ue=[];for(let re=0;re<4;re++){let Je=we[re],dt=we[(re+1)%4],Et=Oe[re],kt=Oe[(re+1)%4];it.push(...Je.toArray(),...dt.toArray(),...kt.toArray(),...Je.toArray(),...kt.toArray(),...Et.toArray()),Ue.push(0,0,1,0,1,1,0,0,1,1,0,1)}let st=new xn;st.setAttribute("position",new Ot(it,3)),st.setAttribute("uv",new Ot(Ue,2));let We={uI:{value:0}},B=new un({uniforms:We,transparent:!0,depthWrite:!1,blending:Ai,side:vn,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform float uI; void main(){ float across = sin(3.14159 * vUv.x); float along = pow(1.0 - smoothstep(0.0, 1.0, vUv.y), 1.4) * 0.9 + 0.04; float a = uI * across * across * along * 0.17; gl_FragColor = vec4(vec3(1.0, 0.94, 0.8) * a, 1.0);
      #include <colorspace_fragment>
    }`}),Q=new Ee(st,B);Q.renderOrder=8,Q.userData.noAO=!0,Q.userData.glowFx=!0,n.add(Q);let Z=[];for(let re=0;re<18;re++){let Je=di(16774104,.035,0);n.add(Je),Z.push(Je)}let Se=new A().copy(E).add(new A(0,0,.35)),ue=new pe;ue.position.set(Ad.x,Td,Ad.z),n.add(ue),ue.rotation.y=Math.atan2(E.x-Ad.x,E.z-Ad.z);let _e=De(At.blue,{rough:.7,coat:.1}),de=Ze(.36,.02,.28,.008,_e,2);de.position.y=.3,ue.add(de);let W=Ze(.36,.13,.014,.006,_e,2);W.position.set(0,.54,-.14),ue.add(W),[-1,1].forEach(re=>{let Je=St(.014,.014,.34,t,12);Je.position.set(re*.19,.47,-.14),ue.add(Je);let dt=Ze(.045,.024,.32,.01,t,2);dt.position.set(re*.195,.42,-.01),ue.add(dt);let Et=St(.013,.013,.12,t,10);Et.position.set(re*.19,.36,.13),ue.add(Et),[1,-1].forEach(Vt=>{let on=Ze(.026,.39,.026,.01,t,2);on.position.set(re*.19,.157,0),on.rotation.x=Vt*.72,on.userData.joint="xlap"+re,ue.add(on)});let kt=St(.0085,.0085,.006,i,16);kt.rotation.z=Math.PI/2,kt.position.set(re*(.19+.013+.0025),.157,0),kt.userData.joint="xlap"+re,ue.add(kt);let tn=Ze(.03,.022,.32,.01,t,2);tn.position.set(re*.19,.011,0),ue.add(tn)});let Me=new pe;n.add(Me);let Fe=new pe;Me.add(Fe);let U=en(256,192,(re,Je,dt)=>{re.fillStyle="#2a2b30",re.fillRect(0,0,Je,dt),re.strokeStyle="rgba(244,237,225,0.85)",re.lineWidth=3,re.beginPath(),re.moveTo(12,70),re.lineTo(Je-12,70),re.moveTo(12,128),re.lineTo(Je-12,128),re.moveTo(Je/2,70),re.lineTo(Je/2,128),re.stroke(),re.fillStyle="rgba(244,237,225,0.92)",re.font='700 46px Caveat, "Comic Sans MS", cursive',re.textAlign="center",re.textBaseline="middle",re.fillText("AI FILMS",Je/2,38),re.font="600 30px Caveat, cursive",re.fillText("take 1",Je*.27,100),re.fillText("2026",Je*.73,100)}),ht=en(256,40,(re,Je,dt)=>{re.fillStyle="#f4ede1",re.fillRect(0,0,Je,dt),re.fillStyle="#24211e";for(let Et=-40;Et<Je+40;Et+=52)re.beginPath(),re.moveTo(Et,dt),re.lineTo(Et+26,dt),re.lineTo(Et+26+22,0),re.lineTo(Et+22,0),re.closePath(),re.fill()}),Be=Ze(.24,.18,.022,.012,s,2);Be.position.y=.09,Fe.add(Be);let Qe=new Ee(new Nt(.228,.168),new bt({map:U,roughness:.8}));Qe.position.set(0,.09,.0115),Qe.userData.noAO=!0,Qe.userData.decal=!0,Fe.add(Qe);let ye=new bt({map:ht,roughness:.55}),rt=Ze(.25,.038,.024,.008,s,2);rt.position.y=.199,rt.userData.joint="hinge",Fe.add(rt);let Ye=new Ee(new Nt(.245,.034),ye);Ye.position.set(0,.199,.0125),Ye.userData.noAO=!0,Ye.userData.joint="hinge",Fe.add(Ye);let Xe=Ye.clone();Xe.position.z=-.0125,Xe.rotation.y=Math.PI,Fe.add(Xe);let P=new pe;P.position.set(-.122,.218,0),Fe.add(P);let T=Ze(.25,.038,.024,.008,s,2);T.position.set(.125,.019,0),T.userData.joint="hinge",P.add(T);let Y=new Ee(new Nt(.245,.034),ye);Y.position.set(.125,.019,.0125),Y.userData.noAO=!0,Y.userData.joint="hinge",P.add(Y);let be=Y.clone();be.position.z=-.0125,be.rotation.y=Math.PI,P.add(be);let z=St(.01,.01,.03,i,12);z.rotation.x=Math.PI/2,z.position.set(-.122,.218,0),z.userData.joint="hinge",Fe.add(z);let ae=De(2367774,{rough:.6}),ge=new pe;ge.position.set(.16,.24,.02),Fe.add(ge),[[.25,.3],[0,.33],[-.25,.3]].forEach(([re,Je])=>{let dt=Ze(.009,.07,.009,.004,ae,1,{cast:!1});dt.userData.mark=!0;let Et=new pe;Et.rotation.z=-Math.PI/2+re,dt.position.y=Je-.24,Et.add(dt),ge.add(Et)}),ue.updateMatrix();let ne=new A(0,.31,.01).applyMatrix4(ue.matrix),se=new A(-.4,Td,.92),Ne=ue.rotation.y,k=.2,me={hx:.18,hz:.04,yaw:k},he=2600,qe=dp.LOOP/he,Pe=new Float32Array(he+1),ke=re=>Ke(wt.lamp,wt.lamp+.4,re)*(1-Ke(wt.lampOff[0],wt.lampOff[1],re)),ot=re=>0+7.5*ke(re);for(let re=1;re<=he;re++)Pe[re]=Pe[re-1]+ot((re-.5)*qe)*qe;let Rt=20*Math.PI,Ge=Math.max(1,Math.round(Pe[he]/Rt))*Rt/Math.max(1e-6,Pe[he]);for(let re=0;re<=he;re++)Pe[re]*=Ge;let mt=re=>{let Je=Re(re/dp.LOOP)*he,dt=Math.min(he-1,Math.floor(Je));return Mt(Pe[dt],Pe[dt+1],Je-dt)},Pt=Ii(n,[{t:wt.up1+Zr,pos:[se.x,se.y,se.z],n:6,spread:.16,size:.035,dur:.45,foot:me},{t:wt.up2+Zr,pos:[se.x,se.y,se.z],n:6,spread:.16,size:.035,dur:.45,foot:me}]),tt=fi(n,[{t:wt.snap1,pos:[se.x+.1,se.y+.3,se.z+.05],n:9,spread:.26,color:16769674,size:.075},{t:wt.snap2,pos:[se.x+.1,se.y+.3,se.z+.05],n:9,spread:.26,color:16769674,size:.075}]),Lt=new A;Me.scale.setScalar(1.25);function gt(re,Je){let dt=(gn,En,Mi,j,$e)=>{let at=Re((re-Mi)/j),w=Te.io3(at);return Lt.copy(gn).lerp(En,w),Lt.y+=$e*Math.sin(Math.PI*at),at},Et=0;re<wt.up1||re>=wt.back2[1]?Lt.copy(ne):re<wt.up1+Zr?Et=Te.io3(dt(ne,se,wt.up1,Zr,.38)):re<wt.back1[0]?(Lt.copy(se),Et=1):re<wt.back1[1]?Et=1-Te.io3(dt(se,ne,wt.back1[0],wt.back1[1]-wt.back1[0],.4)):re<wt.up2?Lt.copy(ne):re<wt.up2+Zr?Et=Te.io3(dt(ne,se,wt.up2,Zr,.38)):re<wt.back2[0]?(Lt.copy(se),Et=1):Et=1-Te.io3(dt(se,ne,wt.back2[0],wt.back2[1]-wt.back2[0],.4));let kt=(gn,En)=>Qt(re,gn,En,0,{crouch:.2,stretch:.14}).sq,tn=Qt(re,wt.snap1+.02,.2,.05,{crouch:.1,stretch:.1,ant:.02}),Vt=Qt(re,wt.snap2+.02,.2,.05,{crouch:.1,stretch:.1,ant:.02}),on=k-Ne;on=Math.atan2(Math.sin(on),Math.cos(on)),Me.position.copy(Lt),Me.position.y+=tn.y+Vt.y,Me.rotation.set(0,Ne+on*Et,0);let Qn=kt(wt.up1,Zr)*kt(wt.back1[0],wt.back1[1]-wt.back1[0])*kt(wt.up2,Zr)*kt(wt.back2[0],wt.back2[1]-wt.back2[0])*tn.sq*Vt.sq*(1+.012*Math.sin(Je*2.4));Fe.scale.set(1/Math.sqrt(Qn),Qn,1/Math.sqrt(Qn));let mi=(gn,En)=>re<gn[0]?0:re<gn[1]?Te.out3((re-gn[0])/(gn[1]-gn[0])):re<En?1-Te.in3(Re((re-gn[1])/(En-gn[1]))):0,Di=Math.max(mi(wt.open1,wt.snap1),mi(wt.open2,wt.snap2));P.rotation.z=.62*Di+.08*Math.abs(Zt(re,wt.snap1,6,9))+.08*Math.abs(Zt(re,wt.snap2,6,9));let gi=Math.max(Tt(re,wt.snap1,.28),Tt(re,wt.snap2,.28));ge.visible=gi>.005,ge.scale.setScalar(Math.max(.001,1.2*gi));let Dn=ke(re)*(re<wt.lamp+.45?.75+.25*Math.sin(Je*60):1),Sn=mt(re);Ce[0].rotation.x=Sn,Ce[1].rotation.x=Sn*.72,Ve.rotation.x=Sn*.5,D.emissiveIntensity=2.6*Dn,$.material.opacity=.85*Dn,X.material.emissiveIntensity=.2+2.2*ke(re),S.position.y=.24+.0018*ke(re)*Math.sin(Je*38);let Hi=Te.io3(Re((re-wt.curtainsOpen[0])/(wt.curtainsOpen[1]-wt.curtainsOpen[0])))*(1-Te.io3(Re((re-wt.curtainsClose[0])/(wt.curtainsClose[1]-wt.curtainsClose[0]))));return We.uI.value=Dn*(.35+.65*Hi),Q.visible=We.uI.value>.01,Z.forEach((gn,En)=>{let Mi=(En*.618+Je*.035*(.6+En%3*.2))%1;Lt.copy(oe).lerp(E,.08+.85*Mi),Lt.addScaledVector(Ae,(En*37%11/11-.5)*.5*Mi+.02*Math.sin(Je*.7+En)),Lt.addScaledVector(L,(En*53%7/7-.5)*.32*Mi+.02*Math.cos(Je*.9+En*2)),gn.position.copy(Lt),gn.material.opacity=We.uI.value*.7*Math.sin(Math.PI*Mi),gn.visible=gn.material.opacity>.01}),g.forEach(gn=>{gn.scale.x=Mt(v,.24,Hi)+.02*Zt(re,wt.curtainsOpen[1],1.6,3)*Hi}),c.uTime.value=Je,c.uLight.value=Dn,c.uF.value=re<wt.leader?-1:re<wt.film?(re-wt.leader)/(wt.film-wt.leader):1+(re-wt.film),Pt(re),tt(re),[{pos:Se,color:16773334,intensity:.28*Dn*Hi,distance:1.6},{pos:oe.clone().add(new A(0,.12,0)),color:16773584,intensity:.12*Dn,distance:.9}]}return{group:n,update:gt}}var Rp={};vs(Rp,{COMP_ROT:()=>Nd,LOOP:()=>j1,build:()=>TE,meta:()=>dE,stateAt:()=>Po});var tE=["y","rx","rz","ox","oz"],nE=n=>tE.map(e=>n[e]??0);function iE(n,e){let t=0;for(let i=0;i<n.length;i++)t+=(n[i]-e[i])**2;return Math.sqrt(t)}function Ba(n,e,t,i,s){let r=i-t||1e-9,o=(s-t)/r;return n.map((a,l)=>a+(e[l]-a)*o)}function sE(n,e){let t=n.map(nE),i=t.length,s=t[0].map((f,d)=>2*f-t[1][d]),r=t[i-1].map((f,d)=>2*f-t[i-2][d]),o=[s,...t,r],a=[0];for(let f=1;f<o.length;f++)a.push(a[f-1]+Math.max(1e-6,Math.sqrt(iE(o[f-1],o[f]))));let l=[],c=i-1,h=Math.max(2,Math.ceil(e/c));for(let f=0;f<c;f++){let d=f+1,[p,v,m,g]=[a[d-1],a[d],a[d+1],a[d+2]],[x,b,M,_]=[o[d-1],o[d],o[d+1],o[d+2]];for(let E=0;E<h;E++){let y=v+(m-v)*(E/h),S=Ba(x,b,p,v,y),C=Ba(b,M,v,m,y),R=Ba(M,_,m,g,y),I=Ba(S,C,p,m,y),F=Ba(C,R,v,g,y),V=Ba(I,F,v,m,y);l.push({y:V[0],rx:Math.max(0,V[1]),rz:Math.max(0,V[2]),ox:V[3],oz:V[4]})}}let u=t[i-1];return l.push({y:u[0],rx:u[1],rz:u[2],ox:u[3],oz:u[4]}),l}function rE(n,e){let t=[0];for(let o=1;o<n.length;o++){let a=n[o-1],l=n[o],c=Math.hypot(l.y-a.y,(l.rx+l.rz)/2-(a.rx+a.rz)/2,l.oz-a.oz);t.push(t[o-1]+c)}let i=t[t.length-1],s=[],r=1;for(let o=0;o<=e;o++){let a=o/e*i;for(;r<t.length-1&&t[r]<a;)r++;let l=n[r-1],c=n[r],h=t[r]-t[r-1]||1,u=Math.min(1,Math.max(0,(a-t[r-1])/h));s.push({y:l.y+(c.y-l.y)*u,rx:l.rx+(c.rx-l.rx)*u,rz:l.rz+(c.rz-l.rz)*u,ox:l.ox+(c.ox-l.ox)*u,oz:l.oz+(c.oz-l.oz)*u})}return s}function xs(n,{rings:e=64,segments:t=64,exponent:i=2,dense:s=600}={}){let r=rE(sE(n,s),e),o=[],a=2/i;for(let u=0;u<=e;u++){let f=r[u];for(let d=0;d<=t;d++){let p=d/t*Math.PI*2,v=Math.cos(p),m=Math.sin(p),g=Math.sign(v)*Math.pow(Math.abs(v),a)*f.rx+f.ox,x=Math.sign(m)*Math.pow(Math.abs(m),a)*f.rz+f.oz;o.push(g,f.y,x)}}let l=[],c=t+1;for(let u=0;u<e;u++)for(let f=0;f<t;f++){let d=u*c+f,p=d+1,v=d+c,m=v+1;l.push(d,v,p,p,v,m)}let h=new xn;return h.setAttribute("position",new Ot(o,3)),h.setIndex(l),h=ud(h,1e-5),h.computeVertexNormals(),h}function Jr(n,e,t,i,s=1,r=6,o={}){let a=[];for(let l=0;l<=r;l++){let c=l/r*(Math.PI/2);a.push({y:n+s*i*Math.sin(c),rx:e*Math.cos(c),rz:t*Math.cos(c),...o})}return s<0&&a.reverse(),a}function Lc(n,e,t,i){let s=[],r=e[e.length-1],o=e[0],a=Jr(-n,r[1],r[2],i,-1,7);s.push(...a.slice(0,-1));for(let c=e.length-1;c>=0;c--){let[h,u,f,d=0,p=0]=e[c];s.push({y:-h*n,rx:u,rz:f,oz:d,ox:p})}let l=Jr(0,o[1],o[2],t,1,7);return s.push(...l.slice(1)),s}function pp(n,e,t,i,s=.06){let r=n.attributes.position,o=r.count,a=new Uint16Array(o*4),l=new Float32Array(o*4);for(let d=0;d<o;d++){let v=(-r.getY(d)-(t-s))/(2*s);v=Math.min(1,Math.max(0,v)),v=v*v*(3-2*v),a[d*4]=0,a[d*4+1]=1,l[d*4]=1-v,l[d*4+1]=v}n.setAttribute("skinIndex",new oo(a,4)),n.setAttribute("skinWeight",new Ot(l,4));let c=new ao(n,e),h=new Cr,u=new Cr;u.position.y=-t;let f=new Cr;return f.position.y=-(i-t),h.add(u),u.add(f),c.add(h),c.bind(new vl([h,u,f])),c.frustumCulled=!1,{mesh:c,bones:[h,u,f]}}function U1(n,e){let t=n.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)<e&&t.setY(i,e);return t.needsUpdate=!0,n.computeVertexNormals(),n}function oE(n){return new jt({color:n,roughness:.52,sheen:.35,sheenRoughness:.6,sheenColor:new ut(16769740),clearcoat:.06,clearcoatRoughness:.6})}function mp(n,e={}){return new jt({color:n,roughness:e.rough??.66,sheen:e.sheen??.45,sheenRoughness:.55,sheenColor:new ut(e.sheenColor??16777215)})}function O1(n,e={}){return new jt({color:n,roughness:e.rough??.42,clearcoat:e.coat??.35,clearcoatRoughness:.35})}var Co=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function B1(n){let e=n.length,t=n.map(o=>o[0]),i=n.map(o=>o[1]),s=[],r=new Array(e).fill(0);for(let o=0;o<e-1;o++)s.push((i[o+1]-i[o])/(t[o+1]-t[o]));for(let o=1;o<e-1;o++){if(s[o-1]*s[o]<=0){r[o]=0;continue}let a=2*(t[o+1]-t[o])+(t[o]-t[o-1]),l=t[o+1]-t[o]+2*(t[o]-t[o-1]);r[o]=(a+l)/(a/s[o-1]+l/s[o])}return o=>{if(o<=t[0])return i[0];if(o>=t[e-1])return i[e-1];let a=0;for(;o>t[a+1];)a++;let l=t[a+1]-t[a],c=(o-t[a])/l,h=c*c,u=h*c;return(2*u-3*h+1)*i[a]+(u-2*h+c)*l*r[a]+(-2*u+3*h)*i[a+1]+(u-h)*l*r[a+1]}}var aE=B1([[0,.226],[.38,.223],[.7,.213],[.92,.199],[1.05,.186],[1.13,.163],[1.36,.156],[1.47,.188],[1.62,.198],[1.8,.19],[1.93,.15],[2.25,.114],[2.7,.099],[Math.PI,.095]]);function lE(n){let e=Math.abs(n),t=Co(1,.25,e);return aE(e)+t*(.005*Co(.05,.6,n)-.011*Co(.15,-.65,n))}var cE=B1([[0,.226],[.5,.22],[.95,.203],[1.35,.18],[1.75,.152],[2.2,.122],[2.7,.102],[Math.PI,.097]]);function F1(n,e=!1){let t=e?l=>cE(Math.abs(l)):lE,i=n.clone(),s=i.attributes.position,r=i.attributes.normal,o=new A,a=new A;for(let l=0;l<s.count;l++){o.fromBufferAttribute(s,l),a.fromBufferAttribute(r,l);let c=Math.max(.02,Math.hypot(o.x,o.z)),h=Math.atan2(o.x,o.z),u=t(h),f=.002,d=(t(h+f)-t(h-f))/(2*f)/c,v=(o.y>.27?1:0)?1:(o.y-u)/Math.sqrt(1+d*d),m=e?.016:.0068,g=Co(-m,m,v),x=Math.min(1,Math.max(0,o.z/.11)),b=Math.min(1,Math.max(0,-o.z/.12)),M=.0105+.007*Co(.17,.29,o.y);M+=.009*Math.exp(-(((o.x+.03)/.085)**2))*Co(.17,.28,o.y)*x,M*=1-.68*b*Co(.19,.095,o.y);let _=-.0055+(M+.0055)*g;e&&(_=Math.max(0,_)),s.setXYZ(l,o.x+a.x*_,o.y+a.y*_,o.z+a.z*_)}return s.needsUpdate=!0,i.computeVertexNormals(),i}var gp=(n,e,t=1,i=1)=>n.map(s=>({...s,y:s.y*e,rx:s.rx*t,rz:s.rz*i,oz:(s.oz??0)*i,ox:(s.ox??0)*t})),hn={};function hE(){if(hn.ready)return hn;hn.torso=xs(gp([...Jr(-.12,.128,.088,.02,-1,5),{y:-.085,rx:.134,rz:.092},{y:-.045,rx:.142,rz:.098},{y:-.01,rx:.149,rz:.103},{y:.08,rx:.158,rz:.11,oz:.003},{y:.19,rx:.182,rz:.12,oz:.01},{y:.285,rx:.202,rz:.121,oz:.01},{y:.345,rx:.206,rz:.114,oz:.005},{y:.382,rx:.196,rz:.104,oz:.002},{y:.406,rx:.166,rz:.092},{y:.424,rx:.122,rz:.076},{y:.436,rx:.074,rz:.056},{y:.442,rx:.036,rz:.03},{y:.445,rx:0,rz:0}],.68,.95,1.06),{rings:72,segments:72,exponent:2.15}),hn.collar=new Vs(.063,.013,16,64),hn.collar.rotateX(Math.PI/2),hn.pelvis=xs(gp([...Jr(-.135,.15,.1,.05,-1,7),{y:-.1,rx:.158,rz:.105},{y:-.03,rx:.16,rz:.106},{y:.04,rx:.157,rz:.106},{y:.085,rx:.156,rz:.106},...Jr(.095,.156,.106,.02,1,5).slice(1)],.75),{rings:56,segments:72,exponent:2.35}),hn.belt=xs([{y:-.012,rx:0,rz:0},{y:-.0119,rx:.159,rz:.1085},{y:-.008,rx:.16,rz:.1095},{y:.008,rx:.16,rz:.1095},{y:.0119,rx:.159,rz:.1085},{y:.012,rx:0,rz:0}],{rings:12,segments:72,exponent:2.35}),hn.head=xs([{y:0,rx:0,rz:0,oz:.02},{y:.008,rx:.04,rz:.042,oz:.02},{y:.03,rx:.074,rz:.08,oz:.016},{y:.07,rx:.098,rz:.106,oz:.01},{y:.12,rx:.11,rz:.12,oz:.004},{y:.17,rx:.114,rz:.126,oz:-.002},{y:.215,rx:.11,rz:.123,oz:-.006},{y:.25,rx:.096,rz:.108,oz:-.008},{y:.278,rx:.07,rz:.078,oz:-.008},{y:.293,rx:.038,rz:.042,oz:-.007},{y:.298,rx:0,rz:0,oz:-.006}],{rings:128,segments:160}),hn.hair=F1(hn.head),hn.headHair=F1(hn.head,!0),hn.ear=new Fi(1,24,16),hn.ear.scale(.017,.034,.024),hn.neck=xs(gp([...Jr(-.02,.056,.054,.015,-1,4),{y:0,rx:.057,rz:.055},{y:.06,rx:.053,rz:.051},{y:.11,rx:.054,rz:.052},...Jr(.12,.054,.052,.02,1,4).slice(1)],.55),{rings:24,segments:48}),hn.armLen=.36,hn.armMid=.18,hn.arm=xs(Lc(hn.armLen,[[0,.064,.062],[.12,.059,.057],[.32,.053,.052],[.5,.05,.049],[.56,.05,.049],[.78,.047,.046],[1,.044,.043]],.05,.03),{rings:64,segments:40}),hn.cuff=new Vs(.043,.009,12,40),hn.cuff.rotateX(Math.PI/2),hn.legLen=.4,hn.legMid=.2,hn.leg=xs(Lc(hn.legLen,[[0,.088,.088],[.15,.083,.083],[.42,.072,.073],[.53,.069,.07],[.74,.065,.066],[.93,.063,.064],[1,.063,.064]],.08,.03),{rings:64,segments:44}),hn.palm=xs([{y:-.089,rx:0,rz:0},{y:-.084,rx:.015,rz:.039},{y:-.072,rx:.0195,rz:.0445},{y:-.05,rx:.0215,rz:.0445},{y:-.02,rx:.021,rz:.04},{y:.005,rx:.019,rz:.031},{y:.015,rx:.012,rz:.02},{y:.017,rx:0,rz:0}],{rings:40,segments:48,exponent:2.4}),hn.fingers=[.064,.071,.066,.053].map((i,s)=>xs(Lc(i,[[0,.0109-s*4e-4,.0109-s*4e-4],[1,.0094-s*4e-4,.0094-s*4e-4]],.008,.0094-s*4e-4),{rings:28,segments:24})),hn.thumb=xs(Lc(.052,[[0,.0128,.0128],[.55,.0122,.0122],[1,.0106,.0106]],.01,.0106),{rings:28,segments:24});let n=xs([{y:-.08,rx:0,rz:0,oz:-.004},{y:-.077,rx:.03,rz:.034,oz:-.004},{y:-.062,rx:.046,rz:.048,oz:-.004},{y:-.03,rx:.054,rz:.053,oz:-.004},{y:.03,rx:.057,rz:.048,oz:0},{y:.09,rx:.06,rz:.038,oz:.006},{y:.15,rx:.058,rz:.031,oz:.01},{y:.19,rx:.049,rz:.027,oz:.012},{y:.21,rx:.031,rz:.02,oz:.014},{y:.218,rx:0,rz:0,oz:.016}],{rings:64,segments:56,exponent:2.5});n.rotateX(Math.PI/2),n.translate(0,.04,0),U1(n,0);let e=i=>{let s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getZ(r);o>.11&&s.setY(r,s.getY(r)+.9*(o-.11)**2)}s.needsUpdate=!0,i.computeVertexNormals()},t=n.clone();t.scale(1.055,1,1.035);{let i=t.attributes.position;for(let s=0;s<i.count;s++)i.getY(s)>.027&&i.setY(s,.027);i.needsUpdate=!0}return e(n),e(t),hn.shoe=n,hn.sole=t,hn.ready=!0,hn}var Ro={skin:14860188,hair:3812645,shirtYellow:15908140,trousers:3882050,shoes:2500138,shirtBlue:4158696,shirtRed:14240058,shirtGrey:14209736};function xp(n={}){let e=hE(),t=n.material||null,i={skin:t||oE(n.skin??Ro.skin),hair:t||O1(n.hair??Ro.hair,{rough:.48,coat:.25}),shirt:t||mp(n.shirt??Ro.shirtYellow,{sheenColor:16774084}),trousers:t||mp(n.trousers??Ro.trousers,{rough:.72,sheen:.3}),shoes:t||O1(n.shoes??Ro.shoes,{rough:.38,coat:.45}),sole:t||mp(n.sole??15986663,{rough:.6,sheen:.1})},s=new pe;s.name="figure";let r={},o=new pe;o.position.y=.535,s.add(o),r.hips=o;let a=new Ee(e.pelvis,i.trousers);o.add(a);let l=new pe;l.position.y=.06,o.add(l),r.spine=l;let c=new pe;l.add(c),r.chest=c;let h=new Ee(e.torso,i.shirt);c.add(h);let u=new Ee(e.belt,i.trousers);u.position.y=-.03,l.add(u);let f=new pe;f.position.set(0,.268,.004),c.add(f),r.neck=f;let d=new Ee(e.neck,i.skin);f.add(d);let p=new Ee(e.collar,i.shirt);p.position.y=.012,p.scale.set(1,1,.92),f.add(p);let v=new pe;v.position.set(0,.04,.006),f.add(v),r.head=v;let m=new pe;m.scale.setScalar(1.62),v.add(m),t?m.add(new Ee(e.headHair,t)):(m.add(new Ee(e.head,i.skin)),m.add(new Ee(e.hair,i.hair)));for(let _ of[-1,1]){let E=new Ee(e.ear,i.skin);E.position.set(.112*_,.148,-.008),E.rotation.z=-.12*_,m.add(E)}for(let[_,E]of[["L",1],["R",-1]]){let y=new pe;y.position.set(.166*E,.224,-.004),c.add(y);let{mesh:S,bones:C}=pp(e.arm.clone(),i.shirt,e.armMid,e.armLen,.05);y.add(S);let[R,I,F]=C,V=new Ee(e.cuff,i.shirt);V.position.y=.006,F.add(V);let D=new pe;D.scale.setScalar(1.3),F.add(D),D.add(new Ee(e.palm,i.skin));let G=new pe;G.position.y=-.074,D.add(G);let $=[.0312,.0104,-.0104,-.0306],X=[-.002,-.004,-.002,.004];e.fingers.forEach((O,te)=>{let le=new Ee(O,i.skin);le.position.set(0,X[te],$[te]),le.rotation.x=(te-1.5)*.035,G.add(le)}),G.rotation.z=-.24*E;let ce=new pe;ce.position.set(-.007*E,-.012,.034),D.add(ce),ce.add(new Ee(e.thumb,i.skin)),ce.rotation.set(-.42,0,-.34*E),r["fingers"+_]=G,r["thumb"+_]=ce,r["shoulder"+_]=R,r["elbow"+_]=I,r["wrist"+_]=D,r["armMount"+_]=y,R.rotation.z=.22*E,R.rotation.x=-.05,I.rotation.x=-.14,D.rotation.y=-.25*E}for(let[_,E]of[["L",1],["R",-1]]){let y=new pe;y.position.set(.086*E,-.06,0),o.add(y);let{mesh:S,bones:C}=pp(e.leg.clone(),i.trousers,e.legMid,e.legLen,.06);y.add(S);let[R,I,F]=C,V=new pe;V.position.set(0,-.075,-.012),V.scale.setScalar(1.3),F.add(V),V.add(new Ee(e.shoe,i.shoes)),V.add(new Ee(e.sole,i.sole)),R.rotation.y=.07*E,r["hip"+_]=R,r["knee"+_]=I,r["ankle"+_]=F}s.traverse(_=>{_.isMesh&&(_.castShadow=!t,_.receiveShadow=!t)});let g=new Map(Object.entries(r).map(([_,E])=>[E,_])),x=_=>{for(let E=_.parent;E;E=E.parent)if(g.has(E))return g.get(E);return"root"},b={hips:["waist","hipL","hipR"],spine:["waist","hipL","hipR"],chest:["waist","neck","shoulderL","shoulderR","hipL","hipR"],neck:["neck","head"],head:["head"]};s.traverse(_=>{if(!_.isMesh)return;if(_.isSkinnedMesh){let R=_.skeleton.bones[0],I=R===r.shoulderL||R===r.hipL?"L":"R";_.userData.joint=R===r.shoulderL||R===r.shoulderR?["shoulder"+I,"wrist"+I]:["hip"+I,"ankle"+I];return}let E=x(_),y=E.slice(-1),S=E.slice(0,-1),C=b[E]||(S==="elbow"?["wrist"+y]:S==="wrist"?["wrist"+y,"hand"+y]:S==="fingers"?["hand"+y]:S==="thumb"?["hand"+y,"wrist"+y]:S==="ankle"?["ankle"+y]:null);C&&(_.userData.joint=C)});let M=uE(r);return{root:s,J:r,M:i,rest:M}}function uE(n){let e={};for(let t in n)e[t]={rot:n[t].rotation.clone(),pos:n[t].position.clone()};return e}function k1(n,e){let{J:t,rest:i}=n;for(let s in t){let r=i[s];t[s].rotation.copy(r.rot),t[s].position.copy(r.pos)}for(let s in e){let r=t[s];if(!r)continue;let o=e[s];r.rotation.x+=o[0]||0,r.rotation.y+=o[1]||0,r.rotation.z+=o[2]||0}e._hipsY&&(t.hips.position.y+=e._hipsY),e._hipsX&&(t.hips.position.x+=e._hipsX)}var ka=n=>Math.min(1,Math.max(0,n)),yp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Cd=n=>1+2.5*Math.pow(n-1,3)+1.5*Math.pow(n-1,2),Yn=(n,e,t)=>{let i=ka((t-n)/(e-n));return i*i*(3-2*i)};function vp(n,e,t){let i={},s=new Set([...Object.keys(n),...Object.keys(e)]);for(let r of s){let o=n[r],a=e[r];if(typeof o=="number"||typeof a=="number"){i[r]=(o||0)+((a||0)-(o||0))*t;continue}let l=o||[0,0,0],c=a||[0,0,0];i[r]=[l[0]+(c[0]-l[0])*t,l[1]+(c[1]-l[1])*t,l[2]+(c[2]-l[2])*t]}return i}function Ha(n,e){let t={...n};for(let i in e){let s=e[i];if(typeof s=="number"){t[i]=(t[i]||0)+s;continue}let r=t[i]||[0,0,0];t[i]=[r[0]+s[0],r[1]+s[1],r[2]+s[2]]}return t}function _p(n){let e={};for(let t in n){let i=t;t.endsWith("L")?i=t.slice(0,-1)+"R":t.endsWith("R")&&(i=t.slice(0,-1)+"L");let s=n[t];if(typeof s=="number"){e[i]=t==="_hipsX"?-s:s;continue}e[i]=[s[0],-s[1],-s[2]]}return e}var H1=new WeakMap;function z1(n,e){let t=n.length;if(e<=n[0][0])return n[0][1];if(e>=n[t-1][0])return n[t-1][1];let i=H1.get(n);i||(i=[...new Set(n.flatMap(([,x])=>Object.keys(x)))],H1.set(n,i));let s=0;for(;e>n[s+1][0];)s++;let r=n[s][0],o=n[s+1][0],a=o-r,l=(e-r)/a,c=l*l,h=c*l,u=2*h-3*c+1,f=h-2*c+l,d=-2*h+3*c,p=h-c,v=(x,b,M)=>{let _=n[x][1][b];return typeof _=="number"?_:_&&_[M]||0},m=(x,b,M)=>{if(x<=0||x>=t-1)return 0;let _=n[x-1][0],E=n[x][0],y=n[x+1][0],S=(v(x,b,M)-v(x-1,b,M))/(E-_),C=(v(x+1,b,M)-v(x,b,M))/(y-E);if(S*C<=0)return 0;let R=2*(y-E)+(E-_),I=y-E+2*(E-_);return(R+I)/(R/S+I/C)},g={};for(let x of i){let b=typeof n[s][1][x]=="number"||typeof n[s+1][1][x]=="number",M=_=>u*v(s,x,_)+f*a*m(s,x,_)+d*v(s+1,x,_)+p*a*m(s+1,x,_);g[x]=b?M(0):[M(0),M(1),M(2)]}return g}var j1=14,dE={LOOP:j1,targetY:.64,stillAt:3.3};function G1(n={}){let e={...vi.clone(ct.fog),uTime:{value:0},uBase:{value:new ut(n.base??2787071)},uRim:{value:new ut(n.rim??6468351)},uGlow:{value:new ut(n.glow??15267327)},uOpacity:{value:n.opacity??.5}};return new un({uniforms:e,transparent:!0,depthWrite:!0,fog:!0,vertexShader:`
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
      }`})}var Uc=Math.PI*2,wp=.52,fE=.36,V1=wp-fE,Ap={},W1={shoulderR:[-.418,-.001,.089],elbowR:[-1.478,0,0],wristR:[.426,1.089,-1.52],fingersR:[0,0,-.1],thumbR:[-.15,0,-.2],spine:[.04,.06,0],neck:[.03,-.08,0]},q1={shoulderR:[-.828,.1,.072],elbowR:[-1.049,0,0],wristR:[.474,1.044,-1.576],fingersR:[0,0,-.24],thumbR:[-.3,0,-.34],spine:[.05,.07,0],neck:[.03,-.1,0]},ex={fingersL:[0,0,.24],thumbL:[-.3,0,.34]},pE={...ex,shoulderL:[-1.083,.106,1.048],elbowL:[-.849,0,0],wristL:[-.288,.192,.539]},mE={...ex,shoulderL:[-.983,.108,1.089],elbowL:[-1.123,0,0],wristL:[-.415,0,.567]},tx=(n,e,t)=>n<=0?0:Math.exp(-e*n)*Math.cos(t*n),X1=(n,e)=>n<=0?0:n/e*Math.exp(1-n/e);function gE(n,e=0){let t=.42*n,i=-t-.3*e,s=2*t+.85*e,r=-t-.22*e;return{hipL:[i,0,0],hipR:[i,0,0],kneeL:[s,0,0],kneeR:[s,0,0],ankleL:[r,0,0],ankleR:[r,0,0],_hipsY:-.4*(1-Math.cos(t)),spine:[.45*t,0,0],neck:[-.3*t,0,0]}}function xE(n,e,t,i=0,s=0){return{shoulderL:[n,0,e],shoulderR:[n,0,-e],elbowL:[t,0,0],elbowR:[t,0,0],wristL:[0,i,0],wristR:[0,-i,0],fingersL:[0,0,s],fingersR:[0,0,-s]}}function Dc(n,e){let t=e.ant??.16,i=e.air,s=e.settle??.55,r=e.d??0,o=e.yaw??0,a=e.style||"hop";if(n<=0)return null;if(n>=t+i+s)return{f:r,yaw:o};let l=0,c=0,h=1,u=0,f=0,d=0,p=0,v=0,m=0,g=0,x=0,b=0;if(n<t){let _=Yn(0,t,n);f=.8*_,h=1-.075*_,a==="spin"?(p=.15*_,v=.1*_,m=-.35*_,b=-.32*_):a==="turn"?(p=.25*_,m=-.2*_,u=o*.06*_):(p=.55*_,m=-.3*_)}else if(n<t+i){let _=(n-t)/i;c=4*e.h*_*(1-_),l=r*_,f=.8*Math.max(0,1-_/.14),d=(a==="turn"?.45:.75)*Math.sin(Math.PI*_);let E=1+.1*Math.max(0,1-_/.42)**2+.035*Math.max(0,(_-.72)/.28)**2;if(h=1-.075+(E-(1-.075))*Yn(0,.1,_),a==="spin")u=o*(_<.5?2*_*_:1-2*(1-_)*(1-_)),b=-.32*(1-Yn(0,.3,_)),p=.15-.25*Yn(0,.3,_),v=.1-.07*Yn(0,.3,_),m=-.35-.15*Yn(0,.3,_);else if(a==="turn")u=o*(.06+.94*yp(_)),p=.25-.35*Yn(0,.4,_),v=.18*Math.sin(Math.PI*_),m=-.2-.25*Math.sin(Math.PI*_);else{let y=Yn(0,.34,_);p=.55-.85*y+.3*Yn(.4,1,_),v=.55*Math.sin(Math.PI*Math.min(1,_*1.15)),m=-.3-.35*y+.2*Yn(.5,1,_)}}else{let _=n-t-i,E=1-Yn(s*.6,s,_);if(l=r,u=o,f=.85*X1(_,.075)*E,h=1-.13*Yn(0,.03,_)*tx(_,8,15)*E,a==="spin"){let y=Cd(ka(_/.24)),S=Yn(.62,1.05,_),C=y*(1-S);p=(-.1-.16*y)*(1-S),v=(.03+(.5-.03)*y)*(1-S),m=(-.5+(.5-.42)*y)*(1-S),g=.7*C,x=.22*C}else p=-.15*Math.exp(-6*_)*E,v=(a==="turn"?.22:.36)*X1(_,.08)*E,m=-.45*Math.exp(-5*_)*E}let M=Ha(gE(f,d),xE(p,v,m,g,x));return b&&(M.spine=[M.spine[0],b,0]),{f:l,y:c,sq:h,yaw:u,pose:M}}var Y1={shoulderR:[.26,0,-.15],elbowR:[-1.8,0,0],wristR:[.43,1.09,-1.52],fingersR:[0,0,-.08],thumbR:[-.12,0,-.17],spine:[.02,.03,0],neck:[.015,-.04,0]},yE=[[0,Ap],[.42,Y1],[.72,W1],[1,q1],[2.45,q1],[2.78,W1],[3.05,Y1],[3.4,Ap]];function nx(n){if(n<=0||n>=3.4)return null;let e=z1(yE,n),t=Yn(1.3,1.62,n)*(1-Yn(2.1,2.42,n));return{sq:1-.035*(n>1?Yn(0,.05,n-1)*tx(n-1,9,20):0),pose:Ha(e,{neck:[.02*t,0,.24*t],head:[.03*t,.06*t,.1*t]})}}var $1=2.3;function ix(n){if(n<=0||n>=$1)return null;let e=n<.34?Cd(n/.34):1-yp(ka((n-($1-.42))/.42)),t=.5-.5*Math.cos(Uc*Math.max(0,n-.22)/.52),i=Math.sin(Uc*Math.max(0,n-.22)/.52),s=vp(pE,mE,t),r={spine:[0,0,-.035*i],chest:[0,0,.012*i],neck:[.03,0,.07*i]};return{pose:vp(Ap,Ha(s,r),e)}}var Nd=.22,Z1={human:-.8*(Math.PI/2+Nd),twin:.8*(Math.PI/2-Nd)},sx=[{lead:"human",delay:.3,t0:.55,fn:n=>Dc(n,{d:V1,h:.13,air:.36})},{lead:"human",delay:.3,t0:1.45,fn:nx},{lead:"twin",delay:.36,t0:5.3,fn:n=>Dc(n,{h:.25,air:.62,ant:.19,yaw:Uc,style:"spin",settle:1.3})},{both:!0,t0:7.95,fn:(n,e)=>Dc(n,{h:.075,air:.27,ant:.15,yaw:Z1[e],style:"turn",settle:.5})},{both:!0,t0:8.45,fn:ix,mirrorHuman:!0},{both:!0,t0:10.95,fn:(n,e)=>Dc(n,{h:.075,air:.27,ant:.15,yaw:-Z1[e],style:"turn",settle:.5})},{lead:"human",delay:.3,t0:11.8,fn:n=>Dc(n,{d:-V1,h:.11,air:.34})}];function J1(n){let e=Math.sin(Uc*n/3.5),t=Math.sin(Uc*n/7);return{chest:[.014*e,0,0],neck:[-.01*e,0,0],hips:[0,0,.01*t],_hipsX:.004*t,hipL:[0,0,-.01*t],hipR:[0,0,-.01*t]}}function Po(n,e){let t=0,i=0,s=1,r=0,o={};for(let l of sx){let c,h;l.both?(c=n-l.t0,h=e==="human"&&!!l.mirrorHuman):l.lead===e?(c=n-l.t0,h=!1):(c=n-l.t0-l.delay,h=!0);let u=l.fn(c,e);u&&(t+=u.f||0,i+=u.y||0,s*=u.sq??1,r+=(h&&!l.both?-1:1)*(u.yaw||0),u.pose&&(o=Ha(o,h?_p(u.pose):u.pose)))}let a=e==="human"?J1(n):_p(J1(n-.3));return{f:t,y:i,sq:s,yaw:r,pose:Ha(o,a)}}var Ps=new Dt,Mr=new A,Mp=new A,bp=new A,Pd=new A,Id=new A,Sp=new A,Ep=new A,Ld=new Xt,K1=new Xt,Tp=new Xt,vE=new A,Q1=new A,_E=new A;function ME(n){let e=[],t=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){let s=1-2*(i+.5)/n,r=Math.sqrt(1-s*s);e.push(new A(Math.cos(t*i)*r,s,Math.sin(t*i)*r))}return e}function Nc(n,e,t){t.identity();for(let i=n;i&&i!==e;i=i.parent)i.updateMatrix(),t.premultiply(i.matrix);return t}function Dd(n,e){let t=n.J,i=t["wrist"+e],s=i.parent,r=s.parent,o=t["shoulder"+e],a=ME(128),l=[];for(let h of[i,t["fingers"+e],t["thumb"+e],s]){let u=[];for(let d of h.children){if(!d.isMesh||d.isSkinnedMesh||!d.visible)continue;d.updateMatrix();let p=d.geometry.attributes.position;for(let v=0;v<p.count;v++)u.push(new A().fromBufferAttribute(p,v).applyMatrix4(d.matrix))}if(!u.length)continue;let f=new Set;for(let d of a){let p=-1/0,v=0;u.forEach((m,g)=>{let x=m.dot(d);x>p&&(p=x,v=g)}),f.add(v)}l.push({node:h,pts:[...f].map(d=>u[d])})}let c=[...[[0,.064],[-.06,.06],[-.12,.057],[-.18,.052]].map(([h,u])=>({node:o,c:new A(0,h,0),r:u})),...[[0,.05],[-.06,.049],[-.12,.047],[-.18,.045]].map(([h,u])=>({node:r,c:new A(0,h,0),r:u}))];return{shoulder:o,elbow:r,carriers:l,balls:c}}function bE(n,e,t,i,s){let r=-1/0;for(let o of n.carriers){Nc(o.node,e,Ps);for(let a of o.pts){Mr.copy(a).applyMatrix4(Ps);let l=t.dot(Mr)-i;l>r&&(r=l,s.copy(Mr))}}for(let o of n.balls){Nc(o.node,e,Ps),Mr.copy(o.c).applyMatrix4(Ps);let a=t.dot(Mr)+o.r*t.length()-i;a>r&&(r=a,s.copy(Mr).addScaledVector(t,o.r/t.length()))}return r}function SE(n,e,t,i){let s=n.root;s.updateMatrix(),Sp.set(i,0,0),s.matrix.decompose(bp,Ld,Ep);let r=vE.copy(Sp).applyQuaternion(Ld.invert()).multiply(Ep),o=t-Sp.dot(s.position);for(let a of e)for(let l=0;l<8;l++){let c=bE(a,s,r,o,Mp);if(c<=0)break;Nc(a.shoulder,s,Ps),bp.setFromMatrixPosition(Ps),Id.copy(Mp).sub(bp),Pd.crossVectors(r,Id);let h=Pd.length();h>1e-6&&Pd.divideScalar(h),Nc(a.elbow,s,Ps),Mr.setFromMatrixPosition(Ps),Q1.setFromMatrixColumn(Ps,0).normalize(),Id.copy(Mp).sub(Mr);let u=r.dot(_E.crossVectors(Q1,Id)),f=h*h+u*u;if(f<1e-10)break;let d=(c+2e-4)/f,p=Math.min(.35,h*d),v=Math.max(-.35,Math.min(.35,-u*d));p>1e-7&&h>1e-6&&(Nc(a.shoulder.parent,s,Ps),Ps.decompose(Mr,Tp,Ep),K1.setFromAxisAngle(Pd,p),Ld.copy(Tp).invert().multiply(K1).multiply(Tp),a.shoulder.quaternion.premultiply(Ld)),Math.abs(v)>1e-7&&(a.elbow.rotation.x=Math.max(-2.6,Math.min(0,a.elbow.rotation.x+v)))}}function EE(n,e,t,i=18){let s=[],r=[[n/2-t,e/2-t,0],[-(n/2-t),e/2-t,Math.PI/2],[-(n/2-t),-(e/2-t),Math.PI],[n/2-t,-(e/2-t),1.5*Math.PI]];for(let[o,a,l]of r)for(let c=0;c<=i;c++){let h=l+c/i*(Math.PI/2);s.push(new A(0,a+Math.sin(h)*t,o+Math.cos(h)*t))}return new xi(s,!0,"centripetal")}function TE(n={}){let e=new pe;e.add(Gn());let t=new pe;t.rotation.y=n.rot??Nd,t.position.set(-.28,An,n.shift??.2),e.add(t);let i=xp({shirt:Ro.shirtYellow}),s=G1(),r=xp({material:s});t.add(i.root,r.root);let o={human:{x:-wp,z:.18,yaw:Math.PI/2,dx:1},twin:{x:wp,z:.18,yaw:-Math.PI/2,dx:-1}};r.root.traverse(z=>{z.isMesh&&(z.renderOrder=2)}),r.root.traverse(z=>{z.isMesh&&z.geometry&&z.geometry.parameters&&z.geometry.parameters.widthSegments===24&&(z.visible=!1)});let a=new Pn({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),l=[];r.root.traverse(z=>{z.isMesh&&z.visible&&z.material===s&&l.push(z)});for(let z of l){let ae;z.isSkinnedMesh?(ae=new ao(z.geometry,a),ae.bind(z.skeleton,z.bindMatrix)):ae=new Ee(z.geometry,a),ae.renderOrder=1,ae.frustumCulled=!1,z.add(ae)}let c=.016+.0015,h={human:[Dd(i,"L"),Dd(i,"R")],twin:[Dd(r,"L"),Dd(r,"R")]};function u(z,ae,ge){let ne=o[ae];z.root.position.set(ne.x+ne.dx*ge.f,ge.y,ne.z),z.root.rotation.y=ne.yaw+ge.yaw;let se=1/Math.sqrt(ge.sq);z.root.scale.set(se,ge.sq,se),k1(z,ge.pose),n.noGuard||SE(z,h[ae],-c,ae==="human"?1:-1)}r.root.traverse(z=>{z.isMesh&&(z.castShadow=!1,z.receiveShadow=!1,z.userData.noAO=!0)});let f=new Pn({color:6002175,transparent:!0,opacity:.55,depthWrite:!1}),d=new Ee(new Wi(.235,.255,128),f);d.rotation.x=-Math.PI/2,d.renderOrder=1,d.userData.decal=!0;let p=new Ee(new Wi(.285,.292,128),f.clone());p.material.opacity=.3,p.rotation.x=-Math.PI/2,p.renderOrder=1,p.userData.decal=!0;let v=new pe;v.add(d,p),t.add(v);let m=1.04,g=1.3,x=.1+g/2,b=.18,M=new jt({color:14412031,roughness:.05,transparent:!0,opacity:.2,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),_=new Ee(new ts(.032,g-.02,m-.02,2,.012),M);_.position.set(0,x,b),_.renderOrder=3,_.userData.noAO=!0,t.add(_);let E=De(15129803,{rough:.4,coat:.6}),y=new Ee(new hs(EE(m,g,.15),420,.026,20,!0),E);y.castShadow=!0,y.receiveShadow=!0,y.position.set(0,x,b),t.add(y);let S=x-g/2-.026,C=m/2-.15-.06;for(let z of[b-C,b+C]){let ae=new Ee(new ts(.26,S,.12,4,.034),E);ae.castShadow=!0,ae.receiveShadow=!0,ae.position.set(0,S/2,z),t.add(ae)}let R=new Pn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1,side:vn});for(let[z,ae,ge,ne]of[[.05,-.2,.1,.62],[.018,-.1,.16,.5]]){let se=new Ee(new Nt(z,ne),R);se.position.set(-.018,x+ge,b+ae),se.rotation.set(0,Math.PI/2,.45),se.renderOrder=4,t.add(se)}let I=new Pn({color:6988543,transparent:!0,opacity:0,depthWrite:!1,side:vn}),F=[0,1].map(()=>{let z=new Ee(new Wi(.03,.042,64),I.clone());return z.rotation.y=Math.PI/2,z.renderOrder=5,z.visible=!1,z.userData.glowFx=!0,t.add(z),z}),V=document.createElement("canvas");V.width=V.height=128;{let z=V.getContext("2d"),ae=z.createRadialGradient(64,64,0,64,64,64);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.75)"),ae.addColorStop(.62,"rgba(255,255,255,0.22)"),ae.addColorStop(1,"rgba(255,255,255,0)"),z.fillStyle=ae,z.fillRect(0,0,128,128)}let D=new ls({map:new yn(V),color:4029439,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),G=new Es(D);G.scale.set(.34,.34,1),G.renderOrder=2.5,G.userData.glowFx=!0,t.add(G);let $=new A(1.2,0,-.42),X=-1.05,ce=new pe;ce.position.copy($),ce.rotation.y=X,t.add(ce);let O=new Ee(new ts(.3,.56,.46,6,.055),De(2960948,{rough:.34,coat:.7}));O.castShadow=!0,O.receiveShadow=!0,O.position.y=.28,ce.add(O);let te=new bt({color:0,emissive:8368895,emissiveIntensity:1.6}),le=new Ee(new ts(.016,.4,.006,2,.003),te);le.position.set(.085,.28,.231),ce.add(le);let Ce=new Ee(new ts(.008,.4,.32,3,.02),De(3883859,{rough:.12,coat:1}));Ce.position.set(.151,.3,-.02),ce.add(Ce);let Ve=new Ee(new ts(.014,.07,.25,3,.006),De(2303017,{rough:.4}));Ve.position.set(.158,.215,-.02),ce.add(Ve);let oe=new Ee(new ts(.006,.01,.23,2,.003),te);oe.position.set(.166,.24,-.02),ce.add(oe);let Oe=new bt({color:0,emissive:8368895,emissiveIntensity:1.4,transparent:!0,opacity:.9}),ee=new Ee(new Wi(.042,.053,64),Oe);ee.position.set(.16,.385,.05),ee.rotation.y=Math.PI/2,ce.add(ee);let Ae=new Ee(new fn(.019,32),De(2763569,{rough:.4}));Ae.position.set(.161,.385,.05),Ae.rotation.y=Math.PI/2,ce.add(Ae);let L=new Ee(new Nt(.9,.9),new Pn({map:E0(),color:6133247,transparent:!0,opacity:.32,depthWrite:!1,blending:Ai,fog:!1}));L.rotation.x=-Math.PI/2,L.position.set($.x-.16,.004,$.z+.16),L.userData.glowFx=!0,L.userData.noAO=!0,t.add(L);let we=new xi([new A($.x-.12,.012,$.z+.12),new A($.x-.36,.012,$.z+.16),new A(.42,.012,-.36),new A(.13,.012,b-m/2+.07)],!1,"centripetal"),it=we.getLength(),Ue=3,st=document.createElement("canvas");st.width=256,st.height=2;{let z=st.getContext("2d"),ae=z.createImageData(256,2),ge=.014/(it/Ue);for(let ne=0;ne<256;ne++){let se=(ne+.5)/256,Ne=Math.exp(-((se-.5)**2)/(2*ge*ge));for(let k=0;k<2;k++){let me=(k*256+ne)*4;ae.data[me]=ae.data[me+1]=ae.data[me+2]=Math.round(255*Ne),ae.data[me+3]=255}}z.putImageData(ae,0,0)}let We=new yn(st);We.colorSpace=ji,We.wrapS=Vi,We.repeat.x=Ue;let B=De(2960948,{rough:.4});B.emissive=new ut(9421055),B.emissiveMap=We,B.emissiveIntensity=2.4;let Q=new Ee(new hs(we,160,.01,12,!1),B);Q.receiveShadow=!0,t.add(Q);let Z=new ls({map:new yn(V),color:9421055,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}),Se=[0,1,2].map(()=>{let z=new Es(Z);return z.scale.setScalar(.07),z.userData.glowFx=!0,t.add(z),z}),ue=G1({base:3837183,rim:8175871,opacity:.66}),_e=new Pn({color:16777215,transparent:!0,opacity:.9}),de=.76,W=new pe;W.position.set($.x,de,$.z),W.rotation.y=X,t.add(W);let Me=[1.85,3.15,6.95,9.6],Fe=Me.map((z,ae)=>{let ge=new pe;ge.add(new Ee(new ts(.26,.024,.19,3,.01),ue));let ne=new Ee(new Nt(.13,.014),_e);ne.rotation.x=-Math.PI/2,ne.position.set(-.035,.0125,-.035),ge.add(ne);let se=new Ee(new Nt(.08,.014),_e);return se.rotation.x=-Math.PI/2,se.position.set(-.06,.0125,.02),ge.add(se),W.add(ge),ge}),U=[];for(let z of["human","twin"])for(let ae of sx){if(ae.fn===nx||ae.fn===ix)continue;let ge=ae.both||ae.lead===z?0:ae.delay,ne=null,se=!1;for(let he=ae.t0+ge;he<ae.t0+ge+1.6;he+=1/240)if(Po(he,z).y>.004)se=!0;else if(se){ne=he;break}if(ne===null)continue;let Ne=Po(ne,z),k=o[z],me=Math.abs(Ne.f-Po(ne-.5,z).f)>.05||ae.t0>5&&ae.t0<6;U.push({t:ne,pos:[k.x+k.dx*Ne.f,0,k.z],n:me?7:5,spread:me?.26:.2,size:me?.048:.036,dur:.48,foot:{hx:.185,hz:.205,ox:0,oz:.08,yaw:k.yaw+Ne.yaw},avoid:[{x:0,z:b,hx:.045,hz:m/2+.03,yaw:0}]})}let ht=Ii(t,U),Be=2.75;e.updateMatrixWorld(!0);let Qe=new A;u(i,"human",Po(Be,"human")),i.root.updateMatrixWorld(!0);let ye=new A(0,-.04,0).applyMatrix4(i.J.wristR.matrixWorld);t.worldToLocal(ye);let rt=new A;function Ye(z,ae){let ge=Po(z,"human"),ne=Po(z,"twin");u(i,"human",ge),u(r,"twin",ne),s.uniforms.uTime.value=ae;let se=Pe=>ka(Pe/.25);v.position.set(r.root.position.x,.0015,r.root.position.z);let Ne=.5+.5*Math.sin(ae*2);v.scale.setScalar(1-.3*se(ne.y)),d.material.opacity=(.35+.25*Ne)*(1-.4*se(ne.y)),p.scale.setScalar(1+.05*Ne),p.material.opacity=.18+.12*(1-Ne),F.forEach((Pe,ke)=>{let ot=(z-Be-ke*.2)/1.3;Pe.visible=ot>0&&ot<1,Pe.visible&&(Pe.position.set(-.0185,ye.y,ye.z),Pe.scale.setScalar(1+ot*3.4),Pe.material.opacity=.75*(1-ot)*(1-ot*.3))});let k=Yn(2.68,2.95,z)*(1-Yn(3.86,4.12,z));k>.001&&(rt.set(0,-.04,0).applyMatrix4(i.J.wristR.matrixWorld),t.worldToLocal(rt),G.position.set(.004,rt.y+.01,rt.z-.09));let me=Math.exp(-6*Math.max(0,z-2.78))*(z>2.7?1:0);D.opacity=Math.min(1,k*(.78+.08*Math.sin(ae*5))+.25*me*k),G.scale.setScalar(.3+.1*k+.12*me),ht(z),Oe.opacity=.65+.3*(.5+.5*Math.sin(ae*3.1));let he=ae*.42%1;We.offset.x=.5-Ue*he,Se.forEach((Pe,ke)=>{let ot=(he+ke/Ue)%1;we.getPointAt(ot,Pe.position);let Rt=Math.sin(ot*Math.PI);Pe.scale.setScalar(Math.max(1e-4,.07*Rt)),Pe.material.opacity=.5});let qe=Yn(12.95,13.5,z);Fe.forEach((Pe,ke)=>{let ot=ka((z-Me[ke])/.6);Pe.position.y=ke*.05+(1-Cd(ot))*.24;let Rt=Math.max(1e-4,(ot>0?Math.min(1,ot*3):0)*(1-qe));Pe.scale.setScalar(Rt),Pe.visible=Rt>.001,Pe.rotation.y=Math.sin(ae*.8+ke)*.04}),W.position.y=de+Math.sin(ae*1.3)*.01,ue.uniforms.uTime.value=ae}let Xe=new A,P=new A($.x-.1,.5,$.z+.2),T=new A,Y=Ye;function be(z,ae){Y(z,ae);let ge=Yn(2.68,2.95,z)*(1-Yn(3.86,4.12,z));return t.updateMatrix(),Xe.copy(ye).applyMatrix4(t.matrix),[{pos:Xe,color:6133247,intensity:.32*ge,distance:1.2},{pos:T.copy(P).applyMatrix4(t.matrix),color:8368895,intensity:.14,distance:1.3}]}return{group:e,update:be,human:i,twin:r}}var Pp={};vs(Pp,{build:()=>AE,meta:()=>wE});var wE={LOOP:8,targetY:.5,stillAt:2},Cp=An;function AE(){let n=new pe;n.add(Gn());let e=en(1024,1024,(a,l)=>{a.clearRect(0,0,l,l),a.strokeStyle="rgba(30,27,24,0.85)",a.lineWidth=9,a.lineCap="round";let c=26;for(let h=0;h<c;h++){let u=h/c*Math.PI*2+.05,f=u+Math.PI*2/c*.55;a.beginPath();for(let d=0;d<=8;d++){let p=u+(f-u)*(d/8),v=330+5*Math.sin(p*3+1),m=l/2+Math.cos(p)*v,g=l/2+Math.sin(p)*v;d===0?a.moveTo(m,g):a.lineTo(m,g)}a.stroke()}}),t=new Ee(new Nt(1.7,1.7),new bt({map:e,transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}));t.rotation.x=-Math.PI/2,t.position.y=Cp+.002,t.userData.noAO=!0,n.add(t);let i=new Ee(dd(),Mc(.9));i.castShadow=!1,i.userData.noAO=!0,n.add(i);let s=di(16765498,.8,.4);n.add(s);let r=fi(n,[{t:4.1,pos:[0,Cp+.9,0],n:10,spread:.32,color:16773296,size:.08}]);function o(a,l){let c=Math.sin(a/8*Math.PI*2*2),h=Tt(a,3.9,.5);return i.position.set(0,Cp+.9+.06*c,0),i.rotation.set(.15*Math.sin(l*1.1),.45*Math.sin(l*.9)+Te.io3(Re((a-3.8)/.7))*Math.PI*2,.1*Math.sin(l*1.4)),i.scale.setScalar(1.9*(1+.25*h)),s.position.copy(i.position),s.material.opacity=.38+.25*h,s.scale.setScalar(.8+.3*h),t.rotation.z=a/8*(Math.PI*2/26),r(a),[{pos:i.position.clone(),color:16764746,intensity:.18+.15*h,distance:1.8}]}return{group:n,update:o}}var RE={start:H0,rfq:q0,vallourec:Y0,invest:Z0,nourish:K0,imagegen:ip,pixelzone:ap,twin:Rp,films:fp,next:Pp},Qr=10,kd=9,ir=new URLSearchParams(location.search),Kr=matchMedia("(prefers-reduced-motion: reduce)").matches||ir.has("still"),Bn=n=>document.querySelector(n),bn=document.body,Ds=Ci.length;function CE(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var qa=CE()&&!ir.has("no3d");qa||bn.classList.add("no3d");function lx(n){let e=document.createElement("a");return e.className=n,e.href=pc,e.textContent="Download CV",e.setAttribute("download",""),e}if(pc){let n=Bn(".actions");n.insertBefore(lx("pill"),n.querySelector('a[href*="linkedin"]'))}var ai=-1,Sr=-1,Jt=null,Ln=null,Lo=[],cx=[],zd=!1,Fc=null,Is=new A,Ud=0,Od=1,Fd=0,nr={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",n=>{nr.x=n.clientX/innerWidth*2-1,nr.y=n.clientY/innerHeight*2-1},{passive:!0});var hx=n=>new A(es[n][0]*Qr,0,es[n][1]*kd),Ls=n=>hx(n).setY(Lo[n]?.meta.targetY??.52),ux=()=>Ls(0).sub(new A(Qr*.9,0,0)),PE=()=>new Promise(n=>window.requestIdleCallback?requestIdleCallback(()=>n(),{timeout:120}):setTimeout(n,16)),IE=["600 88px Caveat","700 46px Caveat","800 104px Manrope","700 40px Manrope","500 44px Newsreader"],LE=()=>document.fonts?.load?Promise.race([Promise.all(IE.map(n=>document.fonts.load(n))),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve();async function DE(){await LE(),Ln=Yg(Bn("#world"),{tier:Xg()}),Vd();for(let n=0;n<Ds;n++){let e=Ci[n],t=RE[e.scene]||U0,i=t.build({look:Ln,stop:e});i.group.position.copy(hx(n)),Ln.scene.add(i.group);let s=[];i.group.traverse(r=>{r.userData.glowFx&&s.push(r)}),Lo.push({s:e,i:n,d:i,meta:t.meta,clock0:0,glows:s,glowOn:!0}),n<Ds-1&&await PE()}for(let n=0;n<Ds-1;n++){let[e,t]=es[n],[i,s]=es[n+1],r=[e*Qr,t*kd],o=[i*Qr,s*kd],a=s===t?A0([r[0]+2.7,r[1]+.2],[o[0]-2.75,o[1]+.2],[0,-.45]):A0([r[0]+.25,r[1]+2.55],[o[0]+.3,o[1]-2.6],[.75,0]);a.userData.mid=new A((r[0]+o[0])/2,0,(r[1]+o[1])/2),a.material.opacity=0,a.visible=!1,cx.push(a),Ln.scene.add(a)}for(let n of Lo)n.d.update(n.meta.stillAt??1,0);Is.copy(ai>=0?Ls(ai):ux());try{await Ln.renderer.compileAsync(Ln.scene,Ln.camera)}catch{}if(zd=!0,bn.classList.add("world-ready"),ir.has("tu")){let n=+ir.get("tfrom"),e=+ir.get("tto");Fc=null,ai=n,Is.copy(Ls(n)),bn.classList.add("in-world"),bn.classList.remove("at-home"),px(e,fx(n,e),!0),Lp(e,!1),Jt.fixedU=+ir.get("tu")}if(Fc){let n=Fc;Fc=null,Lp(n.to,n.instant,n.intro)}jr()}function rx(n){let e=[0];for(let t=1;t<n.length;t++)e.push(e[t-1]+n[t].distanceTo(n[t-1]));return{pts:n,cum:e,total:e[e.length-1]}}function NE(n,e,t){for(let i=1;i<n.pts.length;i++)if(e<=n.cum[i]||i===n.pts.length-1){let s=n.cum[i]-n.cum[i-1];return t.lerpVectors(n.pts[i-1],n.pts[i],s?Re((e-n.cum[i-1])/s):1)}return t.copy(n.pts[n.pts.length-1])}function Lp(n,e,t){if(t&&!Kr){let c=performance.now()/1e3,h=Ls(n),u=h.clone().add(new A(-.9,0,.5));Jt={path:rx([u,h]),t0:null,dur:2.8,to:n,from:n,intro:!0},Lo[n].clock0=c+1e5,bn.classList.add("travelling"),jr();return}let i=[],s;Jt?(i.push(Is.clone()),s=Jt.to,n!==s&&Math.sign(n-s)===Math.sign(Jt.to-Jt.from)&&i.push(Ls(s))):ai>=0?(i.push(Ls(ai)),s=ai):Sr>=0?(i.push(Ls(Sr)),s=Sr):(i.push(ux()),i.push(Ls(0)),s=0);let r=n>s?1:-1;if(n!==s)for(let c=s+r;r>0?c<=n:c>=n;c+=r)i.push(Ls(c));i.length===1&&i.push(Ls(n));let o=rx(i),a=e||Kr||o.total<.01?0:dx(o.total/Qr),l=performance.now()/1e3;Jt={path:o,t0:l,dur:a,to:n,from:Jt?Jt.from:ai>=0?ai:s},Lo[n].clock0=l+a*.55,bn.classList.toggle("travelling",a>0),jr()}var dx=n=>Math.min(4.6,1.9+.6*(Math.max(1,n)-1));function ki(n,e={}){n=Math.max(0,Math.min(Ds-1,n));let t=Jt?Jt.to:ai;if(n===t&&bn.classList.contains("in-world"))return;let s=!bn.classList.contains("in-world")||e.intro?"rise":fx(t,n);bn.classList.add("in-world"),bn.classList.remove("at-home");let r=t>=0?t:Sr,o=r>=0?Math.abs(es[n][0]-es[r][0])+Math.abs(es[n][1]-es[r][1])*(kd/Qr):n+1;if(px(n,s,e.instant||Kr,e.intro?1.1:qa?Math.max(.3,dx(o)-.8):.15),xx(n),zE(n),!qa){ai=n;return}if(!zd){Fc={to:n,instant:e.instant,intro:e.intro};return}Lp(n,e.instant,e.intro)}function Xa(){Jt&&(ai=Jt.to,Jt=null),ai>=0&&(Sr=ai),ai=-1,bn.classList.add("at-home"),bn.classList.remove("in-world","travelling"),xx(-1),Gd(),Bn("#sr-status").textContent="Map of my AI projects",document.title="Map of my AI projects \xB7 Ali Alzahrani",(Sr>=0&&Bn(`#journey a[href="#${Ci[Sr].id}"]`)||Bn("#home")).focus({preventScroll:!0})}function fx(n,e){if(n<0)return"right";let t=es[n],i=es[e];return e>n?e-n===1&&i[1]>t[1]?"down":"right":n-e===1&&i[1]<t[1]?"up":"left"}var UE='<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path d="M20.3 3.2c9.4.2 16.6 7.6 16.4 16.9-.2 9.3-7.8 16.7-17 16.6C10.4 36.5 3.1 29 3.3 19.8 3.5 10.7 11 3.3 20.3 3.2z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12.6 20.8c2.2 1.9 3.9 3.6 5.4 5.6 3-5.2 6.1-9.1 10.2-12.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',OE='<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path d="M20.3 3.2c9.4.2 16.6 7.6 16.4 16.9-.2 9.3-7.8 16.7-17 16.6C10.4 36.5 3.1 29 3.3 19.8 3.5 10.7 11 3.3 20.3 3.2z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3.2 4.6"/></svg>',br=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function FE(n){let e=Ci[n],t=`<div class="tag">${e.end?OE:UE}<span>${br(e.tag).replace(" \xB7 "," <i>\xB7</i> ")}</span></div>`;t+=e.hero?`<h1 id="t-${n}" class="hero-title" tabindex="-1">${e.hero.map(br).join("<br>")}</h1>`:`<h1 id="t-${n}" tabindex="-1">${br(e.title)}</h1>`;for(let s of e.text)t+=`<p>${br(s).replace(/RTX 5090/g,"RTX&nbsp;5090")}</p>`;e.quiet&&(t+=`<p class="quiet">${br(e.quiet)}</p>`);let i=[];return e.cta&&i.push(`<a class="pill solid cta" href="${br(e.cta.href)}" target="_blank" rel="noopener">${br(e.cta.label)}</a>`),h1(e.id)&&i.push(`<button class="pill tech-btn" type="button" data-tech="${br(e.id)}" aria-haspopup="dialog">${xc("flow","btn-ic")}<span>How it\u2019s built</span></button>`),i.length&&(t+=`<div class="panel-actions">${i.join("")}</div>`),e.end&&(t+='<div class="end-actions">',pc&&(t+="<span data-cv></span>"),t+=`<a class="pill ${pc?"":"solid"}" href="${br(e1)}" target="_blank" rel="noopener">LinkedIn</a>`,t+='<a class="pill" href="#" data-home>Back to the map</a></div>'),t}var BE={right:[60,0],left:[-60,0],down:[0,46],up:[0,-46],rise:[0,22]},Bc=null;function Bd(n){n&&n.classList.toggle("more",n.scrollHeight-n.scrollTop-n.clientHeight>3)}function px(n,e,t,i=.5){let s=Bn("#panels"),r=document.createElement("section");r.className=Ci[n].hero?"panel is-hero":"panel",r.setAttribute("aria-labelledby",`t-${n}`),r.innerHTML=FE(n),r.querySelectorAll("[data-cv]").forEach(h=>h.replaceWith(lx("pill solid"))),r.querySelector("[data-home]")?.addEventListener("click",h=>{h.preventDefault(),Xa()}),r.querySelector("[data-tech]")?.addEventListener("click",h=>f1(h.currentTarget.dataset.tech,h.currentTarget));let[o,a]=BE[e]||[0,0];t||(r.style.setProperty("--fx",o+"px"),r.style.setProperty("--fy",a+"px"),r.style.setProperty("--d",i.toFixed(2)+"s"),r.classList.add("enter")),s.appendChild(r);let l=document.activeElement,c=!l||l===bn||Bn("#home").contains(l)||l===Bn("#start");for(let h of s.querySelectorAll(".panel"))h!==r&&h.contains(l)&&(c=!0);for(let h of s.querySelectorAll(".panel"))if(h!==r){if(t||e==="rise"){h.remove();continue}h.style.setProperty("--fx",-o+"px"),h.style.setProperty("--fy",-a+"px"),h.classList.add("leave"),h.setAttribute("aria-hidden","true"),h.inert=!0,setTimeout(()=>h.remove(),800)}Bc=r,r.addEventListener("scroll",()=>Bd(r),{passive:!0}),requestAnimationFrame(()=>Bd(r)),document.fonts?.ready.then(()=>Bd(r)),c&&document.hasFocus()&&r.querySelector("h1").focus({preventScroll:!0}),t||requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.remove("enter"))),kE(n),Bn("#sr-status").textContent=`${Ci[n].title}, ${n+1} of ${Ds}`,Bn("#world").setAttribute("aria-label",Ci[n].alt),document.title=n===0?"Ali Alzahrani \xB7 AI projects":`${Ci[n].title} \xB7 Ali Alzahrani`}function kE(n){let e=Bn("#next"),t=Bn("#prev");e.hidden=n>=Ds-1,t.hidden=n<=0,n<Ds-1&&(e.querySelector(".nav-title").textContent=Ci[n+1].title),n>0&&(t.querySelector(".nav-title").textContent=Ci[n-1].title),HE(n)}function HE(n){let e=Bn("#minimap svg"),t=Op(),i=es.map(([r,o])=>[6+r*13,6+o*11.3]),s=`<path class="mm-line" d="M${i.map(r=>r.join(",")).join(" L")}"/>`;i.forEach((r,o)=>{let a=o===n?"here":t.has(Ci[o].id)?"seen":"";s+=`<circle class="mm-dot ${a}" cx="${r[0]}" cy="${r[1]}" r="${o===n?4.4:3.3}"/>`}),e.innerHTML=s}var mx=n=>Ci.findIndex(e=>e.id===n),gx=()=>location.hash.replace(/^#\/?/,"");function xx(n){let e=n<0?"#map":n===0?"":`#${Ci[n].id}`;if(location.hash!==e)try{history.pushState(null,"",e||location.pathname+location.search)}catch{}}function Up(n){let e=gx();if(e==="map"){Xa();return}let t=Math.max(0,mx(e));ki(t,{instant:n&&t>0,intro:n&&t===0})}addEventListener("popstate",()=>{gc(),Up(!1)});addEventListener("hashchange",()=>{let n=gx();if(n==="map"){bn.classList.contains("at-home")||Xa();return}(Math.max(0,mx(n))!==(Jt?Jt.to:ai)||bn.classList.contains("at-home"))&&Up(!1)});function Op(){try{return new Set(JSON.parse(localStorage.getItem("visited")||"[]"))}catch{return new Set}}function zE(n){try{let e=Op();e.add(Ci[n].id),localStorage.setItem("visited",JSON.stringify([...e]))}catch{}}function Gd(){i1(Bn("#journey"),Ci,es,Op(),n=>ki(n))}Bn("#start").addEventListener("click",()=>ki(0));Bn("#to-map").addEventListener("click",n=>{n.preventDefault(),Xa()});Bn("#home-link").addEventListener("click",n=>{n.preventDefault(),ki(0)});Bn("#minimap").addEventListener("click",Xa);var kc=()=>Jt?Jt.to:ai;Bn("#next").addEventListener("click",()=>ki(kc()+1));Bn("#prev").addEventListener("click",()=>ki(kc()-1));addEventListener("keydown",n=>{if(n.altKey||n.ctrlKey||n.metaKey||document.querySelector("dialog[open]"))return;if(bn.classList.contains("at-home")){n.key==="Escape"&&Sr>=0&&ki(Sr);return}if(!bn.classList.contains("in-world"))return;let e=kc();["ArrowRight","ArrowDown","PageDown"].includes(n.key)?(n.preventDefault(),e<Ds-1&&ki(e+1)):["ArrowLeft","ArrowUp","PageUp"].includes(n.key)?(n.preventDefault(),e>0&&ki(e-1)):n.key==="Escape"?Xa():n.key==="Home"?(n.preventDefault(),ki(0)):n.key==="End"&&(n.preventDefault(),ki(Ds-1))});var za=0,ox=0,ax=0;addEventListener("wheel",n=>{if(!bn.classList.contains("in-world")||document.querySelector("dialog[open]")||n.target.closest&&n.target.closest(".panel")&&Bc&&Bc.scrollHeight>Bc.clientHeight+2)return;let e=performance.now();if(e-ax>300&&(za=0),ax=e,!(e<ox)&&(za+=Math.abs(n.deltaY)>=Math.abs(n.deltaX)?n.deltaY:n.deltaX,Math.abs(za)>70)){let t=kc();za>0&&t<Ds-1?ki(t+1):za<0&&t>0&&ki(t-1),za=0,ox=e+1400}},{passive:!0});var Io=null;addEventListener("touchstart",n=>{Io=n.touches.length===1&&!document.querySelector("dialog[open]")?{x:n.touches[0].clientX,y:n.touches[0].clientY,t:performance.now(),inPanel:!!n.target.closest?.(".panel")}:null},{passive:!0});addEventListener("touchend",n=>{if(!Io||!bn.classList.contains("in-world"))return;let e=n.changedTouches[0],t=e.clientX-Io.x,i=e.clientY-Io.y,s=performance.now()-Io.t<650&&Math.max(Math.abs(t),Math.abs(i))>56,r=Math.abs(t)>Math.abs(i)*1.3,o=Io.inPanel;if(Io=null,!s||o&&!r)return;let a=r?t<0:i<0,l=kc();a&&l<Ds-1?ki(l+1):!a&&l>0&&ki(l-1)},{passive:!0});var Dp=!1,Wa=0,Ga=0,Va=0,Hd=!1;document.addEventListener("techlayer",n=>{Hd=n.detail.open,Hd||(Wa=0,jr())});function jr(){!Dp&&qa&&Ln&&(Dp=!0,requestAnimationFrame(VE))}var Np=ir.has("t")?parseFloat(ir.get("t")):null;function Vd(){if(Bd(Bc),!Ln)return;let n=innerWidth,e=innerHeight;Ln.setSize(n,e),Jg(Ln.camera,n,e),Ln.camera.updateProjectionMatrix()}addEventListener("resize",()=>{Vd(),bn.classList.contains("at-home")&&Gd(),Hd&&zd&&Ln.render(),jr()});document.addEventListener("visibilitychange",()=>{document.hidden||(Wa=0,jr())});Bn("#world").addEventListener("webglcontextlost",n=>{n.preventDefault()},!1);Bn("#world").addEventListener("webglcontextrestored",()=>{Ln&&(Wa=0,Vd(),jr())},!1);var Oc=[];function GE(n){if(Np!==null||ir.has("q"))return;let e=Wa?n-Wa:16;if(Wa=n,!(e>80)){if(Oc.push(e),Oc.length>40&&Oc.shift(),Ln.profile?.cap30ok&&Oc.length===40&&Oc.filter(i=>i>31&&i<36).length>=34){Ga=0;return}Ga=e>26?Ga+e:Math.max(0,Ga-e*.5),Ga>1500&&(Ga=0,Va=Va||Ln.renderer.getPixelRatio(),Va>1.01?(Va=Math.max(1,Va-.25),Ln.setPixelRatio(Va),Vd()):Ln.dropAO())}}var Ip=0;function VE(n){if(Dp=!1,Hd||!bn.classList.contains("in-world")||document.hidden||!zd)return;GE(n);let e=n/1e3;if(Jt&&Jt.t0===null&&(Jt.warm?(Jt.t0=e,Lo[Jt.to].clock0=e+1.4):Jt.warm=!0),Jt){let u=Jt.fixedU??(Jt.t0===null?0:Jt.dur?Re((e-Jt.t0)/Jt.dur):1),f=Te.io3(u)*.45+Te.io5(u)*.55;if(NE(Jt.path,f*Jt.path.total,Is),Jt.intro){let d=1-Te.out3(u);Ud=.55*d,Od=1+.6*d,Fd=-.28*d}else{let d=Math.min(1,Jt.path.total/Qr);Ud=.34*Math.sin(Math.PI*u)*d;let p=Jt.path.pts,v=p[0],m=p[p.length-1];Fd=-.075*(Math.sign(m.x-v.x)*Math.min(1,Math.abs(m.x-v.x)/Qr))*Math.sin(Math.PI*u),Od=1+.09*Math.sin(Math.PI*u)*d}u>=1&&(ai=Jt.to,Jt=null,Ud=0,Od=1,Fd=0,Ip=0,bn.classList.remove("travelling"))}else ai>=0&&Is.copy(Ls(ai));let t=Zg(Ln.camera,innerWidth,innerHeight)*Od,i=t+2.3,s=t+5.6;Ln.setFog(i,s);let r=Math.cos(td),o=null,a=1/0;for(let u of Lo){let f=u.d.group.position.x-Is.x,d=u.d.group.position.z-Is.z,p=t-d*r,v=Math.abs(f)<13.5&&d<12.5&&p<s+1.5;if(u.d.group.visible=v,!v)continue;let m=p<i+1.2;if(m&&!u.glowOn)for(let _ of u.glows)_.visible=!0;u.glowOn=m;let g=u.meta.LOOP,x=e-u.clock0,b=Np??(Kr?u.meta.stillAt??1:x<0?0:x%g);if(u.acc=u.d.update(b,Kr?b:e),!m)for(let _ of u.glows)_.visible=!1;let M=Math.hypot(f,d);M<a&&(a=M,o=u)}for(let u of cx){let f=Math.hypot(u.userData.mid.x-Is.x,u.userData.mid.z-Is.z),d=1-Math.min(1,Math.max(0,(f-2)/2.4));u.material.opacity=d*d*(3-2*d),u.visible=d>.001}Ln.setAccents(o&&a<4?(o.acc||[]).map(u=>({...u,pos:u.pos.clone().add(o.d.group.position)})):[]),Ln.follow(Is),nr.sx+=(nr.x-nr.sx)*.05,nr.sy+=(nr.y-nr.sy)*.05;let l=(o?.meta.az??0)+Fd+(Kr?0:nr.sx*.06+.03*Math.sin(e*.17)),c=td+(Kr?0:nr.sy*.022),h=Is.clone();if(h.y+=Ud,Kg(Ln.camera,h,t,l,c),Ln.render(),Ip++,(Np!==null||Kr)&&(!Jt||Jt.fixedU!==void 0)&&Ip>3){window.__ready=!0;return}jr()}Gd();document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{bn.classList.contains("at-home")&&Gd()});Up(!0);bn.classList.contains("at-home")?(Bn("#home").focus({preventScroll:!0}),ir.has("tu")||(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>{window.__ready=!0},300))):qa||(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>{window.__ready=!0},500));qa&&requestAnimationFrame(()=>setTimeout(()=>DE().catch(n=>{console.error(n),bn.classList.add("no3d"),bn.classList.remove("world-ready")}),30));
