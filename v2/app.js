(()=>{var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ou=0,wc=1,Bu=2;var is=1,ku=2,Vs=3,Oi=0,an=1,Zn=2,ss=0,Hs=1,Ac=2,Ec=3,Rc=4,zu=5;var rs=100,Gu=101,Vu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,$u=203,Cc=204,Pc=205,Zu=206,Ku=207,Ju=208,ju=209,Qu=210,t1=211,e1=212,n1=213,i1=214,Za=0,Ka=1,Ja=2,Is=3,ja=4,Qa=5,to=6,eo=7,Ic=0,s1=1,r1=2,Kn=0,Lc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7;var kc=300,gi=301,Bi=302,Yr=303,$r=304,no=1e3,Wn=1001,io=1002,Re=1003,Oo=1004;var zc=1005;var en=1006,a1=1007;var as=1008;var hn=1009,Gc=1010,Vc=1011,Ws=1012,Bo=1013,Un=1014,vn=1015,Fn=1016,ko=1017,zo=1018,os=1020,Hc=35902,Wc=35899,Xc=1021,qc=1022,On=1023,Yn=1026,Jn=1027,Go=1028,Vo=1029,ki=1030,Ho=1031;var Wo=1033,Zr=33776,Kr=33777,Jr=33778,jr=33779,Xo=35840,qo=35841,Yo=35842,$o=35843,Zo=36196,Ko=37492,Jo=37496,jo=37488,Qo=37489,Qr=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,_l=36495,xl=36283,yl=36284,ta=36285,vl=36286;var gr=2300,so=2301,Ya=2302,pc=2303,mc=2400,gc=2401,_c=2402;var o1=3200,Yc=3201;var Ml=0,l1=1,_i="",Qe="srgb",_r="srgb-linear",xr="linear",he="srgb";var $a=7680;var c1=519,h1=512,u1=513,d1=514,$c=515,f1=516,p1=517,Zc=518,Kc=519,m1=35044;var Jc="300 es",Tn=2e3,Ls=2001;function Ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dd.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g1(){let i=yr("canvas");return i.style.display="block",i}var Kh={},Ds=null;function jc(...i){let t="THREE."+i.shift();Ds?Ds("log",t,...i):console.log(t,...i)}function _1(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=_1(i);let t="THREE."+i.shift();if(Ds)Ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=_1(i);let t="THREE."+i.shift();if(Ds)Ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Dt(...i))}function x1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var y1={[Za]:Za,[Ja]:to,[ja]:ja,[Is]:Qa,[Ka]:Ka,[to]:Ja,[eo]:eo,[Qa]:Is},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,dr=Math.PI/180,Ns=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Qc(i,t){return(i%t+t)%t}function Ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function Od(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(Qc(i,t*2)-t)}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*dr}function qd(i){return i*Ns}function Yd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $d(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function M1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zi={DEG2RAD:dr,RAD2DEG:Ns,generateUUID:Xs,clamp:Xt,euclideanModulo:Qc,mapLinear:Ud,inverseLerp:Fd,lerp:fr,damp:Od,pingpong:Bd,smoothstep:kd,smootherstep:zd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:$d,floorPowerOfTwo:ea,setQuaternionFromProperEuler:Zd,normalize:M1,denormalize:v1},ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var St=ah,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*v;m<0&&(u=-u,f=-f,g=-g,v=-v,m=-m);let _=1-o;if(m<.9995){let w=Math.acos(m),A=Math.sin(w);_=Math.sin(_*w)/A,o=Math.sin(o*w)/A,l=l*_+u*o,c=c*_+f*o,h=h*_+g*o,d=d*_+v*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+g*o,d=d*_+v*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var P=oh,Vl=new P,jh=new nn,lh=class lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],_=s[6],w=s[1],A=s[4],S=s[7],E=s[2],b=s[5],p=s[8];return r[0]=a*v+o*w+l*E,r[3]=a*m+o*A+l*b,r[6]=a*_+o*S+l*p,r[1]=c*v+h*w+d*E,r[4]=c*m+h*A+d*b,r[7]=c*_+h*S+d*p,r[2]=u*v+f*w+g*E,r[5]=u*m+f*A+g*b,r[8]=u*_+f*S+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Vt=lh,Hl=new Vt,Qh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var jt=Kd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=yr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var jd=0,Xl=new P,sn=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=en,a=as,o=On,l=hn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Xs(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=kc;sn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(f+1)/2,E=(_+1)/2,b=(h+u)/4,p=(d+v)/4,M=(g+m)/4;return A>S&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=p/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=M/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var ve=ch,ao=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fo=class Fo{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,v,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=g,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ti.crossVectors(n,pn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ti.crossVectors(n,pn)),Ti.normalize(),_a.crossVectors(pn,Ti),s[0]=Ti.x,s[4]=_a.x,s[8]=pn.x,s[1]=Ti.y,s[5]=_a.y,s[9]=pn.y,s[2]=Ti.z,s[6]=_a.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],_=n[14],w=n[3],A=n[7],S=n[11],E=n[15],b=s[0],p=s[4],M=s[8],N=s[12],C=s[1],F=s[5],k=s[9],L=s[13],V=s[2],$=s[6],nt=s[10],X=s[14],it=s[3],Z=s[7],st=s[11],xt=s[15];return r[0]=a*b+o*C+l*V+c*it,r[4]=a*p+o*F+l*$+c*Z,r[8]=a*M+o*k+l*nt+c*st,r[12]=a*N+o*L+l*X+c*xt,r[1]=h*b+d*C+u*V+f*it,r[5]=h*p+d*F+u*$+f*Z,r[9]=h*M+d*k+u*nt+f*st,r[13]=h*N+d*L+u*X+f*xt,r[2]=g*b+v*C+m*V+_*it,r[6]=g*p+v*F+m*$+_*Z,r[10]=g*M+v*k+m*nt+_*st,r[14]=g*N+v*L+m*X+_*xt,r[3]=w*b+A*C+S*V+E*it,r[7]=w*p+A*F+S*$+E*Z,r[11]=w*M+A*k+S*nt+E*st,r[15]=w*N+A*L+S*X+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],_=t[15],w=l*f-c*u,A=o*f-c*d,S=o*u-l*d,E=a*f-c*h,b=a*u-l*h,p=a*d-o*h;return e*(v*w-m*A+_*S)-n*(g*w-m*E+_*b)+s*(g*A-v*E+_*p)-r*(g*S-v*b+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],_=t[15],w=e*o-n*a,A=e*l-s*a,S=e*c-r*a,E=n*l-s*o,b=n*c-r*o,p=s*c-r*l,M=h*v-d*g,N=h*m-u*g,C=h*_-f*g,F=d*m-u*v,k=d*_-f*v,L=u*_-f*m,V=w*L-A*k+S*F+E*C-b*N+p*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return t[0]=(o*L-l*k+c*F)*$,t[1]=(s*k-n*L-r*F)*$,t[2]=(v*p-m*b+_*E)*$,t[3]=(u*b-d*p-f*E)*$,t[4]=(l*C-a*L-c*N)*$,t[5]=(e*L-s*C+r*N)*$,t[6]=(m*S-g*p-_*A)*$,t[7]=(h*p-u*S+f*A)*$,t[8]=(a*k-o*C+c*M)*$,t[9]=(n*C-e*k-r*M)*$,t[10]=(g*b-v*S+_*w)*$,t[11]=(d*S-h*b-f*w)*$,t[12]=(o*N-a*F-l*M)*$,t[13]=(e*F-n*N+s*M)*$,t[14]=(v*A-g*E-m*w)*$,t[15]=(h*E-d*A+u*w)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,v=a*h,m=a*d,_=o*d,w=l*c,A=l*h,S=l*d,E=n.x,b=n.y,p=n.z;return s[0]=(1-(v+_))*E,s[1]=(f+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(u+_))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+A)*p,s[9]=(m-w)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,d=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Tn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fo.prototype.isMatrix4=!0;var se=Fo,_s=new P,Cn=new se,Qd=new P(0,0,0),tf=new P(1,1,1),Ti=new P,_a=new P,pn=new P,eu=new se,nu=new nn,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,iu=new P,xs=new nn,ii=new se,xa=new P,sr=new P,nf=new P,sf=new nn,su=new P(1,0,0),ru=new P(0,1,0),au=new P(0,0,1),ou={type:"added"},rf={type:"removed"},ys={type:"childadded",child:null},ql={type:"childremoved",child:null},Yl=!0,$l=!0,rn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new ci,n=new nn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Vt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Yl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(sr,xa,this.up):ii.lookAt(xa,sr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ii),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),ys.child=t,this.dispatchEvent(ys),ys.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};rn.DEFAULT_UP=new P(0,1,0);var qn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},S1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Qc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=S1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return jt.workingToColorSpace(Ke.copy(this),t),Math.round(Xt(Ke.r*255,0,255))*65536+Math.round(Xt(Ke.g*255,0,255))*256+Math.round(Xt(Ke.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Qe){jt.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Yi),Pn.s===0&&(Pn.h=Yi.h),Yi.s===0&&(Yi.h=Pn.h);let n=fr(Pn.h,Yi.h,e),s=fr(Pn.s,Yi.s,e),r=fr(Pn.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Ht;Ht.NAMES=S1;var Mr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new P,si=new P,Kl=new P,ri=new P,vs=new P,Ms=new P,lu=new P,Jl=new P,jl=new P,Ql=new P,tc=new ve,ec=new ve,nc=new ve,br=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),si.subVectors(n,e),Kl.subVectors(t,e);let a=In.dot(In),o=In.dot(si),l=In.dot(Kl),c=si.dot(si),h=si.dot(Kl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),si.subVectors(t,e),In.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,n),Ms.subVectors(r,n),Jl.subVectors(t,n);let l=vs.dot(Jl),c=Ms.dot(Jl);if(l<=0&&c<=0)return e.copy(n);jl.subVectors(t,s);let h=vs.dot(jl),d=Ms.dot(jl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(vs,a);Ql.subVectors(t,r);let f=vs.dot(Ql),g=Ms.dot(Ql);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ms,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return lu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(lu,o);let _=1/(m+v+u);return a=v*_,o=u*_,e.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),va.subVectors(this.max,rr),Ss.subVectors(t.a,rr),bs.subVectors(t.b,rr),Ts.subVectors(t.c,rr),!ic(of,Ss,bs,Ts,va)))return!1;wi.subVectors(bs,Ss),Ai.subVectors(Ts,bs),$i.subVectors(Ss,Ts);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-$i.z,$i.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,$i.z,0,-$i.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-$i.y,$i.x,0];return ic(e,Ss,bs,Ts,va)?(Ma.crossVectors(wi,Ai),e=[Ma.x,Ma.y,Ma.z],ic(e,Ss,bs,Ts,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,ya=new $n,Ss=new P,bs=new P,Ts=new P,wi=new P,Ai=new P,$i=new P,rr=new P,va=new P,Ma=new P,Zi=new P,of=[1,0,0,0,1,0,0,0,1];function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new P,Sa=new St,lf=0,Dn=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=m1,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M1(t,this.array)}};var Tr=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},cf=new $n,ar=new P,sc=new P,hi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(sc)),this.expandByPoint(ar.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,bn=new se,rc=new rn,ws=new P,mn=new $n,or=new $n,Vn=new P,ba=new P,Ta=new P,We=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?wr:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ba.addVectors(this.boundingBox.min,mn.min),Ta.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(ba.addVectors(mn.min,or.min),Ta.addVectors(mn.max,or.max),mn.expandByPoint(ba),mn.expandByPoint(Ta)):(mn.expandByPoint(or.min),mn.expandByPoint(or.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vn.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),Vn.add(ws)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let h=new P,d=new P,u=new P,f=new St,g=new St,v=new St,m=new P,_=new P;function w(N,C,F){c[N]=c[C]=c[F]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(f),v.sub(f);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(k),_.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(k),o[N].add(m),o[C].add(m),o[F].add(m),l[N].add(_),l[C].add(_),l[F].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,C=A.length;N<C;++N){let F=A[N],k=F.start,L=F.count;for(let V=k,$=Math.min(t.count,k+L);V<$;V+=3)w(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new P,E=new P,b=new P,p=new P;function M(N){b.fromBufferAttribute(s,N),p.copy(b);let C=o[N];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),E.crossVectors(p,C);let k=E.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,k)}for(let N=0,C=n.count;N<C;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let _=0;_<h;_++)u[g++]=c[f++]}return new Dn(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new P,uf=new P,df=new Vt,gn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||df.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,ui=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Hs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Pc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new P,oc=new P,wa=new P,Aa=new P,Ri=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Aa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wa),o=Aa.dot(this.direction),l=-Aa.dot(wa),c=Aa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oc).addScaledVector(wa,u),f}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,_=n.x-a.x,w=n.y-a.y,A=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(h),p,M,N,C,F,k,L,V,$,nt,X,it;if(S>=E&&S>=b?(N=l,k=d,$=g,it=_,l>=0?(p=c,M=h,C=u,F=f,L=v,V=m,nt=w,X=A):(p=h,M=c,C=f,F=u,L=m,V=v,nt=A,X=w)):E>=b?(N=c,k=u,$=v,it=w,c>=0?(p=h,M=l,C=f,F=d,L=m,V=g,nt=A,X=_):(p=l,M=h,C=d,F=f,L=g,V=m,nt=_,X=A)):(N=h,k=f,$=m,it=A,h>=0?(p=l,M=c,C=d,F=u,L=g,V=v,nt=_,X=w):(p=c,M=l,C=u,F=d,L=v,V=g,nt=w,X=_)),N===0)return null;let Z=p/N,st=M/N,xt=1/N,wt=C-Z*k,zt=F-st*k,Q=L-Z*$,yt=V-st*$,Et=nt-Z*it,Lt=X-st*it,pt=Et*yt-Lt*Q,Gt=wt*Lt-zt*Et,Pe=Q*zt-yt*wt;if(s){if(pt<0||Gt<0||Pe<0)return null}else if((pt<0||Gt<0||Pe<0)&&(pt>0||Gt>0||Pe>0))return null;let Nt=pt+Gt+Pe;if(Nt===0)return null;let Qt=xt*(pt*k+Gt*$+Pe*it);return(Nt>0?Qt<0:Qt>0)?null:this.at(Qt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new se,Ki=new Ri,Ea=new hi,hu=new P,Ra=new P,Ca=new P,Pa=new P,uu=new P,du=new P,fu=new P,Ia=new St,La=new St,Da=new St,lc=new ve,Na=new ve,pu=new P,Ua=new P,Ue=class extends rn{constructor(t=new We,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(lc.fromBufferAttribute(a[c],e),o?Na.addScaledVector(lc,d):Na.addScaledVector(lc.sub(n),d))}n.add(Na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Ea.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ea,hu)===null||Ki.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],_=a[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,E=A;S<E;S+=3){let b=o.getX(S),p=o.getX(S+1),M=o.getX(S+2);s=Fa(this,_,t,n,c,h,d,b,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,_=v;m<_;m+=3){let w=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=Fa(this,a,t,n,c,h,d,w,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],_=a[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=w,E=A;S<E;S+=3){let b=S,p=S+1,M=S+2;s=Fa(this,_,t,n,c,h,d,b,p,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,_=v;m<_;m+=3){let w=m,A=m+1,S=m+2;s=Fa(this,a,t,n,c,h,d,w,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pf(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ra),i.getVertexAttribute("position",l,Ca),i.getVertexAttribute("position",c,Pa);let h=pf(i,t,e,n,Ra,Ca,Pa,pu);if(h){let d=new P;br.getBarycoord(pu,Ra,Ca,Pa,d),s&&(i.getVertexAttribute("uv",o,Ia),i.getVertexAttribute("uv",l,La),i.getVertexAttribute("uv",c,Da),h.uv=new St().addScaledVector(Ia,d.x).addScaledVector(La,d.y).addScaledVector(Da,d.z)),r&&(i.getVertexAttribute("uv1",o,Ia),i.getVertexAttribute("uv1",l,La),i.getVertexAttribute("uv1",c,Da),h.uv1=new St().addScaledVector(Ia,d.x).addScaledVector(La,d.y).addScaledVector(Da,d.z)),a&&(i.getVertexAttribute("normal",o,uu),i.getVertexAttribute("normal",l,du),i.getVertexAttribute("normal",c,fu),h.normal=new P().addScaledVector(uu,d.x).addScaledVector(du,d.y).addScaledVector(fu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};br.getNormal(Ra,Ca,Pa,u.normal),h.face=u,h.barycoord=d}return h}var Ar=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,h=Re,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends Dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new se,mu=new se,Oa=[],gu=new $n,mf=new se,lr=new Ue,cr=new hi,Rr=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),gu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),cr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),mu.multiplyMatrices(n,As),lr.matrixWorld=mu,lr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){let l=Oa[a];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Go,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new hi,gf=new St(.5,.5),Ba=new P,Ci=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],v=r[9],m=r[10],_=r[11],w=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,_-g,E-w).normalize(),s[1].setComponents(c+a,f+h,_+g,E+w).normalize(),s[2].setComponents(c+o,f+d,_+v,E+A).normalize(),s[3].setComponents(c-o,f-d,_-v,E-A).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,f-u,_-m,E-S).normalize();else if(s[4].setComponents(c-l,f-u,_-m,E-S).normalize(),e===Tn)s[5].setComponents(c+l,f+u,_+m,E+S).normalize();else if(e===Ls)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=gf.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new se,lo=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ji=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},co=new P,ho=new P,xu=new se,hr=new Ri,ka=new hi,cc=new P,yu=new P,uo=class extends rn{constructor(t=new We,e=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)co.fromBufferAttribute(e,s-1),ho.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=co.distanceTo(ho);t.setAttribute("lineDistance",new re(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;xu.copy(s).invert(),hr.copy(t.ray).applyMatrix4(xu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let _=h.getX(v),w=h.getX(v+1),A=za(this,t,hr,l,_,w,v);A&&e.push(A)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),_=za(this,t,hr,l,v,m,g-1);_&&e.push(_)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let _=za(this,t,hr,l,v,v+1,v);_&&e.push(_)}if(this.isLineLoop){let v=za(this,t,hr,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function za(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(co.fromBufferAttribute(o,s),ho.fromBufferAttribute(o,r),e.distanceSqToSegment(co,ho,cc,yu)>n)return;cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vu=new P,Mu=new P,Qi=class extends uo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vu.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(Mu);t.setAttribute("lineDistance",new re(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cr=class extends sn{constructor(t=[],e=gi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pr=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends sn{constructor(t,e,n=Un,s,r,a,o=Re,l=Re,c,h=Yn,d=1){if(h!==Yn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends fi{constructor(t,e=Un,n=gi,s,r,a=Re,o=Re,l,c=Yn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(v,m,_,w,A,S,E,b,p,M,N){let C=S/p,F=E/M,k=S/2,L=E/2,V=b/2,$=p+1,nt=M+1,X=0,it=0,Z=new P;for(let st=0;st<nt;st++){let xt=st*F-L;for(let wt=0;wt<$;wt++){let zt=wt*C-k;Z[v]=zt*w,Z[m]=xt*A,Z[_]=V,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[_]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(wt/p),d.push(1-st/M),X+=1}}for(let st=0;st<M;st++)for(let xt=0;xt<p;xt++){let wt=u+xt+$*st,zt=u+xt+$*(st+1),Q=u+(xt+1)+$*(st+1),yt=u+(xt+1)+$*st;l.push(wt,zt,yt),l.push(zt,Q,yt),it+=6}o.addGroup(f,it,N),f+=it,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fo=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],m=n/2,_=0;w(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function w(){let S=new P,E=new P,b=0,p=(e-t)/n;for(let M=0;M<=r;M++){let N=[],C=M/r,F=C*(e-t)+t;for(let k=0;k<=s;k++){let L=k/s,V=L*l+o,$=Math.sin(V),nt=Math.cos(V);E.x=F*$,E.y=-C*n+m,E.z=F*nt,d.push(E.x,E.y,E.z),S.set($,p,nt).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-C),N.push(g++)}v.push(N)}for(let M=0;M<s;M++)for(let N=0;N<r;N++){let C=v[N][M],F=v[N+1][M],k=v[N+1][M+1],L=v[N][M+1];(t>0||N!==0)&&(h.push(C,F,L),b+=3),(e>0||N!==r-1)&&(h.push(F,k,L),b+=3)}c.addGroup(_,b,0),_+=b}function A(S){let E=g,b=new St,p=new P,M=0,N=S===!0?t:e,C=S===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let F=g;for(let k=0;k<=s;k++){let V=k/s*l+o,$=Math.cos(V),nt=Math.sin(V);p.x=N*nt,p.y=m*C,p.z=N*$,d.push(p.x,p.y,p.z),u.push(0,C,0),b.x=$*.5+.5,b.y=nt*.5*C+.5,f.push(b.x,b.y),g++}for(let k=0;k<s;k++){let L=E+k,V=F+k;S===!0?h.push(V,V+1,L):h.push(V+1,V,L),M+=3}c.addGroup(_,M,S===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class i extends fo{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},po=class extends Nr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Su=new P,bu=new P,hc=new eh,uc=new eh,dc=new eh,mo=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),hc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),uc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),dc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),uc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function _f(i,t){let e=1-i;return e*e*t}function xf(i,t){return 2*(1-i)*i*t}function yf(i,t){return i*i*t}function pr(i,t,e,n){return _f(i,t)+xf(i,e)+yf(i,n)}function vf(i,t){let e=1-i;return e*e*e*t}function Mf(i,t){let e=1-i;return 3*e*e*i*t}function Sf(i,t){return 3*(1-i)*i*i*t}function bf(i,t){return i*i*i*t}function mr(i,t,e,n,s){return vf(i,t)+Mf(i,e)+Sf(i,n)+bf(i,s)}var go=class extends wn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends wn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y),mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends wn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends wn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends wn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends wn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y),pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,l.x,c.x,h.x,d.x),Tu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Tf=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:mo,CubicBezierCurve:go,CubicBezierCurve3:_o,EllipseCurve:Nr,LineCurve:xo,LineCurve3:yo,QuadraticBezierCurve:vo,QuadraticBezierCurve3:ts,SplineCurve:Mo});function wf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=b1(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function b1(i,t,e,n,s){let r;if(s===Gf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=wu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wu(a/n|0,i[a],i[a+1],r);return r&&Bs(r,r.next)&&(Or(r),r=r.next),r}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Uf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ef(i,n,s,r):Af(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rf(es(i),t),Ur(i,t,e,n,s,r,2)):a===2&&Cf(i,t,e,n,s,r):Ur(es(i),t,e,n,s,r,1);break}}}function Af(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ur(s,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ef(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),_=xc(f,g,t,e,n),w=xc(v,m,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=_&&S&&S.z<=w;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ur(o,h,l,d,c,u,A.x,A.y)&&Ee(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ur(o,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ur(o,h,l,d,c,u,A.x,A.y)&&Ee(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=w;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ur(o,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Rf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Bs(n,s)&&w1(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return es(e)}function Cf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bf(a,o)){let l=A1(a,o);a=es(a,a.next),l=es(l,l.next),Ur(a,t,e,n,s,r,0),Ur(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=b1(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Of(c))}s.sort(If);for(let r=0;r<s.length;r++)e=Lf(s[r],e);return e}function If(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lf(i,t){let e=Df(i,t);if(!e)return t;let n=A1(e,i);return es(n,n.next),es(e,e.next)}function Df(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Bs(i,e))return e;do{if(Bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&T1(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Nf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Nf(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Uf(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ff(s)}function Ff(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Of(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function T1(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&T1(i,t,e,n,s,r,a,o)}function Bf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kf(i,t)&&(Fr(i,t)&&Fr(t,i)&&zf(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Bs(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bs(i,t){return i.x===t.x&&i.y===t.y}function w1(i,t,e,n){let s=Va(Ee(i,t,e)),r=Va(Ee(i,t,n)),a=Va(Ee(e,n,i)),o=Va(Ee(e,n,t));return!!(s!==r&&a!==o||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||a===0&&Ga(e,i,n)||o===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Va(i){return i>0?1:i<0?-1:0}function kf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&w1(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function zf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function A1(i,t){let e=yc(i.i,i.x,i.y),n=yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wu(i,t,e,n){let s=yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vc=class{static triangulate(t,e,n=2){return wf(t,e,n)}},ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),Eu(n,t);let a=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Eu(n,e[l]);let o=vc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pi=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let _=0;_<h;_++){let w=_*u-a;for(let A=0;A<c;A++){let S=A*d-r;g.push(S,-w,0),v.push(0,0,1),m.push(A/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let A=w+c*_,S=w+c*(_+1),E=w+1+c*(_+1),b=w+1+c*_;f.push(A,S,b),f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Br=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],g=[],v=[],m=[];for(let _=0;_<=n;_++){let w=[],A=_/n,S=a+A*o,E=t*Math.cos(S),b=Math.sqrt(t*t-E*E),p=0;_===0&&a===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let M=0;M<=e;M++){let N=M/e,C=s+N*r;d.x=-b*Math.cos(C),d.y=E,d.z=b*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(N+p,1-A),w.push(c++)}h.push(w)}for(let _=0;_<n;_++)for(let w=0;w<e;w++){let A=h[_][w+1],S=h[_][w],E=h[_+1][w],b=h[_+1][w+1];(_!==0||a>0)&&f.push(A,S,b),(_!==n-1||l<Math.PI)&&f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class i extends We{constructor(t=new ts(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new St,h=new P,d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function v(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),w(),_()}function m(A){h=t.getPointAt(A/e,h);let S=a.normals[A],E=a.binormals[A];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,M=Math.sin(p),N=-Math.cos(p);l.x=N*S.x+M*E.x,l.y=N*S.y+M*E.y,l.z=N*S.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=e;A++)for(let S=1;S<=s;S++){let E=(s+1)*(A-1)+(S-1),b=(s+1)*A+(S-1),p=(s+1)*A+S,M=(s+1)*(A-1)+S;g.push(E,b,M),g.push(b,p,M)}}function w(){for(let A=0;A<=e;A++)for(let S=0;S<=s;S++)c.x=A/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ru(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var E1={clone:ls,merge:Je},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},So=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ks=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-n;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*n-e;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,_=-u*m+2*u*v-u*g,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,A=(-1-f)*m+(1.5+f)*v+.5*g,S=f*m-f*v;for(let E=0;E!==o;++E)r[E]=_*a[h+E]+w*a[c+E]+A*a[l+E]+S*a[d+E];return r}},wo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ao=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eo=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],_=f*u+g*2,w=d[_],A=d[_+1],S=t*u+g*2,E=h[S],b=h[S+1],p=qf(n,e,w,E,s);r[g]=R1(p,v,A,b,m)}return r}};function R1(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=R1(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[u+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=so;var Di=class extends yn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="number";var Po=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends yn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C1=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:C1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fc=new se,Iu=new P,Lu=new P,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new P,Xa=new nn,Hn=new P,Hr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,Xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new P,Du=new St,Nu=new St,tn=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends No{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rs=-90,Cs=1,Gs=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new tn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let a=new tn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new tn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let l=new tn(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new tn(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Uo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",Yf=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",$f="[^"+ih.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",sh),Kf=/(WCOD+)?/.source.replace("WCOD",$f),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Qf=new RegExp("^"+Zf+Kf+Jf+jf+"$"),t0=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Sc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(t){let e=Qf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(e.objectIndex)||qa.includes(s)||qa.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Sc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A4=new Float32Array(1);var Uu=new se,Xr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(t,e=!0,n=[]){return bc(t,this,n,e),n.sort(Fu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bc(t[s],this,n,e);return n.sort(Fu),n}};function Fu(i,t){return i.distance-t.distance}function bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],t,e,!0)}}var mi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Tc=hh;var qr=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function rh(i,t,e,n){let s=e0(n);switch(e){case Xc:return i*t;case Go:return i*t/s.components*s.byteLength;case Vo:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case Zr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case $o:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case Ko:case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Qr:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(i){switch(i){case hn:case Gc:return{byteLength:1,components:1};case Ws:case Vc:case Fn:return{byteLength:2,components:1};case ko:case zo:return{byteLength:2,components:4};case Un:case Bo:case vn:return{byteLength:4,components:1};case Hc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function J1(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let v=u[f],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let g=0,v=u.length;g<v;g++){let m=u[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,np=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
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
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s2=`uniform sampler2D t2D;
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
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
}`,h2=`#if DEPTH_PACKING == 3200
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
}`,u2=`#define DISTANCE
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
}`,d2=`#define DISTANCE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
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
}`,g2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,x2=`uniform vec3 diffuse;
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
}`,y2=`#define LAMBERT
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
}`,v2=`#define LAMBERT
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
}`,M2=`#define MATCAP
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
}`,S2=`#define MATCAP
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
}`,b2=`#define NORMAL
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
}`,T2=`#define NORMAL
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
}`,w2=`#define PHONG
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
}`,A2=`#define PHONG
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
}`,E2=`#define STANDARD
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
}`,R2=`#define STANDARD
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
}`,C2=`#define TOON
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
}`,P2=`#define TOON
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
}`,I2=`uniform float size;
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
}`,L2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,N2=`uniform vec3 color;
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
}`,U2=`uniform float rotation;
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
}`,F2=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:a0,alphamap_pars_fragment:o0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:b0,color_pars_fragment:T0,color_pars_vertex:w0,color_vertex:A0,common:E0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:G0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:$0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:yp,morphtarget_vertex:vp,normal_fragment_begin:Mp,normal_fragment_maps:Sp,normal_pars_fragment:bp,normal_pars_vertex:Tp,normal_vertex:wp,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:zp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Vp,skinbase_vertex:Hp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:$p,tonemapping_fragment:Zp,tonemapping_pars_fragment:Kp,transmission_fragment:Jp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:t2,uv_vertex:e2,worldpos_vertex:n2,background_vert:i2,background_frag:s2,backgroundCube_vert:r2,backgroundCube_frag:a2,cube_vert:o2,cube_frag:l2,depth_vert:c2,depth_frag:h2,distance_vert:u2,distance_frag:d2,equirect_vert:f2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:_2,meshbasic_frag:x2,meshlambert_vert:y2,meshlambert_frag:v2,meshmatcap_vert:M2,meshmatcap_frag:S2,meshnormal_vert:b2,meshnormal_frag:T2,meshphong_vert:w2,meshphong_frag:A2,meshphysical_vert:E2,meshphysical_frag:R2,meshtoon_vert:C2,meshtoon_frag:P2,points_vert:I2,points_frag:L2,shadow_vert:D2,shadow_frag:N2,sprite_vert:U2,sprite_frag:F2},sa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ss});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=en),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Ue(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=I1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,t,e){return new sa(i,{minFilter:as,generateMipmaps:t,type:Fn,colorSpace:_r,depthBuffer:e})}function Ys(i,t,e){return new xn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:an,blending:ss,depthTest:!1,depthWrite:!1})}function P1(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I1(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O2=256,L1=256,B2=512,fh=class{constructor(t){this._cubeMapGenerator=new Tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ea(6/r),16),O2),o=Math.min(2*a,L1),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wl(a,!1,!1),n.texture.minFilter=en);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=k2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ea(s),L1),B2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function k2(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Qn={basic:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Je([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Je([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Je([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Je([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Je([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Qn.physical={uniforms:Je([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Sl={r:0,b:0,g:0},z2=new se,j1=new Vt;j1.set(-1,0,0,0,1,0,0,0,1);function G2(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let p=b.mapping;(p===gi||p===Bi||p===Yr||p===$r)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,p=f.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(E,p));let M=E.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==M){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new fh(i)),p.renderTarget=g.fromTexture(b,M,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function _(E){let b=!1,p=v(E);p===null?A(a,o):p&&p.isColor&&(A(p,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,b){let p=v(b);p&&p.isCubeTexture?(c===void 0&&(c=new Ue(new pi(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ls(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z2.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j1),c.material.toneMapped=jt.getTransfer(p.colorSpace)!==he,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ue(new Pi(2,2),new xn({name:"BackgroundMaterial",uniforms:ls(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(p.colorSpace)!==he,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,b){E.getRGB(Sl,nh(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:_,addToRenderList:w,dispose:S}}function V2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,k,L,V,$){let nt=!1,X=d(F,V,L,k);r!==X&&(r=X,c(r.object)),nt=f(F,V,L,$),nt&&g(F,V,L,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,S(F,k,L,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,k,L,V){let $=V.wireframe===!0,nt=n[k.id];nt===void 0&&(nt={},n[k.id]=nt);let X=F.isInstancedMesh===!0?F.id:0,it=nt[X];it===void 0&&(it={},nt[X]=it);let Z=it[L.id];Z===void 0&&(Z={},it[L.id]=Z);let st=Z[$];return st===void 0&&(st=u(l()),Z[$]=st),st}function u(F){let k=[],L=[],V=[];for(let $=0;$<e;$++)k[$]=0,L[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,k,L,V){let $=r.attributes,nt=k.attributes,X=0,it=L.getAttributes();for(let Z in it)if(it[Z].location>=0){let xt=$[Z],wt=nt[Z];if(wt===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(wt=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(wt=F.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(F,k,L,V){let $={},nt=k.attributes,X=0,it=L.getAttributes();for(let Z in it)if(it[Z].location>=0){let xt=nt[Z];xt===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));let wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),$[Z]=wt,X++}r.attributes=$,r.attributesNum=X,r.index=V}function v(){let F=r.newAttributes;for(let k=0,L=F.length;k<L;k++)F[k]=0}function m(F){_(F,0)}function _(F,k){let L=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;L[F]=1,V[F]===0&&(i.enableVertexAttribArray(F),V[F]=1),$[F]!==k&&(i.vertexAttribDivisor(F,k),$[F]=k)}function w(){let F=r.newAttributes,k=r.enabledAttributes;for(let L=0,V=k.length;L<V;L++)k[L]!==F[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function A(F,k,L,V,$,nt,X){X===!0?i.vertexAttribIPointer(F,k,L,$,nt):i.vertexAttribPointer(F,k,L,V,$,nt)}function S(F,k,L,V){v();let $=V.attributes,nt=L.getAttributes(),X=k.defaultAttributeValues;for(let it in nt){let Z=nt[it];if(Z.location>=0){let st=$[it];if(st===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(st=F.instanceColor)),st!==void 0){let xt=st.normalized,wt=st.itemSize,zt=t.get(st);if(zt===void 0)continue;let Q=zt.buffer,yt=zt.type,Et=zt.bytesPerElement,Lt=yt===i.INT||yt===i.UNSIGNED_INT||st.gpuType===Bo;if(st.isInterleavedBufferAttribute){let pt=st.data,Gt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Pe=st.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Nt=0;Nt<Z.locationSize;Nt++)_(Z.location+Nt,pt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Nt=0;Nt<Z.locationSize;Nt++)m(Z.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Nt=0;Nt<Z.locationSize;Nt++)A(Z.location+Nt,wt/Z.locationSize,yt,xt,Gt*Et,(Pe+wt/Z.locationSize*Nt)*Et,Lt)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<Z.locationSize;pt++)_(Z.location+pt,st.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<Z.locationSize;pt++)m(Z.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let pt=0;pt<Z.locationSize;pt++)A(Z.location+pt,wt/Z.locationSize,yt,xt,wt*Et,wt/Z.locationSize*pt*Et,Lt)}}else if(X!==void 0){let xt=X[it];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(Z.location,xt);break;case 3:i.vertexAttrib3fv(Z.location,xt);break;case 4:i.vertexAttrib4fv(Z.location,xt);break;default:i.vertexAttrib1fv(Z.location,xt)}}}}w()}function E(){N();for(let F in n){let k=n[F];for(let L in k){let V=k[L];for(let $ in V){let nt=V[$];for(let X in nt)h(nt[X].object),delete nt[X];delete V[$]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let L in k){let V=k[L];for(let $ in V){let nt=V[$];for(let X in nt)h(nt[X].object),delete nt[X];delete V[$]}}delete n[F.id]}function p(F){for(let k in n){let L=n[k];for(let V in L){let $=L[V];if($[F.id]===void 0)continue;let nt=$[F.id];for(let X in nt)h(nt[X].object),delete nt[X];delete $[F.id]}}}function M(F){for(let k in n){let L=n[k],V=F.isInstancedMesh===!0?F.id:0,$=L[V];if($!==void 0){for(let nt in $){let X=$[nt];for(let it in X)h(X[it].object),delete X[it];delete $[nt]}delete L[V],Object.keys(L).length===0&&delete n[k]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function H2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==On&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==hn&&p!==vn&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:b}}function X2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,A=w*4,S=_.clippingState||null;l.value=S,S=h(g,u,A,f);for(let E=0;E!==A;++E)S[E]=e[E];_.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let _=f+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<_)&&(m=new Float32Array(_));for(let A=0,S=f;A!==v;++A,S+=4)a.copy(d[A]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var D1=256,q2=3,Y2=20,Q1=256,td=16,$2=3,Z2=new P,K2=new Ht,Al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(K2));let m=new Gs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(D1,ea(t))}_fromTexture(t,e){t.mapping===gi||t.mapping===Bi?this._setSize(t.image.length===0?D1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wl(t,!1,!1),n=Math.log2(t)-q2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J2(),this._integrationMaterial=j2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/td);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Q1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function J2(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q1}u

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
	`)}function j2(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function Q2(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y2}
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
	`)}function tm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Yr||f===$r)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new sa(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Yr||f===$r,v=f===gi||f===Bi;if(g||v){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Al(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return g&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new Al(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Yr?u.mapping=gi:f===$r&&(u.mapping=Bi),u}function l(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(g){let v=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let w=v!==null?v.count:m.count-1,A=m.count>=65535?wr:Tr,S=new A(Math.ceil(w/3)*6,1),E=S.array;if(v!==null){let p=v.array;_=v.version;for(let M=0,N=0;M<w;M+=3){let C=p[M+0],F=p[M+1],k=p[M+2];E[N++]=C,E[N++]=F,E[N++]=F,E[N++]=k,E[N++]=k,E[N++]=C}}else{_=m.version;for(let p=0,M=0;p<w;p+=3){let N=p+0,C=p+1,F=p+2;E[M++]=N,E[M++]=C,E[M++]=C,E[M++]=F,E[M++]=F,E[M++]=N}}S.version=_;let b=r.get(g);b&&t.remove(b),r.set(g,S)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function im(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*E*4*d),p=new vr(b,S,E,d);p.type=vn,p.needsUpdate=!0;let M=A*4;for(let C=0;C<d;C++){let F=m[C],k=_[C],L=w[C],V=S*E*4*C;for(let $=0;$<F.count;$++){let nt=$*M;f===!0&&(s.fromBufferAttribute(F,$),b[V+nt+0]=s.x,b[V+nt+1]=s.y,b[V+nt+2]=s.z,b[V+nt+3]=0),g===!0&&(s.fromBufferAttribute(k,$),b[V+nt+4]=s.x,b[V+nt+5]=s.y,b[V+nt+6]=s.z,b[V+nt+7]=0),v===!0&&(s.fromBufferAttribute(L,$),b[V+nt+8]=s.x,b[V+nt+9]=s.y,b[V+nt+10]=s.z,b[V+nt+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new St(S,E)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function am(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var om={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function lm(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,d),f=new Wr(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,w=null,A=[],S=!1,E=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let M=0;M<A.length;M++){let N=A[M];N.setSize&&N.setSize(b,p)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let p=a.width,M=a.height;A.length>0&&o===null&&(o=new _n(p,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(p,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new fi(p,M),r===!0&&(c.format=Jn,c.type=os)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<A.length;C++){let F=A[C];F.setSize&&F.setSize(p,M),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,p){if(m||b.toneMapping===Kn&&A.length===0)return!1;if(w=p,p!==null){let M=p.width,N=p.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return S===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=_,m=!0;let p=performance.now(),M=(p-E)/1e3;E=p;let N=a,C=o;for(let F=0;F<A.length;F++){let k=A[F];k.enabled!==!1&&(k.render(b,C,N,M),k.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},jt.getTransfer(g)===he&&(d.defines.SRGB_TRANSFER="");let F=om[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(w),b.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ed=new sn,nd=new fi(1,1),id=new Ir(1),sd=new vr,rd=new oo,ad=new Cr,N1=[],U1=[],F1=new Float32Array(16),O1=new Float32Array(9),B1=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=N1[s];if(r===void 0&&(r=new Float32Array(s),N1[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=U1[t];e===void 0&&(e=new Int32Array(t),U1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;B1.set(n),i.uniformMatrix2fv(this.addr,!1,B1),ze(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;O1.set(n),i.uniformMatrix3fv(this.addr,!1,O1),ze(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;F1.set(n),i.uniformMatrix4fv(this.addr,!1,F1),ze(e,n)}}function gm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Cl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(nd):r=ed,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl(id):r=ad,e.setTextureCube(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function Rm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return vm;case 36294:return Mm;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Em}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function Bm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function Gm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Wm(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(nd):a=ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rd,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl(id):a=ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sd,r[a])}function $m(i){switch(i){case 5126:return Cm;case 35664:return Pm;case 35665:return Im;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Gm;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function k1(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){k1(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new gh(o),k1(e,d)),e=d}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Zm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function z1(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Km=37297,Jm=0;function jm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var G1=new Vt;function Qm(i){jt._getMatrix(G1,jt.workingColorSpace,i);let t=`mat3( ${G1.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function V1(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jm(i.getShaderSource(t),o)}else return r}function t3(i,t){let e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e3={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function n3(i,t){let e=e3[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new P;function i3(){jt.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function r3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ia(i){return i!==""}function H1(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o3=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(o3,l3)}function l3(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var c3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X1(i){return i.replace(c3,h3)}function h3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var u3={[is]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function d3(i){return u3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f3={[Bi]:"ENVMAP_MODE_REFRACTION"};function p3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m3={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[s1]:"ENVMAP_BLENDING_MIX",[r1]:"ENVMAP_BLENDING_ADD"};function g3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m3[i.combine]||"ENVMAP_BLENDING_NONE"}function _3(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=d3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p3(e),d=g3(e),u=s3(e),f=r3(r),g=s.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(v=[q1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[q1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?n3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,t3("linearToOutputTexel",e.outputColorSpace),i3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=_h(a),a=H1(a,e),a=W1(a,e),o=_h(o),o=H1(o,e),o=W1(o,e),a=X1(a),o=X1(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=_+v+a,A=_+m+o,S=z1(s,s.VERTEX_SHADER,w),E=z1(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",V=F.trim(),$=k.trim(),nt=L.trim(),X=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,E);else{let Z=V1(s,S,"vertex"),st=V1(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+Z+`
`+st)}else V!==""?Dt("WebGLProgram: Program Info Log:",V):($===""||nt==="")&&(it=!1);it&&(C.diagnostics={runnable:X,programLog:V,vertexShader:{log:$,prefix:v},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(S),s.deleteShader(E),p=new qs(s,g),M=a3(s,g)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Km)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var x3=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yh(t),e.set(t,n)),n}},yh=class{constructor(t){this.id=x3++,this.code=t,this.usedTimes=0}};function y3(i){return i===ki||i===Qr||i===ta}function v3(i,t,e,n,s,r){let a=new Fs,o=new xh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,M,N,C,F,k){let L=C.fog,V=F.geometry,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,nt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,X=t.get(p.envMap||$,nt),it=u[p.type],Z=n.precision;p.precision!==null&&(Z=n.getMaxPrecision(p.precision),Z!==p.precision&&Dt("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead."));let st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=st!==void 0?st.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let zt,Q,yt,Et;if(it){let K=Qn[it];zt=K.vertexShader,Q=K.fragmentShader}else{zt=p.vertexShader,Q=p.fragmentShader;let K=o.getVertexShaderStage(p),ut=o.getFragmentShaderStage(p);o.update(p,K,ut),yt=K.id,Et=ut.id}let Lt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Gt=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Nt=!!p.map,Qt=!!p.matcap,fe=!!X,qt=fe&&X.isPMREMTexture===!0,_e=!!p.aoMap,Me=!!p.lightMap,Xe=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,fn=!!p.displacementMap,Se=!!p.emissiveMap,Ve=!!p.metalnessMap,Ne=!!p.roughnessMap,cn=p.anisotropy>0,D=p.clearcoat>0,qe=p.diffuseRoughness>0,ue=p.dispersion>0,ce=p.retroreflectivity>0,ft=p.iridescence>0,Ae=p.sheen>0,Ut=p.transmission>0,Bt=cn&&!!p.anisotropyMap,T=D&&!!p.clearcoatMap,x=D&&!!p.clearcoatNormalMap,z=D&&!!p.clearcoatRoughnessMap,at=qe&&!!p.diffuseRoughnessMap,tt=ft&&!!p.iridescenceMap,lt=ft&&!!p.iridescenceThicknessMap,dt=Ae&&!!p.sheenColorMap,J=Ae&&!!p.sheenRoughnessMap,j=!!p.specularMap,ct=!!p.specularColorMap,Tt=!!p.specularIntensityMap,R=Ut&&!!p.transmissionMap,q=Ut&&!!p.thicknessMap,rt=!!p.gradientMap,ot=!!p.alphaMap,ht=p.alphaTest>0,_t=!!p.alphaHash,U=!!p.extensions,O=Kn;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(O=i.toneMapping);let et=qt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,W={shaderID:it,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:Q,defines:p.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&F.instanceColor!==null,instancingMorph:Gt&&F.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Nt,matcap:Qt,envMap:fe,envMapMode:fe&&X.mapping,envMapPMREM:qt,envMapMaxLod:qt?et.length-1:null,envMapSize:qt?et[0].width:null,aoMap:_e,lightMap:Me,bumpMap:Xe,normalMap:xe,displacementMap:fn,emissiveMap:Se,normalMapObjectSpace:xe&&p.normalMapType===l1,normalMapTangentSpace:xe&&p.normalMapType===Ml,packedNormalMap:xe&&p.normalMapType===Ml&&y3(p.normalMap.format),metalnessMap:Ve,roughnessMap:Ne,anisotropy:cn,anisotropyMap:Bt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:qe,diffuseRoughnessMap:at,dispersion:ue,retroreflection:ce,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Ae,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:j,specularColorMap:ct,specularIntensityMap:Tt,transmission:Ut,transmissionMap:R,thicknessMap:q,gradientMap:rt,opaque:p.transparent===!1&&p.blending===Hs&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:_t,combine:p.combine,mapUv:Nt&&f(p.map.channel),aoMapUv:_e&&f(p.aoMap.channel),lightMapUv:Me&&f(p.lightMap.channel),bumpMapUv:Xe&&f(p.bumpMap.channel),normalMapUv:xe&&f(p.normalMap.channel),displacementMapUv:fn&&f(p.displacementMap.channel),emissiveMapUv:Se&&f(p.emissiveMap.channel),metalnessMapUv:Ve&&f(p.metalnessMap.channel),roughnessMapUv:Ne&&f(p.roughnessMap.channel),anisotropyMapUv:Bt&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:ct&&f(p.specularColorMap.channel),specularIntensityMapUv:Tt&&f(p.specularIntensityMap.channel),transmissionMapUv:R&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:ot&&f(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xe||cn),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Nt||ot),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(K=>K.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:O,decodeVideoTexture:Nt&&p.map.isVideoTexture===!0&&jt.getTransfer(p.map.colorSpace)===he,decodeVideoTextureEmissive:Se&&p.emissiveMap.isVideoTexture===!0&&jt.getTransfer(p.emissiveMap.colorSpace)===he,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Zn,flipSided:p.side===an,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:U&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(U&&p.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W}function v(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)M.push(N),M.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(M,p),_(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function _(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let M=u[p.type],N;if(M){let C=Qn[M];N=E1.clone(C.uniforms)}else N=p.uniforms;return N}function A(p,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new _3(i,M,p,s),c.push(N),h.set(M,N)),N}function S(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:w,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function M3(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $1(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,v,m,_){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:_},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=g,w.materialVariant=a(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=m,w.group=_),t++,w}function l(u,f,g,v,m,_,w){w.reversedDepth===!0&&(m=-m);let A=o(u,f,g,v,m,_);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(u,f,g,v,m,_){let w=o(u,f,g,v,m,_);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||S3),n.length>1&&n.sort(f||Y1),s.length>1&&s.sort(f||Y1)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function b3(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $1,i.set(n,[a])):s>=r.length?(a=new $1,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ht};break;case"SpotLight":e={position:new P,direction:new P,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function w3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A3=0;function E3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R3(i){let t=new T3,e=w3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new se,a=new se;function o(c){let h=0,d=0,u=0,f=0,g=0,v=0,m=0,_=0,w=0,A=0,S=0,E=0,b=0,p=0,M=0,N=0;c.sort(E3);for(let F=0,k=c.length;F<k;F++){let L=c[F],V=L.color,$=L.intensity,nt=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ki?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*$,d+=V.g*$,u+=V.b*$;else if(L.isSunLight){let it=t.get(L);if(it.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,st=e.get(L);st.shadowIntensity=Z.intensity,st.shadowBias=Z.bias,st.shadowNormalBias=Z.normalBias,st.shadowRadius=Z.radius,st.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=X;let xt=Z.getViewportCount();for(let wt=0;wt<xt;wt++)n.sunShadowMatrix[v+wt]=Z.getMatrix(wt),n.sunShadowCascade[v+wt]=Z._cascadeData[wt];v+=xt,g++}n.sun[f]=it,f++}else if(L.isDirectionalLight){let it=t.get(L);if(it.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,st=e.get(L);st.shadowIntensity=Z.intensity,st.shadowBias=Z.bias,st.shadowNormalBias=Z.normalBias,st.shadowRadius=Z.radius,st.shadowMapSize=Z.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=it,m++}else if(L.isSpotLight){let it=t.get(L);it.position.setFromMatrixPosition(L.matrixWorld),it.color.copy(V).multiplyScalar($),it.distance=nt,it.coneCos=Math.cos(L.angle),it.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),it.decay=L.decay,n.spot[w]=it;let Z=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,Z.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[w]=Z.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=Z.intensity,st.shadowBias=Z.bias,st.shadowNormalBias=Z.normalBias,st.shadowRadius=Z.radius,st.shadowMapSize=Z.mapSize,n.spotShadow[w]=st,n.spotShadowMap[w]=X,p++}w++}else if(L.isRectAreaLight){let it=t.get(L);it.color.copy(V).multiplyScalar($),it.halfWidth.set(L.width*.5,0,0),it.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=it,A++}else if(L.isPointLight){let it=t.get(L);if(it.color.copy(L.color).multiplyScalar(L.intensity),it.distance=L.distance,it.decay=L.decay,L.castShadow){let Z=L.shadow,st=e.get(L);st.shadowIntensity=Z.intensity,st.shadowBias=Z.bias,st.shadowNormalBias=Z.normalBias,st.shadowRadius=Z.radius,st.shadowMapSize=Z.mapSize,st.shadowCameraNear=Z.camera.near,st.shadowCameraFar=Z.camera.far,n.pointShadow[_]=st,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=L.shadow.matrix,b++}n.point[_]=it,_++}else if(L.isHemisphereLight){let it=t.get(L);it.skyColor.copy(L.color).multiplyScalar($),it.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[S]=it,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==w||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==p||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=w,n.rectArea.length=A,n.point.length=_,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,C.sunLength=f,C.directionalLength=m,C.pointLength=_,C.spotLength=w,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=p,C.numSpotMaps=M,n.version=A3++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0,m=0,_=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let S=c[w];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),d++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(S.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),g++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),f++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Z1(i){let t=new R3(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C3(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Z1(i),t.set(s,[o])):r>=a.length?(o=new Z1(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var P3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,L3=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],D3=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],K1=new se,na=new P,dh=new P;function N3(i,t,e){let n=new Ci,s=new St,r=new St,a=new ve,o=new ks,l=new bo,c={},h=e.maxTextureSize,d={[Oi]:an,[an]:Oi,[Zn]:Zn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:P3,fragmentShader:I3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new We;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let _=this.type;this.render=function(b,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===ku&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ss),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=_!==this.type;L&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=b.length;V<$;V++){let nt=b[V],X=nt.shadow;if(X===void 0){Dt("WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Vs){if(nt.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _n(s.x,s.y,{format:ki,type:Fn,minFilter:en,magFilter:en,generateMipmaps:!1}),X.map.texture.name=nt.name+".shadowMap",X.map.depthTexture=new fi(s.x,s.y,vn),X.map.depthTexture.name=nt.name+".shadowMapDepth",X.map.depthTexture.format=Yn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Re,X.map.depthTexture.magFilter=Re}else nt.isPointLight?(X.map=new sa(s.x),X.map.depthTexture=new Ir(s.x,Un)):(X.map=new _n(s.x,s.y),X.map.depthTexture=new fi(s.x,s.y,Un)),X.map.depthTexture.name=nt.name+".shadowMap",X.map.depthTexture.format=Yn,this.type===is?(X.map.depthTexture.compareFunction=Z?Zc:$c,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Re,X.map.depthTexture.magFilter=Re);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let st=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();nt.isPointLight!==!0&&X.updateMatrices(nt,M);let xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let wt=0;wt<st;wt++){let zt=X.getCamera(wt);if(nt.isPointLight){let Q=X.camera,yt=X.matrix,Et=nt.distance||Q.far;Et!==Q.far&&(Q.far=Et,Q.updateProjectionMatrix()),na.setFromMatrixPosition(nt.matrixWorld),Q.position.copy(na),dh.copy(Q.position),dh.add(L3[wt]),Q.up.copy(D3[wt]),Q.lookAt(dh),Q.updateMatrixWorld(),yt.makeTranslation(-na.x,-na.y,-na.z),K1.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(K1,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(X.map),i.clear());let Q=X.getViewport(wt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(a)}n=X.getFrustum(wt),S(p,M,zt,nt,xt,this.type)}X.isPointLightShadow!==!0&&this.type===Vs&&w(X,M),X.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(N,C,F)};function w(b,p){let M=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:ki,type:Fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,M,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,M,f,v,null)}function A(b,p,M,N){let C=null,F=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=C.uuid,L=p.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let $=V[L];$===void 0&&($=C.clone(),V[L]=$,p.addEventListener("dispose",E)),C=$}if(C.visible=p.visible,C.wireframe=p.wireframe,N===Vs?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=M}return C}function S(b,p,M,N,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let V=t.update(b),$=b.material;if(Array.isArray($)){let nt=V.groups;for(let X=0,it=nt.length;X<it;X++){let Z=nt[X],st=$[Z.materialIndex];if(st&&st.visible){let xt=A(b,st,N,F);b.onBeforeShadow(i,b,p,M,V,xt,Z),i.renderBufferDirect(M,null,V,xt,b,Z),b.onAfterShadow(i,b,p,M,V,xt,Z)}}}else if($.visible){let nt=A(b,$,N,F);b.onBeforeShadow(i,b,p,M,V,nt,null),i.renderBufferDirect(M,null,V,nt,b,null),b.onAfterShadow(i,b,p,M,V,nt,null)}}let L=b.children;for(let V=0,$=L.length;V<$;V++)S(L[V],p,M,N,C,F)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let N=c[M],C=b.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function U3(i,t){function e(){let R=!1,q=new ve,rt=null,ot=new ve(0,0,0,0);return{setMask:function(ht){rt!==ht&&!R&&(i.colorMask(ht,ht,ht,ht),rt=ht)},setLocked:function(ht){R=ht},setClear:function(ht,_t,U,O,et){et===!0&&(ht*=O,_t*=O,U*=O),q.set(ht,_t,U,O),ot.equals(q)===!1&&(i.clearColor(ht,_t,U,O),ot.copy(q))},reset:function(){R=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,q=!1,rt=null,ot=null,ht=null;return{setReversed:function(_t){if(q!==_t){let U=t.get("EXT_clip_control");_t?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),q=_t;let O=ht;ht=null,this.setClear(O)}},getReversed:function(){return q},setTest:function(_t){_t?pt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!R&&(i.depthMask(_t),rt=_t)},setFunc:function(_t){if(q&&(_t=y1[_t]),ot!==_t){switch(_t){case Za:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){R=_t},setClear:function(_t){ht!==_t&&(ht=_t,q&&(_t=1-_t),i.clearDepth(_t))},reset:function(){R=!1,rt=null,ot=null,ht=null,q=!1}}}function s(){let R=!1,q=null,rt=null,ot=null,ht=null,_t=null,U=null,O=null,et=null;return{setTest:function(W){R||(W?pt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(W){q!==W&&!R&&(i.stencilMask(W),q=W)},setFunc:function(W,K,ut){(rt!==W||ot!==K||ht!==ut)&&(i.stencilFunc(W,K,ut),rt=W,ot=K,ht=ut)},setOp:function(W,K,ut){(_t!==W||U!==K||O!==ut)&&(i.stencilOp(W,K,ut),_t=W,U=K,O=ut)},setLocked:function(W){R=W},setClear:function(W){et!==W&&(i.clearStencil(W),et=W)},reset:function(){R=!1,q=null,rt=null,ot=null,ht=null,_t=null,U=null,O=null,et=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,m=!1,_=null,w=null,A=null,S=null,E=null,b=null,p=null,M=new Ht(0,0,0),N=0,C=!1,F=null,k=null,L=null,V=null,$=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=it>=2);let st=null,xt={},wt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Q=new ve().fromArray(wt),yt=new ve().fromArray(zt);function Et(R,q,rt,ot){let ht=new Uint8Array(4),_t=i.createTexture();i.bindTexture(R,_t),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let U=0;U<rt;U++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(q+U,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return _t}let Lt={};Lt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Is),xe(!1),fn(wc),pt(i.CULL_FACE),Me(ss);function pt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Gt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Pe(R,q){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[R]===q?!1:(i.bindFramebuffer(R,q),u[R]=q,!0)}function Nt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Qt(R,q){let rt=g,ot=!1;if(R){rt=f.get(q),rt===void 0&&(rt=[],f.set(q,rt));let ht=R.textures;if(rt.length!==ht.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,U=ht.length;_t<U;_t++)rt[_t]=i.COLOR_ATTACHMENT0+_t;rt.length=ht.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function fe(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let qt={[rs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};qt[Hu]=i.MIN,qt[Wu]=i.MAX;let _e={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[t1]:i.CONSTANT_COLOR,[e1]:i.ONE_MINUS_CONSTANT_COLOR,[n1]:i.CONSTANT_ALPHA,[i1]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(R,q,rt,ot,ht,_t,U,O,et,W){if(R===ss){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),R!==zu){if(R!==_||W!==C){if((w!==rs||E!==rs)&&(i.blendEquation(i.FUNC_ADD),w=rs,E=rs),W)switch(R){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",R);break}else switch(R){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",R);break}A=null,S=null,b=null,p=null,M.set(0,0,0),N=0,_=R,C=W}return}ht=ht||q,_t=_t||rt,U=U||ot,(q!==w||ht!==E)&&(i.blendEquationSeparate(qt[q],qt[ht]),w=q,E=ht),(rt!==A||ot!==S||_t!==b||U!==p)&&(i.blendFuncSeparate(_e[rt],_e[ot],_e[_t],_e[U]),A=rt,S=ot,b=_t,p=U),(O.equals(M)===!1||et!==N)&&(i.blendColor(O.r,O.g,O.b,et),M.copy(O),N=et),_=R,C=!1}function Xe(R,q){R.side===Zn?Gt(i.CULL_FACE):pt(i.CULL_FACE);let rt=R.side===an;q&&(rt=!rt),xe(rt),R.blending===Hs&&R.transparent===!1?Me(ss):Me(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ve(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function fn(R){R!==Ou?(pt(i.CULL_FACE),R!==k&&(R===wc?i.cullFace(i.BACK):R===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),k=R}function Se(R){R!==L&&(X&&i.lineWidth(R),L=R)}function Ve(R,q,rt){R?(pt(i.POLYGON_OFFSET_FILL),(V!==q||$!==rt)&&(V=q,$=rt,a.getReversed()&&(q=-q,rt=-rt),i.polygonOffset(q,rt))):Gt(i.POLYGON_OFFSET_FILL)}function Ne(R){R?pt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function cn(R){R===void 0&&(R=i.TEXTURE0+nt-1),st!==R&&(i.activeTexture(R),st=R)}function D(R,q,rt){rt===void 0&&(st===null?rt=i.TEXTURE0+nt-1:rt=st);let ot=xt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},xt[rt]=ot),(ot.type!==R||ot.texture!==q)&&(st!==rt&&(i.activeTexture(rt),st=rt),i.bindTexture(R,q||Lt[R]),ot.type=R,ot.texture=q)}function qe(){let R=xt[st];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ft(){try{i.texSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function T(){try{i.texStorage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function z(){try{i.texImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function at(){try{i.texImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function tt(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function lt(R,q){d[R]!==q&&(i.pixelStorei(R,q),d[R]=q)}function dt(R){Q.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Q.copy(R))}function J(R){yt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),yt.copy(R))}function j(R,q){let rt=c.get(q);rt===void 0&&(rt=new WeakMap,c.set(q,rt));let ot=rt.get(R);ot===void 0&&(ot=i.getUniformBlockIndex(q,R.name),i.uniformBlockBinding(q,ot,ot),rt.set(R,ot))}function ct(R,q,rt){let ht=c.get(q).get(R);l[ht]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,rt),l[ht]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},st=null,xt={},u={},l={},f=new WeakMap,g=[],v=null,m=!1,_=null,w=null,A=null,S=null,E=null,b=null,p=null,M=new Ht(0,0,0),N=0,C=!1,F=null,k=null,L=null,V=null,$=null,Q.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Nt,drawBuffers:Qt,useProgram:fe,setBlending:Me,setMaterial:Xe,setFlipSided:xe,setCullFace:fn,setLineWidth:Se,setPolygonOffset:Ve,setScissorTest:Ne,activeTexture:cn,bindTexture:D,unbindTexture:qe,compressedTexImage2D:ue,compressedTexImage3D:ce,texImage2D:z,texImage3D:at,pixelStorei:lt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:ct,texStorage2D:T,texStorage3D:x,texSubImage2D:ft,texSubImage3D:Ae,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Bt,scissor:dt,viewport:J,reset:Tt}}function F3(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return m?new OffscreenCanvas(T,x):yr("canvas")}function w(T,x,z){let at=1,tt=Bt(T);if((tt.width>z||tt.height>z)&&(at=z/Math.max(tt.width,tt.height)),at<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(at*tt.width),dt=Math.floor(at*tt.height);u===void 0&&(u=_(lt,dt));let J=x?_(lt,dt):u;return J.width=lt,J.height=dt,J.getContext("2d").drawImage(T,0,0,lt,dt),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+dt+")."),J}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function A(T){return T.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,z,at,tt,lt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;at&&(dt=t.get("EXT_texture_norm16"),dt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),z===i.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),x===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),z===i.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),z===i.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let j=lt?xr:jt.getTransfer(tt);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=j===he?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),z===i.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(T,x){let z;return T?x===null||x===Un||x===os?z=i.DEPTH24_STENCIL8:x===vn?z=i.DEPTH32F_STENCIL8:x===Ws&&(z=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Un||x===os?z=i.DEPTH_COMPONENT24:x===vn?z=i.DEPTH_COMPONENT32F:x===Ws&&(z=i.DEPTH_COMPONENT16),z}function M(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Re&&T.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function N(T){let x=new WeakRef(T);n.get(T).__ref=x,g.add(x),v.register(T,x,x)}function C(T){let x=n.get(T).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function F(T){L(T.target)}function k(T){V(T.target)}function L(T){T.removeEventListener("dispose",F),C(T),nt(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function V(T){T.removeEventListener("dispose",k),C(T),it(T)}function $(){for(let T of g){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):L(x))}g.clear(),d.clear()}function nt(T){let x=n.get(T);if(x.__webglInit===void 0)return;let z=T.source,at=f.get(z);if(at){let tt=at[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&X(T),Object.keys(at).length===0&&f.delete(z)}n.remove(T)}function X(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let z=T.source,at=f.get(z);delete at[x.__cacheKey],a.memory.textures--}function it(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&L(z),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let lt=0;lt<x.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let at=T.textures;for(let tt=0,lt=at.length;tt<lt;tt++){let dt=n.get(at[tt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(at[tt])}n.remove(T)}let Z=0;function st(){Z=0}function xt(){return Z}function wt(T){Z=T}function zt(){let T=Z;return T>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,T}function Q(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function yt(T,x){let z=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let at=T.image;if(at===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,T,x);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function Et(T,x){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Me(z,T,x);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Lt(T,x){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Me(z,T,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function pt(T,x){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Xe(z,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Gt={[no]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Pe={[Re]:i.NEAREST,[Oo]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[a1]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},Nt={[h1]:i.NEVER,[Kc]:i.ALWAYS,[u1]:i.LESS,[$c]:i.LEQUAL,[d1]:i.EQUAL,[Zc]:i.GEQUAL,[f1]:i.GREATER,[p1]:i.NOTEQUAL};function Qt(T,x){let z=x.magFilter,at=x.minFilter;if(x.type===vn&&x.format!==Yn&&x.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((z!==Re||at!==Re&&at!==Oo)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Re,at=at!==Re&&at!==en&&x.mipmaps.length>0?Oo:Re),i.texParameteri(T,i.TEXTURE_WRAP_S,Gt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Gt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Gt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Pe[z]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Pe[at]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Re||x.minFilter!==zc&&x.minFilter!==as||x.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function fe(T,x){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",F),N(x));let at=x.source,tt=f.get(at);tt===void 0&&(tt={},f.set(at,tt));let lt=Q(x);if(lt!==T.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[lt].usedTimes++;let dt=tt[T.__cacheKey];dt!==void 0&&(tt[T.__cacheKey].usedTimes--,dt.usedTimes===0&&X(x)),T.__cacheKey=lt,T.__webglTexture=tt[lt].texture}return z}function qt(T,x,z){return Math.floor(Math.floor(T/z)/x)}function _e(T,x,z,at){let lt=T.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,at,x.data);else{lt.sort((Tt,R)=>Tt.start-R.start);let dt=0;for(let Tt=1;Tt<lt.length;Tt++){let R=lt[dt],q=lt[Tt],rt=R.start+R.count,ot=qt(q.start,x.width,4),ht=qt(R.start,x.width,4);q.start<=rt+1&&ot===ht&&qt(q.start+q.count-1,x.width,4)===ot?R.count=Math.max(R.count,q.start+q.count-R.start):(++dt,lt[dt]=q)}lt.length=dt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,R=lt.length;Tt<R;Tt++){let q=lt[Tt],rt=Math.floor(q.start/4),ot=Math.ceil(q.count/4),ht=rt%x.width,_t=Math.floor(rt/x.width),U=ot,O=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,ht,_t,U,O,z,at,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Me(T,x,z){let at=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(at=i.TEXTURE_3D);let tt=fe(T,x),lt=x.source;e.bindTexture(at,T.__webglTexture,i.TEXTURE0+z);let dt=n.get(lt);if(lt.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let O=jt.getPrimaries(jt.workingColorSpace),et=x.colorSpace===_i?null:jt.getPrimaries(x.colorSpace),W=x.colorSpace===_i||O===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=w(x.image,!1,s.maxTextureSize);j=Ut(x,j);let ct=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),R=b(x.internalFormat,ct,Tt,x.normalized,x.colorSpace,x.isVideoTexture);Qt(at,x);let q,rt=x.mipmaps,ot=x.isVideoTexture!==!0,ht=dt.__version===void 0||tt===!0,_t=lt.dataReady,U=M(x,j);if(x.isDepthTexture)R=p(x.format===Jn,x.type),ht&&(ot?e.texStorage2D(i.TEXTURE_2D,1,R,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,ct,Tt,null));else if(x.isDataTexture)if(rt.length>0){ot&&ht&&e.texStorage2D(i.TEXTURE_2D,U,R,rt[0].width,rt[0].height);for(let O=0,et=rt.length;O<et;O++)q=rt[O],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,q.width,q.height,ct,Tt,q.data):e.texImage2D(i.TEXTURE_2D,O,R,q.width,q.height,0,ct,Tt,q.data);x.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(i.TEXTURE_2D,U,R,j.width,j.height),_t&&_e(x,j,ct,Tt)):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,ct,Tt,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,R,rt[0].width,rt[0].height,j.depth);for(let O=0,et=rt.length;O<et;O++)if(q=rt[O],x.format!==On)if(ct!==null)if(ot){if(_t)if(x.layerUpdates.size>0){let W=rh(q.width,q.height,x.format,x.type);for(let K of x.layerUpdates){let ut=q.data.subarray(K*W/q.data.BYTES_PER_ELEMENT,(K+1)*W/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,K,q.width,q.height,1,ct,ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,q.width,q.height,j.depth,ct,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,R,q.width,q.height,j.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,q.width,q.height,j.depth,ct,Tt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,O,R,q.width,q.height,j.depth,0,ct,Tt,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(i.TEXTURE_2D,U,R,rt[0].width,rt[0].height);for(let O=0,et=rt.length;O<et;O++)q=rt[O],x.format!==On?ct!==null?ot?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_2D,O,R,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,q.width,q.height,ct,Tt,q.data):e.texImage2D(i.TEXTURE_2D,O,R,q.width,q.height,0,ct,Tt,q.data)}else if(x.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,R,j.width,j.height,j.depth),_t)if(x.layerUpdates.size>0){let O=rh(j.width,j.height,x.format,x.type);for(let et of x.layerUpdates){let W=j.data.subarray(et*O/j.data.BYTES_PER_ELEMENT,(et+1)*O/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,ct,Tt,W)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ct,Tt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,ct,Tt,j.data);else if(x.isData3DTexture)ot?(ht&&e.texStorage3D(i.TEXTURE_3D,U,R,j.width,j.height,j.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ct,Tt,j.data)):e.texImage3D(i.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,ct,Tt,j.data);else if(x.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(i.TEXTURE_2D,U,R,j.width,j.height);else{let O=j.width,et=j.height;for(let W=0;W<U;W++)e.texImage2D(i.TEXTURE_2D,W,R,O,et,0,ct,Tt,null),O>>=1,et>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let O=i.canvas;if(O.getAttribute("content")!=="drawable"&&O.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==O){O.appendChild(j),d.add(x),O.onpaint=ut=>{let Ft=ut.changedElements;for(let te of d)Ft.includes(te.image)&&(te.needsUpdate=!0)},O.requestPaint();return}let et;try{et=O.getElementImageDefaultSize(j)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;O.requestPaint();return}let W=Math.ceil(et.width),K=Math.ceil(et.height);if(W===0||K===0)return;(ht||T.__width!==W||T.__height!==K)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,W,K,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=W,T.__height=K),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:W,height:K}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&ht){let O=Bt(rt[0]);e.texStorage2D(i.TEXTURE_2D,U,R,O.width,O.height)}for(let O=0,et=rt.length;O<et;O++)q=rt[O],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,ct,Tt,q):e.texImage2D(i.TEXTURE_2D,O,R,ct,Tt,q);x.generateMipmaps=!1}else if(ot){if(ht){let O=Bt(j);e.texStorage2D(i.TEXTURE_2D,U,R,O.width,O.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Tt,j)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,Tt,j);A(x)&&x.mipmapsAutoUpdate===!0&&S(at),dt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Xe(T,x,z){if(x.image.length!==6)return;let at=fe(T,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let lt=n.get(tt);if(tt.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let dt=jt.getPrimaries(jt.workingColorSpace),J=x.colorSpace===_i?null:jt.getPrimaries(x.colorSpace),j=x.colorSpace===_i||dt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ct=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let K=0;K<6;K++)!ct&&!Tt?R[K]=w(x.image[K],!0,s.maxCubemapSize):R[K]=Tt?x.image[K].image:x.image[K],R[K]=Ut(x,R[K]);let q=R[0],rt=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),ht=b(x.internalFormat,rt,ot,x.normalized,x.colorSpace),_t=x.isVideoTexture!==!0,U=lt.__version===void 0||at===!0,O=tt.dataReady,et=M(x,q);Qt(i.TEXTURE_CUBE_MAP,x);let W;if(x.isDepthTexture){if(ht=p(x.format===Jn,x.type),U)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let K=0;K<6;K++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ht,q.width,q.height,0,rt,ot,null)}else if(ct){_t&&U&&e.texStorage2D(i.TEXTURE_CUBE_MAP,et,ht,q.width,q.height);for(let K=0;K<6;K++){W=R[K].mipmaps;for(let ut=0;ut<W.length;ut++){let Ft=W[ut];x.format!==On?rt!==null?_t?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,Ft.width,Ft.height,rt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,ht,Ft.width,Ft.height,0,Ft.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,Ft.width,Ft.height,rt,ot,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,ht,Ft.width,Ft.height,0,rt,ot,Ft.data)}}}else{if(W=x.mipmaps,_t&&U){W.length>0&&et++;let K=Bt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,et,ht,K.width,K.height)}for(let K=0;K<6;K++)if(Tt){_t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,R[K].width,R[K].height,rt,ot,R[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ht,R[K].width,R[K].height,0,rt,ot,R[K].data);for(let ut=0;ut<W.length;ut++){let te=W[ut].image[K].image;_t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,te.width,te.height,rt,ot,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,ht,te.width,te.height,0,rt,ot,te.data)}}else{_t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,rt,ot,R[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ht,rt,ot,R[K]);for(let ut=0;ut<W.length;ut++){let Ft=W[ut];_t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,rt,ot,Ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,ht,rt,ot,Ft.image[K])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xe(T,x,z,at,tt,lt){let dt=r.convert(z.format,z.colorSpace),J=r.convert(z.type),j=b(z.internalFormat,dt,J,z.normalized,z.colorSpace),ct=n.get(x),Tt=n.get(z);if(Tt.__renderTarget=x,!ct.__hasExternalTextures){let R=Math.max(1,x.width>>lt),q=Math.max(1,x.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,j,R,q,x.depth,0,dt,J,null):e.texImage2D(tt,lt,j,R,q,0,dt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,tt,Tt.__webglTexture,0,ce(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,tt,Tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(T,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let at=x.depthTexture,tt=at&&at.isDepthTexture?at.type:null,lt=p(x.stencilBuffer,tt),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(x),lt,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(x),lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let at=x.textures;for(let tt=0;tt<at.length;tt++){let lt=at[tt],dt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),j=b(lt.internalFormat,dt,J,lt.normalized,lt.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(x),j,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(T,x,z){let at=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(x.depthTexture);tt.__renderTarget=x;let lt=at?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),at?pt(x.depthTexture,0):yt(x.depthTexture,0);let dt=tt.__webglTexture,J=ce(x),j=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ct=x.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,dt,0);else if(x.depthTexture.format===Jn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(T){let x=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let at=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),at){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,at.removeEventListener("dispose",tt)};at.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=at}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let at=0;at<6;at++)Se(x.__webglFramebuffer[at],T,at);else T.texture.mipmaps.length>0?Se(x.__webglFramebuffer[0],T,0):Se(x.__webglFramebuffer,T,0);else if(z){x.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[at]),x.__webglDepthbuffer[at]===void 0)x.__webglDepthbuffer[at]=i.createRenderbuffer(),fn(x.__webglDepthbuffer[at],T,!1);else{let tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),fn(x.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(T,x,z){let at=n.get(T);x!==void 0&&xe(at.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ve(T)}function cn(T){let x=T.texture,z=n.get(T),at=n.get(x);T.addEventListener("dispose",k),N(T);let tt=T.textures,lt=T.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=x.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let j=0;j<x.mipmaps.length;j++)z.__webglFramebuffer[J][j]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(dt)for(let J=0,j=tt.length;J<j;J++){let ct=n.get(tt[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ft(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let j=tt[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ct=r.convert(j.format,j.colorSpace),Tt=r.convert(j.type),R=b(j.internalFormat,ct,Tt,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),q=ce(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)xe(z.__webglFramebuffer[J][j],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else xe(z.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,j=tt.length;J<j;J++){let ct=tt[J],Tt=n.get(ct),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Tt.__webglTexture),Qt(R,ct),xe(z.__webglFramebuffer,T,ct,i.COLOR_ATTACHMENT0+J,R,0),A(ct)&&S(R)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,at.__webglTexture),Qt(J,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)xe(z.__webglFramebuffer[j],T,x,i.COLOR_ATTACHMENT0,J,j);else xe(z.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,J,0);A(x)?S(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ve(T)}function D(T){let x=T.textures;for(let z=0,at=x.length;z<at;z++){let tt=x[z];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let lt=E(T),dt=n.get(tt).__webglTexture;e.bindTexture(lt,dt),S(lt),e.unbindTexture()}}}let qe=[];function ue(T){if(T.samples>0){if(ft(T)===!1){let x=T.textures,z=T.width,at=T.height,tt=i.COLOR_BUFFER_BIT,lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),J=x.length>1;if(J)for(let ct=0;ct<x.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Tt=n.get(x[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,z,at,0,0,z,at,tt,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+ct),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&qe.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<x.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Tt=n.get(x[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ce(T){return Math.min(s.maxSamples,T.samples)}function ft(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ae(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ut(T,x){let z=T.colorSpace,at=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==_r&&z!==_i&&(jt.getTransfer(z)===he?(at!==On||tt!==hn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",z)),x}function Bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=st,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Lt,this.setTextureCube=pt,this.rebindTextures=Ne,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ft,this.dispose=$}function O3(i,t){function e(n,s=_i){let r,a=jt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===On)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Zr||n===Kr||n===Jr||n===jr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===Qr||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Ko)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jo)return r.COMPRESSED_R11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===yl||n===ta||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var B3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k3=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:B3,fragmentShader:k3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new vh,_={},w=e.getContextAttributes(),A=null,S=null,E=[],b=[],p=new St,M=null,N=null,C=new tn;C.viewport=new ve;let F=new tn;F.viewport=new ve;let k=[C,F],L=new Uo,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let yt=E[Q];return yt===void 0&&(yt=new Os,E[Q]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Q){let yt=E[Q];return yt===void 0&&(yt=new Os,E[Q]=yt),yt.getGripSpace()},this.getHand=function(Q){let yt=E[Q];return yt===void 0&&(yt=new Os,E[Q]=yt),yt.getHandSpace()};function nt(Q){let yt=b.indexOf(Q.inputSource);if(yt===-1)return;let Et=E[yt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||a),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let Q=0;Q<E.length;Q++){let yt=b[Q];yt!==null&&(b[Q]=null,E[Q].disconnect(yt))}V=null,$=null,m.reset();for(let Q in _)delete _[Q];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),w.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,pt=null;w.depth&&(pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?Jn:Yn,Lt=w.stencil?os:Un);let Gt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new _n(u.textureWidth,u.textureHeight,{format:On,type:hn,depthTexture:new fi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new _n(f.framebufferWidth,f.framebufferHeight,{format:On,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Q){for(let yt=0;yt<Q.removed.length;yt++){let Et=Q.removed[yt],Lt=b.indexOf(Et);Lt>=0&&(b[Lt]=null,E[Lt].disconnect(Et))}for(let yt=0;yt<Q.added.length;yt++){let Et=Q.added[yt],Lt=b.indexOf(Et);if(Lt===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=b.length){b.push(Et),Lt=Gt;break}else if(b[Gt]===null){b[Gt]=Et,Lt=Gt;break}if(Lt===-1)break}let pt=E[Lt];pt&&pt.connect(Et)}}function Z(Q,yt){yt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(yt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let yt=Q.near,Et=Q.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),L.near=F.near=C.near=yt,L.far=F.far=C.far=Et,(V!==L.near||$!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,$=L.far),L.layers.mask=Q.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Lt=Q.parent,pt=L.cameras;Z(L,Lt);for(let Gt=0;Gt<pt.length;Gt++)Z(pt[Gt],Lt);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),st(Q,L,Lt)};function st(Q,yt,Et){Et===null?Q.matrix.copy(yt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(yt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(yt.projectionMatrix),Q.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ns*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return _[Q]};let xt=null;function wt(Q,yt){if(h=yt.getViewerPose(c||a),g=yt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Lt=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Nt=0;Nt<Et.length;Nt++){let Qt=Et[Nt],fe=null;if(f!==null)fe=f.getViewport(Qt);else{let _e=d.getViewSubImage(u,Qt);fe=_e.viewport,Nt===0&&(t.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(S))}let qt=k[Nt];qt===void 0&&(qt=new tn,qt.layers.enable(Nt),qt.viewport=new ve,k[Nt]=qt),qt.matrix.fromArray(Qt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Qt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(fe.x,fe.y,fe.width,fe.height),Nt===0&&(L.matrix.copy(qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(qt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Nt=d.getDepthInformation(Et[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Et.length;Nt++){let Qt=Et[Nt].camera;if(Qt){let fe=_[Qt];fe||(fe=new Lr,_[Qt]=fe);let qt=d.getCameraImage(Qt);fe.sourceTexture=qt}}}}for(let Et=0;Et<E.length;Et++){let Lt=b[Et],pt=E[Et];Lt!==null&&pt!==void 0&&pt.update(Lt,yt,c||a)}xt&&xt(Q,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let zt=new J1;zt.setAnimationLoop(wt),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}},z3=new se,od=new Vt;od.set(-1,0,0,0,1,0,0,0,1);function G3(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,nh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,w,A,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),v(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,w,A):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===an&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===an&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let w=t.get(_),A=w.envMap,S=w.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(z3.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(od),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,w,A){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*w,m.scale.value=A*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,w){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===an&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){let w=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V3(i,t,e,n){let s={},r={};function a(w,A){let S=A.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,A){let S=s[w.id];S===void 0&&(g(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(w,E);let b=t.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let A=i.createBuffer(),S=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],S=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,p=S.length;b<p;b++){let M=S[b];if(Array.isArray(M))for(let N=0,C=M.length;N<C;N++)h(M[N],b,N,E);else h(M,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,A,S,E){if(u(w,A,S,E)===!0){let b=w.__offset,p=w.value;if(Array.isArray(p)){let M=0;for(let N=0;N<p.length;N++){let C=p[N],F=v(C,!0);d(C,w.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function d(w,A,S){typeof w=="number"||typeof w=="boolean"?A[S]=w:w.isMatrix3?(A[S]=w.elements[0],A[S+1]=w.elements[1],A[S+2]=w.elements[2],A[S+3]=0,A[S+4]=w.elements[3],A[S+5]=w.elements[4],A[S+6]=w.elements[5],A[S+7]=0,A[S+8]=w.elements[6],A[S+9]=w.elements[7],A[S+10]=w.elements[8],A[S+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-S),S):w.toArray(A,S)}function u(w,A,S,E){let b=w.value,p=A+"_"+S;if(Array.isArray(b)){E[p]===void 0&&(E[p]=[]);let M=E[p],N=!1;for(let C=0;C<b.length;C++)f(b[C],M,C)===!0&&(N=!0);return N}return f(b,E,p)}function f(w,A,S){if(A[S]===void 0)return typeof w=="number"||typeof w=="boolean"?A[S]=w:ArrayBuffer.isView(w)?A[S]=w.slice():A[S]=w.clone(),!0;{let E=A[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function g(w){let A=w.uniforms,S=0,E=16;for(let p=0,M=A.length;p<M;p++){let N=Array.isArray(A[p])?A[p]:[A[p]];for(let C=0,F=N.length;C<F;C++){let k=N[C],L=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(A[p])||Array.isArray(k.value),$=S;for(let X=0,it=L.length;X<it;X++){let Z=L[X],st=v(Z,V),xt=S%E,wt=xt%st.boundary,zt=xt+wt;S+=wt,zt!==0&&E-zt<st.storage&&(S+=E-zt),X===0&&($=S),S+=st.storage}let nt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new nt((S-$)/Float32Array.BYTES_PER_ELEMENT),k.__offset=$}}let b=S%E;return b>0&&(S+=E-b),w.__size=S,w.__cache={},this}function v(w,A){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(w){let A=w.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var H3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function W3(){return jn===null&&(jn=new Ar(H3,16,16,ki,Fn),jn.name="DFG_LUT",jn.minFilter=en,jn.magFilter=en,jn.wrapS=Wn,jn.wrapT=Wn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var El=class{constructor(t={}){let{canvas:e=g1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([Wo,Ho,Vo]),_=new Set([hn,Un,Ws,os,ko,zo]),w=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,p=[],M=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,k=null,L=null,V=null,$=null;this._outputColorSpace=Qe;let nt=0,X=0,it=null,Z=-1,st=null,xt=new ve,wt=new ve,zt=null,Q=new Ht(0),yt=0,Et=e.width,Lt=e.height,pt=1,Gt=null,Pe=null,Nt=new ve(0,0,Et,Lt),Qt=new ve(0,0,Et,Lt),fe=!1,qt=new Ci,_e=new lo,Me=!1,Xe=!1,xe=new se,fn=new P,Se=new ve,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function cn(){return it===null?pt:1}let D=n;function qe(y,I){return e.getContext(y,I)}let ue,ce,ft,Ae,Ut,Bt,T,x,z,at,tt,lt,dt,J,j,ct,Tt,R,q,rt,ot,ht,_t;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",K,!1),D===null){let I="webgl2";if(D=qe(I,y),D===null)throw qe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}U()}catch(y){throw e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Ot("WebGLRenderer: "+y.message),y}function U(){ue=new em(D),ue.init(),ot=new O3(D,ue),ce=new W2(D,ue,t,ot),ft=new U3(D,ue),ce.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),L=D.createFramebuffer(),V=D.createFramebuffer(),$=D.createFramebuffer(),Ae=new sm(D),Ut=new M3,Bt=new F3(D,ue,ft,Ut,ce,ot,Ae),T=new tm(C),x=new i0(D),ht=new V2(D,x),z=new nm(D,x,Ae,ht),at=new am(D,z,x,ht,Ae),R=new rm(D,ce,Bt),j=new X2(Ut),tt=new v3(C,T,ue,ce,ht,j),lt=new G3(C,Ut),dt=new b3,J=new C3(ue),Tt=new G2(C,T,ft,at,g,l),ct=new N3(C,at,ce),_t=new V3(D,Ae,ce,ft),q=new H2(D,ue,Ae),rt=new im(D,ue,Ae),Ae.programs=tt.programs,C.capabilities=ce,C.extensions=ue,C.properties=Ut,C.renderLists=dt,C.shadowMap=ct,C.state=ft,C.info=Ae}v!==hn&&(N=new lm(v,e.width,e.height,o,s,r));let O=new Mh(C,D);this.xr=O,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(Et,Lt,!1))},this.getSize=function(y){return y.set(Et,Lt)},this.setSize=function(y,I,Y=!0){if(O.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=y,Lt=I,e.width=Math.floor(y*pt),e.height=Math.floor(I*pt),Y===!0&&(e.style.width=y+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Et*pt,Lt*pt).floor()},this.setDrawingBufferSize=function(y,I,Y){Et=y,Lt=I,pt=Y,e.width=Math.floor(y*Y),e.height=Math.floor(I*Y),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===hn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xt)},this.getViewport=function(y){return y.copy(Nt)},this.setViewport=function(y,I,Y,G){y.isVector4?Nt.set(y.x,y.y,y.z,y.w):Nt.set(y,I,Y,G),ft.viewport(xt.copy(Nt).multiplyScalar(cn()).round())},this.getScissor=function(y){return y.copy(Qt)},this.setScissor=function(y,I,Y,G){y.isVector4?Qt.set(y.x,y.y,y.z,y.w):Qt.set(y,I,Y,G),ft.scissor(wt.copy(Qt).multiplyScalar(cn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(y){ft.setScissorTest(fe=y)},this.setOpaqueSort=function(y){Gt=y},this.setTransparentSort=function(y){Pe=y},this.getClearColor=function(y){return y.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,Y=!0){let G=0;if(y){let H=!1;if(it!==null){let mt=it.texture.format;H=m.has(mt)}if(H){let mt=it.texture.type,Rt=_.has(mt),gt=Tt.getClearColor(),Mt=Tt.getClearAlpha(),It=gt.r,kt=gt.g,Jt=gt.b;Rt?(w[0]=It,w[1]=kt,w[2]=Jt,w[3]=Mt,D.clearBufferuiv(D.COLOR,0,w)):(A[0]=It,A[1]=kt,A[2]=Jt,A[3]=Mt,D.clearBufferiv(D.COLOR,0,A))}else G|=D.COLOR_BUFFER_BIT}I&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",K,!1),N!==null&&N.dispose(),Tt.dispose(),dt.dispose(),J.dispose(),Bt.dispose(),Ut.dispose(),T.dispose(),at.dispose(),z.dispose(),ht.dispose(),_t.dispose(),tt.dispose(),O.dispose(),O.removeEventListener("sessionstart",pe),O.removeEventListener("sessionend",me),de.stop()};function et(y){y.preventDefault(),jc("WebGLRenderer: Context Lost."),F=!0}function W(){jc("WebGLRenderer: Context Restored."),F=!1;let y=Ae.autoReset,I=ct.enabled,Y=ct.autoUpdate,G=ct.needsUpdate,H=ct.type;U(),Ae.autoReset=y,ct.enabled=I,ct.autoUpdate=Y,ct.needsUpdate=G,ct.type=H}function K(y){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ut(y){let I=y.target;I.removeEventListener("dispose",ut),Ft(I)}function Ft(y){te(y),Ut.remove(y)}function te(y){let I=Ut.get(y).programs;I!==void 0&&(I.forEach(function(Y){tt.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,Y,G,H,mt){I===null&&(I=Ve);let Rt=H.isMesh&&H.matrixWorld.determinantAffine()<0,gt=Cd(y,I,Y,G,H);ft.setMaterial(G,Rt);let Mt=Y.index,It=1;if(G.wireframe===!0){if(Mt=z.getWireframeAttribute(Y),Mt===void 0)return;It=2}let kt=Y.drawRange,Jt=Y.attributes.position,Pt=kt.start*It,Kt=(kt.start+kt.count)*It;mt!==null&&(Pt=Math.max(Pt,mt.start*It),Kt=Math.min(Kt,(mt.start+mt.count)*It)),Mt!==null?(Pt=Math.max(Pt,0),Kt=Math.min(Kt,Mt.count)):Jt!=null&&(Pt=Math.max(Pt,0),Kt=Math.min(Kt,Jt.count));let Ie=Kt-Pt;if(Ie<0||Ie===1/0)return;ht.setup(H,G,gt,Y,Mt);let ye,ge=q;if(Mt!==null&&(ye=x.get(Mt),ge=rt,ge.setIndex(ye)),H.isMesh)G.wireframe===!0?(ft.setLineWidth(G.wireframeLinewidth*cn()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(H.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),ft.setLineWidth(Ye*cn()),H.isLineSegments?ge.setMode(D.LINES):H.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else H.isPoints?ge.setMode(D.POINTS):H.isSprite&&ge.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))ge.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ye=H._multiDrawStarts,Ct=H._multiDrawCounts,je=H._multiDrawCount,oe=Mt?x.get(Mt).bytesPerElement:1,Xi=Ut.get(G).currentProgram.getUniforms();for(let $e=0;$e<je;$e++)Xi.setValue(D,"_gl_DrawID",$e),ge.render(Ye[$e]/oe,Ct[$e])}else if(H.isInstancedMesh)ge.renderInstances(Pt,Ie,H.count);else if(Y.isInstancedBufferGeometry){let Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,Ye);ge.renderInstances(Pt,Ie,Ct)}else ge.render(Pt,Ie)};function ie(y,I,Y,G){k!==null&&y.isNodeMaterial&&k.setObject(G,y),Me===!0&&j.setState(y,Y,!1),y.transparent===!0&&y.side===Zn&&y.forceSinglePass===!1?(y.side=an,y.needsUpdate=!0,ir(y,I,G),y.side=Oi,y.needsUpdate=!0,ir(y,I,G),y.side=Zn):ir(y,I,G)}this.compile=function(y,I,Y=null){Y===null&&(Y=y),k!==null&&k.renderStart(y,I,Y),b=J.get(Y),b.init(I),M.push(b),Y.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),y!==Y&&y.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Xe=this.localClippingEnabled,Me=j.init(this.clippingPlanes,Xe),Me===!0&&j.setGlobalState(this.clippingPlanes,I),k!==null&&ct.render(b.state.shadowsArray,Y,I);let G=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let gt=mt[Rt];ie(gt,Y,I,H),G.add(gt)}else ie(mt,Y,I,H),G.add(mt)}),b=M.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(y,I,Y=null){let G=this.compile(y,I,Y);return new Promise(H=>{function mt(){if(G.forEach(function(Rt){let Mt=Ut.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&G.delete(Rt)}),G.size===0){H(y);return}setTimeout(mt,10)}ue.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ee=null;function ae(y){ee&&ee(y)}function pe(){de.stop()}function me(){de.start()}let de=new J1;de.setAnimationLoop(ae),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(y){ee=y,O.setAnimationLoop(y),y===null?de.stop():de.start()},O.addEventListener("sessionstart",pe),O.addEventListener("sessionend",me),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(y,I);let Y=O.enabled===!0&&O.isPresenting===!0,G=N!==null&&(it===null||Y)&&N.begin(C,it);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(O.cameraAutoUpdate===!0&&O.updateCamera(I),I=O.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,it),b=J.get(y,M.length),b.init(I),b.state.textureUnits=Bt.getTextureUnits(),M.push(b),xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?_e.setFromArrayCamera(I):qt.setFromProjectionMatrix(xe,Tn,I.reversedDepth),Xe=this.localClippingEnabled,Me=j.init(this.clippingPlanes,Xe),E=dt.get(y,p.length),E.init(),p.push(E),this.info.render.frame++,O.enabled===!0&&O.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&Fe(Rt,I,-1/0,C.sortObjects)}Fe(y,I,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Gt,Pe),Ne=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ne&&Tt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Me===!0&&j.beginShadows();let H=b.state.shadowsArray;if(ct.render(H,y,I),Me===!0&&j.endShadows(),(G&&N.hasRenderPass())===!1){let Rt=E.opaque,gt=E.transmissive;if(b.setupLights(),I.isArrayCamera){let Mt=I.cameras;if(gt.length>0)for(let It=0,kt=Mt.length;It<kt;It++){let Jt=Mt[It];zn(Rt,gt,y,Jt)}Ne&&Tt.render(y);for(let It=0,kt=Mt.length;It<kt;It++){let Jt=Mt[It];kn(E,y,Jt,Jt.viewport)}}else gt.length>0&&zn(Rt,gt,y,I),Ne&&Tt.render(y),kn(E,y,I)}it!==null&&X===0&&(Bt.updateMultisampleRenderTarget(it),Bt.updateRenderTargetMipmap(it)),G&&N.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),ht.resetDefaultState(),Z=-1,st=null,M.pop(),M.length>0?(b=M[M.length-1],Bt.setTextureUnits(b.state.textureUnits),Me===!0&&j.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,k!==null&&k.renderEnd()};function Fe(y,I,Y,G){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let Rt=I.isArrayCamera?_e:qt;if(!y.frustumCulled||y.intersectsFrustum(Rt)){G&&Se.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);let gt=at.update(y),Mt=y.material;Mt.visible&&E.push(y,gt,Mt,Y,Se.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Rt=I.isArrayCamera?_e:qt;if(!y.frustumCulled||y.intersectsFrustum(Rt)){let gt=at.update(y),Mt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Se.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Se.copy(gt.boundingSphere.center)),Se.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(Mt)){let It=gt.groups;for(let kt=0,Jt=It.length;kt<Jt;kt++){let Pt=It[kt],Kt=Mt[Pt.materialIndex];Kt&&Kt.visible&&E.push(y,gt,Kt,Y,Se.z,Pt,I)}}else Mt.visible&&E.push(y,gt,Mt,Y,Se.z,null,I)}}}let mt=y.children;for(let Rt=0,gt=mt.length;Rt<gt;Rt++)Fe(mt[Rt],I,Y,G)}function kn(y,I,Y,G){let{opaque:H,transmissive:mt,transparent:Rt}=y;b.setupLightsView(Y),Me===!0&&j.setGlobalState(C.clippingPlanes,Y),G&&ft.viewport(xt.copy(G)),H.length>0&&Wi(H,I,Y),mt.length>0&&Wi(mt,I,Y),Rt.length>0&&Wi(Rt,I,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function zn(y,I,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Pt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new _n(1,1,{generateMipmaps:!0,type:Pt?Fn:hn,minFilter:as,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let mt=b.state.transmissionRenderTarget[G.id],Rt=G.viewport||xt;mt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(Q),yt=C.getClearAlpha(),yt<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&Tt.render(Y);let kt=C.toneMapping;C.toneMapping=Kn;let Jt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Me===!0&&j.setGlobalState(C.clippingPlanes,G),Wi(y,Y,G),Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Kt=0,Ie=I.length;Kt<Ie;Kt++){let ye=I[Kt],{object:ge,geometry:Ye,material:Ct,group:je}=ye;if(Ct.side===Zn&&ge.layers.test(G.layers)){let oe=Ct.side;Ct.side=an,Ct.needsUpdate=!0,ni(ge,Y,G,Ye,Ct,je),Ct.side=oe,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,Mt,It),C.setClearColor(Q,yt),Jt!==void 0&&(G.viewport=Jt),C.toneMapping=kt}function Wi(y,I,Y){let G=I.isScene===!0?I.overrideMaterial:null;for(let H=0,mt=y.length;H<mt;H++){let Rt=y[H],{object:gt,geometry:Mt,group:It}=Rt,kt=Rt.material;kt.allowOverride===!0&&G!==null&&(kt=G),gt.layers.test(Y.layers)&&ni(gt,I,Y,Mt,kt,It)}}function ni(y,I,Y,G,H,mt){k!==null&&H.isNodeMaterial&&k.setObject(y,H),y.onBeforeRender(C,I,Y,G,H,mt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(C,I,Y,G,y,mt),H.transparent===!0&&H.side===Zn&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,C.renderBufferDirect(Y,I,G,H,y,mt),H.side=Oi,H.needsUpdate=!0,C.renderBufferDirect(Y,I,G,H,y,mt),H.side=Zn):C.renderBufferDirect(Y,I,G,H,y,mt),y.onAfterRender(C,I,Y,G,H,mt)}function nr(y){let I=0;for(let Y of y)Y.texture!==null&&I++;return I}function ir(y,I,Y){I.isScene!==!0&&(I=Ve);let G=Ut.get(y),H=b.state.lights,mt=b.state.shadowsArray,Rt=H.state.version,gt=tt.getParameters(y,H.state,mt,I,Y,b.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(gt),It=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let kt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=T.get(y.envMap||G.environment,kt),G.envMapRotation=G.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",ut),It=new Map,G.programs=It,G.programVariants=new Map);let Jt=It.get(Mt);if(Jt!==void 0){if(G.currentProgram===Jt&&G.lightsStateVersion===Rt)return Yh(y,gt),Jt}else gt.uniforms=tt.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,Y,gt),y.onBeforeCompile(gt,C),Jt=tt.acquireProgram(gt,Mt),It.set(Mt,Jt),G.uniforms=gt.uniforms;let Pt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=j.uniform),Yh(y,gt),G.needsLights=Id(y),G.lightsStateVersion=Rt,G.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.sunLights.value=H.state.sun,Pt.sunLightShadows.value=H.state.sunShadow,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.sunShadowMatrix.value=H.state.sunShadowMatrix,Pt.sunShadowCascade.value=H.state.sunShadowCascade,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=nr(b.state.lightProbeGridArray),G.currentProgram=Jt,G.uniformsList=null,Jt}function Rd(y,I,Y,G,H){let mt=Ut.get(y),Rt=mt.currentProgram.id+","+G+","+H,gt=mt.programVariants.get(Rt);return gt===void 0?(gt=ir(y,I,Y),mt.programVariants.set(Rt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=H),gt}function qh(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Yh(y,I){let Y=Ut.get(y);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function Cd(y,I,Y,G,H){I.isScene!==!0&&(I=Ve),Bt.resetTextureUnits();let mt=I.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,gt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:jt.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=T.get(G.envMap||Rt,Mt),kt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,Ie=!!Y.morphAttributes.color,ye=Kn;G.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ye=C.toneMapping);let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ye=ge!==void 0?ge.length:0,Ct=Ut.get(G),je=b.state.lights;if(Me===!0&&(Xe===!0||y!==st)){let be=y===st&&G.id===Z;j.setState(G,y,be)}let oe=!1,Xi=!1;G.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==je.state.version||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==It||G.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==Jt||Ct.morphTargets!==Pt||Ct.morphNormals!==Kt||Ct.morphColors!==Ie||Ct.morphTargetsCount!==Ye||Ct.numLightProbeGrids!==nr(b.state.lightProbeGridArray)?oe=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==ye)&&(Xi=!0):(oe=!0,Ct.__version=G.version);let $e=Ct.currentProgram;(oe===!0||Xi===!0)&&($e=Xi===!0?Rd(G,I,H,gt,ye):ir(G,I,H),k&&G.isNodeMaterial&&k.onUpdateProgram(G,$e,Ct));let ga=!1,bi=!1,qi=!1,ne=$e.getUniforms(),He=Ct.uniforms;if(ft.useProgram($e.program)&&(ga=!0,bi=!0,qi=!0),G.id!==Z&&(Z=G.id,bi=!0),ga||st!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ne.setValue(D,"projectionMatrix",y.projectionMatrix),ne.setValue(D,"viewMatrix",y.matrixWorldInverse);let Be=ne.map.cameraPosition;Be!==void 0&&Be.setValue(D,fn.setFromMatrixPosition(y.matrixWorld)),ce.logarithmicDepthBuffer&&ne.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ne.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),st!==y&&(st=y,bi=!0,qi=!0)}if(Ct.needsLights&&(je.state.sunShadowMap.length>0&&ne.setValue(D,"sunShadowMap",je.state.sunShadowMap,Bt),je.state.directionalShadowMap.length>0&&ne.setValue(D,"directionalShadowMap",je.state.directionalShadowMap,Bt),je.state.spotShadowMap.length>0&&ne.setValue(D,"spotShadowMap",je.state.spotShadowMap,Bt),je.state.pointShadowMap.length>0&&ne.setValue(D,"pointShadowMap",je.state.pointShadowMap,Bt)),H.isSkinnedMesh){ne.setOptional(D,H,"bindMatrix"),ne.setOptional(D,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ne.setValue(D,"boneTexture",be.boneTexture,Bt))}H.isBatchedMesh&&(ne.setOptional(D,H,"batchingTexture"),ne.setValue(D,"batchingTexture",H._matricesTexture,Bt),ne.setOptional(D,H,"batchingIdTexture"),ne.setValue(D,"batchingIdTexture",H._indirectTexture,Bt),ne.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&ne.setValue(D,"batchingColorTexture",H._colorsTexture,Bt));let Rn=Y.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&R.update(H,Y,$e),(bi||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,ne.setValue(D,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(He.envMapIntensity.value=I.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=W3()),bi){if(ne.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&Pd(He,qi),mt&&G.fog===!0&&lt.refreshFogUniforms(He,mt),lt.refreshMaterialUniforms(He,G,pt,Lt,b.state.transmissionRenderTarget[y.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let be=S,Be=0;for(let Gn of b.state.lightProbeGridArray)Gn.texture!==null&&(be.textures[Be]=Gn.texture,be.min[Be]=Gn.boundingBox.min,be.max[Be]=Gn.boundingBox.max,be.resolution[Be]=Gn.resolution,be.intensity[Be]=Gn.intensity,Be++);for(let Gn in be)be[Gn].length=Be;He.probesSH.value=be.textures,He.probesMin.value=be.min,He.probesMax.value=be.max,He.probesResolution.value=be.resolution,He.probesIntensity.value=be.intensity}qs.upload(D,qh(Ct),He,Bt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qs.upload(D,qh(Ct),He,Bt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ne.setValue(D,"center",H.center),ne.setValue(D,"modelViewMatrix",H.modelViewMatrix),ne.setValue(D,"normalMatrix",H.normalMatrix),ne.setValue(D,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let be=G.uniformsGroups;for(let Be=0,Gn=be.length;Be<Gn;Be++){let Zh=be[Be];_t.update(Zh,$e),_t.bind(Zh,$e)}}return $e}function Pd(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Id(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(y,I,Y){let G=Ut.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=I,Ut.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let Y=Ut.get(y);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,Y=0){it=y,nt=I,X=Y;let G=null,H=!1,mt=!1;if(y){let gt=Ut.get(y);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(D.FRAMEBUFFER,gt.__webglFramebuffer),xt.copy(y.viewport),wt.copy(y.scissor),zt=y.scissorTest,ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(zt),Z=-1;return}else if(gt.__webglFramebuffer===void 0)Bt.setupRenderTarget(y);else if(gt.__hasExternalTextures)Bt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let kt=y.depthTexture;if(gt.__boundDepthTexture!==kt){if(kt!==null&&Ut.has(kt)&&(y.width!==kt.image.width||y.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(y)}}let Mt=y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let It=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[I])?G=It[I][Y]:G=It[I],H=!0):y.samples>0&&Bt.useMultisampledRTT(y)===!1?G=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[Y]:G=It,xt.copy(y.viewport),wt.copy(y.scissor),zt=y.scissorTest}else xt.copy(Nt).multiplyScalar(pt).round(),wt.copy(Qt).multiplyScalar(pt).round(),zt=fe;if(Y!==0&&(G=L),ft.bindFramebuffer(D.FRAMEBUFFER,G)&&ft.drawBuffers(y,G),ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(zt),H){let gt=Ut.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,Y)}else if(mt){let gt=I;for(let Mt=0;Mt<y.textures.length;Mt++){let It=Ut.get(y.textures[Mt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Mt,It.__webglTexture,Y,gt)}}else if(y!==null&&Y!==0){let gt=Ut.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,Y)}Z=-1};function $h(y){let I=Ut.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ce.textureFormatReadable(y.format),I.__typeReadable=ce.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,Y,G,H,mt,Rt,gt=0){if(!(y&&y.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=ft.getBoundFramebuffer(D.READ_FRAMEBUFFER);ft.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);try{let kt=y.textures[gt],Jt=kt.format,Pt=kt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt);let Kt=$h(kt);if(Kt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-G&&Y>=0&&Y<=y.height-H&&D.readPixels(I,Y,G,H,ot.convert(Jt),ot.convert(Pt),mt)}finally{ft.bindFramebuffer(D.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,I,Y,G,H,mt,Rt,gt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(I>=0&&I<=y.width-G&&Y>=0&&Y<=y.height-H){let It=ft.getBoundFramebuffer(D.READ_FRAMEBUFFER);ft.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);let kt=y.textures[gt],Jt=kt.format,Pt=kt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt);let Kt=$h(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(I,Y,G,H,ot.convert(Jt),ot.convert(Pt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(D.READ_FRAMEBUFFER,It);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await x1(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ie),D.deleteSync(ye),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,Y=0){let G=Math.pow(2,-Y),H=Math.floor(y.image.width*G),mt=Math.floor(y.image.height*G),Rt=I!==null?I.x:0,gt=I!==null?I.y:0;Bt.setTexture2D(y,0),ft.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Rt,gt,H,mt),ft.unbindTexture()},this.copyTextureToTexture=function(y,I,Y=null,G=null,H=0,mt=0){let Rt,gt,Mt,It,kt,Jt,Pt,Kt,Ie,ye=y.isCompressedTexture?y.mipmaps[mt]:y.image;if(Y!==null)Rt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,kt=Y.min.y,Jt=Y.isBox3?Y.min.z:0;else{let ne=Math.pow(2,-H);Rt=Math.floor(y.width*ne),gt=Math.floor(y.height*ne),y.isDataArrayTexture?Mt=ye.depth:y.isData3DTexture?Mt=Math.floor(ye.depth*ne):Mt=1,It=0,kt=0,Jt=0}G!==null?(Pt=G.x,Kt=G.y,Ie=G.z):(Pt=0,Kt=0,Ie=0);let ge=ot.convert(I.format),Ye=ot.convert(I.type),Ct;I.isData3DTexture?(Bt.setTexture3D(I,0),Ct=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Bt.setTexture2DArray(I,0),Ct=D.TEXTURE_2D_ARRAY):(Bt.setTexture2D(I,0),Ct=D.TEXTURE_2D),ft.activeTexture(D.TEXTURE0),ft.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),ft.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ft.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let je=ft.getParameter(D.UNPACK_ROW_LENGTH),oe=ft.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=ft.getParameter(D.UNPACK_SKIP_PIXELS),$e=ft.getParameter(D.UNPACK_SKIP_ROWS),ga=ft.getParameter(D.UNPACK_SKIP_IMAGES);ft.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),ft.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),ft.pixelStorei(D.UNPACK_SKIP_PIXELS,It),ft.pixelStorei(D.UNPACK_SKIP_ROWS,kt),ft.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt);let bi=y.isDataArrayTexture||y.isData3DTexture,qi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let ne=Ut.get(y),He=Ut.get(I),Rn=Ut.get(ne.__renderTarget),be=Ut.get(He.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<Mt;Be++)bi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,H,Jt+Be),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,mt,Ie+Be)),D.blitFramebuffer(It,kt,It+Rt,kt+gt,Pt,Kt,Pt+Rt,Kt+gt,D.DEPTH_BUFFER_BIT,D.NEAREST);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ut.has(y)){let ne=Ut.get(y),He=Ut.get(I);ft.bindFramebuffer(D.READ_FRAMEBUFFER,V),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let Rn=0;Rn<Mt;Rn++)bi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ne.__webglTexture,H,Jt+Rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ne.__webglTexture,H),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,mt,Ie+Rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,mt),H!==0?D.blitFramebuffer(It,kt,It+Rt,kt+gt,Pt,Kt,Pt+Rt,Kt+gt,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(Ct,mt,Pt,Kt,Ie+Rn,It,kt,Rt,gt):D.copyTexSubImage2D(Ct,mt,Pt,Kt,It,kt,Rt,gt);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ct,mt,Pt,Kt,Ie,Rt,gt,Mt,ge,Ye,ye.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,mt,Pt,Kt,Ie,ye.width,ye.height,Mt,ge,ye.data):D.texSubImage3D(Ct,mt,Pt,Kt,Ie,Rt,gt,Mt,ge,Ye,ye):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,mt,Pt,Kt,Rt,gt,ge,Ye,ye.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,mt,Pt,Kt,ye.width,ye.height,ge,ye.data):D.texSubImage2D(D.TEXTURE_2D,mt,Pt,Kt,Rt,gt,ge,Ye,ye);ft.pixelStorei(D.UNPACK_ROW_LENGTH,je),ft.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe),ft.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),ft.pixelStorei(D.UNPACK_SKIP_ROWS,$e),ft.pixelStorei(D.UNPACK_SKIP_IMAGES,ga),mt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&Bt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Bt.setTextureCube(y,0):y.isData3DTexture?Bt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Bt.setTexture2DArray(y,0):Bt.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){nt=0,X=0,it=null,ft.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Pl={frame:[-30.5,-27.5,24.5,17.5],pieces:[{id:"kirim",tr:"K\u0131r\u0131m Hanl\u0131\u011F\u0131",en:"Crimean Khanate",note:{tr:"Osmanl\u0131\u2019ya ba\u011Fl\u0131 hanl\u0131k. 1774\u2019te K\xFC\xE7\xFCk Kaynarca ile ba\u011F\u0131 koptu, 1783\u2019te Rusya ilhak etti.",en:"A khanate under Ottoman suzerainty. The tie was cut at K\xFC\xE7\xFCk Kaynarca in 1774; Russia annexed it in 1783."},spans:[[1768,1774,[[1768,"A"]]]],area:6.55,c:[4.1,11.08],polys:[[[2165,11674,2191,11718,2391,11713,2584,11670,2704,11814,2616,11784,2496,11819,2415,11767,2318,11840,2270,11942,2427,11974,2457,12034,2562,12033,2704,12126,2842,12075,3008,12125,2906,12135,3061,12214,3090,12305,2976,12391,3014,12479,3136,12539,3114,12615,5989,12805,6015,12714,5956,12677,6084,12552,6170,12518,6100,12403,6125,12346,5963,12162,5876,12217,5636,12117,5575,12e3,5518,12057,5283,12028,4909,11684,4762,11407,4641,11339,4670,11416,4787,11470,4883,11646,4830,11755,4651,11537,4553,11535,4488,11443,4556,11169,4708,10894,4957,10579,5080,10506,5244,10554,5327,10709,5496,10615,5577,10725,5928,10715,5979,10634,5873,10621,5819,10397,5852,10308,5689,10228,5546,10263,5508,10204,5394,10189,5216,10312,5088,10288,5021,10107,4945,10129,4857,10049,4807,9927,4745,9969,4550,9940,4329,9826,4227,9613,3948,9419,3758,9427,3639,9530,3477,9597,3626,9666,3580,9696,3573,9846,3647,9987,3591,10190,3468,10285,3349,10248,3056,10454,2922,10457,2872,10409,2754,10427,2758,10558,3069,10797,3402,10961,3482,11029,3706,11124,3602,11174,3566,11356,3497,11243,3319,11333,3259,11322,3269,11429,3188,11327,2930,11315,2712,11241,2523,11292,2525,11377,2406,11384,2225,11495,2357,11581,2313,11641]]]},{id:"kuban",tr:"Kuban bozk\u0131r\u0131",en:"Kuban steppe",note:{tr:"K\u0131r\u0131m Hanl\u0131\u011F\u0131\u2019n\u0131n Kafkas yakas\u0131ndaki bozk\u0131r\u0131. 1774\u2019te hanl\u0131kla birlikte Osmanl\u0131\u2019dan ayr\u0131ld\u0131.",en:"The khanate\u2019s steppe on the Caucasus side. Left the Ottomans with it in 1774."},spans:[[1768,1774,[[1768,"A"]]]],area:3.95,c:[8.28,11.48],polys:[[[9375,10973,8842,10817,8170,10514,6458,10576,6387,10641,6717,10688,6841,10666,6781,10942,6708,10789,6699,11045,6860,11162,6892,11385,6935,11489,7025,11520,7029,11352,7076,11593,7136,11622,7301,11519,7389,11527,7376,11617,7165,11711,7010,11873,6896,11844,6772,11960,6680,12174,6774,12123,6914,12144,7079,12276,7118,12217,7320,12213,7295,12281,7169,12284,7217,12434,7367,12451,7386,12407,7533,12408,7527,12188,7725,12198,7817,12311,7811,12397,7953,12454,8064,12434,8403,12460,8491,12423,8445,12313,8463,12218,8584,12214,8656,12086,8624,12032,8717,11956,9013,11994,9042,11944,9161,11962,9232,11865,9351,11800,9414,11609,9482,11603,9516,11470,9440,11387,9214,11364,9216,11189]],[[6351,10577,6236,10579,6107,10580,6140,10666,6027,10683,6121,10749,6371,10651]]]},{id:"cerkez",tr:"\xC7erkes k\u0131y\u0131s\u0131",en:"Circassian coast",note:{tr:"Anapa \xE7evresinde Osmanl\u0131 kaleleri vard\u0131; i\xE7erideki \xC7erkesler b\xFCy\xFCk \xF6l\xE7\xFCde kendi ba\u015F\u0131nayd\u0131. 1829 Edirne Antla\u015Fmas\u0131 ile Rusya\u2019ya b\u0131rak\u0131ld\u0131.",en:"There were Ottoman forts around Anapa; the Circassians inland largely ran themselves. Ceded to Russia at Edirne in 1829."},spans:[[1768,1829,[[1768,"A"]]]],area:4.34,c:[8.66,9.79],polys:[[[8865,8734,8756,8841,8626,8906,8390,9107,8271,9234,8085,9355,7959,9481,7632,9652,7293,9700,7178,9860,6982,9940,6709,9947,6630,10006,6531,10211,6449,10273,6161,10380,6053,10365,5959,10470,6047,10475,6236,10579,6351,10577,6458,10576,8170,10514,8842,10817,9375,10973,9410,10856,9670,10882,9675,10781,9793,10646,9928,10658,9949,10566,9888,10377,9801,10303,9941,10170,10083,10092,9999,9978,10101,9887,10063,9710,9939,9550,9797,9619,9486,9655,9449,9606,9544,9478,9416,9395,9392,9272,9409,8951,9243,8914,9036,8964,8903,8902]]]},{id:"yedisan",tr:"Yedisan (\xD6zi)",en:"Yedisan (Ochakiv)",note:{tr:"\xD6zi Kalesi\u2019nin b\xF6lgesi. 1792 Ya\u015F Antla\u015Fmas\u0131 ile Rusya\u2019ya ge\xE7ti.",en:"The land of the fortress of Ochakiv. Passed to Russia at Jassy in 1792."},spans:[[1768,1792,[[1768,"D"]]]],area:3.23,c:[1.73,12.19],polys:[[[126,13209,980,13215,1047,13097,1069,12938,1266,12888,3007,12943,3081,12927,3114,12615,3136,12539,3014,12479,2976,12391,3090,12305,3061,12214,2906,12135,3008,12125,2842,12075,2704,12126,2562,12033,2457,12034,2427,11974,2270,11942,2244,12028,2293,12173,2191,12003,2229,11875,2192,11836,2049,11859,1905,11831,2001,12035,1862,11836,1793,11794,1677,11822,1528,11788,1348,11690,1383,11613,1147,11195,965,11389,853,11545,829,11579,720,11726,710,12006,426,12154,453,12297,363,12337,418,12391,422,12573,323,12522,89,12803,179,13049]]]},{id:"bucak",tr:"Bucak",en:"Budjak",note:{tr:"1812 B\xFCkre\u015F Antla\u015Fmas\u0131 ile Rusya\u2019ya b\u0131rak\u0131ld\u0131.",en:"Ceded to Russia at Bucharest in 1812."},spans:[[1768,1812,[[1768,"D"]]]],area:1.25,c:[.39,11],polys:[[[853,11545,965,11389,1147,11195,885,10911,770,10940,726,10804,641,10829,674,10746,573,10680,500,10916,461,10618,473,10539,573,10527,593,10356,518,10238,510,10383,446,10436,252,10490,-26,10352,-144,10359,-228,10249,-525,10357,-614,10499,-626,10512,-570,10577,-406,10555,-362,10641,-410,10728,-330,10842,-198,10940,-188,11063,-33,11107,-41,11222,8,11332,-38,11375,-42,11609,125,11701,155,11501,247,11625,279,11567,351,11643,370,11577,487,11512,549,11629,638,11484]]]},{id:"besarabya",tr:"Besarabya",en:"Bessarabia",note:{tr:"Bo\u011Fdan Beyli\u011Fi\u2019nin do\u011Fu yar\u0131s\u0131. 1812 B\xFCkre\u015F Antla\u015Fmas\u0131 ile Rusya\u2019ya b\u0131rak\u0131ld\u0131.",en:"The eastern half of the principality of Moldavia. Ceded to Russia at Bucharest in 1812."},spans:[[1768,1812,[[1768,"A"]]]],area:3.3,c:[-.14,12.2],polys:[[[-1773,13629,-1725,13706,-1647,13664,-1610,13771,-1529,13725,-1466,13774,-1355,13733,-1109,13850,-926,13825,-798,13699,-702,13678,-686,13593,-596,13556,-478,13585,-381,13393,-359,13485,-150,13443,-127,13353,-14,13238,93,13293,126,13209,179,13049,89,12803,323,12522,422,12573,418,12391,363,12337,453,12297,426,12154,710,12006,720,11726,765,11662,829,11579,853,11545,638,11484,549,11629,487,11512,370,11577,351,11643,279,11567,247,11625,155,11501,125,11701,-42,11609,-38,11375,8,11332,-41,11222,-33,11107,-188,11063,-198,10940,-330,10842,-410,10728,-362,10641,-406,10555,-570,10577,-626,10512,-732,10659,-649,10701,-709,11110,-580,11582,-587,11841,-740,12253,-907,12379,-968,12533,-1080,12636,-1085,12739,-1299,13016,-1370,13304,-1493,13520,-1634,13624]]]},{id:"bukovina",tr:"Bukovina",en:"Bukovina",note:{tr:"Bo\u011Fdan\u2019\u0131n kuzeyi. 1775\u2019te Avusturya\u2019ya b\u0131rak\u0131ld\u0131.",en:"Northern Moldavia. Ceded to Austria in 1775."},spans:[[1768,1775,[[1768,"A"]]]],area:1.7,c:[-2.57,13.23],polys:[[[-2533,12323,-2600,12314,-2730,12416,-2859,12345,-2988,12391,-2976,12529,-3023,12707,-2952,12798,-3047,12925,-3001,12938,-3054,13119,-3011,13209,-3046,13376,-2994,13496,-2755,13751,-2637,13813,-2535,13801,-2539,14058,-2484,14115,-2368,14102,-2285,14008,-2174,14064,-2181,13987,-1981,13914,-1873,13940,-1815,13858,-1698,13890,-1767,13939,-1566,13938,-1520,13979,-1297,13962,-1306,14015,-1155,13995,-1109,13850,-1355,13733,-1466,13774,-1529,13725,-1610,13771,-1647,13664,-1725,13706,-1773,13629,-2009,13583,-2050,13430,-2168,13330,-2153,13249,-2056,13176,-1856,12904,-1837,12755,-1774,12626,-1876,12629,-1839,12553,-1958,12566,-2106,12525,-2288,12535,-2419,12473]]]},{id:"bogdan",tr:"Bo\u011Fdan",en:"Moldavia",note:{tr:"Kendi voyvodas\u0131 olan, vergi veren beylik. 1859\u2019da Eflak ile birle\u015Fti, 1878\u2019de ba\u011F\u0131ms\u0131z Romanya oldu.",en:"A tribute-paying principality with its own prince. United with Wallachia in 1859, independent as Romania in 1878."},spans:[[1768,1878,[[1768,"A"]]]],area:3.75,c:[-1.54,12.01],polys:[[[-626,10512,-614,10499,-760,10440,-924,10460,-1111,10553,-1235,10436,-1457,10530,-1515,10513,-1582,10606,-1651,10590,-1819,10709,-1897,10715,-2038,10916,-1949,11156,-2067,11334,-2125,11304,-2087,11490,-2190,11485,-2186,11552,-2279,11589,-2252,11681,-2292,11883,-2385,11849,-2429,11916,-2431,12099,-2391,12125,-2483,12300,-2533,12323,-2419,12473,-2288,12535,-2106,12525,-1958,12566,-1839,12553,-1876,12629,-1774,12626,-1837,12755,-1856,12904,-2056,13176,-2153,13249,-2168,13330,-2050,13430,-2009,13583,-1773,13629,-1634,13624,-1493,13520,-1370,13304,-1299,13016,-1085,12739,-1080,12636,-968,12533,-907,12379,-740,12253,-587,11841,-580,11582,-709,11110,-649,10701,-732,10659]]]},{id:"eflak",tr:"Eflak",en:"Wallachia",note:{tr:"Kendi voyvodas\u0131 olan, vergi veren beylik. 1859\u2019da Bo\u011Fdan ile birle\u015Fti, 1878\u2019de ba\u011F\u0131ms\u0131z Romanya oldu.",en:"A tribute-paying principality with its own prince. United with Moldavia in 1859, independent as Romania in 1878."},spans:[[1768,1878,[[1768,"A"]]]],area:7.45,c:[-2.92,9.72],polys:[[[-5034,9313,-5035,9399,-5156,9484,-5176,9625,-5061,9694,-4946,9701,-5201,9887,-5290,9839,-5411,9659,-5476,9657,-5523,9757,-5422,9756,-5356,9979,-5186,9925,-5066,10200,-5002,10272,-5059,10336,-4967,10434,-4797,10483,-4686,10437,-4241,10513,-4236,10617,-4068,10675,-3854,10651,-3652,10714,-3492,10705,-3299,10741,-3255,10698,-3049,10693,-2954,10616,-2891,10486,-2770,10564,-2637,10583,-2480,10527,-2388,10602,-2310,10569,-2265,10658,-2085,10713,-2038,10916,-1897,10715,-1819,10709,-1651,10590,-1582,10606,-1515,10513,-1457,10530,-1235,10436,-1111,10553,-924,10460,-760,10440,-795,10326,-683,10264,-653,10164,-678,9956,-736,9775,-875,9746,-859,9664,-766,9592,-779,9472,-708,9383,-851,9188,-1112,9125,-1244,9048,-1398,9036,-1577,9101,-1910,9007,-2154,8978,-2312,8923,-2591,8636,-2775,8574,-2934,8562,-3018,8621,-3248,8681,-3456,8684,-3618,8753,-3734,8715,-3894,8716,-4554,8902,-4883,8864,-4934,8937,-4898,9043,-4785,9077,-4774,9145]]]},{id:"dobruca",tr:"Dobruca",en:"Dobruja",note:{tr:"1878 Berlin Antla\u015Fmas\u0131 ile Romanya\u2019ya verildi.",en:"Given to Romania at Berlin in 1878."},spans:[[1768,1878,[[1768,"D"]]]],area:1.49,c:[-.46,9.56],polys:[[[-1398,9036,-1244,9048,-1112,9125,-851,9188,-708,9383,-779,9472,-766,9592,-859,9664,-875,9746,-736,9775,-678,9956,-653,10164,-683,10264,-795,10326,-760,10440,-614,10499,-525,10357,-228,10249,-144,10359,-26,10352,252,10490,446,10436,510,10383,518,10238,517,10031,483,9832,444,9799,152,9768,1,9652,-20,9714,78,9748,41,9936,-21,10009,-108,9877,-43,9737,-152,9695,-165,9604,-65,9645,-212,9518,-202,9428,-72,9536,-124,9436,-278,9266,-295,9060,-264,8893,-339,8602,-627,8627,-819,8726,-872,8886,-1026,8839,-1077,8923,-1295,8916]]]},{id:"sirbistan",tr:"S\u0131rbistan",en:"Serbia",note:{tr:"1804\u2019te isyan, 1830\u2019da \xF6zerklik, 1878\u2019de ba\u011F\u0131ms\u0131zl\u0131k.",en:"Revolt in 1804, autonomy in 1830, independence in 1878."},spans:[[1768,1878,[[1768,"D"],[1830,"A"]]]],area:3.86,c:[-6.45,9.2],polys:[[[-7899,8786,-7769,8858,-7666,8793,-7633,8916,-7658,9018,-7818,9253,-7507,9290,-7704,9583,-7833,9630,-7861,9733,-7796,9887,-7641,10102,-7598,10279,-7282,10268,-7324,10096,-7186,10013,-7042,10013,-6974,10205,-6697,10250,-6600,10129,-6611,10036,-6519,9920,-6425,9916,-6196,9980,-6106,10046,-5881,9992,-5813,9882,-5642,9878,-5523,9757,-5476,9657,-5411,9659,-5290,9839,-5201,9887,-4946,9701,-5061,9694,-5176,9625,-5156,9484,-5035,9399,-5034,9313,-5108,9251,-5115,9153,-5286,9069,-5342,8866,-5262,8684,-5235,8487,-5128,8399,-5128,8398,-5195,8341,-5305,8348,-5374,8441,-5719,8566,-5824,8643,-5885,8748,-5906,8903,-6056,8856,-6060,8674,-6e3,8599,-6009,8477,-6095,8432,-6298,8435,-6411,8313,-6506,8338,-6563,8217,-6633,8358,-6604,8493,-6657,8523,-6646,8638,-6498,8621,-6483,8735,-6538,8779,-6506,8980,-6673,8952,-6721,9035,-6872,8812,-6956,8803,-7009,8700,-6940,8603,-6936,8485,-7021,8395,-7066,8441,-7129,8358,-7070,8283,-7166,8273,-7269,8152,-7370,8268,-7463,8246,-7528,8337,-7604,8348,-7788,8618,-7893,8680]]]},{id:"nis",tr:"Ni\u015F ve Pirot",en:"Ni\u0161 and Pirot",note:{tr:"1878 Berlin Antla\u015Fmas\u0131 ile S\u0131rbistan\u2019a verildi.",en:"Given to Serbia at Berlin in 1878."},spans:[[1768,1878,[[1768,"D"]]]],area:1.38,c:[-5.65,8.09],polys:[[[-6120,7185,-6154,7267,-6063,7337,-5966,7513,-5937,7656,-6224,7748,-6197,7869,-6306,7914,-6422,8151,-6563,8217,-6506,8338,-6411,8313,-6298,8435,-6095,8432,-6009,8477,-6e3,8599,-6060,8674,-6056,8856,-5906,8903,-5885,8748,-5824,8643,-5719,8566,-5374,8441,-5305,8348,-5195,8341,-5128,8398,-5124,8393,-5070,8373,-4936,8175,-4883,8157,-4929,8034,-5067,7925,-5114,7825,-5295,7819,-5366,7756,-5326,7676,-5386,7494,-5310,7416,-5332,7303,-5474,7211,-5539,7278,-5679,7217,-5803,7257,-6029,7165]]]},{id:"yenipazar",tr:"Yeni Pazar Sanca\u011F\u0131",en:"Sanjak of Novi Pazar",note:{tr:"S\u0131rbistan ile Karada\u011F aras\u0131ndaki koridor. Balkan Sava\u015Flar\u0131\u2019nda kaybedildi.",en:"The corridor between Serbia and Montenegro. Lost in the Balkan Wars."},spans:[[1768,1913,[[1768,"D"]]]],area:.74,c:[-6.92,8.31],polys:[[[-7315,7625,-7524,7555,-7569,7697,-7426,7795,-7443,7879,-7599,7964,-7571,8053,-7620,8177,-7774,8235,-7949,8407,-8041,8426,-8068,8540,-8064,8668,-8137,8765,-8054,8820,-7998,8768,-7899,8786,-7893,8680,-7788,8618,-7604,8348,-7528,8337,-7463,8246,-7370,8268,-7269,8152,-7166,8273,-7070,8283,-7129,8358,-7066,8441,-7021,8395,-6936,8485,-6940,8603,-7009,8700,-6956,8803,-6872,8812,-6721,9035,-6673,8952,-6506,8980,-6538,8779,-6483,8735,-6498,8621,-6646,8638,-6657,8523,-6604,8493,-6633,8358,-6812,8291,-6763,8203,-6832,8094,-6934,8058,-6926,7958,-7122,7909,-7197,7832,-7280,7875,-7328,7824,-7271,7740]]]},{id:"karadag",tr:"Karada\u011F",en:"Montenegro",note:{tr:"Da\u011Fl\u0131k b\xF6lge fiilen kendi ba\u015F\u0131nayd\u0131. Ba\u011F\u0131ms\u0131zl\u0131\u011F\u0131 1878\u2019de Berlin\u2019de tan\u0131nd\u0131.",en:"The highlands largely ran themselves. Independence was recognised at Berlin in 1878."},spans:[[1768,1878,[[1768,"A"]]]],area:.93,c:[-8.02,7.74],polys:[[[-7970,6913,-8120,7025,-8132,7143,-8303,7494,-8372,7524,-8382,7691,-8458,7836,-8544,7842,-8586,8007,-8567,8256,-8413,8269,-8415,8383,-8350,8518,-8160,8612,-8068,8540,-8041,8426,-7949,8407,-7774,8235,-7620,8177,-7571,8053,-7599,7964,-7443,7879,-7426,7795,-7569,7697,-7600,7774,-7864,7486,-8006,7285,-7932,7181]]]},{id:"bosna",tr:"Bosna-Hersek",en:"Bosnia-Herzegovina",note:{tr:"1878\u2019den sonra Avusturya-Macaristan y\xF6netti ama k\xE2\u011F\u0131t \xFCzerinde Osmanl\u0131 topra\u011F\u0131yd\u0131. 1908\u2019de ilhak edildi.",en:"Run by Austria-Hungary after 1878 but still Ottoman on paper. Annexed in 1908."},spans:[[1768,1908,[[1768,"D"],[1878,"O"]]]],area:5.17,c:[-8.77,9.46],polys:[[[-7598,10279,-7641,10102,-7796,9887,-7861,9733,-7833,9630,-7704,9583,-7507,9290,-7818,9253,-7658,9018,-7633,8916,-7666,8793,-7769,8858,-7899,8786,-7998,8768,-8054,8820,-8137,8765,-8064,8668,-8068,8540,-8160,8612,-8350,8518,-8415,8383,-8413,8269,-8567,8256,-8586,8007,-8544,7842,-8680,7790,-8802,7873,-9072,8117,-9096,8224,-9227,8219,-9299,8277,-9209,8301,-9252,8437,-9359,8529,-9469,8768,-9472,8909,-9591,8963,-9846,9287,-9862,9367,-9978,9554,-10101,9671,-10168,9822,-10153,9990,-10194,10178,-10337,10427,-10407,10405,-10460,10514,-10406,10572,-10346,10919,-10302,10969,-10159,10957,-10032,10729,-9937,10687,-9795,10885,-9710,10897,-9563,10830,-9438,10932,-9256,10756,-9186,10793,-9106,10726,-8961,10687,-8867,10724,-8764,10600,-8609,10676,-8480,10615,-8437,10665,-8215,10525,-8096,10539,-8028,10448,-8050,10380,-7969,10280,-7814,10283,-7738,10327]]]},{id:"kosova",tr:"Kosova",en:"Kosovo",note:{tr:"Balkan Sava\u015Flar\u0131\u2019nda S\u0131rbistan\u2019a ge\xE7ti.",en:"Went to Serbia in the Balkan Wars."},spans:[[1768,1913,[[1768,"D"]]]],area:1.09,c:[-6.62,7.57],polys:[[[-7315,7625,-7271,7740,-7328,7824,-7280,7875,-7197,7832,-7122,7909,-6926,7958,-6934,8058,-6832,8094,-6763,8203,-6812,8291,-6633,8358,-6563,8217,-6422,8151,-6306,7914,-6197,7869,-6224,7748,-5937,7656,-5966,7513,-6063,7337,-6154,7267,-6120,7185,-6296,7165,-6361,7029,-6507,7160,-6794,7038,-6817,6891,-6886,6800,-6978,6841,-6943,6921,-6972,7150,-7028,7267,-7200,7360,-7215,7474]]]},{id:"makedonya",tr:"Makedonya (\xDCsk\xFCp, Manast\u0131r)",en:"Macedonia (Skopje, Bitola)",note:{tr:"1908 Devrimi\u2019nin ba\u015Flad\u0131\u011F\u0131 b\xF6lge. Balkan Sava\u015Flar\u0131\u2019nda kaybedildi.",en:"The region where the 1908 Revolution began. Lost in the Balkan Wars."},spans:[[1768,1913,[[1768,"D"]]]],area:2.54,c:[-6.06,6.46],polys:[[[-6978,6841,-6886,6800,-6817,6891,-6794,7038,-6507,7160,-6361,7029,-6296,7165,-6120,7185,-6029,7165,-5803,7257,-5679,7217,-5539,7278,-5474,7211,-5352,7014,-5087,6843,-5070,6701,-4973,6512,-5036,6428,-5058,6109,-5079,6095,-5219,6081,-5250,5917,-5510,5877,-5705,5942,-5940,5889,-6099,5702,-6234,5654,-6378,5713,-6475,5667,-6752,5678,-6755,5728,-6963,5793,-6990,5951,-7052,5976,-7105,6258,-7050,6319,-7114,6492,-7048,6507,-7048,6692]]]},{id:"arnavutluk",tr:"Arnavutluk",en:"Albania",note:{tr:"Kas\u0131m 1912\u2019de, Birinci Balkan Sava\u015F\u0131 s\u0131ras\u0131nda ba\u011F\u0131ms\u0131zl\u0131\u011F\u0131n\u0131 ilan etti.",en:"Declared independence in November 1912, during the First Balkan War."},spans:[[1768,1912,[[1768,"D"]]]],area:2.83,c:[-7.53,6.05],polys:[[[-7688,4470,-7660,4660,-7743,4720,-7771,4877,-8072,5090,-8204,5342,-8110,5229,-8042,5356,-8165,5591,-8047,5820,-7966,5853,-8003,5973,-7992,6123,-7924,6220,-7999,6412,-7837,6601,-7793,6858,-7970,6913,-7932,7181,-8006,7285,-7864,7486,-7600,7774,-7569,7697,-7524,7555,-7315,7625,-7215,7474,-7200,7360,-7028,7267,-6972,7150,-6943,6921,-6978,6841,-7048,6692,-7048,6507,-7114,6492,-7050,6319,-7105,6258,-7052,5976,-6990,5951,-6963,5793,-6755,5728,-6752,5678,-6779,5586,-6713,5440,-6741,5341,-6836,5249,-6907,5261,-7026,5074,-7096,4863,-7281,4846,-7393,4774,-7338,4596,-7444,4562,-7429,4485,-7537,4392,-7673,4477]]]},{id:"mora",tr:"Mora, Attika ve Kiklad Adalar\u0131",en:"Morea, Attica and the Cyclades",note:{tr:"1821\u2019de isyan ba\u015Flad\u0131. 1830\u2019da b\xFCy\xFCk g\xFC\xE7ler, 1832\u2019de Osmanl\u0131 Devleti ba\u011F\u0131ms\u0131z Yunanistan\u2019\u0131 tan\u0131d\u0131.",en:"The revolt began in 1821. The powers recognised independent Greece in 1830, the Ottomans in 1832."},spans:[[1768,1830,[[1768,"D"]]]],area:4.67,c:[-5.99,2.24],polys:[[[-6848,3663,-6805,3721,-6697,3714,-6578,3770,-6333,3851,-6276,3682,-6177,3714,-6066,3598,-5934,3666,-5820,3809,-5608,3659,-5597,3557,-5497,3555,-5297,3457,-5187,3458,-5370,3374,-5514,3424,-5602,3367,-5449,3349,-5396,3272,-5185,3224,-5101,3088,-5027,3135,-4929,3085,-4913,2926,-4767,2905,-4642,2749,-4404,2663,-4307,2562,-4381,2474,-4350,2345,-4375,2217,-4328,2184,-4339,2007,-4442,1981,-4477,2100,-4584,2128,-4662,2292,-4771,2337,-4742,2409,-4908,2353,-5057,2346,-5253,2218,-5107,2166,-5132,1950,-5002,1857,-5006,1946,-4929,1964,-4940,1828,-4830,1737,-5094,1692,-5123,1602,-5234,1667,-5176,1768,-5287,1787,-5319,1858,-5416,1857,-5513,1937,-5509,1733,-5353,1417,-5333,1263,-5237,1028,-5320,960,-5281,805,-5188,636,-5278,653,-5324,751,-5507,915,-5546,1073,-5714,1060,-5810,870,-5796,713,-5904,806,-5914,983,-6021,1209,-6093,1236,-6071,1350,-6179,1369,-6266,1318,-6286,1144,-6343,1041,-6381,1135,-6483,1154,-6492,1327,-6575,1449,-6550,1608,-6465,1673,-6462,1797,-6558,1990,-6729,2123,-6770,2256,-6908,2326,-6862,2425,-6757,2496,-6668,2623,-6653,2733,-6460,2641,-6307,2790,-6137,2823,-5921,2642,-5823,2625,-5527,2479,-5374,2328,-5276,2366,-5378,2435,-5297,2483,-5189,2449,-5057,2491,-5129,2572,-5495,2756,-5533,2840,-5613,2738,-5740,2925,-5766,2803,-5968,2842,-6103,2903,-6232,2900,-6306,2827,-6445,2862,-6516,2806,-6551,2894,-6670,2930,-6835,2841,-6892,2890,-6873,3104,-7013,3297,-7043,3417,-7156,3426,-7118,3576,-6976,3579,-6758,3484,-6766,3610]],[[-4002,2342,-4055,2290,-4138,2432,-4209,2471,-4255,2676,-4337,2704,-4322,2775,-4669,2816,-4664,2942,-4915,3212,-5019,3298,-5299,3366,-5156,3414,-5062,3501,-4921,3529,-4818,3425,-4778,3293,-4591,3201,-4462,3102,-4275,3089,-4147,2908,-4194,2782,-4151,2595,-4069,2499,-3856,2489,-3884,2300,-3954,2272]],[[-3155,1079,-3232,1252,-3069,1390,-3019,1276,-3062,1132]],[[-3784,2234,-3717,2302,-3647,2212,-3549,2194,-3520,2024,-3555,1972]],[[-5460,400,-5460,536,-5405,594,-5283,424,-5336,324]],[[-3843,3160,-3847,3253,-3933,3301,-3923,3393,-3838,3362,-3741,3180]],[[-4137,937,-3977,946,-3969,857,-4166,824]],[[-3306,1870,-3326,1774,-3523,1894,-3472,1938]],[[-3387,1323,-3315,1314,-3333,1193,-3459,1196]]]},{id:"teselya",tr:"Teselya",en:"Thessaly",note:{tr:"1881\u2019de Yunanistan\u2019a b\u0131rak\u0131ld\u0131.",en:"Ceded to Greece in 1881."},spans:[[1768,1881,[[1768,"D"]]]],area:1.39,c:[-5.93,4.12],polys:[[[-5187,3458,-5297,3457,-5497,3555,-5597,3557,-5608,3659,-5820,3809,-5934,3666,-6066,3598,-6177,3714,-6276,3682,-6333,3851,-6578,3770,-6547,3907,-6710,4076,-6707,4239,-6746,4348,-6655,4351,-6662,4448,-6424,4550,-6217,4494,-6078,4489,-6095,4595,-5998,4658,-5864,4846,-5788,4837,-5784,4753,-5667,4796,-5637,4668,-5542,4561,-5360,4552,-5246,4364,-5202,4168,-5058,4045,-4925,3842,-4873,3679,-4975,3617,-5088,3609,-4985,3698,-5031,3806,-5211,3902,-5296,3827,-5296,3683,-5116,3541]]]},{id:"selanik",tr:"Selanik, Yanya ve Bat\u0131 Trakya",en:"Salonica, Ioannina and Western Thrace",note:{tr:"Balkan Sava\u015Flar\u0131\u2019nda kaybedildi. Selanik, imparatorlu\u011Fun en b\xFCy\xFCk \u015Fehirlerinden biriydi.",en:"Lost in the Balkan Wars. Salonica was one of the largest cities of the empire."},spans:[[1768,1913,[[1768,"D"]]]],area:5.21,c:[-6.21,5.01],polys:[[[-6752,5678,-6475,5667,-6378,5713,-6234,5654,-6099,5702,-5940,5889,-5705,5942,-5510,5877,-5250,5917,-5219,6081,-5079,6095,-4916,6059,-4766,6145,-4497,6098,-4249,6188,-4125,6180,-4125,6250,-3926,6231,-3738,6271,-3674,6121,-3513,6022,-3433,6078,-3108,5885,-2882,5961,-2766,5938,-2664,5982,-2607,5939,-2405,5992,-2357,6089,-2407,6288,-2446,6311,-2443,6382,-2315,6426,-2216,6381,-2098,6337,-2018,6240,-1973,6027,-2179,5876,-2232,5872,-2249,5726,-2219,5550,-2303,5503,-2415,5336,-2492,5306,-2566,5428,-2913,5467,-3109,5565,-3325,5634,-3532,5474,-3672,5486,-3725,5592,-3872,5582,-3921,5467,-4121,5362,-4371,5434,-4476,5345,-4305,5146,-4382,5109,-4266,4982,-4222,5057,-4164,4961,-4042,4900,-3915,4711,-3996,4688,-4099,4857,-4302,4972,-4465,4970,-4499,4898,-4434,4794,-4268,4705,-4241,4576,-4330,4514,-4521,4816,-4751,4896,-4807,4822,-4682,4629,-4540,4559,-4517,4476,-4784,4591,-4842,4708,-4838,4854,-5060,4968,-5166,5060,-5222,5175,-5082,5222,-5118,5312,-5409,5164,-5368,5036,-5476,4818,-5469,4692,-5360,4552,-5542,4561,-5637,4668,-5667,4796,-5784,4753,-5788,4837,-5864,4846,-5998,4658,-6095,4595,-6078,4489,-6217,4494,-6424,4550,-6662,4448,-6655,4351,-6746,4348,-6707,4239,-6710,4076,-6547,3907,-6578,3770,-6697,3714,-6805,3721,-6848,3663,-6899,3641,-7036,3757,-7136,3588,-7166,3728,-7329,3913,-7320,3976,-7419,3991,-7584,4286,-7540,4379,-7688,4470,-7673,4477,-7537,4392,-7429,4485,-7444,4562,-7338,4596,-7393,4774,-7281,4846,-7096,4863,-7026,5074,-6907,5261,-6836,5249,-6741,5341,-6713,5440,-6779,5586]],[[-3561,5215,-3682,5166,-3786,5277,-3669,5425,-3595,5398]],[[-2921,5073,-2829,5048,-2809,4966,-2890,4941,-2991,5009]]]},{id:"ege",tr:"Kuzey Ege Adalar\u0131",en:"North Aegean islands",note:{tr:"Balkan Sava\u015Flar\u0131\u2019nda Yunan donanmas\u0131 ald\u0131.",en:"Taken by the Greek navy in the Balkan Wars."},spans:[[1768,1913,[[1768,"D"]]]],area:.38,c:[-2.27,3.52],polys:[[[-2227,3329,-2449,3397,-2514,3466,-2333,3565,-2448,3576,-2534,3475,-2729,3580,-2705,3668,-2441,3731,-2438,3793,-2284,3793,-2256,3681,-2179,3615,-2062,3416]],[[-2475,2597,-2523,2509,-2645,2450,-2727,2574,-2623,2647,-2739,2914,-2611,2936,-2467,2864]],[[-3025,4490,-3116,4403,-3120,4271,-3245,4393,-3234,4293,-3376,4336,-3380,4512,-3216,4521,-3165,4465,-3082,4531]],[[-1883,1848,-1979,1910,-2113,1891,-2058,2018,-1896,2033,-1698,1990,-1706,1915]],[[-2586,1731,-2670,1749,-2576,1860,-2468,1851,-2321,1907,-2440,1782]]]},{id:"oniki",tr:"On \u0130ki Ada",en:"The Dodecanese",note:{tr:"1912\u2019de \u0130talya i\u015Fgal etti, 1923\u2019te Lozan\u2019da \u0130talya\u2019ya b\u0131rak\u0131ld\u0131.",en:"Occupied by Italy in 1912, given up at Lausanne in 1923."},spans:[[1768,1923,[[1768,"D"],[1912,"O"]]]],area:.2,c:[-.97,.21],polys:[[[-843,134,-1099,-115,-1159,-45,-1117,101,-1181,184,-1102,227,-986,384,-703,509,-684,417]],[[-1727,-593,-1747,-440,-1666,-298,-1662,-205,-1594,-183,-1665,-416,-1599,-537,-1670,-624]],[[-1739,879,-1856,816,-1725,951,-1528,1023,-1463,972,-1666,862]]]},{id:"girit",tr:"Girit",en:"Crete",note:{tr:"1898\u2019de b\xFCy\xFCk g\xFC\xE7lerin g\xF6zetiminde \xF6zerk oldu, 1913\u2019te Yunanistan\u2019a kat\u0131ld\u0131.",en:"Autonomous under the great powers from 1898, joined Greece in 1913."},spans:[[1768,1913,[[1768,"D"],[1898,"A"]]]],area:.83,c:[-4.11,-.67],polys:[[[-2454,-872,-2511,-1033,-2598,-1072,-2737,-1029,-2906,-1058,-3094,-1043,-3366,-1065,-3540,-1108,-3883,-1104,-3894,-922,-4033,-903,-4176,-801,-4512,-778,-4550,-736,-4912,-710,-4971,-646,-4913,-492,-4914,-389,-4767,-394,-4770,-247,-4713,-239,-4687,-393,-4522,-418,-4353,-353,-4357,-434,-4458,-445,-4357,-502,-4296,-475,-4284,-603,-4224,-624,-3875,-552,-3649,-565,-3576,-645,-3286,-669,-3192,-724,-3048,-675,-2972,-735,-2974,-914,-2882,-929,-2820,-862,-2663,-813,-2585,-854,-2487,-761]]]},{id:"bulgar",tr:"Bulgaristan Prensli\u011Fi",en:"Principality of Bulgaria",note:{tr:"1878\u2019de \xF6zerk prenslik oldu, 1908\u2019de ba\u011F\u0131ms\u0131zl\u0131\u011F\u0131n\u0131 ilan etti.",en:"An autonomous principality from 1878, declared independence in 1908."},spans:[[1768,1908,[[1768,"D"],[1878,"A"]]]],area:6.39,c:[-2.83,8.11],polys:[[[-5124,8393,-5128,8399,-5235,8487,-5262,8684,-5342,8866,-5286,9069,-5115,9153,-5108,9251,-5034,9313,-4774,9145,-4785,9077,-4898,9043,-4934,8937,-4883,8864,-4554,8902,-3894,8716,-3734,8715,-3618,8753,-3456,8684,-3248,8681,-3018,8621,-2934,8562,-2775,8574,-2591,8636,-2312,8923,-2154,8978,-1910,9007,-1577,9101,-1398,9036,-1295,8916,-1077,8923,-1026,8839,-872,8886,-819,8726,-627,8627,-339,8602,-320,8377,-427,8187,-511,8249,-665,8237,-736,8186,-786,8059,-890,8001,-858,7958,-906,7831,-911,7616,-979,7588,-1125,7687,-1228,7651,-1437,7779,-1612,7717,-1793,7741,-1885,7679,-1980,7720,-1976,7790,-2219,7850,-2262,7767,-2479,7579,-2671,7591,-2770,7538,-2949,7542,-3093,7589,-3286,7575,-3371,7531,-3514,7545,-3676,7636,-3763,7599,-3787,7497,-3709,7424,-3812,7391,-3907,7467,-4071,7391,-4177,7415,-4167,7345,-4073,7293,-4188,7111,-4318,6986,-4454,6964,-4502,6893,-4636,6876,-4788,6918,-4906,6878,-5008,6926,-5087,6843,-5352,7014,-5474,7211,-5332,7303,-5310,7416,-5386,7494,-5326,7676,-5366,7756,-5295,7819,-5114,7825,-5067,7925,-4929,8034,-4883,8157,-4936,8175,-5070,8373]]]},{id:"drumeli",tr:"Do\u011Fu Rumeli",en:"Eastern Rumelia",note:{tr:"1878\u2019de \xF6zerk vilayet oldu, 1885\u2019te Bulgaristan ile birle\u015Fti; ba\u011F 1908\u2019de resmen bitti.",en:"An autonomous province from 1878, joined with Bulgaria in 1885; the formal tie ended in 1908."},spans:[[1768,1908,[[1768,"D"],[1878,"A"]]]],area:3.44,c:[-2.65,7.05],polys:[[[-2216,6381,-2315,6426,-2443,6382,-2446,6311,-2567,6225,-2675,6342,-2824,6313,-2797,6386,-2994,6556,-3113,6528,-3151,6631,-3243,6506,-3372,6554,-3470,6669,-3676,6628,-3765,6704,-3926,6481,-4005,6469,-4095,6545,-4094,6427,-4312,6633,-4329,6763,-4280,6837,-4318,6986,-4188,7111,-4073,7293,-4167,7345,-4177,7415,-4071,7391,-3907,7467,-3812,7391,-3709,7424,-3787,7497,-3763,7599,-3676,7636,-3514,7545,-3371,7531,-3286,7575,-3093,7589,-2949,7542,-2770,7538,-2671,7591,-2479,7579,-2262,7767,-2219,7850,-1976,7790,-1980,7720,-1885,7679,-1793,7741,-1612,7717,-1437,7779,-1228,7651,-1125,7687,-979,7588,-911,7616,-907,7463,-1029,7471,-1124,7375,-1107,7296,-1221,7292,-1271,7196,-1126,7186,-1053,7128,-1029,6983,-838,6753,-814,6642,-986,6668,-1002,6611,-1152,6626,-1205,6568,-1427,6784,-1510,6747,-1614,6778,-1705,6683,-1805,6651,-1982,6658,-2052,6500,-2177,6495]]]},{id:"rodop",tr:"Rodoplar ve Pirin",en:"Rhodopes and Pirin",note:{tr:"Balkan Sava\u015Flar\u0131\u2019nda Bulgaristan\u2019a ge\xE7ti.",en:"Went to Bulgaria in the Balkan Wars."},spans:[[1768,1913,[[1768,"D"]]]],area:1.44,c:[-3.48,6.45],polys:[[[-5079,6095,-5058,6109,-5036,6428,-4973,6512,-5070,6701,-5087,6843,-5008,6926,-4906,6878,-4788,6918,-4636,6876,-4502,6893,-4454,6964,-4318,6986,-4280,6837,-4329,6763,-4312,6633,-4094,6427,-4095,6545,-4005,6469,-3926,6481,-3765,6704,-3676,6628,-3470,6669,-3372,6554,-3243,6506,-3151,6631,-3113,6528,-2994,6556,-2797,6386,-2824,6313,-2675,6342,-2567,6225,-2446,6311,-2407,6288,-2357,6089,-2405,5992,-2607,5939,-2664,5982,-2766,5938,-2882,5961,-3108,5885,-3433,6078,-3513,6022,-3674,6121,-3738,6271,-3926,6231,-4125,6250,-4125,6180,-4249,6188,-4497,6098,-4766,6145,-4916,6059]]]},{id:"kibris",tr:"K\u0131br\u0131s",en:"Cyprus",note:{tr:"1878\u2019den sonra \u0130ngiltere y\xF6netti ama k\xE2\u011F\u0131t \xFCzerinde Osmanl\u0131 topra\u011F\u0131yd\u0131. 1914\u2019te ilhak edildi.",en:"Run by Britain after 1878 but still Ottoman on paper. Annexed in 1914."},spans:[[1768,1914,[[1768,"D"],[1878,"O"]]]],area:.92,c:[4,-.83],polys:[[[2990,-954,3137,-993,3206,-879,3317,-841,3484,-877,3557,-815,3552,-599,3687,-636,4017,-655,4221,-612,4556,-471,4685,-371,5046,-198,5034,-246,4654,-527,4573,-644,4489,-654,4454,-816,4643,-1030,4407,-1044,4383,-968,4241,-1071,4202,-1212,3879,-1364,3723,-1382,3673,-1443,3504,-1378,3352,-1436,3118,-1331,3030,-1174]]]},{id:"gurcu",tr:"\u0130mereti ve Megrel k\u0131y\u0131s\u0131",en:"Imereti and Mingrelia",note:{tr:"Osmanl\u0131\u2019ya gev\u015Fek ba\u011Flarla ba\u011Fl\u0131 k\xFC\xE7\xFCk beylikler. 19. y\xFCzy\u0131l\u0131n ba\u015F\u0131nda Rusya\u2019ya ge\xE7tiler.",en:"Small principalities loosely tied to the Ottomans. They passed to Russia at the start of the 19th century."},spans:[[1768,1810,[[1768,"A"]]]],area:2.24,c:[10.6,8.12],polys:[[[11883,7492,11656,7354,11320,7281,11234,7406,11045,7452,11009,7507,10887,7487,10877,7545,10685,7587,10485,7530,10465,7445,10414,7499,10321,7752,10285,7784,10197,8063,10084,8179,9890,8196,9757,8397,9687,8380,9618,8457,9396,8458,9199,8523,9181,8494,9062,8679,8865,8734,8903,8902,9036,8964,9243,8914,9409,8951,9689,8821,9990,8815,10144,8714,10571,8727,10652,8784,10841,8815,10995,8738,11113,8797,11326,8741,11326,8689,11479,8588,11428,8444,11201,8466,11116,8432,10956,8447,10860,8328,11050,8225,11036,8176,11147,7966,11307,8028,11502,7911,11685,8030,11853,8054,11990,8026,12058,8059,12082,7967,11975,7892,11985,7794,11909,7655]]]},{id:"ahiska",tr:"Ah\u0131ska ve Guria",en:"Akhaltsikhe and Guria",note:{tr:"1829 Edirne Antla\u015Fmas\u0131 ile Rusya\u2019ya b\u0131rak\u0131ld\u0131.",en:"Ceded to Russia at Edirne in 1829."},spans:[[1768,1829,[[1768,"D"]]]],area:.86,c:[11.67,7.1],polys:[[[11257,7016,11150,7138,11133,7246,11065,7277,10928,7216,10789,7211,10645,7288,10538,7278,10465,7445,10485,7530,10685,7587,10877,7545,10887,7487,11009,7507,11045,7452,11234,7406,11320,7281,11656,7354,11883,7492,11992,7483,12107,7385,12250,7387,12259,7300,12173,7291,12157,7085,12300,7111,12420,6919,12473,6735,12280,6638,12041,6601,12030,6655,11857,6647,11798,6775,11632,6850,11501,6963,11417,6955,11449,7037]]]},{id:"batum",tr:"Batum",en:"Batumi",note:{tr:"1878\u2019de Rusya\u2019ya b\u0131rak\u0131ld\u0131, 1918\u2019de k\u0131sa s\xFCre geri al\u0131nd\u0131, 1921\u2019de G\xFCrcistan\u2019da kald\u0131.",en:"Ceded to Russia in 1878, briefly retaken in 1918, left in Georgia in 1921."},spans:[[1768,1878,[[1768,"D"]]],[1918,1920,[[1918,"D"]]]],area:.29,c:[10.86,7.08],polys:[[[10392,6821,10496,7002,10551,7189,10538,7278,10645,7288,10789,7211,10928,7216,11065,7277,11133,7246,11150,7138,11257,7016,11160,6835,10906,6877,10745,6860,10647,6752,10539,6813]]]},{id:"kars",tr:"Kars, Ardahan, Artvin",en:"Kars, Ardahan, Artvin",note:{tr:"1878\u2019de sava\u015F tazminat\u0131 yerine Rusya\u2019ya b\u0131rak\u0131ld\u0131, 40 y\u0131l sonra geri d\xF6nd\xFC. S\xFCtundaki bo\u015Fluk bu 40 y\u0131ld\u0131r.",en:"Ceded to Russia in 1878 in place of a war indemnity and regained 40 years later. The gap in the column is those 40 years."},spans:[[1768,1878,[[1768,"D"]]],[1918,1923,[[1918,"D"]]]],area:2.35,c:[11.79,6.08],polys:[[[12407,5531,12160,5414,12141,5331,11925,5320,11678,5208,11511,5217,11427,5326,11197,5408,11117,5487,11134,5550,11250,5608,11410,5743,11381,5929,11142,6175,11113,6257,10904,6213,10786,5832,10641,5872,10441,5749,10378,5792,10381,5965,10174,6004,10349,6322,10226,6415,10160,6551,10305,6658,10392,6821,10539,6813,10647,6752,10745,6860,10906,6877,11160,6835,11257,7016,11449,7037,11417,6955,11501,6963,11632,6850,11798,6775,11857,6647,12030,6655,12041,6601,12073,6511,12203,6464,12324,6277,12358,6165,12321,5992,12253,5923,12318,5868,12305,5781,12443,5604]]]},{id:"igdir",tr:"I\u011Fd\u0131r",en:"I\u011Fd\u0131r",note:{tr:"1768\u2019de \u0130ran\u2019a, 1828\u2019den sonra Rusya\u2019ya ba\u011Fl\u0131yd\u0131. 1920\u2019de T\xFCrkiye\u2019ye ge\xE7ti.",en:"Persian in 1768, Russian after 1828. Passed to Turkey in 1920."},spans:[[1920,1923,[[1920,"D"]]]],area:.4,c:[12.75,5.3],polys:[[[13157,5123,12963,5074,12669,5057,12517,5116,12462,5184,12343,5214,12197,5152,12141,5331,12160,5414,12407,5531,12629,5469,12732,5468,12912,5536,13100,5487,13320,5324,13450,5168,13224,5273]]]},{id:"cezayir",tr:"Cezayir",en:"Algiers",note:{tr:"Kendi day\u0131s\u0131n\u0131 se\xE7en, uzaktan ba\u011Fl\u0131 bir eyalet. 1830\u2019da Fransa i\u015Fgal etti.",en:"A distant province that chose its own dey. Occupied by France in 1830."},spans:[[1768,1830,[[1768,"A"]]]],area:27.84,c:[-21.85,1.68],polys:[[[-17931,2952,-17918,2844,-18140,2800,-18101,2751,-18169,2662,-18402,2579,-18412,2542,-18266,2460,-18351,2243,-18365,2134,-18506,1799,-18476,1590,-18498,1430,-18564,1322,-18566,1193,-18477,1118,-18612,989,-18716,780,-18730,624,-18786,503,-18939,401,-19159,344,-19286,168,-19427,129,-19529,53,-19718,90,-20023,259,-20188,418,-20213,513,-20348,477,-20496,600,-20643,677,-20823,681,-21267,855,-21393,943,-21548,817,-21444,570,-21460,448,-21549,224,-21944,-146,-22045,-353,-22127,-798,-22792,-407,-23065,-391,-23193,-338,-23500,-398,-23620,-477,-23802,-368,-23997,-336,-24224,-343,-24558,-315,-24581,19,-24637,154,-24662,434,-24570,545,-24565,631,-24689,1071,-24874,1207,-24971,1314,-25023,1553,-25223,1641,-25170,1801,-25375,1980,-25433,1981,-25799,1869,-25883,1890,-26077,1735,-26222,1710,-26211,1816,-26347,1827,-26501,1710,-26537,2011,-26523,2164,-26597,2213,-26816,2169,-27041,2310,-27166,2276,-27375,2324,-27572,2272,-27568,2508,-27594,2615,-27467,2701,-27570,2876,-27434,3004,-27710,3436,-27696,3511,-27558,3446,-27277,3427,-27025,3530,-26924,3513,-26788,3565,-26663,3734,-26491,3816,-26288,3852,-26185,3757,-26031,3781,-25957,3889,-25841,3872,-25796,3751,-25692,3681,-25533,3721,-25394,3900,-24869,4066,-24668,4061,-24481,4134,-23725,4005,-23602,3968,-23335,3971,-23261,3892,-23108,3866,-22793,4016,-22606,3885,-22535,3948,-22358,3854,-22184,3863,-22008,3919,-21782,3824,-21490,3778,-21201,3683,-20963,3488,-20974,3396,-20831,3294,-20688,3283,-20435,3406,-20301,3369,-2e4,3387,-19835,3540,-19723,3542,-19648,3403,-19453,3313,-19394,3230,-19177,3204,-19069,3304,-19115,3377,-18941,3344,-18789,3198,-18608,3164,-18655,3055,-18549,2985,-18421,2988,-18244,3042,-18030,2932]]]},{id:"tunus",tr:"Tunus",en:"Tunis",note:{tr:"Kendi beyler hanedan\u0131 vard\u0131. 1881\u2019de Frans\u0131z himayesine girdi.",en:"It had its own dynasty of beys. Became a French protectorate in 1881."},spans:[[1768,1881,[[1768,"A"]]]],area:15.66,c:[-18.4,-.72],polys:[[[-18568,-4606,-18605,-3467,-18628,-2486,-18644,-2445,-19063,-1979,-19184,-1809,-19156,-1499,-19275,-1176,-19551,-985,-19572,-899,-19546,-703,-19624,-450,-19634,-177,-19529,53,-19427,129,-19286,168,-19159,344,-18939,401,-18786,503,-18730,624,-18716,780,-18612,989,-18477,1118,-18566,1193,-18564,1322,-18498,1430,-18476,1590,-18506,1799,-18365,2134,-18351,2243,-18266,2460,-18412,2542,-18402,2579,-18169,2662,-18101,2751,-18140,2800,-17918,2844,-17931,2952,-17752,2951,-17559,3075,-17340,3163,-17227,3141,-17029,3185,-16857,3190,-16762,3152,-16863,3040,-16839,2965,-16731,3013,-16756,3076,-16611,3050,-16440,2915,-16547,2820,-16529,2702,-16440,2574,-16519,2516,-16492,2434,-16395,2392,-16298,2423,-16253,2518,-16102,2526,-15821,2688,-15758,2431,-15874,2360,-16138,2026,-16407,1947,-16496,1670,-16430,1402,-16369,1312,-16244,1264,-16258,1189,-16087,1061,-16155,754,-16070,629,-16227,492,-16237,427,-16342,360,-16360,267,-16596,64,-16668,52,-16711,-41,-16868,-66,-16931,-137,-17176,-201,-17317,-350,-17305,-609,-17245,-746,-17122,-923,-16990,-1012,-16773,-985,-16776,-1103,-16844,-1156,-16817,-1231,-16632,-1202,-16550,-1100,-16451,-1225,-16486,-1327,-16437,-1476,-16452,-1610,-16162,-1697,-16259,-1997,-16314,-2288,-16242,-2497,-16370,-2584,-16939,-2744,-17021,-2847,-17220,-2900,-17262,-3021,-17377,-3121,-17534,-3111,-17761,-3320,-17786,-3409,-17724,-3802,-17732,-3986,-17841,-4175,-18214,-4532,-18338,-4535]],[[-16623,-1069,-16685,-971,-16750,-980,-16720,-792,-16543,-812,-16445,-940]]]},{id:"trablus",tr:"Trablusgarp ve Bingazi",en:"Tripoli and Benghazi",note:{tr:"Karamanl\u0131 ailesi y\xF6netiyordu; 1835\u2019te \u0130stanbul y\xF6netimi do\u011Frudan ele ald\u0131. 1912\u2019de \u0130talya\u2019ya b\u0131rak\u0131ld\u0131.",en:"Ruled by the Karamanli family until Istanbul took direct control in 1835. Ceded to Italy in 1912."},spans:[[1768,1912,[[1768,"A"],[1835,"D"]]]],area:75,c:[-14.2,-5.71],polys:[[[-18568,-4606,-18338,-4535,-18214,-4532,-17841,-4175,-17732,-3986,-17724,-3802,-17786,-3409,-17761,-3320,-17534,-3111,-17377,-3121,-17262,-3021,-17220,-2900,-17021,-2847,-16939,-2744,-16370,-2584,-16242,-2497,-16314,-2288,-16259,-1997,-16162,-1697,-16056,-1799,-15869,-1861,-15647,-2084,-15456,-2217,-15113,-2314,-14785,-2291,-14695,-2254,-14525,-2291,-14340,-2435,-14143,-2469,-13799,-2615,-13576,-2866,-13332,-2986,-13162,-3018,-12907,-3115,-12837,-3207,-12778,-3393,-12812,-3648,-12738,-3956,-12637,-4158,-12523,-4296,-12272,-4456,-11984,-4548,-11636,-4595,-11242,-4761,-11052,-4820,-10964,-4893,-10615,-5052,-10549,-5136,-10322,-5239,-10195,-5397,-9907,-5690,-9661,-5860,-9538,-5902,-9363,-5911,-8989,-5782,-8854,-5694,-8552,-5377,-8426,-5135,-8410,-4945,-8511,-4735,-8577,-4371,-8535,-4106,-8391,-3875,-8198,-3709,-7897,-3492,-7671,-3415,-7380,-3285,-7204,-3310,-7044,-3276,-6891,-3156,-6790,-3141,-6644,-3205,-6438,-3197,-6179,-3273,-6092,-3350,-5534,-3564,-5546,-3923,-5414,-4045,-5264,-4087,-5016,-4109,-4711,-4224,-4629,-4327,-4201,-4363,-4082,-4322,-3791,-4406,-3758,-4534,-3644,-4759,-3772,-4934,-3930,-5054,-3925,-5434,-3828,-5720,-3924,-6035,-4061,-6216,-4150,-6420,-4042,-6706,-4054,-6857,-3995,-6989,-3999,-7178,-3907,-7500,-3974,-9392,-3985,-9698,-18929,-7989,-18940,-7882,-18882,-7744,-18804,-7665,-18819,-7589,-18743,-7548,-18627,-7288,-18704,-6817,-18536,-6259,-18494,-5876,-18551,-5318,-18624,-5082,-18808,-4686]]]},{id:"misir",tr:"M\u0131s\u0131r",en:"Egypt",note:{tr:"1805\u2019ten sonra Mehmed Ali ve ailesi y\xF6netti, 1882\u2019de \u0130ngiltere i\u015Fgal etti. K\xE2\u011F\u0131t \xFCzerinde 1914\u2019e kadar Osmanl\u0131 topra\u011F\u0131yd\u0131.",en:"Ruled by Mehmed Ali and his family from 1805, occupied by Britain in 1882. Ottoman on paper until 1914."},spans:[[1768,1914,[[1768,"D"],[1805,"A"],[1882,"O"]]]],area:99.88,c:[.46,-10.15],polys:[[[-3644,-4759,-3612,-4899,-3413,-4938,-3009,-4827,-2874,-4829,-2502,-4945,-1931,-5039,-1788,-5107,-1595,-5121,-1538,-5247,-1449,-5309,-1276,-5349,-1082,-5292,-1051,-5425,-631,-5485,-549,-5464,-179,-5606,-157,-5657,27,-5750,209,-5738,480,-5605,842,-5344,1017,-5182,1115,-5250,1109,-5311,1225,-5241,1122,-5250,1268,-5126,1292,-4984,1417,-5037,1770,-4932,1465,-5108,1648,-5113,1707,-5047,1880,-5054,2002,-4937,1907,-4876,2017,-4864,2466,-5032,2726,-4924,2767,-4936,2695,-5118,2633,-5190,2786,-5310,2890,-5273,2945,-5424,3117,-5375,3122,-5212,3168,-5204,3433,-5429,3593,-5440,3795,-5361,3901,-5268,3960,-5345,3940,-5426,4195,-5293,4426,-5325,4800,-5183,4941,-5081,5003,-5222,5047,-5337,5123,-5524,5178,-5650,5270,-5890,5274,-5936,5307,-5987,5308,-6002,5301,-6036,5300,-6056,5303,-6068,5310,-6078,5364,-6121,5412,-6227,5478,-6387,5520,-6492,5523,-6498,5526,-6511,5526,-6518,5535,-6578,5584,-6691,5658,-6906,5660,-6983,5668,-7009,5693,-7054,5702,-7069,5567,-7276,5494,-7683,5491,-7920,5304,-8393,5356,-8551,5339,-8766,5195,-8963,5005,-8985,4803,-8846,4636,-8698,4477,-8459,4346,-8388,4145,-8174,4099,-8055,4128,-7955,4080,-7896,4036,-7661,3775,-7437,3702,-7250,3607,-7194,3563,-7048,3568,-6899,3481,-6802,3444,-6657,3346,-6705,3371,-6773,3280,-6909,3231,-7060,3282,-7141,3486,-7329,3561,-7616,3532,-7746,3731,-7989,3784,-8174,3919,-8268,4048,-8488,4485,-8903,4527,-9019,4416,-8963,4476,-9113,4439,-9183,4504,-9302,4580,-9344,4645,-9512,4795,-9616,4799,-9751,4977,-10044,4933,-10045,4924,-10263,4988,-10291,5352,-10966,5575,-11261,5726,-11582,6064,-12144,6341,-12688,6484,-12783,6550,-12913,6718,-13024,6739,-13086,6855,-13107,6826,-13200,6648,-13138,6619,-13339,6657,-13382,6651,-13670,6709,-13764,6754,-13979,6845,-14127,6863,-14227,7061,-14458,7206,-14525,7428,-14557,7511,-14617,7557,-14725,7680,-14789,7696,-14865,7827,-14922,7991,-15052,8035,-15040,8186,-15152,8181,-15225,2531,-15500,2584,-15335,2512,-15249,2447,-15294,2346,-15504,-4173,-15450,-4060,-11907,-3974,-9392,-3907,-7500,-3999,-7178,-3995,-6989,-4054,-6857,-4042,-6706,-4150,-6420,-4061,-6216,-3924,-6035,-3828,-5720,-3925,-5434,-3930,-5054,-3772,-4934]]]},{id:"hicaz",tr:"Hicaz",en:"Hejaz",note:{tr:"Mekke \u015Ferifleri Osmanl\u0131 ad\u0131na y\xF6netirdi. Haziran 1916\u2019da \u015Eerif H\xFCseyin isyan etti.",en:"The sharifs of Mecca governed it in the Ottoman name. Sharif Hussein revolted in June 1916."},spans:[[1768,1918,[[1768,"A"],[1840,"D"],[1916,"O"]]]],area:39.26,c:[11.65,-13.3],polys:[[[13432,-19023,13255,-18783,13231,-18666,13103,-18543,13037,-18536,12968,-18436,12996,-18282,12910,-18250,12866,-18159,12897,-18034,12778,-17983,12699,-17794,12639,-17757,12612,-17580,12446,-17492,12431,-17368,12356,-17293,12286,-17334,12126,-17114,11846,-16975,11640,-16825,11473,-16860,11167,-16671,10986,-16417,10996,-16372,10763,-16193,10609,-15915,10506,-15788,10582,-15709,10551,-15533,10496,-15499,10471,-15357,10319,-15132,10293,-15019,10370,-15038,10386,-14777,10478,-14596,10406,-14630,10402,-14429,10202,-14098,10254,-14084,10173,-13986,10090,-13974,10073,-13853,9964,-13705,9822,-13348,9763,-13381,9654,-13123,9558,-13036,9366,-12935,9251,-12841,9028,-12771,8824,-12631,8779,-12683,8671,-12670,8569,-12568,8591,-12484,8249,-12055,8356,-12024,8373,-11920,8319,-11689,8156,-11514,8134,-11419,7985,-11204,7849,-11078,7732,-11062,7685,-10955,7709,-10794,7545,-10739,7374,-10471,7202,-10160,7062,-10027,6969,-9868,6776,-9669,6751,-9562,6442,-9218,6406,-9093,6225,-8833,6060,-8695,6109,-8642,5944,-8580,5818,-8625,5636,-8613,5607,-8576,5519,-8703,5488,-8592,5549,-8549,5565,-8426,5678,-8142,5645,-7991,5695,-7743,5844,-7728,6063,-7748,6209,-7663,6673,-7571,6866,-7605,6969,-7668,7241,-7978,7335,-7995,7670,-7877,7803,-7875,8036,-7923,8254,-7897,8319,-7724,8489,-7562,8549,-7624,8575,-7964,8657,-8110,8773,-8180,8944,-8215,9176,-8213,9263,-8173,9403,-8193,9475,-8285,9644,-8206,9762,-8195,9863,-8259,10184,-8302,10277,-8334,10609,-8555,10785,-9023,11045,-9189,11043,-9258,10902,-9424,10755,-9813,10791,-9931,10747,-10118,10895,-10145,10935,-10205,10914,-10582,10993,-10870,11011,-11165,11066,-11254,11188,-11264,11429,-11149,11709,-11082,11810,-10944,11916,-10875,12088,-10848,12371,-10859,12665,-10904,12720,-10987,12731,-11275,12772,-11352,12985,-11410,13101,-11681,13254,-11810,13182,-12050,13204,-12109,13207,-12453,13231,-12730,13375,-12856,13492,-13105,13538,-13259,13702,-13555,13858,-13622,14240,-13587,14393,-13669,14387,-13853,14428,-13944,14569,-13976,14731,-13918,14917,-13956,14912,-14167,15004,-14528,14941,-14757,14974,-14940,14949,-15154,14976,-15242,15289,-15607,15032,-15782,14842,-15792,14569,-15889,14261,-16137,14021,-16409,13872,-16498,13785,-16449,13635,-16215,13602,-16390,13661,-16492,13622,-16606,13486,-16730,13458,-16928,13374,-17168,13463,-17136,13545,-17186,13538,-17401,13615,-17599,13569,-17759,13338,-17805,13183,-17908,13114,-17914,13130,-18171,13235,-18308,13441,-18295,13518,-18345,13624,-18614,13597,-18790]]]},{id:"yemen",tr:"Asir ve Yemen",en:"Asir and Yemen",note:{tr:"Osmanl\u0131 17. y\xFCzy\u0131lda \xE7ekilmi\u015Fti; 1872\u2019de San\u2019a\u2019y\u0131 al\u0131p geri d\xF6nd\xFC. \u0130mparatorluk 19. y\xFCzy\u0131lda yaln\u0131zca k\xFC\xE7\xFClmedi.",en:"The Ottomans had left in the 17th century; they came back and took Sana\u2019a in 1872. The empire did not only shrink in the 19th century."},spans:[[1872,1918,[[1872,"D"]]]],area:17.68,c:[15.46,-20.2],polys:[[[15289,-15607,15032,-15782,14842,-15792,14569,-15889,14261,-16137,14021,-16409,13872,-16498,13785,-16449,13635,-16215,13602,-16390,13661,-16492,13622,-16606,13486,-16730,13458,-16928,13374,-17168,13463,-17136,13545,-17186,13538,-17401,13615,-17599,13569,-17759,13338,-17805,13183,-17908,13114,-17914,13130,-18171,13235,-18308,13441,-18295,13518,-18345,13624,-18614,13597,-18790,13432,-19023,13582,-19241,13750,-19319,14244,-19666,14312,-19969,14380,-19972,14454,-20101,14547,-20127,14557,-20266,14656,-20318,14787,-20467,14784,-20584,14861,-20679,14954,-21082,14966,-21282,14833,-21535,14875,-21676,14948,-21768,15001,-21995,14879,-21961,14801,-22086,14901,-22066,15073,-22131,15170,-22327,15191,-22501,15308,-22763,15279,-22866,15424,-23250,15593,-23458,15659,-23620,15649,-23837,15672,-24180,15951,-24548,15953,-24717,16028,-24705,16224,-24354,16207,-24283,16350,-24199,16530,-24251,16525,-24180,16614,-24178,16704,-24028,16876,-23978,16862,-23851,16956,-23829,16876,-23739,17035,-23596,16899,-23541,16879,-23414,16971,-23197,17090,-23141,17068,-23082,17174,-22929,17068,-22816,17180,-22633,17201,-22365,17273,-22255,17415,-22170,17395,-22053,17460,-21901,17550,-21790,17527,-21683,17382,-21654,17225,-21566,17111,-21640,16977,-21528,17137,-21343,17033,-21233,16975,-21010,16912,-20913,16745,-20886,16659,-20930,16562,-20758,16565,-20603,16482,-20376,16339,-20305,16387,-20144,16539,-20018,16622,-19878,16880,-19733,17011,-19719,17094,-19662,17080,-19310,16734,-19358,16648,-19401,16479,-19409,16169,-19527,15795,-19586,15666,-19500,15680,-19351,15644,-19229,15644,-18880,15585,-18698,15630,-18556,15890,-18238,15970,-18063,16198,-17922,16294,-17756,16227,-17494,16271,-17369,16359,-17292,16349,-17092,15878,-16764,15673,-16524,15679,-16269,15757,-16071,15725,-15983,15455,-15721]],[[14080,-20593,14088,-20528,13973,-20575,13748,-20436,13718,-20347,13943,-20502,14014,-20468,14036,-20403,14195,-20502,14206,-20612]]]},{id:"ahsa",tr:"Ahsa (Lahsa)",en:"Al-Hasa",note:{tr:"1871\u2019de Ba\u011Fdat Valisi Midhat Pa\u015Fa\u2019n\u0131n seferiyle al\u0131nd\u0131, 1913\u2019te \u0130bn Suud\u2019a ge\xE7ti.",en:"Taken in 1871 by an expedition of Midhat Pasha, governor of Baghdad; lost to Ibn Saud in 1913."},spans:[[1871,1913,[[1871,"D"]]]],area:9.46,c:[19.88,-8.63],polys:[[[17816,-6157,17891,-6247,18043,-6554,18125,-6624,18684,-6512,18853,-6477,18919,-6510,18996,-6724,19092,-6798,19088,-6878,19261,-7057,19414,-7169,19368,-7285,19452,-7417,19556,-7394,19654,-7439,19817,-7420,19859,-7517,19722,-7558,19891,-7618,19963,-7778,20025,-7830,20172,-7819,20375,-7976,20560,-8047,20629,-8037,20857,-8192,20703,-8221,20787,-8420,20985,-8521,21022,-8690,20972,-8756,20985,-8903,20847,-8743,20804,-8822,20871,-8927,20955,-8962,21158,-9347,21296,-9470,21415,-9485,21506,-9642,21560,-9829,21784,-10052,21859,-10213,21932,-10119,21905,-10016,21791,-9810,21686,-9372,21786,-9382,21758,-9178,21823,-9299,21773,-9015,21814,-8787,21861,-8694,22036,-8533,22140,-8573,22209,-8716,22333,-8712,22410,-8769,22450,-8885,22381,-8998,22383,-9188,22448,-9282,22475,-9425,22547,-9424,22604,-9579,22613,-9788,22548,-9915,22528,-10120,22449,-10264,22433,-10180,22317,-10208,22282,-10270,22385,-10701,21238,-11174,19563,-9687,18036,-7702,17403,-6227]]]},{id:"kuveyt",tr:"Kuveyt",en:"Kuwait",note:{tr:"\u015Eeyhleri Osmanl\u0131\u2019ya gev\u015Fek ba\u011Fl\u0131yd\u0131; 1899\u2019da \u0130ngiltere ile gizli anla\u015Fma yapt\u0131lar.",en:"Its sheikhs were loosely tied to the Ottomans; in 1899 they signed a secret agreement with Britain."},spans:[[1768,1914,[[1768,"A"],[1899,"O"]]]],area:1.75,c:[17.79,-5.75],polys:[[[17816,-6157,16941,-6201,17174,-5786,17263,-5505,17333,-5148,17401,-5052,17542,-4960,17838,-4897,18115,-4963,18225,-5186,18286,-5215,18417,-5397,18211,-5420,18005,-5702,18126,-5652,18195,-5698,18265,-5618,18382,-5646,18386,-5716,18501,-6002,18712,-6254,18770,-6279,18852,-6477,18684,-6512,18125,-6624,18043,-6554,17891,-6247]],[[18244,-5159,18272,-5046,18360,-5004,18343,-4931,18527,-5115,18539,-5240,18414,-5350]]]},{id:"suriye",tr:"Suriye, L\xFCbnan, Filistin",en:"Syria, Lebanon, Palestine",note:{tr:"1832-1840 aras\u0131nda Mehmed Ali\u2019nin ordusunun elindeydi. 1918\u2019de \u0130ngiliz ve Arap kuvvetleri ald\u0131.",en:"Held by Mehmed Ali\u2019s army from 1832 to 1840. Taken by British and Arab forces in 1918."},spans:[[1768,1918,[[1768,"D"],[1832,"O"],[1840,"D"]]]],area:31.89,c:[7.49,-2.53],polys:[[[6159,1191,6140,1259,6141,1259,6207,1348,6222,1360,6241,1358,6242,1358,6300,1360,6301,1360,6337,1353,6415,1369,6416,1369,6456,1360,6457,1359,6487,1331,6567,1314,6569,1314,6612,1323,6675,1269,6747,1244,6747,1243,6799,1199,6799,1198,6805,1191,6810,1188,6974,1145,7031,1146,7032,1146,7048,1143,7066,1138,7067,1138,7084,1130,7084,1129,7128,1095,7128,1094,7136,1081,7189,1001,7189,1002,7202,1017,7218,1025,7218,1026,7232,1026,7233,1026,7247,1023,7319,1041,7320,1041,7339,1044,7524,1034,7586,1083,7645,1129,7646,1129,7697,1158,7841,1203,7977,1281,7977,1282,8e3,1290,8096,1365,8097,1365,8153,1394,8154,1394,8183,1400,8184,1400,8242,1398,8461,1344,8594,1228,8713,1204,8875,1234,8920,1242,8921,1242,9109,1217,9563,1357,9745,1451,9826,1513,9826,1514,9856,1528,9857,1528,9978,1608,10119,1723,10347,1851,10348,1851,10509,1896,10723,1880,10724,1880,10764,1869,11027,1909,11476,2082,11568,2183,11603,2246,11603,2247,11629,2271,11640,2260,11641,2260,11657,2231,11658,2231,11682,2223,11700,2238,11705,2237,11706,2237,11710,2232,11710,2231,11781,2098,11785,2083,11785,2082,11790,2051,11798,2038,11805,2029,11805,2028,11665,1803,11515,1589,11370,1407,11026,1281,10951,1087,10954,777,10993,687,11080,546,11080,545,11094,511,11095,511,11103,476,11103,475,11126,324,11126,323,11058,135,11038,-221,11098,-678,10956,-1077,10914,-1130,10700,-1217,10575,-1315,10481,-1389,10387,-1462,10293,-1535,10260,-1560,10199,-1608,10105,-1680,10011,-1753,9916,-1826,9821,-1898,9726,-1971,9631,-2043,9536,-2115,9441,-2187,9345,-2259,9249,-2331,9153,-2403,9061,-2483,9268,-3035,9328,-3193,9413,-3418,9346,-3460,9426,-3627,9615,-3570,9632,-3602,9632,-3603,9659,-3675,9537,-3829,9378,-3985,7558,-4706,7555,-4725,8075,-5209,8598,-5730,8284,-5967,8154,-6333,7480,-6531,7433,-6572,7239,-6962,6866,-7318,6815,-7332,5771,-7219,5806,-7016,5702,-7069,5693,-7054,5669,-7010,5668,-7009,5660,-6983,5658,-6908,5658,-6906,5584,-6691,5536,-6578,5535,-6578,5526,-6518,5526,-6512,5526,-6511,5523,-6498,5521,-6492,5520,-6492,5478,-6387,5425,-6257,5412,-6227,5364,-6121,5310,-6079,5310,-6078,5303,-6069,5303,-6068,5300,-6056,5300,-6055,5301,-6036,5308,-6004,5308,-6002,5308,-5991,5307,-5987,5274,-5936,5274,-5935,5270,-5890,5178,-5650,5144,-5574,5123,-5524,5047,-5337,5039,-5316,5003,-5222,4941,-5081,5160,-4823,5303,-4557,5389,-4345,5486,-3975,5556,-3477,5555,-3375,5659,-3322,5678,-3048,5768,-2903,5813,-2642,5881,-2577,5980,-2244,5966,-2137,6061,-2120,6113,-1883,6106,-1700,6251,-1494,6390,-1395,6379,-1287,6253,-977,6258,-770,6317,-668,6269,-570,6262,-429,6073,-255,6164,-72,6120,46,6184,53,6265,247,6075,569,6181,719,6409,909,6407,1092,6266,1250]]]},{id:"irak",tr:"Ba\u011Fdat, Musul, Basra",en:"Baghdad, Mosul, Basra",note:{tr:"Ba\u011Fdat\u2019\u0131 uzun s\xFCre Meml\xFCk pa\u015Falar\u0131 y\xF6netti; 1831\u2019de merkez geri ald\u0131. 1914-1918 aras\u0131nda \u0130ngiltere i\u015Fgal etti.",en:"Mamluk pashas ran Baghdad for a long time; the centre took it back in 1831. Occupied by Britain between 1914 and 1918."},spans:[[1768,1918,[[1768,"A"],[1831,"D"]]]],area:43.76,c:[12.81,-1.93],polys:[[[9537,-3829,9659,-3675,9632,-3603,9615,-3570,9426,-3627,9346,-3460,9413,-3418,9328,-3194,9328,-3193,9321,-3174,9268,-3035,9061,-2483,9153,-2403,9179,-2383,9249,-2331,9323,-2276,9345,-2259,9440,-2188,9441,-2187,9443,-2185,9536,-2115,9578,-2083,9631,-2043,9693,-1996,9726,-1971,9741,-1959,9821,-1898,9916,-1826,9956,-1795,10011,-1753,10090,-1692,10105,-1680,10146,-1649,10199,-1608,10259,-1561,10260,-1560,10293,-1535,10385,-1464,10387,-1462,10388,-1461,10481,-1389,10559,-1328,10575,-1315,10700,-1217,10914,-1130,10956,-1077,11098,-678,11038,-221,11058,135,11126,323,11127,324,11126,324,11103,475,11095,511,11080,545,10993,687,10954,777,10951,1087,11026,1281,11370,1407,11515,1589,11533,1615,11665,1803,11805,2028,11798,2038,11790,2051,11962,2117,12069,2372,12262,2356,12424,2433,12610,2408,12747,2341,12959,2362,13042,2337,13180,2487,13265,2499,13406,2437,13384,2264,13459,2152,13717,2408,13884,2407,13933,2304,14013,2286,14034,2170,14005,2031,14158,1999,14218,1904,14193,1769,14321,1642,14415,1679,14540,1381,14572,1239,14695,1262,14880,1205,14964,1100,15314,1179,15362,1136,15505,1168,15443,1057,15241,956,15244,770,15416,601,15480,496,15479,363,15367,299,15283,317,15239,231,15244,83,15169,92,15090,-136,15191,-304,15001,-298,15021,-406,14953,-474,15115,-650,15116,-805,15005,-999,15106,-1022,15396,-1376,15525,-1299,15578,-1381,15520,-1455,15631,-1440,15710,-1565,15838,-1665,15866,-1765,15753,-1856,15843,-1890,15841,-2012,16001,-1978,16202,-2019,16444,-2130,16871,-2387,17075,-2351,17147,-2476,17276,-2608,17271,-2668,17461,-2787,17660,-3034,17589,-3452,17664,-3908,17970,-3850,17986,-3867,18085,-4433,18186,-4428,18278,-4547,18388,-4546,18491,-4631,18491,-4717,18665,-4930,18485,-4928,18354,-4882,18225,-4883,18115,-4963,17838,-4897,17542,-4960,17401,-5052,17333,-5148,17263,-5505,17174,-5786,16941,-6201,16780,-6266,15987,-6328,15168,-6377,14438,-5942,13232,-5206,12412,-4658,11351,-4189,10754,-3918,10376,-3878]]]},{id:"istanbul",tr:"\u0130stanbul",en:"Istanbul",note:{tr:"Kas\u0131m 1918\u2019den Ekim 1923\u2019e kadar \u0130tilaf kuvvetlerinin denetimindeydi.",en:"Under Allied control from November 1918 to October 1923."},spans:[[1768,1923,[[1768,"D"],[1919,"O"]]]],area:.48,c:[-.35,5.84],polys:[[[-692,5651,-712,5798,-674,5956,-704,6108,-664,6161,-514,6057,-77,5854,79,5832,49,5669,-15,5560,-150,5515,-340,5534,-453,5596]],[[741,5727,713,5594,489,5476,379,5568,213,5420,24,5538,142,5817,194,5826]]]},{id:"trakya",tr:"Do\u011Fu Trakya",en:"Eastern Thrace",note:{tr:"Edirne 1913\u2019te birka\xE7 ay elden \xE7\u0131kt\u0131, geri al\u0131nd\u0131. 1920-1922 aras\u0131nda Yunan i\u015Fgalindeydi.",en:"Edirne was lost for a few months in 1913 and retaken. Under Greek occupation from 1920 to 1922."},spans:[[1768,1923,[[1768,"D"],[1920,"O"],[1922,"D"]]]],area:1.93,c:[-1.4,5.92],polys:[[[-1721,5089,-1744,5260,-1867,5275,-1873,5201,-2107,5140,-2469,5165,-2492,5306,-2415,5336,-2303,5503,-2219,5550,-2249,5726,-2232,5872,-2179,5876,-1973,6027,-2018,6240,-2098,6337,-2216,6381,-2177,6495,-2052,6500,-1982,6658,-1805,6651,-1705,6683,-1614,6778,-1510,6747,-1427,6784,-1205,6568,-1152,6626,-1002,6611,-986,6668,-814,6642,-799,6546,-853,6476,-664,6161,-704,6108,-674,5956,-712,5798,-692,5651,-829,5608,-890,5531,-1060,5579,-1240,5556,-1326,5382,-1539,5165]]]},{id:"izmir",tr:"\u0130zmir ve Bat\u0131 Anadolu",en:"\u0130zmir and Western Anatolia",note:{tr:"15 May\u0131s 1919\u2019da Yunan ordusu \u0130zmir\u2019e \xE7\u0131kt\u0131. Eyl\xFCl 1922\u2019de geri al\u0131nd\u0131.",en:"The Greek army landed at \u0130zmir on 15 May 1919. Retaken in September 1922."},spans:[[1768,1923,[[1768,"D"],[1919,"O"],[1922,"D"]]]],area:7.57,c:[-.42,3.35],polys:[[[-2001,3972,-1971,4149,-1859,4143,-1691,4234,-1476,4208,-1334,4285,-1322,4453,-1275,4592,-1343,4650,-1219,4748,-1211,4807,-1027,4810,-946,4882,-1024,4890,-1113,5013,-1049,5051,-817,4978,-925,4868,-552,4898,-307,4853,-193,4894,-37,4850,128,4929,-17,4963,-19,5084,195,5016,303,5084,453,5062,666,5133,783,5092,678,4863,706,4773,611,4655,589,4488,669,4351,578,4345,569,4203,613,4126,810,4015,973,4051,1102,3909,1138,3757,1243,3574,1184,3480,1082,3432,1009,3215,950,3123,771,3013,656,2727,548,2702,548,2570,360,2539,304,2469,132,2498,39,2468,-141,2489,-189,2357,-264,2340,-195,2256,-201,2052,-88,1901,-238,1778,-367,1768,-345,1644,-460,1660,-643,1756,-758,1634,-1085,1649,-1282,1738,-1339,1722,-1410,1582,-1476,1516,-1580,1524,-1608,1646,-1578,1790,-1750,1870,-1539,1953,-1543,2224,-1651,2233,-1795,2318,-1870,2289,-1957,2488,-2066,2476,-2094,2370,-2235,2489,-2414,2563,-2281,2609,-2166,2733,-2260,2796,-2304,2946,-2245,3009,-2166,2978,-2057,2814,-2081,2712,-2030,2590,-1981,2729,-1947,2651,-1666,2688,-1607,2750,-1796,2726,-1952,2934,-1979,3049,-1832,3060,-1822,3152,-1680,3274,-1897,3302,-1895,3395,-1828,3435,-1979,3658,-2058,3667,-1777,3897,-1768,3993]]]},{id:"cukurova",tr:"\xC7ukurova, Antep, Mara\u015F, Urfa",en:"Cilicia, Antep, Mara\u015F, Urfa",note:{tr:"Sava\u015Ftan sonra \u0130ngiliz ve Frans\u0131z i\u015Fgali. Ankara Antla\u015Fmas\u0131 (1921) ile Frans\u0131zlar \xE7ekildi.",en:"British, then French occupation after the war. The French left under the Ankara Agreement of 1921."},spans:[[1768,1923,[[1768,"D"],[1919,"O"],[1921,"D"]]]],area:7.66,c:[7.44,1.65],polys:[[[3208,163,3269,361,3266,548,3436,549,3622,594,3663,693,3777,706,3605,823,3542,966,3734,1067,3881,1186,4320,1285,4401,1354,5050,1708,5113,1696,5166,1884,5150,2065,5326,2073,5433,2196,5585,2194,5777,2144,5821,2169,5788,2371,6095,2617,6220,2895,6320,2972,6436,2980,6539,2838,6652,2999,6696,3141,6835,3200,6995,3172,7188,3206,7160,3051,7355,3048,7603,2955,7652,2883,7613,2672,7510,2358,7397,2207,7438,2094,7593,2028,7782,2064,7977,1972,8095,1956,8164,2034,8357,2080,8475,2230,8667,2280,8602,2325,8738,2411,8733,2572,8899,2744,9145,2696,9267,2604,9519,2514,9566,2264,9690,2083,9717,1953,9826,1867,9841,1756,9978,1608,9857,1528,9826,1514,9745,1451,9563,1357,9109,1217,8921,1242,8875,1234,8713,1204,8594,1228,8461,1344,8242,1398,8183,1400,8153,1394,8096,1365,8e3,1290,7977,1281,7841,1203,7840,1203,7697,1158,7646,1129,7586,1083,7524,1034,7339,1044,7319,1041,7247,1023,7232,1026,7218,1026,7202,1017,7189,1001,7136,1081,7128,1095,7084,1129,7067,1138,7048,1143,7031,1146,6974,1145,6972,1146,6810,1188,6805,1191,6799,1199,6747,1243,6675,1269,6612,1323,6567,1314,6487,1331,6456,1360,6415,1369,6337,1353,6300,1360,6242,1358,6222,1360,6207,1348,6140,1259,6159,1191,6054,1074,5947,1055,5913,877,5807,877,5654,791,5133,1060,4944,995,4707,781,4540,579,4546,484,4451,359,4348,448,4302,363,4168,314,4086,237,3711,225,3672,169,3539,187,3419,97]]]},{id:"dogu",tr:"Trabzon, Erzurum, Van",en:"Trabzon, Erzurum, Van",note:{tr:"1916-1918 aras\u0131nda Rus i\u015Fgalindeydi.",en:"Under Russian occupation from 1916 to 1918."},spans:[[1768,1923,[[1768,"D"],[1916,"O"],[1918,"D"]]]],area:9.99,c:[10.5,4.67],polys:[[[13260,3170,13123,3144,13085,3014,12933,2948,12858,2957,12700,2890,12501,2851,12333,2870,12270,2822,12223,2899,12231,3118,12194,3285,11992,3289,11981,3063,11928,3012,11710,3116,11540,3151,11359,3251,11217,3182,11029,3200,11009,3329,10930,3533,10762,3517,10708,3638,10593,3725,10490,3879,10555,4050,10547,4144,10436,4341,10455,4412,10367,4511,10247,4533,10126,4613,10010,4532,9549,4546,9398,4470,9280,4500,9160,4407,8965,4364,8832,4371,8596,4284,8441,4148,8460,4059,8363,3937,8399,3806,8057,3898,8076,3967,8034,4162,8094,4248,8009,4314,8008,4512,8111,4689,7992,4659,8004,4788,8124,4785,8282,4833,8292,4934,8439,5006,8389,5185,8507,5330,8309,5412,8338,5647,8427,5739,8526,5762,8483,5958,8491,6095,8598,6082,8721,6165,8867,6084,8982,6088,9129,6035,9211,6075,9325,6019,9464,6090,9588,6197,9775,6274,9868,6397,9927,6393,10160,6551,10226,6415,10349,6322,10174,6004,10381,5965,10378,5792,10441,5749,10641,5872,10786,5832,10904,6213,11113,6257,11142,6175,11381,5929,11410,5743,11250,5608,11134,5550,11117,5487,11197,5408,11427,5326,11511,5217,11678,5208,11925,5320,12141,5331,12197,5152,12343,5214,12462,5184,12517,5116,12669,5057,12963,5074,13157,5123,13151,4885,13086,4819,12868,4801,12918,4582,13020,4536,13008,4363,13150,4216,13158,4008,13209,3975,13247,3709,13363,3722,13403,3666,13342,3574,13350,3460]]]},{id:"anadolu",tr:"Anadolu",en:"Anatolia",note:{tr:"Ba\u015Ftan sona elde kalan \xE7ekirdek. Cumhuriyet bu zeminde kuruldu.",en:"The core that was held from beginning to end. The Republic was founded on this ground."},spans:[[1768,1923,[[1768,"D"]]]],area:47.05,c:[5.99,3.55],polys:[[[-1410,1582,-1339,1722,-1282,1738,-1085,1649,-758,1634,-643,1756,-460,1660,-345,1644,-367,1768,-238,1778,-88,1901,-201,2052,-195,2256,-264,2340,-189,2357,-141,2489,39,2468,132,2498,304,2469,360,2539,548,2570,548,2702,656,2727,771,3013,950,3123,1009,3215,1082,3432,1184,3480,1243,3574,1138,3757,1102,3909,973,4051,810,4015,613,4126,569,4203,578,4345,669,4351,589,4488,611,4655,706,4773,678,4863,783,5092,666,5133,453,5062,303,5084,195,5016,-19,5084,-17,4963,-191,5028,-12,5163,238,5187,423,5258,472,5216,635,5255,780,5247,783,5293,561,5319,301,5295,213,5420,379,5568,489,5476,713,5594,741,5727,953,5723,1064,5800,1538,5662,1871,5682,2011,5808,2009,5935,2220,6031,2394,6155,2608,6267,2711,6405,2823,6434,2996,6548,3253,6605,3575,6772,4032,6745,4139,6759,4412,6736,4535,6773,4711,6751,4868,6830,4910,6934,5072,6856,5041,6752,5228,6527,5466,6448,5772,6589,5917,6479,5933,6314,6038,6188,6227,6071,6355,6231,6537,6219,6666,6167,6723,6046,6913,6025,7189,5925,7269,6049,7489,5907,7829,5853,8147,5927,8311,6042,8491,6095,8483,5958,8526,5762,8427,5739,8338,5647,8309,5412,8507,5330,8389,5185,8439,5006,8292,4934,8282,4833,8124,4785,8004,4788,7992,4659,8111,4689,8008,4512,8009,4314,8094,4248,8034,4162,8076,3967,8057,3898,8399,3806,8363,3937,8460,4059,8441,4148,8596,4284,8832,4371,8965,4364,9160,4407,9280,4500,9398,4470,9549,4546,10010,4532,10126,4613,10247,4533,10367,4511,10455,4412,10436,4341,10547,4144,10555,4050,10490,3879,10593,3725,10708,3638,10762,3517,10930,3533,11009,3329,11029,3200,11217,3182,11359,3251,11540,3151,11710,3116,11928,3012,11981,3063,11992,3289,12194,3285,12231,3118,12223,2899,12270,2822,12333,2870,12501,2851,12700,2890,12858,2957,12933,2948,13085,3014,13123,3144,13260,3170,13419,3138,13497,3052,13632,3017,13655,2716,13887,2579,13884,2407,13717,2408,13459,2152,13384,2264,13406,2437,13265,2499,13180,2487,13042,2337,12959,2362,12747,2341,12610,2408,12424,2433,12262,2356,12069,2372,11962,2117,11790,2051,11785,2082,11781,2098,11710,2231,11706,2237,11700,2238,11682,2223,11657,2231,11641,2260,11629,2271,11603,2247,11568,2183,11476,2082,11027,1909,10764,1869,10723,1880,10509,1896,10347,1851,10119,1723,9978,1608,9841,1756,9826,1867,9717,1953,9690,2083,9566,2264,9519,2514,9267,2604,9145,2696,8899,2744,8733,2572,8738,2411,8602,2325,8667,2280,8475,2230,8357,2080,8164,2034,8095,1956,7977,1972,7782,2064,7593,2028,7438,2094,7397,2207,7510,2358,7613,2672,7652,2883,7603,2955,7355,3048,7160,3051,7188,3206,6995,3172,6835,3200,6696,3141,6652,2999,6539,2838,6436,2980,6320,2972,6220,2895,6095,2617,5788,2371,5821,2169,5777,2144,5585,2194,5433,2196,5326,2073,5150,2065,5166,1884,5113,1696,5050,1708,4401,1354,4320,1285,3881,1186,3734,1067,3542,966,3605,823,3777,706,3663,693,3622,594,3436,549,3266,548,3269,361,3208,163,3020,250,2703,646,2471,714,2441,749,2144,875,2084,924,1726,970,1580,959,1500,1004,1398,880,1403,598,1320,457,1361,391,1256,285,1124,350,1026,289,757,216,604,139,540,232,369,298,314,259,86,435,103,615,33,606,86,740,-54,835,-140,709,-226,776,-336,778,-353,908,-555,952,-538,880,-647,950,-634,828,-793,675,-901,627,-929,675,-812,720,-922,771,-788,803,-849,853,-964,829,-1126,853,-1185,740,-1358,737,-1466,805,-991,905,-866,873,-852,1048,-739,1041,-617,1171,-900,1156,-1277,1091,-1386,1154,-1543,1085,-1562,1218,-1433,1293,-1352,1225,-1225,1426,-1360,1403,-1334,1486,-1418,1483]],[[-2001,3972,-1971,4149,-1859,4143,-1691,4234,-1476,4208,-1334,4285,-1322,4453,-1275,4592,-1343,4650,-1219,4748,-1211,4807,-1409,4871,-1436,4969,-1612,4966,-1702,4897,-1919,4918,-2123,4711,-2203,4692,-2254,4536,-2388,4492,-2431,4410,-2443,4068,-2512,3901,-2275,3902]],[[-1721,5089,-1744,5260,-1867,5275,-1873,5201,-1834,5137,-1971,5039,-2034,5040,-2366,4839,-2329,4697,-2420,4545,-2231,4648,-2186,4732,-2021,4872,-1961,4977]],[[-2753,4724,-2621,4758,-2541,4649,-2752,4602,-2838,4637]]]}],land:[[[-23174,6757,-23409,6614,-23544,6711,-23383,6871,-23195,6861]],[[-21913,6695,-22108,6850,-22139,7043,-22322,7021,-22382,7198,-21971,7363,-21633,7401,-21701,7209,-21502,7137,-21474,7035,-21746,6747]],[[-20715,7059,-20773,6996,-21065,7227,-21044,7344,-20753,7227]],[[-12208,2504,-12109,1987,-12262,1872,-12321,1650,-12613,1719,-12838,1853,-13100,2238,-13307,2267,-13878,2789,-14313,2994,-14446,3273,-14304,3513,-14119,3629,-14003,3441,-13754,3575,-13641,3557,-13252,3255,-12623,3230,-12359,3327,-12078,3269,-11668,3371,-11615,3332,-12072,2780]],[[-16504,5420,-16663,5207,-16998,5392,-17074,5184,-17223,5066,-17415,5124,-17538,5472,-17485,5778,-17273,6142,-17369,6253,-17223,6653,-17361,7097,-17294,7335,-17266,7377,-17088,7246,-16886,7271,-16366,7573,-16110,7243,-16181,7161,-16074,6707,-16267,6418,-16273,6131]],[[-15880,8506,-16369,7721,-16623,8010,-16531,8119,-16651,8215,-16591,8390,-16685,8417,-16579,8584,-16653,8675,-16551,8794,-16620,8894,-16358,9123,-16070,9203,-15936,9152,-15779,9471]],[[-7417,2757,-7541,2810,-7455,2953,-7384,2920,-7332,3074,-7181,2630,-7404,2669]],[[-7742,4565,-7821,4454,-7637,4111,-7812,4222,-7982,4535,-7925,4610]],[[-4425,-450,-4211,-612,-3875,-555,-3197,-714,-2965,-675,-2918,-928,-2431,-728,-2508,-1027,-2581,-1054,-3827,-1103,-3903,-927,-4866,-717,-4932,-647,-4910,-381,-4818,-409,-4752,-255,-4655,-394,-4368,-342,-4343,-408]],[[-2513,2867,-2481,2597,-2624,2444,-2729,2568,-2623,2658,-2742,2907,-2596,2933]],[[-4253,3078,-4125,2570,-3858,2450,-3911,2292,-4187,2459,-4321,2769,-4656,2846,-4678,2969,-4978,3264,-5303,3361,-4910,3520,-4741,3264]],[[-2256,3337,-2497,3463,-2350,3589,-2527,3480,-2669,3533,-2720,3603,-2660,3698,-2280,3793,-2077,3416,-2168,3447,-2120,3356]],[[11877,-21873,12011,-21881,11865,-21820,11924,-21722,11872,-21660,12027,-21701,12135,-21905,12203,-21832,12379,-21895,12373,-21950,12044,-21972,11913,-21961]],[[14075,-20554,13962,-20588,13776,-20471,13818,-20218,13918,-20279,13934,-20485,14064,-20513,14050,-20411,14177,-20501,14177,-20654]],[[18340,-4937,18532,-5123,18445,-5346,18278,-5154]],[[4120,-1232,3608,-1511,3536,-1419,3151,-1357,3003,-969,3086,-1003,3318,-847,3525,-841,3572,-606,4176,-620,5016,-233,4483,-674,4457,-775,4598,-1006,4280,-1043]],[[-741,477,-689,414,-820,76,-1130,-92,-1152,198,-972,389]],[[24269,-7353,23979,-7174,23164,-6933,22893,-6660,22423,-6531,21995,-6584,21642,-6357,21307,-5749,21092,-5631,21058,-5418,20851,-5367,20768,-5071,20210,-4618,20059,-4332,19613,-4622,19058,-4388,19065,-4314,19246,-4259,19213,-4197,18998,-4202,19043,-4257,18932,-4420,19e3,-4643,18936,-4754,18601,-4931,18287,-4876,18144,-4938,18380,-5392,18207,-5375,18017,-5666,18335,-5649,18532,-6039,19336,-7117,19358,-7308,19825,-7478,19776,-7551,20048,-7789,20181,-7795,20868,-8211,20728,-8222,20777,-8385,21001,-8588,20986,-8829,20864,-8842,21161,-9338,21412,-9511,21579,-9862,21786,-10066,21879,-10137,21901,-10019,21708,-9424,21833,-8783,22048,-8538,22372,-8753,22395,-9181,22614,-9674,22515,-10136,22371,-10238,22534,-10290,22465,-10523,22698,-10533,22757,-10461,22833,-10544,22933,-10517,22993,-10709,23124,-10782,23462,-10694,23819,-10428,24500,-10330,24500,-20233,24105,-20533,22095,-21590,21798,-21848,21446,-22366,21033,-22498,20717,-22497,20138,-23026,19493,-23350,18281,-23679,18023,-24018,17780,-24130,17663,-24349,17359,-24450,17204,-24412,16935,-24613,16472,-24734,16137,-24637,15980,-24708,15954,-24556,15649,-24123,15664,-23652,15596,-23477,15424,-23331,15170,-22338,15064,-22136,14841,-22053,14876,-21946,14979,-22e3,14865,-21584,14960,-21154,14739,-20400,14364,-20019,14238,-19688,13507,-19140,13225,-18679,12990,-18455,12832,-18025,12394,-17326,11638,-16840,11259,-16741,10737,-16144,10519,-15792,10557,-15557,10362,-15172,10430,-14598,10378,-14381,9672,-13202,9080,-12727,8690,-12642,8283,-12087,8359,-11925,8216,-11569,7961,-11199,7795,-11089,7687,-10777,7526,-10716,7224,-10193,6075,-8666,5620,-8586,5528,-8665,5655,-8165,5782,-6992,5569,-7321,5310,-8730,5146,-9019,4680,-8727,4155,-8172,4024,-7721,3605,-7133,3438,-6637,3351,-6694,3251,-7025,3494,-7360,3538,-7724,3814,-8188,4478,-8902,4493,-9224,4808,-9679,4942,-10268,6295,-12607,6926,-13164,6679,-13199,6650,-13357,6688,-13728,6896,-14265,7130,-14479,7462,-14580,8163,-15209,8250,-15678,8627,-16179,8630,-16255,8515,-16193,8513,-16328,8632,-16789,8625,-17272,8718,-17861,9004,-18681,9499,-18933,9818,-19244,9902,-19196,10226,-19404,10790,-20444,11160,-21694,11745,-22515,11804,-22129,12006,-22258,12207,-22591,12584,-22641,12874,-22821,13293,-22911,13870,-23548,14544,-23906,14745,-24295,14879,-24269,15128,-24463,15209,-24623,15404,-24660,15428,-24557,15526,-24627,15864,-25088,15942,-25273,15876,-25461,15310,-25848,15150,-26065,15018,-26067,15044,-26139,15724,-25987,16051,-26188,16555,-26740,17054,-27018,17791,-26955,18716,-26382,19549,-26354,20425,-25741,21101,-25667,21685,-25365,22053,-25373,22571,-25182,23333,-24832,23693,-24542,23848,-24270,24012,-24194,24500,-24262,24416,-24838,24500,-25163,24500,-25880,24356,-26058,24379,-26972,24128,-27500,-30500,-27500,-30500,5394,-30016,5381,-29929,5314,-30039,5163,-30020,4996,-29806,4507,-29662,4361,-29431,4220,-28858,4153,-28634,3989,-28467,3962,-28211,4074,-28200,3733,-27434,3427,-26855,3556,-26399,3769,-25921,3844,-25613,3710,-25202,3972,-24293,4115,-23143,3871,-22767,3980,-22302,3862,-22054,3912,-21225,3691,-20837,3301,-20123,3373,-19705,3528,-19372,3255,-19094,3247,-19091,3389,-18905,3308,-18546,2992,-17727,2974,-17408,3132,-16906,3195,-16784,3134,-16830,2944,-16764,3067,-16499,2958,-16543,2770,-16454,2560,-16508,2475,-16415,2400,-16246,2535,-15788,2667,-15766,2437,-16131,2072,-16404,1931,-16478,1776,-16439,1439,-16128,1091,-16105,638,-16600,90,-17256,-315,-17302,-484,-17140,-890,-17019,-989,-16780,-1004,-16806,-1198,-16644,-1207,-16571,-1115,-16362,-1515,-16423,-1572,-15897,-1844,-15514,-2178,-15091,-2315,-14586,-2269,-13818,-2621,-13520,-2890,-12924,-3111,-12789,-3391,-12733,-3965,-12569,-4247,-12200,-4478,-11587,-4611,-10632,-5046,-10308,-5250,-9651,-5864,-9312,-5900,-9015,-5788,-8575,-5396,-8419,-5099,-8562,-4260,-8341,-3832,-7841,-3471,-7412,-3289,-7073,-3289,-6865,-3150,-6354,-3208,-5532,-3595,-5536,-3915,-5374,-4055,-4897,-4143,-4592,-4325,-3888,-4384,-3754,-4502,-3579,-4897,-2943,-4822,-2118,-5012,-1664,-5124,-1390,-5312,-1114,-5335,-984,-5445,-463,-5501,69,-5746,409,-5638,885,-5301,1163,-5264,1324,-5040,1824,-4911,1484,-5083,1900,-5025,1974,-4867,2396,-5019,2739,-4917,2980,-5132,2744,-4982,2635,-5197,2863,-5270,2956,-5409,3123,-5284,3058,-5183,3434,-5420,3931,-5290,3996,-5381,4443,-5310,4919,-5093,5360,-4410,6104,-1742,6383,-1388,6270,-949,6247,-423,6111,-265,6251,221,6096,558,6404,970,6384,1134,6259,1240,5703,827,5073,1057,4211,304,3411,106,3031,257,2699,637,1994,937,1462,975,1296,310,1104,349,619,176,200,361,-27,795,-163,751,-620,905,-793,722,-875,710,-816,839,-1301,771,-1366,841,-885,930,-673,1147,-1543,1100,-1507,1266,-1298,1304,-1310,1399,-1573,1559,-1701,1860,-1562,1933,-1549,2214,-2365,2565,-2252,2663,-2278,2949,-2222,2966,-2099,2869,-2029,2622,-1980,2713,-1864,2659,-1616,2742,-1822,2779,-1941,3035,-1720,3228,-1890,3314,-1852,3485,-1995,3684,-1802,3966,-2479,3892,-2402,4471,-2289,4507,-1917,4914,-1452,4966,-1293,4813,-1079,4819,-976,4877,-1073,4989,-952,5023,-855,4995,-879,4863,6,4880,47,4918,-179,5040,-35,5148,716,5295,307,5347,96,5489,38,5566,124,5804,770,5729,1126,5785,1518,5667,1891,5700,2055,5940,2746,6417,3623,6773,4757,6766,4960,6897,5085,6866,5069,6713,5227,6542,5450,6452,5855,6535,5984,6260,6186,6106,6487,6229,6745,6051,7870,5865,8718,6158,9052,6057,9435,6078,10318,6710,10539,7182,10116,8161,8764,8816,7734,9614,7294,9716,7e3,9999,6720,9968,6462,10253,5991,10413,6221,10586,6041,10663,6148,10733,6436,10586,6762,10733,6713,10937,6910,11444,6967,11501,7031,11381,7091,11566,7329,11585,6974,11888,6847,11889,6707,12131,6863,12126,7052,12238,7262,12218,7196,12378,7794,12701,7706,12942,7326,12761,7238,12758,7381,12898,7245,12858,6965,12652,6486,12599,6350,12411,6133,12346,5958,12151,5773,12189,5571,12056,5229,11992,4924,11700,4791,11455,4650,11375,4840,11581,4788,11756,4675,11556,4516,11460,4689,10928,5060,10525,5346,10641,5489,10618,5604,10718,5925,10677,5816,10303,5411,10204,5251,10300,5090,10285,4812,9937,4519,9923,4330,9817,4194,9605,3909,9422,3534,9587,3641,9986,3585,10194,3071,10448,2831,10416,2747,10497,3618,11139,3554,11301,3429,11252,3247,11374,2691,11249,2184,11451,2143,11497,2304,11547,2315,11620,1962,11747,2584,11679,2744,11841,2574,11778,2333,11856,2240,12229,2094,12480,2221,12166,2202,11859,1940,11868,1960,11994,1842,11826,1379,11730,1279,11412,947,10964,490,10800,570,10380,441,9825,38,9729,75,9970,-55,9959,-153,9515,-89,9526,-283,9217,-354,8336,-433,8212,-701,8221,-870,7990,-909,7506,-1245,7198,-1063,7065,-841,6726,-840,6512,-668,6177,48,5813,-37,5567,-185,5530,-695,5651,-903,5553,-1261,5538,-1470,5224,-1885,5022,-2381,4566,-2330,4830,-1865,5165,-2445,5163,-2647,5429,-3271,5619,-3540,5478,-3800,5591,-4145,5359,-4412,5400,-4346,5030,-4058,4913,-3958,4708,-4310,4961,-4469,4937,-4279,4687,-4306,4523,-4529,4823,-4729,4879,-4733,4714,-4539,4528,-4773,4576,-4829,4832,-5167,5057,-5131,5268,-5385,5178,-5453,4672,-4887,3675,-5041,3602,-5024,3776,-5227,3842,-5301,3794,-5267,3693,-5209,3534,-5121,3536,-5563,3375,-4987,3108,-4633,2744,-4391,2645,-4336,2132,-4423,1980,-4812,2400,-5230,2250,-5106,1955,-4935,1900,-4862,1740,-5158,1639,-5276,1811,-5480,1939,-5527,1894,-5280,1111,-5312,880,-5219,655,-5589,1064,-5686,1055,-5817,692,-5870,728,-5899,982,-6135,1363,-6249,1328,-6325,1052,-6570,1454,-6460,1787,-6900,2386,-6629,2705,-6409,2663,-6252,2822,-5326,2346,-5343,2450,-5141,2462,-5111,2575,-5381,2657,-5724,2908,-5819,2823,-6122,2907,-6558,2838,-6666,3032,-6700,2908,-6864,2934,-6944,3241,-7115,3502,-7001,3567,-6817,3501,-6799,3649,-7092,3650,-7470,4040,-7775,4870,-8066,5085,-8179,5317,-8064,5303,-8136,5600,-8e3,5888,-7959,6434,-7803,6824,-8105,7035,-8307,7394,-8503,7559,-8484,7630,-8590,7630,-9103,8099,-9698,8417,-9556,8412,-9176,8168,-9754,8849,-10137,9070,-10466,9089,-10478,9245,-10985,9900,-11019,10001,-10743,9976,-11067,10398,-11077,10939,-11271,11214,-11446,11288,-11813,10780,-11894,10796,-12018,11123,-12028,11547,-11795,11672,-11884,11850,-12021,11804,-12205,11906,-12367,11783,-12986,11678,-13069,11461,-12900,11119,-13044,10953,-13118,11005,-13166,10889,-13160,10321,-12979,10028,-12378,9444,-12195,8415,-11850,7857,-11396,7437,-10589,7278,-10622,7128,-10839,7003,-10868,6885,-9294,5718,-8927,5189,-9078,4757,-9287,4911,-9420,5312,-9806,5426,-9963,5628,-10180,5606,-10445,5279,-10629,4865,-10581,4736,-10181,4394,-10184,3964,-10261,3885,-10383,3924,-10690,3806,-10809,3382,-11060,3235,-11301,2921,-11589,2958,-11642,3073,-11622,3229,-11448,3349,-11349,3538,-11351,3686,-11255,3784,-11056,3809,-11017,4009,-11091,4112,-11289,5229,-11610,5365,-11869,5594,-11832,5849,-11949,6091,-12314,6069,-12191,6197,-12301,6309,-12520,6343,-12697,6852,-13086,6977,-13224,6949,-13553,7263,-14092,8058,-14183,8309,-14427,8510,-14558,8498,-14504,8653,-14777,9165,-14923,9230,-14863,9488,-14944,10355,-15547,10910,-15923,11112,-16108,11066,-16656,10652,-17280,10592,-17794,10345,-17958,10184,-18348,10135,-18851,10448,-18883,10592,-19067,10666,-19053,10753,-19342,10749,-19683,10967,-19778,11127,-19896,11125,-20516,10869,-20767,10615,-20844,10255,-20775,9880,-20895,9877,-20938,9779,-20932,9520,-22062,9080,-22963,9091,-23296,8912,-23230,8729,-23462,8718,-24253,8093,-24618,7664,-24618,7130,-24421,6815,-25159,6528,-25590,6015,-25562,5840,-26082,5930,-26400,5829,-26803,5437,-27079,5291,-27266,5460,-27583,5431,-28871,5907,-29202,5774,-29639,5840,-29906,5589,-29967,5632,-30013,5556,-30164,5556,-30437,5864,-30491,6179,-30500,6578,-30286,6697,-30463,6668,-30500,6849,-30500,11628,-30133,12601,-30199,12714,-30035,12863,-30106,12902,-30037,13071,-29814,13184,-29900,13236,-29778,13341,-29727,13607,-29909,13631,-29735,13810,-29846,13946,-29840,14160,-29732,14285,-29438,14353,-29040,14250,-28944,14260,-28882,14410,-28397,14426,-28041,14006,-27126,13732,-26264,13100,-25547,12948,-25197,12635,-25037,12676,-24588,12350,-24122,12323,-23964,12419,-23396,13419,-23221,13514,-23247,13613,-23353,13533,-22891,14412,-22767,14186,-22782,13846,-22714,13712,-22707,14270,-22901,14635,-22888,14699,-22773,14622,-22626,15256,-22995,15635,-23064,16084,-22940,16247,-23011,16426,-22952,16478,-22847,16499,-22674,16365,-22796,16525,-23121,16622,-23149,16742,-23060,16867,-23257,16944,-23220,17066,-23352,17087,-23786,17500,24500,17500,24500,-7301],[15894,13651,15444,13413,15485,13297,15375,13244,15431,13149,15344,13117,15335,13009,15066,12831,15151,12632,14959,12634,14763,12365,14430,12236,14404,12114,14252,12192,14339,12039,14280,11670,14171,11191,14095,11243,13956,10965,13955,10790,14514,10445,14766,9870,14831,10260,14890,9301,15138,9095,15184,8955,15883,8269,16316,7990,17036,7195,17351,7017,17703,7006,17911,6795,17536,6751,17266,6549,17232,6419,17225,5866,17321,5589,17203,5166,17082,5290,17020,4937,17224,4183,17407,3800,17581,3636,17772,3584,18445,3604,18686,3361,19276,3107,20041,3063,20405,3161,21661,3846,21786,3879,21608,3741,21864,3770,21865,3927,21419,4947,21155,6070,20943,6316,20602,6378,20477,6256,20402,6432,20441,6648,20588,6603,20759,6661,20616,6765,20557,7030,20128,7007,20229,6785,19960,7040,19802,7401,19783,8141,20008,7952,20386,8047,20642,7918,21034,8080,20944,8220,21223,8345,21175,8564,20551,8913,20177,9479,20091,9500,19641,9335,19524,9166,19480,8847,19552,8797,19661,8298,19154,8964,19089,9727,18995,9940,18418,9918,18114,10176,17860,10131,17777,10467,17211,11150,16791,11202,16708,11275,16694,11474,16767,11541,17109,11629,17387,11550,17657,11653,17454,11703,17138,11975,17316,12525,18058,12772,18657,12849,18264,13023,18333,13764,18189,14055,18203,14285,17926,14542,17601,14496,17402,14254,16617,14378,16131,13991],[2926,-15102,3197,-14728,3340,-14734,3409,-14889,3700,-14601,3854,-14320,4111,-14396,3966,-14222,4030,-14074,4119,-14084,4022,-13814,4106,-13784,4005,-13676,4081,-13578,3962,-13259,3928,-13669,3744,-13660,3714,-13711,3799,-13727,3691,-13813,3939,-13819,3959,-13974,3613,-14632,3446,-14711,3232,-14619,2920,-14866,2765,-14803,2880,-14957,2540,-15267,2178,-15939,2413,-15710,2579,-15323,2810,-15105],[14770,2785,14626,3170,14338,3239,14286,3647,14182,3732,13967,3695,13912,3550,14067,3535,14023,3274,14173,3162,14388,2589,14554,2513,14634,2702],[11568,3587,12002,3632,12138,3496,12276,3506,12397,3696,12264,3805,12265,3933,12567,4240,12177,4181,12117,4137,12203,4071,12138,4019,11676,3880],[22890,9868,23080,9736,23213,9805,23411,10082,23233,10191,22992,10527,22844,10568,22764,10504,22745,10100,22806,9829],[22506,14641,22535,13466,22701,13230,22722,13032,22858,13166,22841,13536,22710,13719,22761,13883,22625,14232,22714,14427,22667,14649,22864,14836,22862,14968],[23305,15557,23437,15662,23645,15606,23711,15730,23857,15574,23841,15467,23930,15467,24117,15717,24072,15957,24143,16265,24008,16176,23960,16072,24036,16007,23967,15919,23788,15879,23661,15963,23614,16147,23402,16103,23617,16002,23532,15892,23422,15924,23438,15785,23269,15960,23122,15751,23169,15605]]],water:[[16,-30480,12083,-30337,12794,-30185,13132,-29967,13414,-30069,13628,-29970,13832,-30028,14084,-29986,14227,-29812,14424,-29488,14505,-29192,14408,-29079,14418,-28901,14569,-28358,14581,-28138,14429,-27974,14159,-27052,13874,-26189,13242,-25469,13087,-25175,12821,-24950,12810,-24541,12504,-24161,12487,-23821,12949,-23023,14503,-23052,15099,-22956,15192,-22817,15179,-23154,15617,-23224,16083,-23121,16289,-23164,16459,-23312,16613,-23298,16792,-23929,17429,-23922,17480],[16,24480,-7470,24441,-7495,24207,-7501,23884,-7311,23103,-7081,22830,-6812,22394,-6694,22064,-6748,21826,-6680,21509,-6447,21249,-6064,21167,-5834,20988,-5754,20901,-5530,20770,-5505,20674,-5386,20633,-5164,20127,-4755,19987,-4532,19654,-4776,19154,-4601,19060,-4854,18876,-4934,18718,-5112,18718,-5305,18537,-5543,18666,-5903,18929,-6176,19282,-6805,19571,-7062,19598,-7213,19887,-7244,19985,-7331,20108,-7632,20239,-7641,20964,-8035,21047,-8189,21e3,-8315,21174,-8497,21365,-8424,21491,-8475,21613,-8826,21724,-8563,21981,-8351,22225,-8403,22547,-8638,22640,-8881,22572,-9127,22794,-9571,22803,-9793,22689,-10316,23004,-10374,23133,-10619,23291,-10595,23603,-10374,23563,-10171,23698,-10038,23874,-10082,23949,-10236,24169,-10190,24189,-10062,24446,-9841,24480,-9842],[16,24480,-20477,24193,-20667,23377,-21047,23027,-21322,22721,-21418,22190,-21719,21942,-21927,21683,-22361,21482,-22522,21068,-22654,20767,-22657,20210,-23169,19425,-23554,18373,-23815,18157,-24106,17886,-24258,17718,-24499,17405,-24603,17239,-24585,16994,-24762,16620,-24879,16186,-24811,15930,-24904,16089,-25211,16075,-25418,15928,-25641,15697,-25826,16135,-26051,16650,-26611,17108,-26866,17730,-26802,18655,-26234,19485,-26206,20397,-25583,20756,-25591,21041,-25517,21624,-25217,22040,-25211,22497,-25040,22779,-24863,23253,-24691,23564,-24441,23714,-24183,23944,-24049,24480,-24105],[16,-29840,5447,-29770,5328,-29876,5144,-29863,5030,-29676,4602,-29562,4487,-29382,4377,-28820,4308,-28585,4143,-28129,4212,-28058,4120,-28052,3857,-27509,3634,-27308,3619,-26943,3709,-26750,3903,-26321,4040,-26138,3972,-26013,4071,-25814,4060,-25702,4001,-25645,3889,-25457,4080,-24476,4324,-23275,4152,-23135,4063,-22798,4206,-22315,4046,-21948,4100,-21128,3859,-20825,3618,-20764,3479,-20439,3596,-20080,3572,-19899,3719,-19667,3724,-19298,3422,-19169,3559,-18905,3530,-18698,3374,-18502,3322,-18421,3187,-18241,3232,-18003,3131,-17807,3141,-17399,3344,-16801,3372,-16284,3024,-16258,2859,-16334,2755,-16295,2699,-16158,2714,-15876,2870,-15739,2859,-15640,2746,-15588,2346,-16003,1892,-16257,1793,-16299,1663,-16245,1468,-16108,1397,-15905,1117,-15952,793,-15888,573,-16090,309,-15925,229,-15906,39,-16008,-76,-16225,-139,-16338,-80,-16370,7,-16629,-212,-17075,-371,-17117,-565,-16987,-785,-16916,-811,-16877,-685,-16776,-610,-16410,-676,-16263,-884,-16320,-1083,-16207,-1477,-15780,-1693,-15374,-2043,-15094,-2122,-14698,-2064,-14460,-2112,-14261,-2256,-13711,-2447,-13458,-2712,-12822,-2945,-12655,-3150,-12559,-3891,-12396,-4152,-12190,-4283,-11576,-4414,-10989,-4640,-10536,-4880,-10192,-5101,-9785,-5544,-9501,-5713,-9390,-5720,-8976,-5547,-8612,-5081,-8767,-4366,-8716,-4047,-8526,-3741,-7979,-3321,-7435,-3103,-7127,-3099,-6955,-2977,-6794,-2951,-6128,-3090,-5432,-3404,-5353,-3506,-5319,-3874,-4954,-3929,-4532,-4144,-4077,-4132,-3701,-4239,-3454,-4736,-2871,-4639,-1900,-4851,-1510,-4951,-1367,-5133,-1020,-5112,-896,-5255,-493,-5282,-96,-5435,66,-5557,383,-5441,932,-5012,1095,-5009,1229,-4804,1429,-4835,1997,-4675,2462,-4828,2666,-4743,2832,-4757,3096,-5022,3257,-5036,3508,-5243,3897,-5078,4052,-5153,4190,-5103,4404,-5130,4814,-4938,5131,-4476,5300,-3937,5374,-3315,5477,-3201,5496,-2992,5786,-2229,5787,-2073,5902,-1958,5924,-1645,6183,-1309,6063,-982,6076,-516,5883,-259,5957,-61,5940,109,6053,233,5893,514,5928,689,5598,609,5118,854,4845,649,4538,190,4371,187,4141,55,3810,38,3424,-93,2933,81,2592,481,2006,742,1590,769,1542,331,1386,147,1260,95,1135,133,609,-51,391,86,212,99,-50,302,-136,519,-418,607,-504,689,-561,634,-503,357,-686,-11,-1018,-287,-1231,-252,-1341,-99,-1371,187,-1145,489,-1202,550,-1441,566,-1612,684,-1918,636,-2037,756,-1971,971,-2005,1319,-1907,1386,-1717,1322,-1682,1364,-1760,1463,-1793,1679,-2222,1735,-2353,1613,-2590,1541,-2759,1581,-2849,1684,-2838,1838,-2682,2018,-2239,2078,-2139,2187,-2411,2356,-2589,2268,-2732,2281,-2909,2520,-2859,2711,-2929,2917,-2877,3044,-2616,3126,-2450,3068,-2345,3166,-2555,3239,-2910,3520,-2862,3775,-2697,3865,-2616,4438,-2844,4434,-2964,4163,-3066,4089,-3441,4157,-3556,4273,-3570,4517,-3511,4649,-3391,4702,-3013,4707,-2972,4771,-3170,4944,-3111,5159,-2916,5263,-2744,5218,-2653,5118,-2680,5250,-2967,5285,-3288,5423,-3392,5342,-3423,5085,-3623,4985,-3783,5006,-3969,5227,-4077,5179,-3757,4817,-3734,4651,-3850,4532,-4063,4511,-4270,4333,-4592,4301,-4917,4455,-5031,4739,-5238,4870,-5283,4762,-5083,4463,-5031,4271,-4725,3842,-4523,3800,-4344,3906,-4222,3866,-4168,3749,-4212,3611,-4547,3391,-4139,3222,-3965,2963,-3976,2685,-3752,2648,-3666,2484,-3413,2326,-3338,2088,-3176,2008,-3116,1867,-2997,1794,-3002,1568,-2845,1352,-2847,1188,-2721,1266,-2559,1245,-2453,1077,-2471,963,-2720,748,-2931,768,-3043,859,-3105,707,-3022,624,-2991,461,-3183,277,-3398,402,-3345,674,-3470,828,-3453,1006,-3615,1088,-3786,949,-3788,797,-3859,702,-4251,654,-4356,820,-4307,1022,-4222,1107,-4001,1168,-4201,1291,-4234,1620,-4354,1807,-4548,1823,-4791,2095,-4649,1796,-4662,1648,-4747,1566,-5161,1418,-5055,1082,-5107,890,-5007,696,-5009,571,-5235,163,-5392,142,-5560,238,-5650,397,-5641,595,-5560,707,-5608,751,-5691,555,-5859,534,-6064,704,-6140,1015,-6235,885,-6346,851,-6617,1019,-6765,1445,-6658,1765,-6709,1867,-6916,2084,-7199,1996,-7304,2045,-7489,2303,-7443,2513,-7698,2718,-7623,3004,-7491,3107,-7468,3338,-7327,3574,-7341,3639,-7617,3955,-7808,4014,-7963,4169,-8142,4542,-8099,4687,-7945,4768,-8228,4982,-8394,5339,-8325,5486,-8344,5656,-8189,5945,-8138,6246,-8178,6475,-8008,6726,-8270,6908,-8425,7284,-9086,7874,-9247,7853,-9606,8027,-9651,8139,-10068,8218,-10148,8312,-10172,8484,-10352,8648,-10290,8904,-10536,8946,-10638,9084,-10645,9196,-10860,9414,-11101,9457,-11211,9536,-11393,9894,-11339,10058,-11203,10087,-11343,10367,-11435,10321,-11550,10351,-11628,10457,-11673,10697,-11870,10622,-12046,10746,-12178,11120,-12188,11539,-12119,11676,-12187,11713,-12554,11562,-12881,11518,-12740,11109,-12842,10901,-13011,10800,-13026,10564,-13004,10365,-12864,10143,-12225,9491,-12042,8465,-11952,8272,-11513,7724,-11324,7583,-10699,7502,-10453,7362,-10451,7093,-10685,6914,-9840,6375,-9562,6092,-9204,5850,-8877,5440,-8761,5065,-8941,4674,-9031,4604,-9144,4612,-9400,4797,-9544,5177,-9821,5251,-10081,5477,-10310,5193,-10463,4878,-10048,4483,-10032,3916,-10193,3740,-10393,3759,-10578,3688,-10689,3277,-10957,3110,-11213,2788,-11609,2799,-11750,2925,-11905,2756,-12051,2459,-11970,2269,-11952,1961,-12135,1772,-12189,1560,-12292,1493,-12698,1583,-12889,1692,-13172,2089,-13393,2132,-13969,2655,-14407,2864,-14548,3043,-14603,3302,-14439,3599,-14131,3788,-14016,3751,-13949,3648,-13779,3733,-13580,3705,-13243,3420,-12632,3391,-12352,3487,-12086,3438,-11721,3534,-11556,3488,-11472,3790,-11187,3971,-11432,5146,-11716,5245,-12012,5523,-12018,5928,-12390,5928,-12465,6016,-12434,6173,-12613,6081,-12789,6131,-12834,6349,-12696,6466,-12800,6715,-13104,6815,-13286,6802,-13689,7178,-14038,7770,-14242,8003,-14323,8225,-14714,8442,-14740,8564,-14685,8653,-14894,8975,-14957,8844,-15074,8808,-15420,8967,-15412,9198,-15299,9278,-15075,9284,-15026,9452,-15106,9868,-15093,10281,-15634,10768,-15932,10945,-16590,10506,-17240,10437,-17703,10206,-17876,10046,-18315,9979,-18667,10091,-18980,10353,-19020,10471,-19203,10589,-19479,10641,-19867,10948,-20432,10729,-20644,10491,-20680,10262,-20615,9872,-20739,9726,-20847,9385,-21140,9229,-21757,9071,-22010,8929,-22923,8930,-23058,8853,-23049,8689,-23128,8605,-23418,8542,-24441,7686,-24482,7260,-24434,7115,-24295,6974,-24288,6726,-24440,6614,-25041,6412,-25433,5941,-25412,5785,-25497,5694,-25696,5657,-26081,5763,-26330,5684,-26714,5303,-27053,5133,-27173,5162,-27310,5304,-27633,5279,-27920,5435,-28161,5461,-28473,5633,-28888,5745,-29198,5614,-29596,5682,-29840,5447],[16,-1321,5116,-1288,5086,-1045,5241,-661,5080,-377,5059,-322,5165,-95,5330,-400,5353,-684,5454,-830,5350,-1115,5380,-1321,5116],[16,-3360,1511,-3428,1613,-3539,1468,-3742,1531,-3782,1689,-3718,1868,-3944,2083,-3871,1959,-3888,1809,-3831,1683,-3870,1548,-3798,1381,-3640,1253,-3521,1458,-3360,1511],[16,21568,-9171,21423,-9223,21212,-9042,21378,-9289,21504,-9317,21568,-9171],[16,15767,-24743,15762,-24613,15492,-24242,15468,-23653,15263,-23344,15226,-23517,15285,-23651,15233,-23782,15040,-23912,14875,-23819,14948,-23550,14836,-23406,14877,-23279,15069,-23154,15224,-23258,14936,-22282,14693,-22242,14564,-22024,14587,-21802,14685,-21705,14653,-21473,14773,-21240,14595,-20537,14157,-20078,14075,-19779,13448,-19376,13057,-18762,12880,-18644,12439,-17703,12e3,-17264,11596,-17028,11390,-17031,11057,-16826,10806,-16465,10607,-16302,10334,-15869,10378,-15647,10108,-15062,10190,-14859,10213,-14484,9921,-14061,9505,-13259,9159,-13012,8830,-12866,8608,-12850,8431,-12698,8384,-12530,8067,-12111,8069,-11992,8170,-11885,8146,-11782,8008,-11632,7881,-11639,7438,-11357,7385,-11206,7466,-10911,7050,-10278,6301,-9345,6084,-8962,5904,-8796,5486,-8886,5326,-9100,5163,-9178,4942,-9165,4717,-9018,4657,-9169,4975,-9553,4988,-9695,5159,-9989,5126,-10160,6488,-12557,7067,-13088,7042,-13274,6847,-13387,6842,-13618,7041,-14143,7179,-14303,7540,-14403,7861,-14729,8356,-15067,8337,-15327,8397,-15611,8784,-16150,8773,-16328,8694,-16401,8782,-16734,8783,-17245,8878,-17839,9137,-18588,9372,-18662,9848,-19046,9975,-19054,10363,-19322,10780,-20017,11082,-20768,11298,-21604,11524,-21948,11661,-22052,11748,-21981,11705,-21813,11753,-21430,11871,-21277,12073,-21302,12212,-21675,12434,-21745,12530,-21843,12460,-22085,12095,-22125,12290,-22449,12611,-22483,12939,-22671,13371,-22771,13973,-23422,14619,-23765,14847,-24113,14977,-24143,15304,-24457,15464,-24401,15619,-24497,15767,-24743],[16,22905,10385,22920,10022,23088,9917,23224,10026,23128,10070,22905,10385],[16,14109,10858,14514,10668,14735,10384,14879,10412,14974,10330,14973,9834,15048,9370,15256,9202,15320,9054,15990,8392,16428,8105,16744,7789,16910,7511,17135,7321,17366,7180,17558,7206,17778,7147,17921,7059,18047,6879,18030,6687,17598,6602,17393,6401,17386,5880,17473,5540,17385,5150,17198,5009,17182,4932,17422,4106,17598,3813,17856,3738,18460,3763,18597,3703,18790,3487,19319,3261,20021,3224,20344,3311,21644,4007,21268,4894,21021,5977,20840,6147,20632,6216,20627,6006,20731,5760,20704,5591,20599,5531,20482,5561,20344,5771,20265,5986,20341,6172,20247,6391,20276,6634,20141,6652,19969,6789,19711,7160,19642,7399,19625,8145,19238,8517,19009,8895,18926,9199,18951,9576,18875,9815,18772,9763,18610,9804,18394,9760,18081,10013,17871,9971,17742,10022,17637,10388,17399,10605,17097,11031,16635,11103,16535,11315,16567,11568,16421,11556,16221,11737,16197,11917,16247,12051,16586,12189,16698,12150,16752,12045,16752,11867,16666,11663,17061,11783,16985,12059,17198,12633,17509,12787,17979,12914,18108,13092,18173,13733,18031,14030,18038,14245,17953,14356,17695,14337,17546,14160,17395,14094,16675,14222,16238,13850,15997,13529,15640,13323,15579,13088,15282,12762,15319,12670,15275,12532,15045,12471,14820,12215,14810,11942,14647,11888,14497,11987,14318,11126,14109,10858],[16,19823,8293,20063,8106,20372,8206,20600,8085,20785,8201,20877,8398,21061,8431,20972,8529,20452,8788,20082,9335,19722,9184,19655,9039,19823,8293],[16,-921,7265,-850,7065,-658,6816,-627,6468,-419,6222,-22,6038,762,5917,1067,5990,1559,5853,1793,5867,1876,6071,2482,6415,2629,6576,3510,6951,4677,6947,4906,7124,5201,6995,5340,6690,5455,6652,5768,6779,5887,6740,6073,6588,6184,6321,6300,6413,6550,6409,6773,6324,6849,6223,7118,6157,7325,6231,7558,6089,7822,6047,8718,6355,8913,6276,9323,6232,10158,6785,10357,7202,9997,7996,9787,8036,9533,8267,9097,8324,8941,8515,8503,8761,7845,9327,7573,9468,7226,9522,6942,9751,6622,9778,6491,9877,6380,10086,6140,10185,5419,1e4,5214,10082,4890,9756,4609,9757,4473,9686,4360,9477,4037,9251,3674,9257,3296,9537,3426,10073,3286,10068,2995,10264,2877,10219,2690,10248,2572,10371,2622,10691,2967,10957,3304,11127,2966,11126,2707,11051,2023,11226,1838,11342,1787,11604,1676,11627,1571,11595,1283,11062,756,10573,783,10351,620,9700,504,9618,226,9585,-94,9186,-142,8311,-325,8027,-431,7997,-584,8053,-717,7794,-736,7380,-921,7265],[16,6113,10938,6516,10852,6521,11112,6683,11269,6759,11561,6858,11662,6614,11854,6499,12233,6620,12355,6836,12324,7049,12516,6579,12455,6075,12009,5773,11968,5638,11820,5367,11846,5061,11566,4900,11277,4762,11189,5106,10711,5268,10890,5445,10861,5572,10915,5994,10892,6113,10938],[16,13563,-20244,13759,-20069,13959,-20081,14351,-20393,14385,-20677,14206,-20811,13873,-20737,13598,-20553,13528,-20351,13563,-20244],[16,2812,-889,2923,-776,3363,-657,3382,-514,3497,-417,4164,-430,5041,-8,5153,-41,5228,-143,5171,-377,4687,-792,4825,-975,4780,-1161,4394,-1232,4306,-1371,3822,-1562,3724,-1666,3540,-1656,3473,-1593,3297,-1618,2987,-1468,2849,-1234,2812,-889],[16,-1937,-436,-1779,-55,-1597,7,-1456,-53,-1404,-180,-1460,-396,-1409,-540,-1540,-762,-1673,-814,-1857,-731,-1937,-436],[16,-2585,758,-2289,891,-2113,724,-2162,559,-2367,442,-2583,573,-2585,758],[16,-5111,-774,-5161,-641,-5094,-326,-4877,-90,-4709,-49,-4582,-102,-4524,-213,-4358,-163,-4249,-194,-4119,-408,-3638,-375,-3486,-462,-2992,-493,-2790,-653,-2389,-574,-2288,-657,-2264,-876,-2354,-1140,-2544,-1254,-3886,-1294,-4016,-1240,-4074,-1088,-4243,-987,-4968,-892,-5111,-774],[16,-4122,3294,-4059,3526,-3868,3575,-3684,3473,-3560,3237,-3560,3120,-3660,3008,-3902,2979,-4122,3294],[16,-13393,1018,-13395,1137,-13316,1224,-13086,1222,-12816,911,-12792,735,-12929,613,-13133,640,-13393,1018],[16,-15177,2379,-15047,2431,-14868,2329,-14825,2175,-14870,2051,-15083,2005,-15191,2090,-15237,2221,-15177,2379],[16,-17784,5330,-17643,5806,-17490,6150,-17512,6375,-17391,6635,-17519,7125,-17391,7565,-17274,7705,-17074,7736,-16962,7577,-17017,7405,-16531,7660,-16782,7991,-16757,8095,-16845,8427,-16781,8576,-16815,8737,-16769,8953,-16522,9222,-16042,9358,-15919,9602,-15689,9604,-15592,9436,-15730,8450,-16222,7640,-15952,7263,-15919,6632,-16113,6346,-16125,6072,-16445,5161,-16558,5066,-16691,5049,-16908,5171,-17070,4962,-17317,4919,-17744,5155,-17784,5330],[16,-21185,7420,-21014,7501,-20662,7359,-20555,7080,-20626,6910,-20828,6846,-21173,7109,-21238,7234,-21185,7420],[16,-22415,6891,-22552,7118,-22499,7308,-21864,7553,-21515,7515,-21449,7420,-21468,7301,-21308,7142,-21328,6968,-21415,6862,-21685,6599,-21881,6538,-22023,6578,-22225,6740,-22278,6870,-22415,6891],[16,-23599,6533,-23698,6752,-23482,6997,-23187,7021,-23057,6942,-23010,6844,-23041,6669,-23232,6537,-23151,6413,-23200,6260,-23355,6199,-23572,6287,-23631,6389,-23599,6533],[36,-30480,12947,-30202,13434,-30269,13624,-30168,14310,-30005,14520,-29799,14639,-29396,14710,-29185,14619,-28926,14767,-28310,14775,-28069,14637,-27866,14347,-26960,14051,-26095,13420,-25370,13261,-25119,13031,-24841,12978,-24485,12698,-24218,12692,-23247,14529,-23278,15005,-23171,15273,-23353,15594,-23412,15926,-23356,16352,-23586,16813,-24108,17339,-24116,17480],[36,24480,-7682,24130,-7685,23765,-7482,23026,-7266,22751,-7002,22358,-6898,22052,-6948,21769,-6877,21344,-6558,21006,-5985,20546,-5559,20447,-5265,19933,-4828,19558,-4977,19298,-4856,18928,-5216,18763,-5575,18840,-5799,19117,-6101,19468,-6710,19778,-7032,20091,-7141,20241,-7440,21129,-7912,21261,-8245,21530,-8260,21650,-8358,21909,-8164,22155,-8161,22689,-8496,22822,-8767,22785,-9085,22994,-9560,22918,-10145,23093,-10195,23265,-10388,23365,-10309,23375,-10102,23467,-9963,23629,-9850,23770,-9828,24024,-9950,24261,-9722,24480,-9644],[36,24480,-20710,24302,-20834,22309,-21880,21691,-22630,21295,-22808,20853,-22858,20300,-23348,19505,-23737,18488,-23986,17786,-24687,17287,-24799,16700,-25062,16478,-25094,16247,-25028,16270,-25459,16073,-25779,16769,-26448,17082,-26632,17193,-26681,17654,-26612,18577,-26050,19404,-26020,20363,-25386,20739,-25389,21548,-25032,22024,-25007,22404,-24862,23153,-24514,23402,-24314,23546,-24074,23859,-23868,24480,-23915],[36,-29591,5413,-29587,5201,-29666,5070,-29437,4645,-28772,4502,-28524,4336,-28284,4427,-28027,4384,-27866,4178,-27858,3981,-27458,3830,-27011,3919,-26878,4060,-26559,4200,-25962,4279,-25637,4204,-24987,4438,-24476,4524,-23116,4294,-22798,4406,-22271,4249,-21940,4303,-21004,4020,-20660,3731,-20439,3796,-20163,3768,-19953,3912,-19604,3914,-19340,3690,-19118,3767,-18819,3715,-18320,3424,-17969,3339,-17414,3546,-16738,3562,-16198,3222,-16063,2999,-15674,3049,-15473,2864,-15370,2450,-15191,2606,-14877,2582,-14707,2448,-14626,2144,-14724,1914,-14992,1798,-15284,1901,-15433,2216,-15861,1750,-16086,1635,-15715,1180,-15680,624,-15781,368,-15699,209,-15711,-6,-15941,-264,-16238,-338,-16404,-279,-16596,-413,-16338,-480,-16135,-703,-16055,-935,-16075,-1316,-15691,-1514,-15287,-1860,-14382,-1928,-13571,-2299,-13335,-2550,-12757,-2755,-12465,-3089,-12393,-3331,-12416,-3628,-12262,-4e3,-10926,-4450,-10415,-4717,-10075,-4937,-9463,-5515,-9105,-5392,-8808,-5024,-8963,-4310,-8896,-3959,-8668,-3599,-8046,-3132,-7498,-2913,-7215,-2914,-6794,-2751,-6069,-2899,-5360,-3215,-5185,-3390,-5149,-3705,-4891,-3739,-4432,-3952,-3977,-3946,-3573,-4082,-3332,-4511,-2812,-4444,-1868,-4654,-1423,-4771,-1253,-4936,-1014,-4908,-759,-5072,-424,-5094,113,-5350,1095,-4647,1975,-4476,2458,-4613,2664,-4539,2895,-4567,3551,-5017,3897,-4878,4381,-4925,4675,-4792,4950,-4391,5103,-3898,5184,-3252,5537,-2367,5602,-1998,5721,-1837,5744,-1556,5945,-1254,5863,-982,5886,-613,5725,-431,5683,-259,5802,264,5721,407,5526,422,5119,628,4723,80,4915,169,5173,171,5370,20,5436,-202,5313,-519,4951,-793,5033,-1026,4991,-1206,4814,-1380,4521,-1428,3792,-1854,3234,-1808,2959,-1686,2659,-1297,2600,-950,2664,-739,3182,-475,3326,-281,2815,-82,2475,306,1789,569,1698,194,1458,-49,609,-251,98,-66,-192,160,-299,357,-519,-121,-927,-465,-1213,-488,-1238,-685,-1398,-904,-1738,-1008,-2079,-760,-2185,-1248,-2481,-1444,-3945,-1489,-4158,-1382,-4313,-1182,-5059,-1071,-5258,-910,-5361,-641,-5248,-187,-4897,122,-4709,151,-4229,17,-4011,-182,-3626,-176,-3399,-268,-2929,-303,-2709,-427,-2337,-381,-2127,-545,-2119,-322,-1961,45,-1570,204,-1517,382,-1668,472,-1997,452,-2216,283,-2481,255,-2797,541,-2906,217,-3173,77,-3505,206,-3585,329,-3620,689,-3844,487,-4293,455,-4538,706,-4514,1035,-4389,1232,-4477,1576,-4650,1391,-4915,1272,-4798,633,-5011,107,-5332,-66,-5664,67,-5843,327,-6072,430,-6264,659,-6540,704,-6815,949,-6958,1374,-6905,1766,-6988,1840,-7340,1829,-7596,2075,-7696,2442,-7830,2543,-7904,2794,-7571,3598,-8152,4103,-8327,4434,-8284,4763,-8568,5202,-8606,4884,-8771,4570,-9102,4398,-9541,4655,-9699,5009,-10074,5176,-10215,4951,-9832,4481,-9841,3855,-9925,3714,-10109,3559,-10404,3553,-10538,3146,-10828,2954,-11103,2621,-11347,2564,-11742,2634,-11826,2448,-11754,1928,-12125,1349,-12397,1299,-12804,1414,-13049,1561,-13262,1902,-13584,2016,-14104,2496,-14590,2763,-14738,2980,-14800,3338,-14608,3707,-14147,3988,-13503,3890,-13179,3636,-12783,3592,-11702,3734,-11623,3921,-11449,4075,-11598,4981,-12108,5324,-12207,5466,-12233,5718,-12485,5752,-12614,5880,-12919,5979,-13054,6283,-12942,6539,-13364,6618,-13858,7072,-14497,8119,-14741,8188,-14879,8328,-14920,8641,-15092,8609,-15475,8748,-15555,8348,-15952,7664,-15753,7287,-15719,6619,-15909,6269,-16160,5312,-16361,4947,-16584,4855,-16844,4898,-17067,4742,-17281,4711,-17848,4956,-17964,5173,-17968,5435,-17597,6635,-17699,6973,-17693,7292,-17554,7680,-17387,7869,-17119,7947,-16958,7895,-17042,8471,-16883,9140,-16608,9403,-16195,9537,-15919,9822,-15577,9770,-15393,9453,-15224,9492,-15286,10189,-15955,10733,-16507,10324,-17190,10243,-17773,9875,-18274,9783,-18778,9925,-19181,10323,-19514,10432,-19919,10699,-20328,10553,-20452,10426,-20415,9863,-20640,9310,-21022,9061,-21675,8886,-21944,8740,-22838,8727,-23001,8451,-23339,8344,-23906,7913,-24262,7581,-24275,7246,-24067,6880,-24121,6615,-24370,6427,-24892,6267,-25211,5890,-25299,5595,-25468,5488,-25739,5461,-26079,5553,-26243,5501,-26604,5137,-27021,4936,-27162,4941,-27378,5095,-27696,5090,-28858,5530,-29192,5414,-29470,5487,-29591,5413],[36,4513,-21,4204,-135,3635,-220,4104,-238,4513,-21],[36,-8589,5284,-8536,5713,-8392,6002,-8381,6492,-8294,6668,-8455,6825,-8555,7122,-9136,7649,-9328,7671,-9794,7955,-9994,7967,-10232,8096,-10538,8573,-10559,8737,-10726,8840,-10850,9121,-11385,9437,-11587,9844,-11535,10131,-11669,10190,-11821,10421,-12165,10558,-12347,10976,-12382,11417,-12620,11340,-12541,11097,-12640,10841,-12819,10666,-12809,10419,-12083,9650,-11779,8374,-11235,7766,-10641,7693,-10405,7588,-10230,7304,-10235,7089,-10337,6913,-9708,6525,-9092,6016,-8699,5532,-8589,5284],[36,-2408,1380,-2257,1085,-2202,1072,-2224,1308,-2100,1502,-2408,1380],[36,-2858,2128,-3112,2512,-3110,3037,-2919,3250,-3112,3505,-3022,3894,-3590,4009,-3713,4139,-3767,4355,-4207,4143,-4630,4103,-4545,4038,-4217,4089,-4088,4016,-3973,3776,-3558,3634,-3390,3350,-3356,3118,-3461,2908,-3633,2808,-3271,2468,-2949,2023,-2858,2128],[36,14688,-23575,14653,-23276,14910,-22992,14897,-22800,14795,-22476,14527,-22364,14375,-22089,14449,-21467,14570,-21197,14503,-20862,14241,-21008,13848,-20945,13491,-20729,13346,-20465,13414,-20103,13685,-19884,13839,-19858,13259,-19461,12634,-18638,12259,-17834,11867,-17421,11545,-17239,11323,-17220,10926,-16978,10440,-16413,10155,-15958,10101,-15506,9913,-15107,10014,-14542,9542,-13699,9314,-13348,8778,-13073,8474,-13007,8289,-12840,7880,-12183,7924,-11842,7268,-11464,7193,-11304,7225,-10961,5935,-9098,5754,-9012,5410,-9289,5093,-9368,5349,-9926,5350,-10140,6642,-12419,7243,-12993,7265,-13285,7043,-13562,7228,-14054,7318,-14147,7657,-14241,8535,-14978,8581,-15527,8981,-16114,8908,-16475,8981,-17212,9079,-17811,9287,-18435,9479,-18493,10535,-19219,11121,-20301,11470,-21492,11535,-21553,11567,-21357,11769,-21105,11894,-21059,12151,-21113,12316,-21294,12387,-21515,12635,-21642,12719,-21777,12680,-22139,12531,-22267,13468,-22596,14103,-23264,14688,-23575],[36,14440,10957,15154,10418,15246,9486,15487,9185,16114,8559,16567,8248,17258,7479,17398,7389,17873,7324,18217,6985,18268,6839,18178,6553,17595,6364,17663,5479,17574,5084,17403,4873,17731,3968,18478,3962,18730,3853,18920,3644,19374,3454,19995,3424,20269,3498,21373,4105,21079,4829,20902,5547,20756,5377,20487,5341,20362,5401,20159,5694,20066,5975,20108,6177,20049,6478,19689,6804,19459,7293,19427,8028,19072,8406,18811,8855,18726,9202,18750,9565,18364,9562,18025,9794,17726,9796,17595,9887,17464,10281,16984,10837,16504,10952,16327,11385,16041,11650,16010,12025,16162,12247,16578,12388,16860,12262,17051,12768,17824,13073,17975,13542,17823,14147,17496,13907,16741,14022,16127,13376,15827,13193,15516,12693,15431,12406,15046,12137,14966,11816,14646,11691,14440,10957],[36,20003,8417,20099,8328,20355,8406,20606,8333,20655,8437,20327,8632,20012,9088,19852,8993,20003,8417],[36,-581,7249,-661,7150,-468,6879,-415,6504,-319,6397,35,6232,782,6116,1138,6183,1582,6055,2569,6768,3570,7162,4370,7131,4594,7159,4792,7306,5029,7306,5329,7149,5461,6875,5891,6961,6284,6610,6656,6591,7068,6383,7388,6421,7815,6251,8659,6550,9288,6453,10003,6919,10147,7199,9869,7806,9676,7869,9468,8068,8981,8159,7725,9163,7163,9332,6901,9552,6533,9599,6117,9980,5808,9856,5280,9817,4875,9543,4669,9563,4502,9335,4072,9049,3609,9067,3140,9400,3087,9602,3190,9895,2974,10035,2580,10078,2391,10285,2386,10676,2541,10883,1838,11087,1644,11281,1458,10959,970,10495,816,9628,641,9462,303,9392,100,9102,48,8248,-151,7910,-505,7789,-581,7249],[36,6316,11092,6566,11619,6333,11992,6183,11840,5897,11782,5701,11630,5436,11639,5027,11123,5101,11026,5572,11115,6316,11092],[36,-13578,941,-13582,1207,-13512,1323,-13272,1439,-13085,1436,-12856,1291,-12669,1053,-12579,808,-12608,656,-12874,421,-13119,427,-13382,596,-13578,941],[36,-22642,6869,-22747,7072,-22645,7444,-21871,7753,-21534,7748,-21306,7579,-21127,7694,-20671,7608,-20458,7434,-20355,7078,-20425,6847,-20603,6678,-20895,6658,-21161,6862,-21461,6527,-21840,6342,-22160,6433,-22642,6869],[36,-23696,6131,-23892,6804,-23606,7154,-23176,7221,-22960,7134,-22856,6995,-22818,6709,-23051,6126,-23191,6031,-23372,6e3,-23696,6131],[60,-30480,13469,-30475,13478,-30386,14410,-30187,14677,-29844,14875,-29221,14897,-28771,15036,-28251,15008,-27935,14836,-27697,14550,-26850,14265,-25982,13633,-25252,13470,-24350,12932,-23490,14598,-23462,15258,-23644,15865,-23621,16294,-23859,16771,-24323,17232,-24385,17467,-24380,17480],[60,24480,-7914,24312,-7952,22934,-7487,22622,-7224,21669,-7095,21145,-6693,20809,-6152,20343,-5686,20234,-5404,19903,-5134,19521,-5214,19372,-5158,19162,-5310,19031,-5631,19684,-6586,20260,-6972,20432,-7253,21211,-7671,21456,-7996,21639,-8048,21842,-7934,22231,-7934,22858,-8327,23049,-8691,23224,-9907,23545,-9625,24001,-9644,24298,-9426,24480,-9398],[60,24480,-21002,24433,-21035,22451,-22074,21854,-22806,21348,-23042,20941,-23098,20408,-23562,19601,-23957,18629,-24190,17868,-24913,16532,-25333,16417,-25723,16911,-26254,17195,-26419,17562,-26383,18484,-25828,19342,-25777,20321,-25150,20720,-25146,21456,-24810,22293,-24648,23034,-24302,23757,-23650,24102,-23601,24480,-23664],[60,-29406,5044,-29246,4810,-28715,4735,-28474,4603,-28112,4666,-27904,4590,-27738,4444,-27627,4160,-27397,4067,-26601,4437,-25651,4472,-24476,4764,-23116,4560,-22789,4646,-22242,4506,-21900,4540,-21003,4281,-20605,4009,-20252,4009,-19849,4170,-19528,4141,-19273,3982,-18737,3940,-17926,3587,-17466,3780,-16852,3820,-16439,3693,-15943,3299,-15594,3276,-15373,3130,-15210,2840,-14933,2844,-15041,3193,-14973,3560,-14810,3836,-14389,4165,-14165,4227,-13549,4150,-13102,3883,-12702,3835,-11885,3941,-11702,4190,-11816,4801,-12267,5145,-12465,5498,-13075,5796,-13237,6016,-13277,6354,-13627,6505,-14062,6945,-14681,7921,-14863,7981,-15158,8382,-15286,8420,-15661,7663,-15515,7316,-15480,6602,-15931,5241,-16207,4764,-17320,4474,-18017,4786,-18189,5088,-18216,5415,-17847,6693,-17952,7201,-17843,7615,-17523,8067,-17247,8169,-17178,9114,-16936,9434,-16711,9619,-16370,9725,-15985,10053,-15538,10003,-15954,10438,-16408,10106,-17113,10012,-17807,9603,-18226,9548,-18493,9553,-18911,9725,-19360,10147,-19954,10432,-20203,10343,-20221,9650,-20611,9013,-21865,8513,-22654,8495,-22849,8266,-23232,8117,-24028,7474,-23911,7188,-23565,7443,-22943,7400,-22605,7756,-22011,7973,-20760,7900,-20261,7572,-20134,7233,-20146,6869,-20521,6452,-20747,6397,-21132,6525,-21518,6193,-21792,6107,-22077,6118,-22640,6518,-22873,5965,-23105,5806,-23393,5761,-23846,5943,-24065,6337,-24748,6063,-24973,5801,-25123,5431,-25316,5293,-25623,5214,-26138,5283,-26472,4936,-26983,4699,-27772,4862,-28838,5276,-29351,5200,-29406,5044],[60,-15514,1799,-15697,1576,-15457,1066,-15465,-8,-15687,-393,-15967,-528,-15846,-745,-15830,-1162,-15183,-1640,-14293,-1705,-13482,-2070,-13187,-2355,-12668,-2532,-12271,-2930,-12101,-3818,-11390,-4014,-10291,-4512,-9416,-5263,-9076,-5013,-9200,-4272,-9119,-3870,-8837,-3430,-8135,-2909,-6794,-2511,-6002,-2668,-5255,-2999,-5011,-3213,-4919,-3494,-4339,-3719,-3587,-3810,-3290,-4024,-3189,-4223,-2766,-4208,-1400,-4522,142,-5069,971,-4442,1949,-4238,2453,-4355,2944,-4331,3579,-4727,3897,-4638,4353,-4679,4637,-4466,4790,-4146,4957,-3176,5672,-1221,5637,-709,5550,-606,5248,-871,5207,-1311,4921,-1595,3875,-2079,3096,-2011,2623,-1721,2370,-1066,2465,-606,2819,-351,2335,97,1976,261,1577,-257,609,-491,35,-306,-252,-100,-492,-426,-1004,-737,-1229,-1073,-1562,-1245,-1904,-1207,-2069,-1481,-2405,-1671,-3985,-1726,-4236,-1626,-4430,-1415,-5139,-1298,-5566,-852,-5533,-274,-6395,415,-6928,708,-7173,1250,-7196,1561,-7440,1611,-7805,1957,-8120,2593,-8143,2814,-7861,3542,-8207,3770,-8567,4443,-8903,4184,-9118,4159,-9586,4367,-9612,3783,-9753,3548,-10206,3291,-10357,2988,-10970,2421,-11542,2347,-11510,1935,-11605,1663,-11994,1147,-12401,1063,-12387,562,-12807,191,-13160,190,-13553,428,-13845,1070,-13689,1484,-13403,1648,-14332,2360,-14417,2379,-14433,1927,-14719,1623,-15229,1590,-15514,1799],[60,-2241,29,-2695,98,-2884,-71,-2682,-162,-2304,-147,-2241,29],[60,-3696,69,-3865,235,-4062,202,-3895,75,-3696,69],[60,-8707,5916,-8589,6618,-8757,6989,-9226,7407,-10392,7917,-11060,8985,-11417,9123,-11594,9318,-11806,9734,-11831,10018,-12345,10400,-12478,10653,-12576,10496,-11805,9620,-11620,8602,-11383,8235,-11128,7986,-10571,7923,-10283,7794,-10079,7594,-9991,7322,-10021,6990,-9550,6706,-8707,5916],[60,14441,-23172,14652,-22839,14148,-22166,14122,-21887,14274,-21244,13734,-21158,13211,-20765,13088,-20342,13122,-20143,13360,-19833,13135,-19685,12518,-18894,12051,-17979,11707,-17610,10776,-17166,10241,-16546,9940,-16065,9873,-15597,9706,-15278,9663,-15014,9775,-14611,9343,-13849,9141,-13529,8350,-13212,8120,-13009,7653,-12259,7624,-11987,7065,-11592,6958,-11356,6979,-11023,5733,-9294,5420,-9549,5599,-10096,6827,-12254,7454,-12880,7491,-13365,7317,-13607,7441,-13922,7881,-14107,8750,-14871,8801,-15426,9217,-16070,9219,-17171,9461,-18240,10741,-19096,11184,-19843,11576,-20961,11855,-20823,12314,-20934,12946,-21698,12928,-22138,13585,-22386,14441,-23172],[60,14742,11044,15370,10523,15417,9823,15670,9348,16734,8420,17405,7668,18051,7501,18421,7111,18483,6614,18355,6391,18146,6243,17841,6197,17892,5405,17671,4791,17873,4184,18500,4201,19439,3686,19965,3664,21058,4216,20767,5132,20426,5109,20218,5209,19978,5522,19826,5962,19819,6338,19344,6908,19203,7394,19192,7920,18664,8597,18488,9317,17637,9574,17418,9725,17243,10145,16854,10596,16347,10770,16101,11246,15824,11547,15758,11886,15887,12303,16241,12559,16708,12607,16874,12931,17054,13065,17671,13276,17690,13733,17377,13655,16818,13762,16001,13006,15617,12255,15290,12050,15152,11664,14848,11475,14742,11044],[60,-356,7159,-172,6593,103,6465,782,6360,1185,6418,1516,6325,2484,6993,3371,7368,4344,7374,4906,7564,5345,7424,5603,7192,5999,7177,6415,6858,7071,6647,7464,6648,7807,6495,8619,6787,9216,6705,9876,7188,9681,7602,9379,7830,8857,7954,7582,8968,7087,9105,6797,9314,6428,9383,6074,9715,5338,9563,5084,9361,4764,9300,4148,8822,3520,8844,2938,9271,2876,9779,2538,9835,2304,9987,2155,10232,2159,10750,1701,10894,1222,10379,1021,9504,765,9257,446,9166,352,9024,246,8100,18,7741,-280,7580,-356,7159],[60,6175,11371,6245,11614,5463,11337,6175,11371],[90,-30480,14781,-30414,14873,-29900,15169,-28833,15330,-28178,15299,-27490,14791,-26713,14531,-25858,13911,-25104,13731,-24440,13362,-23784,14695,-23931,16243,-24045,16535,-24592,17099,-24685,17450,-24674,17480],[90,24480,-8218,24334,-8251,23137,-7897,22462,-7502,21622,-7403,20896,-6860,19993,-5606,19844,-5491,19438,-5497,19392,-5593,19928,-6393,20472,-6760,20667,-7043,21152,-7268,21631,-7697,22326,-7649,23064,-8109,23288,-8463,23496,-9335,23905,-9317,24480,-9111],[90,24480,-21317,22629,-22316,22058,-23026,21043,-23397,20543,-23830,19721,-24232,18825,-24437,17970,-25195,16770,-25647,17089,-26010,17447,-26097,18368,-25552,19266,-25471,20269,-24855,20695,-24842,21342,-24533,22153,-24381,22885,-24037,23630,-23379,24148,-23304,24480,-23363],[90,-25678,4786,-24484,5064,-23470,4900,-21857,4837,-20909,4565,-20515,4324,-19718,4472,-18648,4227,-17936,3919,-17520,4076,-16567,4074,-15831,3617,-15326,3451,-15063,3997,-14524,4433,-14188,4526,-13502,4447,-12736,4141,-12069,4211,-12006,4304,-12088,4617,-12703,5264,-13270,5568,-13556,6116,-14316,6786,-14896,7684,-15206,7900,-15318,7651,-15181,6581,-15696,5023,-16013,4534,-16396,4344,-17368,4178,-18228,4573,-18469,4982,-18511,5472,-18175,6709,-18225,7386,-17996,7990,-17570,8374,-17457,9223,-17114,9664,-17732,9312,-18565,9262,-19890,10027,-19944,9535,-20201,8996,-20644,8644,-21618,8295,-20703,8194,-20016,7744,-19815,7070,-20029,6473,-20394,6180,-21088,6156,-21731,5813,-22160,5829,-22508,6028,-22650,5764,-22999,5526,-23418,5462,-24032,5708,-24208,5911,-24591,5791,-24903,5227,-25193,5019,-25603,4915,-26020,4973,-26203,4780,-25678,4786],[90,-11202,2040,-11578,1143,-12041,812,-12112,443,-12337,129,-12724,-98,-13210,-106,-13767,218,-14076,733,-14145,1064,-13951,1621,-14158,1808,-14585,1354,-15193,1291,-15173,-75,-15300,-404,-15559,-661,-15524,-1e3,-15050,-1366,-14182,-1426,-12557,-2253,-12006,-2790,-11865,-3610,-10577,-4020,-9743,-4511,-9437,-4842,-9454,-3960,-9047,-3216,-8246,-2630,-6794,-2211,-5917,-2381,-5121,-2731,-4660,-3249,-4268,-3422,-3492,-3525,-3013,-3897,-1305,-4237,114,-4722,817,-4184,1756,-3958,2911,-4012,3606,-4386,4318,-4371,4504,-4051,4672,-3081,5092,-1823,3978,-2361,3601,-2413,2604,-2106,2127,-1397,2060,-950,2299,-337,2117,-141,1731,-515,894,-745,447,-778,-182,-527,-1251,-1454,-1737,-1549,-2310,-1956,-4034,-2022,-4596,-1695,-5202,-1594,-5564,-1372,-5855,-935,-5869,-441,-7278,671,-7493,1320,-7928,1626,-8408,2508,-8438,2886,-8224,3411,-8682,3966,-9310,3903,-9327,3692,-9613,3260,-9975,3045,-10805,2171,-11202,2040],[90,-8920,6552,-9116,6918,-9686,7239,-9695,7149,-8920,6552],[90,-10973,8270,-11047,8416,-11343,8771,-11150,8424,-10973,8270],[90,13860,-22224,13905,-21504,13484,-21367,12953,-20919,12788,-20351,12921,-19895,12202,-18964,11802,-18161,11436,-17798,10510,-17329,9676,-16207,9387,-15227,9448,-14650,9086,-14015,8905,-13742,8196,-13470,7821,-13111,7655,-13659,8056,-13864,8959,-14635,9095,-15328,9512,-16016,9516,-17120,9698,-18013,10998,-18942,11783,-20535,12139,-20534,12479,-20683,13229,-21599,13273,-21986,13860,-22224],[90,7306,-12309,7335,-12156,7028,-11988,7067,-12064,7306,-12309],[90,6661,-11333,6661,-11082,5902,-10008,6136,-10462,6661,-11333],[90,15131,11102,15639,10655,15715,9883,15888,9557,17190,8396,17559,7931,18193,7765,18676,7269,18804,6906,18769,6523,18577,6189,18146,5944,18177,5313,17993,4745,18065,4507,18812,4426,19550,3970,20064,4002,20676,4345,20525,4808,20039,4969,19721,5367,19538,6179,19005,6938,18901,7799,18393,8468,18202,9058,17197,9522,16689,10314,16381,10398,15974,10751,15487,11666,15104,11250,15131,11102],[90,16380,12887,16521,12920,16653,13134,17098,13392,16893,13424,16380,12887],[90,189,6756,1437,6660,2379,7274,3276,7653,4323,7677,4906,7864,6104,7458,6549,7150,7796,6816,8570,7083,9123,7e3,9513,7255,9218,7556,8698,7699,7402,8723,6294,9115,5977,9344,5457,9263,4237,8535,3409,8565,2816,8944,2554,9523,2092,9775,1796,10526,1502,10220,1279,9350,665,8898,514,7966,8,7366,-21,7190,189,6756],[128,-30480,15274,-30372,15394,-29970,15543,-28086,15667,-27266,15112,-26538,14869,-25719,14276,-24917,14062,-24618,13843,-24157,14809,-24169,15247,-24324,16178,-24932,16929,-25064,17429,-25056,17480],[128,24480,-8604,24361,-8630,23699,-8502,23755,-8918,24480,-8730],[128,24480,-21747,22863,-22617,22427,-23202,21918,-23540,21195,-23760,20714,-24169,19873,-24580,19032,-24775,18649,-25126,19154,-25094,20203,-24480,21977,-24043,22689,-23704,23468,-23035,24205,-22928,24480,-22980],[128,12050,-20158,12423,-20248,12473,-19941,11487,-18377,10351,-17697,9929,-17195,10016,-17745,11324,-18746,12050,-20158],[128,-22666,5306,-21083,5023,-20403,4719,-19718,4852,-18710,4633,-18884,5545,-18631,6296,-18599,7452,-18308,8208,-17941,8597,-17897,8905,-18657,8893,-19585,9424,-19893,8774,-20278,8420,-19705,7963,-19514,7549,-19435,7042,-19683,6303,-20234,5835,-21e3,5761,-21655,5441,-22363,5520,-22666,5306],[128,-14802,6846,-15410,4734,-15925,4166,-15666,3974,-15534,3952,-14894,4649,-14217,4905,-12647,4574,-13002,5007,-13516,5279,-14802,6846],[128,-13972,-116,-14510,987,-14792,904,-14803,-161,-15142,-790,-14915,-963,-14036,-1076,-12416,-1901,-11748,-2479,-11476,-3294,-9845,-4003,-9480,-3147,-8966,-2647,-8387,-2278,-6982,-1845,-5810,-2016,-4857,-2442,-4379,-2949,-3372,-3165,-2843,-3521,51,-4291,875,-3742,1875,-3562,2980,-3639,3676,-3994,4118,-3993,4478,-2530,3573,-2792,2393,-2422,1887,-1815,1680,-954,609,-1171,-108,-981,-1081,-1794,-2595,-2382,-4096,-2397,-4795,-2043,-5377,-1935,-5934,-1534,-6211,-1067,-6278,-623,-7411,229,-7826,1065,-8397,1623,-8773,2401,-8702,3328,-8831,3519,-9011,3498,-9340,2996,-10861,1739,-11264,928,-11715,541,-12118,-185,-12618,-463,-13274,-480,-13972,-116],[128,16626,9790,16109,10126,16166,9817,16706,9288,17744,8306,18095,8225,17870,8783,16917,9265,16626,9790],[128,20166,4494,19481,5029,19005,6188,18583,5738,18470,4887,19012,4753,19606,4349,20166,4494],[128,712,7545,419,7116,1365,7074,3165,8016,4258,8064,4915,8244,7193,7353,7799,7237,8421,7437,7207,8389,5861,8945,4357,8175,3349,8183,2555,8667,2221,9232,1769,9589,1412,8908,1012,8626,712,7545]],rivers:[[3467,12112,3777,12771,3890,12864,4589,12950,4576,13298],[3962,-13259,4020,-13983,3689,-14576,3436,-14754,3238,-14671,3141,-14712,2491,-15398,2178,-15938],[9332,-26548,9822,-26889,10559,-27104,10632,-27500],[8595,270,9189,350,9755,190,9934,-26,10300,-261,10960,-1077],[23779,12030,23652,12273,23748,12364,23737,12523,23506,12749,23775,13057],[23779,12030,23661,12143,23552,12477,23136,12593,22996,12850,22765,13040],[2082,-6478,1997,-6287,2155,-5952,2143,-5610,2540,-5215,2693,-4935],[-8777,13958,-8411,13586,-7412,13479,-7663,12805,-7644,12344,-7748,12183,-7759,11833,-7939,11566,-7848,11094,-7746,10986,-7808,10864,-7615,10708,-7156,10650,-6866,10489,-6815,10218,-6603,10106,-6542,9949,-6033,10054,-5616,9842,-5482,9694,-5147,9852,-5038,9783,-4972,9689,-5117,9666,-5173,9553,-4777,9128,-4915,8993,-4884,8864,-4636,8892,-3094,8604,-2669,8616,-2010,9009,-1530,9090,-1270,9052,-910,9185,-733,9357,-799,9629,-926,9777,-775,10398,-616,10499,-431,10322,-188,10257],[9247,3199,9580,3161,9801,2899,9841,2692,10002,2632,11213,2647,11282,2400,11642,2270,11814,2001],[4576,13296,4534,13560,4611,13696,4535,13907,3072,14599],[-15332,15144,-15170,14972,-15020,14944,-14448,15020,-13373,15432,-12648,15417,-12342,15622,-12027,15445],[-8777,13958,-8890,14092,-9281,14196,-9455,14408,-9912,14525,-10267,14325,-10675,14413,-11593,15040,-11759,15296,-12026,15453],[-26191,12575,-26102,12312,-25953,12246,-25823,12294,-25730,12148,-25423,11970,-25242,11614,-24805,11302,-23916,9695,-23652,9604,-23516,9684,-23404,9597,-23418,9467,-23255,9372,-23241,9248,-23379,9129,-23432,8931,-23192,8760],[4007,-27500,4189,-26646,4195,-25329,3953,-24878,3950,-24645,3620,-24225,3475,-23756,3754,-23020,3796,-22467],[5986,-26587,5925,-26018,5714,-25781,5704,-25569,5529,-25389,5441,-25004,5174,-24881,5059,-24676,5030,-24386,5113,-24088,5006,-23835,4510,-22962,3796,-22467],[-9476,17006,-9326,16624,-9422,16341,-9848,16325,-9929,16470,-10236,16597,-10362,16861,-10569,17005,-10399,17332,-10575,17500],[15550,-3934,16573,-4214,17479,-3973],[10960,-1077,11132,-1096,11705,-891,12002,-1085,12219,-1024,12259,-1262,12467,-1508,12619,-1492,12631,-1618,12797,-1792,13532,-1903,14018,-2202,14175,-2432,14231,-2799,14641,-3694,14875,-3848,15554,-3933],[8444,3559,8182,3421,8129,3234,8765,3063,8936,2814,8619,2268,7865,1903,7842,1600,8016,1303],[10544,5340,10462,5145,9502,4889,9589,4674,9506,4523,8891,4582,8131,4235,8090,4116,8389,3851],[15660,-2557,15876,-2841,15927,-3170,16166,-3656,16462,-3996,16453,-4166],[-27105,-25924,-27203,-26342,-27049,-26702,-26734,-26804,-25971,-27419,-25575,-27500],[-30500,-18640,-30294,-18857,-30444,-19302,-30282,-19491,-30122,-19949,-29864,-20266,-29715,-20800,-29046,-21594,-28957,-22464,-28746,-22553,-27944,-23674,-27519,-24011,-27318,-24308,-26941,-24635,-26879,-24882,-26966,-25121],[3796,-22467,3931,-21781,4248,-21494,4878,-21217,5073,-20983,5100,-20650,5287,-20309,5284,-19696,5234,-19510,5033,-19324,4887,-19016,4817,-18542,4639,-18275,4254,-18193,3517,-18901,3273,-18995,3203,-19223,2647,-19818,2297,-19908,1934,-19748,1608,-19050,1544,-18305,1427,-17960,1662,-17757,1676,-17485,1620,-17360,1437,-17265,1383,-17047,1437,-16871,1652,-16729,1776,-16422,2056,-16173,2178,-15938],[3962,-13259,3916,-12099,3572,-11765,3517,-11528,3779,-11171,3741,-10895,3236,-10970,3019,-10840,2325,-9908,1848,-9426,1834,-8888,1708,-8619,1854,-7993,2156,-7442,2210,-6885,2155,-6511],[-8206,15761,-7987,15620,-7832,15704,-7690,15861,-7679,16232,-7863,16815,-8566,17500],[-14964,14609,-15087,14672,-15275,14589,-15681,14671,-15845,14718,-15937,14860,-15783,15272,-15433,15846,-15060,16136],[-15060,16136,-14775,16488,-14767,16809,-14683,16968,-14742,17276,-14947,17288,-15086,17500],[2155,-6511,1782,-6259,1667,-5532,1324,-5040],[-17992,15288,-18036,15889,-18273,16467,-19036,16569,-19196,16822,-19177,17087,-19247,17224,-19595,17500],[17479,-3973,17918,-4410,18417,-4572,18563,-4826,18683,-4888],[-26097,9514,-26652,9182,-27601,9236,-27883,9520,-28198,9424,-28307,9478],[11814,2001,12009,1769,12327,1655,12242,1472,12626,1295,12726,1165,12846,890,12849,352,13197,-119,13587,-979,13699,-1070,14121,-1144,14173,-1401,14110,-1647,14229,-1897,14529,-2155,15075,-2344,15251,-2512,15660,-2557,15937,-2362,16481,-2480,16556,-2800,17009,-3085,17287,-3451,17448,-3944],[15838,17500,16513,16779,16588,16346,16590,16080,16506,15976,16575,15592,16832,14976,17037,14819,17136,14620,17065,14300],[-7234,15859,-7031,15959,-6570,15870,-6075,15967,-5336,16287,-5117,16495,-5065,17044,-4921,17252,-5077,17500],[11845,16881,11709,16668,11595,15672,11404,14964,11677,14862,12183,14939,12428,14873,12613,14756,12768,14444,13489,14001,13593,13807,14231,13436,14449,13177,14481,13029,14299,12327,14399,12196],[-19356,14989,-19352,15700,-19577,16021,-19817,16204,-19969,16219,-20544,15939,-21403,15920,-21676,16234,-22131,16361,-22674,16365],[-19357,14989,-19119,14735,-19024,14388,-18887,14234,-18900,13892,-19013,13704,-18958,13416,-19014,13118,-19221,12897,-19330,12882,-19442,12648,-19457,12534,-19308,12379,-19269,12424]]};var An={default:[41.01,28.97,"\u0130stanbul","Istanbul"],ev:{"concept-war-economy":[48.21,16.37,"Viyana \xF6nleri","Before Vienna"],"concept-ayan-decentralization":[38.61,27.43,"Manisa (Karaosmano\u011Fullar\u0131)","Manisa (the Karaosmano\u011Flu family)"],"1770-cesme":[38.32,26.25,"\xC7e\u015Fme","\xC7e\u015Fme"],"1774-kucuk-kaynarca":[44,27.2,"K\xFC\xE7\xFCk Kaynarca","K\xFC\xE7\xFCk Kaynarca"],"concept-eastern-question":[44.6,34.2,"K\u0131r\u0131m ve Karadeniz","Crimea and the Black Sea"],"1789-french-revolution":[45.5,6.5,"Fransa y\xF6n\xFCnden","From the direction of France"],"1793-permanent-embassies":[47.4,13,"Viyana, Paris, Londra, Berlin","Vienna, Paris, London, Berlin"],"1798-napoleon-egypt":[31.2,29.92,"\u0130skenderiye","Alexandria"],"1804-serbian-revolt":[44.3,20.6,"Belgrad Pa\u015Fal\u0131\u011F\u0131","The Pashalik of Belgrade"],"1811-mehmed-ali-egypt":[30.04,31.24,"Kahire","Cairo"],"1807-kabakci-revolt":[41.2,29.1,"Bo\u011Faz kaleleri, \u0130stanbul","The Bosphorus forts, Istanbul"],"1808-mahmud-ii-accession":[41.01,28.97,"Topkap\u0131 Saray\u0131","Topkap\u0131 Palace"],"1821-greek-revolt":[37.5,22.37,"Mora (Tripoli\xE7e)","Morea (Tripolitsa)"],"1827-navarino":[36.93,21.68,"Navarin","Navarino"],"1829-edirne-treaty":[41.68,26.56,"Edirne","Edirne"],"1831-mehmed-ali-crisis":[37.87,32.49,"Konya ve K\xFCtahya yolu","The road through Konya and K\xFCtahya"],"1838-balta-limani":[41.1,29.05,"Baltaliman\u0131","Baltaliman\u0131"],"1840-london-convention":[33.89,35.5,"Beyrut ve Akka k\u0131y\u0131s\u0131 (karar Londra\u2019da)","The coast of Beirut and Acre (decided in London)"],"1853-crimean-war":[44.6,33.5,"Sivastopol","Sevastopol"],"1860-lebanon-civil-strife":[33.85,35.86,"L\xFCbnan ve \u015Eam","Lebanon and Damascus"],"1864-vilayet-law":[43.85,25.97,"Rus\xE7uk (Tuna Vilayeti)","Ruse (Danube Province)"],"1867-mustafa-fazil-letter":[45.6,5.9,"Paris\u2019ten","From Paris"],"1873-vatan-yahut-silistre":[44.12,27.26,"Silistre (oyunun sahnesi)","Silistra (the setting of the play)"],"1875-herzegovina-revolt":[43.2,18.1,"Hersek ve Bulgaristan","Herzegovina and Bulgaria"],"1877-russo-ottoman-war":[43.42,24.62,"Plevne","Plevna"],"1878-berlin-treaty":[45.8,16.2,"Berlin\u2019de \xE7izilen Balkanlar","The Balkans, redrawn in Berlin"],"1882-british-occupation-egypt":[30.6,32.27,"Tel el-Kebir, S\xFCvey\u015F yolu","Tel el-Kebir, on the road to Suez"],"1891-hamidiye-regiments":[39,42.7,"Van ve Erzurum \xE7evresi","Around Van and Erzurum"],"1894-armenian-massacres":[38.3,41.4,"Sason","Sasun"],"1900-hijaz-railway":[30.2,35.73,"\u015Eam-Medine hatt\u0131","The Damascus to Medina line"],"1908-young-turk-revolution":[41.09,21.01,"Resne ve Manast\u0131r","Resen and Bitola"],"1911-tripoli-war":[32.89,13.19,"Trablusgarp","Tripoli"],"1912-balkan-wars":[40.64,22.94,"Selanik","Salonica"],"1914-sarikamis-caucasus-front":[40.33,42.59,"Sar\u0131kam\u0131\u015F","Sar\u0131kam\u0131\u015F"],"1914-world-war-entry":[44.6,33.6,"Karadeniz (Rus limanlar\u0131)","The Black Sea (Russian ports)"],"1915-armenian-deportations":[37.2,39.5,"Do\u011Fu Anadolu\u2019dan Suriye \xE7\xF6l\xFCne","From eastern Anatolia to the Syrian desert"],"1915-gallipoli":[40.24,26.28,"Gelibolu","Gallipoli"],"1916-arab-revolt":[21.42,39.83,"Mekke","Mecca"],"1918-mudros":[39.87,25.27,"Mondros, Limni","Mudros, Lemnos"],"1919-izmir-landing":[38.42,27.14,"\u0130zmir","\u0130zmir"],"1919-national-struggle":[41.29,36.33,"Samsun","Samsun"],"1920-grand-national-assembly":[39.93,32.86,"Ankara","Ankara"],"1922-great-offensive":[38.75,30.54,"Afyon, Dumlup\u0131nar","Afyon, Dumlup\u0131nar"],"1922-sultanate-abolished":[39.93,32.86,"Ankara","Ankara"],"1923-lausanne":[46,8.2,"Lozan","Lausanne"],"1923-republic":[39.93,32.86,"Ankara","Ankara"],"1924-caliphate-abolished":[39.93,32.86,"Ankara","Ankara"],"1875-bankruptcy":[41.01,28.97,"\u0130stanbul, Galata","Istanbul, Galata"],"1881-public-debt-administration":[41.01,28.97,"\u0130stanbul, Ca\u011Falo\u011Flu","Istanbul, Ca\u011Falo\u011Flu"],"1859-kuleli-plot":[41.06,29.05,"Kuleli, \u0130stanbul","Kuleli, Istanbul"],"1889-cup-founded":[41.01,28.98,"Asker\xEE T\u0131bbiye, \u0130stanbul","Military Medical School, Istanbul"],"1909-march-31-incident":[41.01,28.97,"\u0130stanbul","Istanbul"],"concept-turkism-gokalp":[40.64,22.94,"Selanik ve \u0130stanbul","Salonica and Istanbul"],"1812-plague":[41.01,28.97,"\u0130stanbul","Istanbul"],"1858-land-code":[37,35.3,"\xC7ukurova ve b\xFCt\xFCn ta\u015Fra","Cilicia and all the provinces"]}};var ld={type:"change"},bh={type:"start"},hd={type:"end"},Il=new Ri,cd=new gn,Y3=Math.cos(70*zi.DEG2RAD),Ge=new P,un=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6,Ll=class extends qr{constructor(t,e=null){super(t,e),this.state=le.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new nn,this._lastTargetPosition=new P,this._quat=new nn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mi,this._sphericalDelta=new mi,this._scale=1,this._panOffset=new P,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new P,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z3.bind(this),this._onPointerDown=$3.bind(this),this._onPointerUp=K3.bind(this),this._onContextMenu=i4.bind(this),this._onMouseWheel=Q3.bind(this),this._onKeyDown=t4.bind(this),this._onTouchStart=e4.bind(this),this._onTouchMove=n4.bind(this),this._onMouseDown=J3.bind(this),this._onMouseMove=j3.bind(this),this._interceptControlDown=s4.bind(this),this._interceptControlUp=r4.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=le.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ld),this.update(),this.state=le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=un:n>Math.PI&&(n-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ge.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<Y3?this.object.lookAt(this.target):(cd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(cd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?un/60*this.autoRotateSpeed*t:un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ge.copy(s).sub(this.target);let r=Ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Z3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function K3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hd),this.state=le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function J3(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(bh)}function j3(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Q3(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hd))}function t4(i){this.enabled!==!1&&this._handleKeyDown(i)}function e4(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=le.NONE;break}this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=le.NONE;break}this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(bh)}function n4(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function i4(i){this.enabled!==!1&&i.preventDefault()}function s4(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function r4(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Le=1768,Ce=1923,dd=.074,Bn=.07,we=i=>Math.max(0,(Math.min(i,Ce)-Le)*dd),on={deep:"#0d2a30",sea:"#123d47",ground:"#2c505a",paper:"#f7f3e8",cause:"#f2603c",effect:"#f3b53f",ink:"#151515"},ud=63.71,Dl=36*Math.PI/180,Th=29*Math.PI/180;function Ah(i,t){let e=i*Math.PI/180,n=t*Math.PI/180,s=Math.sqrt(2/(1+Math.sin(Dl)*Math.sin(e)+Math.cos(Dl)*Math.cos(e)*Math.cos(n-Th)));return[ud*s*Math.cos(e)*Math.sin(n-Th),-ud*s*(Math.cos(Dl)*Math.sin(e)-Math.sin(Dl)*Math.cos(e)*Math.cos(n-Th))]}var ra=12,wh=`
  float kTop=min(aSpan.y,uNow); float kAlive=step(aSpan.x+.0005,uNow+.001*step(aSpan.x,.0001)+step(aSpan.x,.0001));
  vec3 transformed=vec3(position.x, kAlive>.5 ? mix(aSpan.x, max(kTop,aSpan.x)+${Bn.toFixed(3)}, aK) : -3., position.z);`;function fd(i,t,e,n){let s=new El({canvas:i,antialias:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=is,s.shadowMap.autoUpdate=!1;let r=new Sr;r.background=new Ht(on.deep),r.fog=new Mr(on.deep,80,170);let a=new tn(30,1,.5,260),o=new Ll(a,i);o.enableDamping=!0,o.dampingFactor=.08,o.minDistance=9,o.maxDistance=92,o.maxPolarAngle=1.5,o.zoomSpeed=.7,o.rotateSpeed=.55,o.panSpeed=.7,r.add(new Vr("#fdf6e6","#2c5a60",1.55));let l=new zs("#fff0d6",2.5);l.position.set(-24,40,24),l.castShadow=!0,l.shadow.mapSize.set(n.small?2048:3072,n.small?2048:3072),l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.shadow.radius=5,Object.assign(l.shadow.camera,{left:-38,right:34,top:32,bottom:-32,near:5,far:110});let c=new zs("#cfe4ff",.85);c.position.set(22,16,-30),r.add(l,l.target,c);let h={uNow:{value:we(Ce)},uXray:{value:0},uH:{value:dd},uRY:{value:Array.from({length:ra},(U,O)=>O<e.length?we(e[O].from):999)},uRC:{value:Array.from({length:ra},(U,O)=>new Ht(e[Math.min(O,e.length-1)].c))},uPaper:{value:new Ht(on.paper)},uInk:{value:new Ht("#1b1712")},uHot:{value:-1}},[d,u,f,g]=t.frame,v=f-d,m=g-u,_=(d+f)/2,w=-(u+g)/2,A=new Ue(new Pi(420,420),new di({color:on.deep,fog:!1}));A.rotation.x=-Math.PI/2,A.position.y=-.9,r.add(A);let S=new Ue(new pi(v+1.6,.9,m+1.6),new Ii({color:on.sea,roughness:1}));S.position.set(_,-.45,w),S.receiveShadow=!0,S.castShadow=!0,r.add(S);let E=U=>{let O=[];for(let et=0;et<U.length;et+=2)O.push(new St(U[et]/1e3,U[et+1]/1e3));return O},b=(U,O)=>ns.area(U)>0===O?U:U.slice().reverse();{let U=[],O=[];for(let K of t.land){let ut=b(E(K[0]),!0),Ft=K.slice(1).map(ie=>b(E(ie),!1)),te=ut.concat(...Ft);for(let ie of ns.triangulateShape(ut,Ft))for(let ee of ie)U.push(te[ee].x,.05,-te[ee].y),O.push(0,1,0);for(let ie of[ut,...Ft])for(let ee=0;ee<ie.length;ee++){let ae=ie[ee],pe=ie[(ee+1)%ie.length],me=pe.x-ae.x,de=pe.y-ae.y,Fe=Math.hypot(me,de)||1;for(let[kn,zn]of[[ae,0],[pe,0],[pe,.05],[ae,0],[pe,.05],[ae,.05]])U.push(kn.x,zn,-kn.y),O.push(de/Fe,0,me/Fe)}}let et=new We;et.setAttribute("position",new re(U,3)),et.setAttribute("normal",new re(O,3));let W=new Ue(et,new Ii({color:on.ground,roughness:1}));W.receiveShadow=!0,r.add(W)}let p=(U,O,et,W)=>{let K=[];for(let te of U)for(let ie=0;ie+3<te.length;ie+=2)K.push(te[ie]/1e3,O,-te[ie+1]/1e3,te[ie+2]/1e3,O,-te[ie+3]/1e3);let ut=new We;ut.setAttribute("position",new re(K,3));let Ft=new Qi(ut,new ji({color:et,transparent:!0,opacity:W}));return r.add(Ft),Ft},M={};t.water.forEach(U=>(M[U[0]]=M[U[0]]||[]).push(U.slice(1))),Object.keys(M).map(Number).sort((U,O)=>U-O).forEach((U,O)=>p(M[U],.015,"#bfe0d8",[.5,.36,.25,.16,.09][O]||.08)),p(t.rivers,.06,"#123d47",.9);{let U=[],et=(W,K,ut,Ft)=>U.push([W*1e3,K*1e3,ut*1e3,Ft*1e3]);for(let W of[0,.28])et(d-W,u-W,f+W,u-W),et(f+W,u-W,f+W,g+W),et(f+W,g+W,d-W,g+W),et(d-W,g+W,d-W,u-W);for(let W=Math.ceil(d);W<f;W++)et(W,u,W,u-.28),et(W,g,W,g+.28);for(let W=Math.ceil(u);W<g;W++)et(d,W,d-.28,W),et(f,W,f+.28,W);p(U,.02,"#d8e6df",.55)}let N=[];function C(U){let O=document.createElement("canvas"),et=O.getContext("2d"),W=96,K=new Ue(new Pi(1,1),new di({transparent:!0,opacity:U.op||.5,depthWrite:!1}));K.rotation.set(-Math.PI/2,0,U.rot||0),K.position.set(U.at[0],U.sea?.02:.062,-U.at[1]),r.add(K),N.push(ut=>{let Ft=U[ut],te=`${U.sea?"italic 500":"600"} ${W}px ${U.sea?"Literata":"Archivo"}, serif`;et.font=te,et.letterSpacing=(U.sp||18)+"px";let ie=et.measureText(Ft).width+40;O.width=ie,O.height=W*1.5,et.font=te,et.letterSpacing=(U.sp||18)+"px",et.fillStyle=U.sea?"#cfe9e1":"#d5e2d8",et.textBaseline="middle",et.fillText(Ft,20,W*.78);let ee=new Pr(O);ee.colorSpace=Qe,ee.anisotropy=8,K.material.map&&K.material.map.dispose(),K.material.map=ee,K.material.needsUpdate=!0,K.scale.set(U.size*ie/W,U.size*1.5,1)})}[{tr:"AKDEN\u0130Z",en:"MEDITERRANEAN",at:[-6.2,-2.6],size:1.15,sea:1,op:.75,sp:34},{tr:"KARADEN\u0130Z",en:"BLACK SEA",at:[4.7,7.6],size:.95,sea:1,op:.75,sp:26},{tr:"KIZILDEN\u0130Z",en:"RED SEA",at:[9.4,-14.6],size:.72,sea:1,rot:-1.02,op:.7,sp:22},{tr:"Adriyatik",en:"Adriatic",at:[-10.6,8.3],size:.5,sea:1,rot:-.75,op:.6,sp:8},{tr:"RUSYA",en:"RUSSIA",at:[9.5,14.6],size:1.5,sp:60},{tr:"AVUSTURYA",en:"AUSTRIA",at:[-9.6,14.2],size:1.1,sp:40},{tr:"FRANSA",en:"FRANCE",at:[-21.5,14.4],size:1.1,sp:40},{tr:"\u0130TALYA",en:"ITALY",at:[-14.2,8.7],size:.6,rot:-.75,sp:16},{tr:"\u0130RAN",en:"PERSIA",at:[20.2,1.2],size:1.3,sp:60},{tr:"ARAB\u0130STAN",en:"ARABIA",at:[17.6,-13.2],size:.9,sp:40},{tr:"B\xDCY\xDCK SAHRA",en:"SAHARA",at:[-11.5,-15.2],size:1.1,sp:56}].forEach(C);let F={position:[],normal:[],aK:[],aSpan:[],aPh:[],aSt:[],aCap:[],aId:[]},k={position:[],aK:[],aSpan:[]},L={D:0,A:1,O:2},V=[];t.pieces.forEach((U,O)=>{let et=U.polys.map(W=>{let K=b(E(W[0]),!0),ut=W.slice(1).map(Ft=>b(E(Ft),!1));return{c:K,hs:ut,tri:ns.triangulateShape(K,ut),all:K.concat(...ut)}});V.push({...U,polys:et});for(let[W,K,ut]of U.spans){let Ft=[W<=Le?0:we(W),we(K)],te=[L[ut[0][1]],L[(ut[1]||ut[0])[1]],L[(ut[2]||ut[1]||ut[0])[1]]],ie=[ut[1]?we(ut[1][0]):999,ut[2]?we(ut[2][0]):999],ee=(ae,pe,me,de,Fe)=>{F.position.push(ae,me?Ft[1]:Ft[0],pe),F.normal.push(...de),F.aK.push(me),F.aSpan.push(...Ft),F.aPh.push(...ie),F.aSt.push(...te),F.aCap.push(Fe),F.aId.push(O)};for(let ae of et){for(let pe of ae.tri)for(let me of pe)ee(ae.all[me].x,-ae.all[me].y,1,[0,1,0],1);if(Ft[0]>0)for(let pe of ae.tri)for(let me of[pe[0],pe[2],pe[1]])ee(ae.all[me].x,-ae.all[me].y,0,[0,-1,0],1);for(let pe of[ae.c,...ae.hs])for(let me=0;me<pe.length;me++){let de=pe[me],Fe=pe[(me+1)%pe.length],kn=Fe.x-de.x,zn=Fe.y-de.y,Wi=Math.hypot(kn,zn)||1,ni=[zn/Wi,0,kn/Wi];ee(de.x,-de.y,0,ni,0),ee(Fe.x,-Fe.y,0,ni,0),ee(Fe.x,-Fe.y,1,ni,0),ee(de.x,-de.y,0,ni,0),ee(Fe.x,-Fe.y,1,ni,0),ee(de.x,-de.y,1,ni,0);for(let nr of[de,Fe])k.position.push(nr.x,Ft[1],-nr.y),k.aK.push(1),k.aSpan.push(...Ft)}}}});let $=new We,nt={position:3,normal:3,aK:1,aSpan:2,aPh:2,aSt:3,aCap:1,aId:1};for(let U in F)$.setAttribute(U,new re(F[U],nt[U]));let X=`attribute float aK; attribute vec2 aSpan; attribute vec2 aPh; attribute vec3 aSt; attribute float aCap; attribute float aId; uniform float uNow;
    varying vec3 vP; varying vec2 vSpan; varying vec2 vPh; varying vec3 vSt; varying float vCap; varying float vId;`,it=new Ii({color:"#ffffff",roughness:.96,transparent:!0});it.onBeforeCompile=U=>{Object.assign(U.uniforms,h),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
`+X).replace("#include <begin_vertex>",wh+`
 vP=transformed; vSpan=aSpan; vPh=aPh; vSt=aSt; vCap=aCap; vId=aId;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uNow,uXray,uH,uHot; uniform float uRY[${ra}]; uniform vec3 uRC[${ra}]; uniform vec3 uPaper,uInk;
      varying vec3 vP; varying vec2 vSpan; varying vec2 vPh; varying vec3 vSt; varying float vCap; varying float vId;
      vec3 reignAt(float y){ vec3 c=uRC[0]; for(int i=1;i<${ra};i++) c=mix(c,uRC[i],step(uRY[i],y)); return c; }
      float h1(float n){ return fract(sin(n*91.17)*4375.85); }
      float rule(float v,float w){ float d=min(fract(v),1.-fract(v)); return (1.-smoothstep(w*.5,w*1.4,d))*(1.-smoothstep(.22,.5,w)); }`).replace("#include <color_fragment>",`
      float done=step(vSpan.y+.002,uNow), top=min(vSpan.y,uNow);
      float y=vCap>.5 ? top-.01 : clamp(vP.y-${Bn.toFixed(3)}*step(vSpan.x,.001),vSpan.x,top);
      vec3 rc=reignAt(max(y,0.)); float st=vSt.x; if(y>vPh.x) st=vSt.y; if(y>vPh.y) st=vSt.z;
      vec3 c; float yr=y/uH;
      if(vCap>.5){ c = done>.5 ? mix(rc,uPaper,.12) : mix(uPaper,rc,.2); }
      else { float n=h1(floor(yr)); c=mix(rc,uPaper,.06+.12*n);
        float fw=fwidth(yr); c=mix(c,uInk,.26*rule(yr,fw)); c=mix(c,uInk,.62*rule((yr+8.)/10.,fwidth(yr/10.))); }
      float u=vCap>.5 ? (vP.x+vP.z)*2.1 : (vP.x-vP.z)*2.1+vP.y*2.1; float du=max(fwidth(u),.0001);
      float hatch=smoothstep(.5-du,.5+du,abs(fract(u)-.5)*2.); hatch=mix(hatch,.5,smoothstep(.25,.9,du));
      vec3 strong=mix(rc,uInk,.08);
      if(st>1.5){ float v=vCap>.5 ? (vP.x-vP.z)*2.1 : (vP.x-vP.z)*2.1-vP.y*2.1; float dv=max(fwidth(v),.0001);
        float h2=smoothstep(.72-dv,.72+dv,abs(fract(v)-.5)*2.); float h3=smoothstep(.72-du,.72+du,abs(fract(u)-.5)*2.); float hh=mix(max(h2,h3),.4,smoothstep(.25,.9,du));
        c=mix(mix(c,uPaper,.62),strong,hh*.75); }
      else if(st>.5){ c=mix(c,mix(rc,uPaper,vCap>.5&&done<.5?.35:.62),hatch*.8); }
      if(abs(vId-uHot)<.5) c=mix(c,vec3(1.,.93,.7),.38);
      float al=1.; if(uXray>0.){ float ed= vCap>.5 ? .05 : .055+.3*rule((yr+8.)/10.,fwidth(yr/10.)); al=mix(1.,ed,uXray); c=mix(c,mix(c,uPaper,.35),uXray); }
      diffuseColor=vec4(c,al);`)};let Z=new Ue($,it);Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,Z.renderOrder=2;let st=new ks({depthPacking:Yc});st.onBeforeCompile=U=>{U.uniforms.uNow=h.uNow,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute float aK; attribute vec2 aSpan; uniform float uNow;`).replace("#include <begin_vertex>",wh)},Z.customDepthMaterial=st,r.add(Z);let xt=new We;xt.setAttribute("position",new re(k.position,3)),xt.setAttribute("aK",new re(k.aK,1)),xt.setAttribute("aSpan",new re(k.aSpan,2));let wt=new Qi(xt,new xn({uniforms:{uNow:h.uNow,uXray:h.uXray,uInk:h.uInk,uPaper:h.uPaper},transparent:!0,depthWrite:!1,vertexShader:`attribute float aK; attribute vec2 aSpan; uniform float uNow; void main(){ ${wh} transformed.y+=.012; vec4 mv=modelViewMatrix*vec4(transformed,1.); mv.z+=.02; gl_Position=projectionMatrix*mv; }`,fragmentShader:"uniform vec3 uInk,uPaper; uniform float uXray; void main(){ gl_FragColor=vec4(mix(uInk,uPaper,uXray), mix(.5,.3,uXray)); }"}));wt.frustumCulled=!1,wt.renderOrder=3,r.add(wt);let zt=new Rr(new Br(.13,16,12),new di({transparent:!0}),n.events.length);zt.renderOrder=6,zt.frustumCulled=!1,r.add(zt);let Q=new se,yt=new nn,Et=new Map;function Lt(U){n.events.forEach((O,et)=>{let W=U(O);Q.compose(O.pos,yt,new P(W.k,W.k,W.k)),zt.setMatrixAt(et,Q),zt.setColorAt(et,new Ht(W.c||"#ffffff")),Et.set(O.id,W)}),zt.instanceMatrix.needsUpdate=!0,zt.instanceColor&&(zt.instanceColor.needsUpdate=!0),q()}let pt=new qn;pt.renderOrder=5,r.add(pt);let Gt={value:0};function Pe(U,O,et,W){let K=n.axis,ut=U.clone().add(O).multiplyScalar(.5),Ft=new P(ut.x-K.x,0,ut.z-K.z);Ft.length()<.5&&Ft.set(.6,0,.8),Ft.normalize();let te=U.distanceTo(O);ut.addScaledVector(Ft,Math.min(3.2,.5+te*.16)),ut.y+=Math.min(1.6,te*.06);let ie=new ts(U,ut,O),ee=ie.getLength(),ae=new kr(ie,48,.055,7,!1),pe=new xn({uniforms:{uT:Gt,uC:{value:new Ht(et)},uL:{value:ee},uG:{value:W?0:1}},transparent:!0,depthWrite:!1,vertexShader:"varying float vU; void main(){ vU=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vU; uniform float uT,uL,uG; uniform vec3 uC; void main(){ if(vU>uG) discard; float f=fract(vU*uL*.55-uT); float p=smoothstep(.0,.35,f)*(1.-smoothstep(.55,1.,f)); gl_FragColor=vec4(mix(uC*.78,uC*1.05+.12,p),.96); }"}),me=new Ue(ae,pe);me.renderOrder=5,pt.add(me);let de=new Ue(new Dr(.17,.46,12),new di({color:et})),Fe=ie.getTangent(1),kn=ie.getPoint(Math.max(0,1-.32/ee));de.position.copy(kn),de.quaternion.setFromUnitVectors(new P(0,1,0),Fe),de.renderOrder=6,de.visible=!W,pt.add(de),W&&Ve(1100,zn=>{pe.uniforms.uG.value=zn,zn>=1&&(de.visible=!0)}),q()}function Nt(){for(let U of pt.children.slice())U.geometry.dispose(),U.material.dispose(),pt.remove(U);q()}let Qt=new qn;r.add(Qt);let fe=n.rodAt;e.forEach((U,O)=>{let et=we(U.from),W=we(O+1<e.length?e[O+1].from:Ce);if(W-et<.02)return;let K=new Ue(new pi(.34,W-et,.34),new Ii({color:U.c,roughness:.9}));K.position.set(fe[0],(et+W)/2+Bn,-fe[1]),K.castShadow=!0,K.userData={a:et,b:W},Qt.add(K)});let qt=[],_e=n.axis;qt.push(_e.x,0,_e.z,_e.x,we(Ce)+Bn,_e.z);for(let U=1770;U<=1920;U+=10){let O=U%50?.14:.3,et=we(U)+Bn;qt.push(_e.x-O,et,_e.z,_e.x+O,et,_e.z)}let Me=new We;Me.setAttribute("position",new re(qt,3));let Xe=new Qi(Me,new ji({color:"#f2ecdc",transparent:!0,opacity:0}));Xe.renderOrder=4,r.add(Xe);function xe(U){for(let O of Qt.children){let{a:et,b:W}=O.userData,K=Math.min(W,U);O.visible=K>et+.01,O.visible&&(O.scale.y=(K-et)/(W-et),O.position.y=(et+K)/2+Bn)}}let fn=U=>{Qt.visible=U,q()},Se=new Set;function Ve(U,O,et){let W={t0:performance.now(),ms:Math.max(1,U),fn:O,ease:et||(K=>1-Math.pow(1-K,4))};return Se.add(W),q(),W}let Ne=null,cn=U=>U<.5?8*U*U*U*U:1-Math.pow(-2*U+2,4)/2;function D(U,O){Ne&&Se.delete(Ne);let et=new mi().setFromVector3(a.position.clone().sub(o.target)),W=o.target.clone(),K=et.radius,ut=et.theta,Ft=et.phi,te=U.target,ie=U.dist,ee=Math.PI/2-U.el,ae=U.az;for(;ae-ut>Math.PI;)ae-=2*Math.PI;for(;ae-ut<-Math.PI;)ae+=2*Math.PI;let pe=me=>{o.target.lerpVectors(W,te,me),et.set(zi.lerp(K,ie,me),zi.lerp(Ft,ee,me),zi.lerp(ut,ae,me)),a.position.setFromSpherical(et).add(o.target)};if(n.reduced||!O){pe(1),o.update(),q();return}Ne=Ve(O,pe,cn)}o.addEventListener("start",()=>{Ne&&(Se.delete(Ne),Ne=null),n.onGrab&&n.onGrab()}),o.addEventListener("change",()=>q());let qe=1,ue=1,ce={r:0,b:0};function ft(U,O,et){qe=U,ue=O,et&&(ce=et),s.setPixelRatio(R||Math.min(window.devicePixelRatio||1,n.small?1.75:2)),s.setSize(U,O,!1),a.aspect=U/O;let W=U-ce.r,K=O-ce.b;a.fov=W/K<1?44:30,a.setViewOffset(U,O,ce.r/2,ce.b/2,U,O),a.updateProjectionMatrix(),q()}let Ae=new P;function Ut(U){return Ae.copy(U).project(a),{x:(Ae.x*.5+.5)*qe,y:(-Ae.y*.5+.5)*ue,z:Ae.z}}let Bt=new Xr,T=new St,x=new P,z=(U,O,et)=>{let W=!1;for(let K=0,ut=U.length-1;K<U.length;ut=K++)U[K].y>et!=U[ut].y>et&&O<(U[ut].x-U[K].x)*(et-U[K].y)/(U[ut].y-U[K].y)+U[K].x&&(W=!W);return W};function at(U,O){T.set(U/qe*2-1,-(O/ue)*2+1),Bt.setFromCamera(T,a);let et=null,W=Bt.ray.origin,K=Bt.ray.direction;return Math.abs(K.y)<1e-4?null:(V.forEach((ut,Ft)=>{let te=ut.spans.filter(ae=>we(ae[0])<=h.uNow.value+.001||ae[0]<=Le);if(!te.length)return;let ie=Math.min(we(te[te.length-1][1]),h.uNow.value)+Bn,ee=(ie-W.y)/K.y;ee<0||et&&ee>et.t||(x.copy(K).multiplyScalar(ee).add(W),ut.polys.some(ae=>z(ae.c,x.x,-x.z))&&(et={t:ee,i:Ft,piece:ut,point:x.clone()}))}),et)}let tt=!0,lt=!1,dt=0,J=0,j=!0,ct=0,Tt=0,R=0;function q(){tt=!0,lt||(lt=!0,requestAnimationFrame(rt))}function rt(U){let O=Math.min(.05,(U-dt)/1e3||.016);dt=U;let et=!1;for(let W of Array.from(Se)){let K=Math.min(1,Math.max(0,(U-W.t0)/W.ms));W.fn(W.ease(K),K),K>=1&&(Se.delete(W),W===Ne&&(Ne=null),W.done&&W.done()),et=!0}if(J&&!n.reduced){let W=new mi().setFromVector3(a.position.clone().sub(o.target));W.theta+=J*O,a.position.setFromSpherical(W).add(o.target),et=!0}pt.children.length&&!n.reduced&&(Gt.value+=O*.5,et=!0),o.update()&&(et=!0),j&&U-ct>90?(s.shadowMap.needsUpdate=!0,j=!1,ct=U):j&&(et=!0),et&&O<.05&&(Tt=Tt*.95+O*.05,R||(R=s.getPixelRatio()),Tt>.026&&R>1&&U>2500&&(R=Math.max(1,R-.25),s.setPixelRatio(R),s.setSize(qe,ue,!1),Tt=.012)),(tt||et)&&(tt=!1,n.onFrame&&n.onFrame(),s.render(r,a)),et||tt?requestAnimationFrame(rt):lt=!1}function ot(U){h.uNow.value=U,xe(U),j=!0,q()}let ht=null;function _t(U,O=700){let et=h.uXray.value,W=U?1:0;if(!(et===W&&!ht)){if(ht&&Se.delete(ht),it.depthWrite=!U,Z.castShadow=!U,s.shadowMap.needsUpdate=!0,n.reduced){h.uXray.value=W,Xe.material.opacity=W*.7,q();return}ht=Ve(O,K=>{h.uXray.value=zi.lerp(et,W,K),Xe.material.opacity=h.uXray.value*.7}),ht.done=()=>{ht=null}}}return{camera:a,controls:o,pieces:V,U:h,setNow:ot,setXray:_t,setBeads:Lt,thread:Pe,clearThreads:Nt,flyTo:D,resize:ft,toScreen:Ut,pick:at,invalidate:q,anim:Ve,stop:U=>Se.delete(U),setSpin:U=>{J=U,q()},setHot:U=>{h.uHot.value!==U&&(h.uHot.value=U,q())},setLang:U=>{N.forEach(O=>O(U)),q()},rodAt:fe,setRod:fn,renderer:s}}var ua=window.COURSES.hist101,Lh=window.HIST_V2||{tours:{},decisions:[]},De=(i,t)=>(t||document).querySelector(i),Ol=(i,t)=>Array.from((t||document).querySelectorAll(i)),$t=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),En={get(i,t){try{let e=localStorage.getItem("hist101."+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("hist101."+i,JSON.stringify(t))}catch{}}},zl=matchMedia("(prefers-reduced-motion: reduce)").matches,dn=()=>innerWidth<860,a4={tr:{title:"\u0130mparatorlu\u011Fun Kesiti",sub:"HIST 101 \xB7 1768\u20131923",classic:"Klasik site",classicEv:"Klasik sitede a\xE7",lead:"Harita yerde yat\u0131yor, zaman yukar\u0131 do\u011Fru ak\u0131yor. Her toprak, Osmanl\u0131\u2019da kald\u0131\u011F\u0131 y\u0131l kadar y\xFCkseliyor.",lead2:"Her yaprak bir y\u0131l. Her renk bir padi\u015Fah. K\u0131sa kalan her s\xFCtun, erken kopan bir toprak.",start:"1768\u2019e in ve ba\u015Fla",free:"Serbest\xE7e gez",gez:"Gez",hikaye:"Hik\xE2ye",kazi:"Kaz\u0131",karar:"Karar",gezT:"Zaman\u0131 s\xFCr\xFCkle, imparatorlu\u011Fu izle",gezP:"Alttaki cetvelde y\u0131l\u0131 de\u011Fi\u015Ftir ya da oynat. Bir olaya t\u0131klay\u0131nca imparatorlu\u011Fun i\xE7i g\xF6r\xFCn\xFCr: k\u0131rm\u0131z\u0131 yollar onu do\u011Furanlar, sar\u0131 yollar onun do\u011Furduklar\u0131.",around:"Bu y\u0131llar\u0131n olaylar\u0131",reignOf:"Tahtta",legend:"Y\xFCzeydeki desenler",lgD:"Do\u011Frudan y\xF6netim",lgA:"\xD6zerk ya da ba\u011Fl\u0131",lgO:"K\xE2\u011F\u0131t \xFCst\xFCnde Osmanl\u0131, ba\u015Fkas\u0131n\u0131n elinde",why:"Neden o zaman?",cons:"Ne de\u011Fi\u015Fti?",causes:"Onu do\u011Furanlar",effects:"Onun do\u011Furduklar\u0131",myth:"Yayg\u0131n yan\u0131lg\u0131",more:"Ayr\u0131nt\u0131l\u0131 oku",less:"Ayr\u0131nt\u0131y\u0131 kapat",back:"Kapat",terms:"Kavramlar",storyT:"D\xF6nemi ba\u015Ftan sona izle",storyP:"Bir konu se\xE7. Kamera olaydan olaya u\xE7ar, anlat\u0131 seni bir sonrakine ba\u011Flar.",week:"Hafta",step:"Ad\u0131m",prev:"Geri",next:"\u0130leri",done:"Bitti",nextTopic:"Sonraki konu",listen:"Sesli anlat",mute:"Sesi durdur",openEv:"Bu olay\u0131 incele",allTopics:"Konular",digT:"Y\xFCzeyden ba\u015Fla, sebebe do\u011Fru kaz",digP:"Bir sonu\xE7tan ba\u015Fla. Her ad\u0131mda onu do\u011Frudan do\u011Furan olay\u0131 bul. Do\u011Fru bildik\xE7e katmanlar\u0131n i\xE7inde a\u015Fa\u011F\u0131 inersin. Sonunda elinde bir s\u0131nav cevab\u0131n\u0131n iskeleti kal\u0131r.",digFrom:"Nereden kazmaya ba\u015Flayal\u0131m?",digQ:"Bunlardan hangisi buna do\u011Frudan yol a\xE7t\u0131?",digNo:"Bu ba\u011F de\u011Fil.",digYes:"Do\u011Fru ba\u011F.",digOn:"Daha derine",digEnd:"Zincirin tamam",digEndP:"A\u015Fa\u011F\u0131dan yukar\u0131 okuyunca bir neden-sonu\xE7 anlat\u0131s\u0131 \xE7\u0131k\u0131yor. S\u0131navda bu s\u0131rayla yazabilirsin.",digFirst:"ilk denemede",digAgain:"Yeniden kaz",digOther:"Ba\u015Fka yerden kaz",copy:"Zinciri kopyala",copied:"Kopyaland\u0131",dug:"y\u0131l kaz\u0131ld\u0131",stop:"Burada bitir",decT:"Onun yerinde olsan?",decP:"Tarihi sonucu bilerek okuruz. O g\xFCn karar\u0131 verenler bilmiyordu. Eldeki imk\xE2nlarla se\xE7, sonra ne oldu\u011Funu g\xF6r.",decPick:"Ne yapars\u0131n?",decYou:"Senin yolun",decReal:"Ger\xE7ekte se\xE7ilen yol",decOther:"\xD6teki yol",decLesson:"Bu an\u0131n \xF6\u011Fretti\u011Fi",decAll:"Kararlar",decNext:"S\u0131radaki karar",decSame:"Tarihte de bu yol se\xE7ildi.",play:"Oynat",pause:"Durdur",year:"Y\u0131l",land:"1768\u2019deki topra\u011F\u0131n yakla\u015F\u0131k %{n}\u2019i",landNote:"Par\xE7alar bug\xFCnk\xFC il s\u0131n\u0131rlar\u0131ndan yakla\u015F\u0131k olarak kuruldu.",noEv:"Bu y\u0131llarda i\u015Faretli olay yok.",lost:"elden \xE7\u0131kt\u0131",now:"\u015Fu an",untilL:"y\u0131l\u0131na kadar",panel:"Anlat\u0131m",mustafa:"III. Mustafa",republic:"Cumhuriyet",noGL:"Taray\u0131c\u0131n bu 3B g\xF6r\xFCn\xFCm\xFC a\xE7amad\u0131. Ayn\u0131 i\xE7erik klasik sitede.",loading:"Harita yapraklar\u0131 diziliyor\u2026",srcNote:"S\u0131n\u0131rlar: Natural Earth (kamu mal\u0131), yakla\u015F\u0131k."},en:{title:"Cross-Section of an Empire",sub:"HIST 101 \xB7 1768\u20131923",classic:"Classic site",classicEv:"Open in the classic site",lead:"The map lies flat and time rises. Every territory is as tall as the years it stayed Ottoman.",lead2:"Each sheet is a year. Each colour is a sultan. Every short column is a land that broke away early.",start:"Go down to 1768 and start",free:"Look around freely",gez:"Explore",hikaye:"Story",kazi:"Dig",karar:"Decide",gezT:"Drag time and watch the empire",gezP:"Change the year on the ruler below, or press play. Click an event and the empire turns transparent: red paths lead from its causes, yellow paths to what it caused.",around:"Events of these years",reignOf:"On the throne",legend:"Patterns on the surface",lgD:"Direct rule",lgA:"Autonomous or tributary",lgO:"Ottoman on paper, run by others",why:"Why then?",cons:"What changed?",causes:"What led to it",effects:"What it led to",myth:"Common misreading",more:"Read in detail",less:"Hide the detail",back:"Close",terms:"Key terms",storyT:"Follow a period from start to finish",storyP:"Pick a topic. The camera flies from event to event and the story carries you to the next one.",week:"Week",step:"Step",prev:"Back",next:"Next",done:"Finish",nextTopic:"Next topic",listen:"Read aloud",mute:"Stop reading",openEv:"Look into this event",allTopics:"Topics",digT:"Start at the surface, dig for the cause",digP:"Start from an outcome. At each step find the event that directly led to it. Every right answer takes you down through the layers. At the end you hold the skeleton of an exam answer.",digFrom:"Where shall we start digging?",digQ:"Which of these led to it directly?",digNo:"Not this link.",digYes:"That is the link.",digOn:"Go deeper",digEnd:"Your chain is complete",digEndP:"Read it from the bottom up and it is a cause-and-effect story. You can write it in this order in the exam.",digFirst:"right first time",digAgain:"Dig again",digOther:"Dig from elsewhere",copy:"Copy the chain",copied:"Copied",dug:"years dug",stop:"Finish here",decT:"What would you have done?",decP:"We read history knowing the ending. The people who decided did not. Choose with what they had, then see what happened.",decPick:"What do you do?",decYou:"Your road",decReal:"The road actually taken",decOther:"The other road",decLesson:"What this moment teaches",decAll:"Decisions",decNext:"Next decision",decSame:"This is also what was done.",play:"Play",pause:"Pause",year:"Year",land:"about {n}% of the land held in 1768",landNote:"The pieces are built approximately from today\u2019s provincial borders.",noEv:"No marked events in these years.",lost:"lost",now:"now",untilL:"until",panel:"Text",mustafa:"Mustafa III",republic:"Republic",noGL:"Your browser could not open this 3D view. The same content is on the classic site.",loading:"Laying out the map sheets\u2026",srcNote:"Borders: Natural Earth (public domain), approximate."}},ln=En.get("lang","tr"),bt=i=>a4[ln][i]||i,Wt=i=>i&&(i[ln]||i.en||i.tr)||"",Nl=i=>$t(i).split(`
`).filter(Boolean).map(t=>`<p>${t}</p>`).join(""),Dh=i=>(i.match(/^.*?[.!?](?=\s|$)/)||[i])[0],Js=[{name:"Mustafa III",from:1768,c:"#a3714a"}].concat(ua.reigns.filter(i=>i[2]-i[1]>=1).map(i=>({name:i[0],from:Math.floor(i[1]),c:i[0]==="Mehmed V"?"#4aa397":i[3]})),[{name:"*",from:1922,c:"#efe9da"}]),Nh=i=>i.name==="*"?bt("republic"):ln==="tr"?i.name.replace(/^(.*) (I|II|III|IV|V|VI)$/,"$2. $1"):i.name,_d=i=>Js.reduce((t,e)=>e.from<=i?e:t,Js[0]),Zt={},pd={},Gi=ua.events.slice().sort((i,t)=>i.year-t.year||i.id.localeCompare(t.id));Gi.forEach(i=>{Zt[i.id]=i,i.y=Math.max(Le,Math.min(Ce,i.year));let t=i.place||(An.ev[i.id]?{lat:An.ev[i.id][0],lon:An.ev[i.id][1],name:{tr:An.ev[i.id][2],en:An.ev[i.id][3]}}:{lat:An.default[0],lon:An.default[1],name:{tr:An.default[2],en:An.default[3]}});i.pl=t;let[e,n]=Ah(t.lat,t.lon),s=Math.round(e)+","+Math.round(n),r=(pd[s]=(pd[s]||0)+1)-1,a=r===0&&s!=="0,-6"?0:Math.min(1.7,.55+r*.05),o=r*2.39996;i.pos=new P(e+Math.cos(o)*a,we(i.year)+Bn+.12,n+Math.sin(o)*a),i.concept=i.id.startsWith("concept-")});var Mi=(i,t)=>(i[t]||[]).filter(e=>Zt[e]).map(e=>Zt[e]),o4=Pl.pieces.map((i,t)=>({id:"piece"+t,lost:i,year:i.spans[i.spans.length-1][1],pos:new P(i.c[0]>100||i.c[0]<-100?i.c[0]/1e3:i.c[0],we(i.spans[i.spans.length-1][1])+Bn,-(Math.abs(i.c[1])>100?i.c[1]/1e3:i.c[1]))})).filter(i=>i.year<Ce),l4=i=>i.lost?i.lost[ln]+" "+bt("lost"):c4(i),c4=i=>{let t=i.strip&&Wt(i.strip)||Wt(i.title);return t.length>42?t.slice(0,40).replace(/\s+\S*$/,"")+"\u2026":t};var da=[];for(let i=Le;i<=Ce;i++){let t=0,e=0;Pl.pieces.forEach(n=>n.spans.forEach(([s,r,a])=>{if(i>=s&&(i<r||r>=Ce)){let o="D";a.forEach(([l,c])=>{i>=l&&(o=c)}),o==="D"?t+=n.area:e+=n.area}})),da.push([t,e])}var xd=da[0][0]+da[0][1],B={mode:"intro",year:Ce,sel:null,tour:null,step:0,dig:null,dec:null,more:En.get("depth2","genel")==="genel"&&!1,play:!1,speak:!1},At=null,aa=De("#world"),js=De("#panel"),cs=De("#panelBody"),Uh=De("#flags"),Zs=De("#tip"),Fh=(()=>{let[i,t]=Ah(An.default[0],An.default[1]);return new P(i,0,t)})();function yi(i,t={}){i=Math.max(Le,Math.min(Ce,i)),B.year=i,At&&At.setNow(we(i)),Wh(),B.mode==="gez"&&!B.sel&&!t.quiet&&Vh(),Sn()}var Ks=null;function ds(i,t=1300){if(Ks&&At&&(At.stop(Ks),Ks=null),zl||!At)return yi(i);let e=B.year;if(Math.abs(e-i)<.01)return yi(i);Ks=At.anim(t,n=>yi(e+(i-e)*n,{quiet:n<1}),n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2),Ks.done=()=>{Ks=null}}var Mn=Math.PI/180,yd=()=>({target:new P(-1,3.2,3.2),dist:dn()?84:76,az:-20*Mn,el:27*Mn}),pa=()=>({target:new P(.6,Math.max(0,we(B.year)*.55),2.6),dist:dn()?80:74,az:-9*Mn,el:50*Mn});function vd(i,t){let e=[i.pos,...(t||[]).map(o=>o.pos)],n=i.pos.clone(),s=i.pos.clone();e.forEach(o=>{n.min(o),s.max(o)});let r=n.clone().add(s).multiplyScalar(.5).lerp(i.pos,.35),a=s.clone().sub(n).length();return{target:r,dist:Math.max(dn()?26:19,a*(dn()?2.4:1.95)+10),az:(i.pos.x>3?-34:i.pos.x<-5?24:-14)*Mn,el:17*Mn}}var Md=(i,t)=>({target:new P(i.pos.x*.86,we(t||i.year)*.92,i.pos.z*.86+.6),dist:dn()?34:27,az:(i.pos.x>4?-26:i.pos.x<-4?18:-10)*Mn,el:36*Mn}),fa=[],Oh=(i,t)=>Mi(i,t).sort((e,n)=>n.importance-e.importance||Math.abs(e.year-i.year)-Math.abs(n.year-i.year)).slice(0,dn()?3:6);function Sn(){let i=[],t=B.mode==="gez"&&B.sel?Zt[B.sel]:B.mode==="kazi"&&B.dig?Zt[B.dig.cur]:null;if(B.mode==="intro")i=[];else if(B.mode==="kazi"&&B.dig)i=B.dig.chain.map((r,a)=>({e:Zt[r],k:a===B.dig.chain.length-1?"sel":"in",pri:100+a}));else if(t){let r=a=>Oh(t,a);i=[{e:t,k:"sel",pri:100}].concat(r("caused_by").map(a=>({e:a,k:"in",pri:50})),r("led_to").map(a=>({e:a,k:"out",pri:40})))}else if(B.mode==="hikaye"&&B.tour)i=ps(B.tour).slice(0,B.step+1).slice(-3).map((a,o,l)=>({e:Zt[a.event],k:o===l.length-1?"sel":"past",pri:o===l.length-1?100:20}));else if(B.mode==="karar"&&B.dec){let r=Zt[B.dec.event];r&&(i=[{e:r,k:"sel",pri:100}])}else B.mode==="gez"&&(i=Gi.filter(r=>r.y<=B.year+.4&&r.y>B.year-5).map(r=>({e:r,k:"now",pri:r.importance*10-(B.year-r.year)-(r.concept?8:0)})).concat(o4.filter(r=>r.year<=B.year+.4&&r.year>B.year-5).sort((r,a)=>a.lost.area-r.lost.area).slice(0,dn()?1:3).map(r=>({e:r,k:"lost",pri:26}))));let e=new Set;i=i.filter(r=>r.e&&!e.has(r.e.id)&&e.add(r.e.id)).sort((r,a)=>a.pri-r.pri).slice(0,B.mode==="gez"&&!t?dn()?4:8:14);let n=new Map(fa.map(r=>[r.e.id,r])),s=i.map(r=>{let a=n.get(r.e.id);n.delete(r.e.id);let o=a?a.el:document.createElement("button");return a||(o.type="button",r.e.lost||(o.dataset.ev=r.e.id),Uh.appendChild(o)),o.className="flag "+r.k,o.innerHTML=(r.e.concept?"":`<b>${r.e.year}</b> `)+$t(l4(r.e)),o.style.setProperty("--c",r.k==="in"?on.cause:r.k==="out"?on.effect:"#fff"),{...r,el:o,w:o.offsetWidth,h:o.offsetHeight}});if(n.forEach(r=>r.el.remove()),fa=s,At){let r=new Map(s.map(o=>[o.e.id,o.k])),a=!!t;At.setBeads(o=>{let l=r.get(o.id);return l?{k:l==="sel"?1.25:1.05,c:l==="in"?on.cause:l==="out"?on.effect:"#fffaf0"}:{k:B.mode==="intro"||o.y>B.year+.5&&!a?1e-4:a?.34:.55,c:"#dfe9e2"}}),At.invalidate()}}var h4=De("#leads");function u4(){let i=[],t=dn(),e=t?0:js.classList.contains("open")?js.offsetWidth:0,n=innerWidth-e-10,s=t?De("#stage").clientHeight-6:innerHeight-De("#ruler").offsetHeight-8,r=t?56:70,a="",o=(h,d,u,f,g)=>{h.el.style.visibility="visible",h.el.style.transform=`translate(${d.toFixed(1)}px,${u.toFixed(1)}px)`,i.push({x:d,y:u,w:h.w,h:h.h});let v=g<0?d+h.w:g>0?d:Math.max(d+8,Math.min(d+h.w-8,f.x)),m=g?u+h.h/2:u>f.y?u:u+h.h;a+=`M${v.toFixed(1)} ${m.toFixed(1)}L${f.x.toFixed(1)} ${f.y.toFixed(1)}`},l=B.mode==="kazi"?!!B.dig:!!B.sel;if(l)for(let h of[-1,1]){let d=fa.filter(v=>v.k===(h<0?"in":"out")).map(v=>({f:v,s:At.toScreen(v.e.pos)})).sort((v,m)=>B.mode==="kazi"?m.f.e.year-v.f.e.year||v.f.pri-m.f.pri:v.s.y-m.s.y);if(!d.length)continue;let u=7,f=d.reduce((v,m)=>v+m.f.h+u,0),g=Math.max(r,Math.min(s-f,d.reduce((v,m)=>v+m.s.y,0)/d.length-f/2));d.forEach(({f:v,s:m})=>{o(v,h<0?14:n-v.w-4,g,m,h),g+=v.h+u})}for(let h of fa){if(l&&h.k!=="sel")continue;let d=At.toScreen(h.e.pos),u=h.k==="sel"?30:24,f=Math.max(8,Math.min(n-h.w,d.x-h.w/2)),g=d.y-h.h-u,v=d.z<1&&d.x>0&&d.x<n&&d.y>r&&d.y<s;if(v){let m=0,_,w=()=>i.find(A=>f<A.x+A.w+5&&f+h.w+5>A.x&&g<A.y+A.h+4&&g+h.h+4>A.y);for(;(_=w())&&m++<9;)g=_.y-h.h-5;if(g<r){for(g=d.y+u,m=0;(_=w())&&m++<9;)g=_.y+_.h+5;g+h.h>s&&(v=!1)}}v?o(h,f,g,d,0):h.el.style.visibility="hidden"}h4.setAttribute("d",a);let c=1e9;oa.forEach(h=>{let d=At.toScreen(h.p),u=B.mode==="kazi"||!!B.sel,f=B.mode!=="intro"&&!!h.year===u&&d.z<1&&d.x>10&&d.x<n-40&&d.y>60&&d.y<s&&(h.year||h.y<=we(B.year)-.2&&c-d.y>14);f&&!h.year&&(c=d.y),h.el.style.visibility=f?"visible":"hidden",f&&(h.el.style.transform=`translate(${(d.x+9).toFixed(1)}px,${(d.y-8).toFixed(1)}px)`)})}var Bh=[-19.6,-13.2],oa=[];function d4(){oa.forEach(i=>i.el.remove()),oa=[],Js.forEach((i,t)=>{let e=t+1<Js.length?Js[t+1].from:Ce;if(e-i.from<5)return;let n=document.createElement("span");n.className="rod",n.innerHTML=`${$t(Nh(i))} <i>${i.from===1768?"":i.from}</i>`,Uh.appendChild(n);let s=(we(i.from)+we(e))/2;oa.push({el:n,y:we(i.from),p:new P(Bh[0]+.3,s,-Bh[1])})});for(let i=1800;i<=1900;i+=50){let t=document.createElement("span");t.className="rod",t.textContent=i,Uh.appendChild(t),oa.push({el:t,year:1,y:we(i),p:new P(Fh.x+.3,we(i)+Bn,Fh.z)})}}function f4(i,t){At.clearThreads(),Mi(i,"caused_by").forEach(e=>At.thread(e.pos,i.pos,on.cause,t)),Mi(i,"led_to").forEach(e=>At.thread(i.pos,e.pos,on.effect,t))}function Eh(i,t={}){let e=Zt[i];e&&(ms(),Vi(),B.mode="gez",B.sel=i,Hi(),ma(),ds(Math.max(B.year,Math.max(e.year,...Mi(e,"led_to").map(n=>n.year))+1),900),At.setXray(!0),f4(e,!0),At.flyTo(vd(e,Oh(e,"caused_by").concat(Oh(e,"led_to"))),1500),Sn(),Sd(e),t.silent||fs("e/"+i))}function Rh(){B.sel=null,At.clearThreads(),At.setXray(!1),At.flyTo(pa(),1200),Sn(),Qs(),fs("")}function fs(i){history.replaceState(null,"","#/"+i)}function ma(){js.classList.contains("open")||(js.classList.add("open"),document.body.classList.add("reading"),ha())}var Gl=(i,t)=>`<h2>${$t(i)}</h2><p class="lead">${$t(t)}</p>`;function Si(i,t){cs.innerHTML=i,t||(cs.scrollTop=0,cs.classList.remove("in"),cs.offsetWidth,cs.classList.add("in"))}function Qs(){({gez:p4,hikaye:tr,kazi:er,karar:kl}[B.mode]||(()=>{}))()}function p4(){if(B.sel)return Sd(Zt[B.sel]);Si(Gl(bt("gezT"),bt("gezP"))+`<div id="around"></div><h3>${bt("legend")}</h3><ul class="legend"><li><i class="sw d"></i>${bt("lgD")}</li><li><i class="sw a"></i>${bt("lgA")}</li><li><i class="sw o"></i>${bt("lgO")}</li></ul><p class="fine">${bt("landNote")} ${bt("srcNote")}</p>`),Vh()}function Vh(){let i=De("#around");if(!i)return;let t=Math.round(B.year);if(i.dataset.y===t+ln)return;i.dataset.y=t+ln;let e=Gi.filter(n=>Math.abs(n.y-t)<=4).sort((n,s)=>Math.abs(n.year-t)-Math.abs(s.year-t)||s.importance-n.importance).slice(0,7).sort((n,s)=>n.year-s.year);i.innerHTML=`<h3>${bt("around")}</h3>`+(e.length?`<ul class="evs">${e.map(n=>`<li><button type="button" data-ev="${n.id}"><b>${n.year}</b><span>${$t(Wt(n.title))}</span></button></li>`).join("")}</ul>`:`<p class="fine">${bt("noEv")}</p>`)}var md=(i,t,e)=>{let n=Mi(i,t);return n.length?`<h3 class="${e}">${bt(t==="caused_by"?"causes":"effects")}</h3><ul class="links ${e}">${n.map(s=>`<li><button type="button" data-ev="${s.id}"><b>${s.year}</b><span>${$t(Wt(s.title))}</span><em>${$t(Wt((i.link_notes||{})[s.id]))}</em></button></li>`).join("")}</ul>`:""},m4=i=>i.myth?`<div class="myth"><h3>${bt("myth")}</h3><p class="claim">${$t(Wt(i.myth.claim))}</p><p>${$t(Wt(i.myth.answer))}</p></div>`:"";function Sd(i){Si(`<button class="txt" type="button" data-act="close"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${bt("back")}</button>
    <p class="when">${$t(Wt(i.date_label)||i.year)}, ${$t(Wt(i.pl.name))}</p><h2>${$t(Wt(i.title))}</h2><p class="lead">${$t(Wt(i.summary))}</p>
    <h3>${bt("why")}</h3><div class="why">${Nl(Wt(i.why))}</div>${m4(i)}<h3>${bt("cons")}</h3>${Nl(Wt(i.consequence))}
    ${i.detail?`<button class="btn" type="button" data-act="more" aria-expanded="${B.more}">${bt(B.more?"less":"more")}</button><div class="detail" ${B.more?"":"hidden"}>${Nl(Wt(i.detail))}</div>`:""}
    ${md(i,"caused_by","in")}${md(i,"led_to","out")}
    ${(i.terms||[]).length?`<h3>${bt("terms")}</h3><dl>${i.terms.map(t=>`<dt>${$t(t.term)}</dt><dd>${$t(Wt(t))}</dd>`).join("")}</dl>`:""}
    <p class="fine"><a href="../?c=hist101#/e/${i.id}">${bt("classicEv")}</a></p>`)}var ps=i=>Lh.tours[i]&&Lh.tours[i].filter(t=>Zt[t.event])||Gi.filter(t=>t.week==i&&t.importance>=3&&!t.concept).slice(0,8).map(t=>({event:t.id,tr:Dh(t.summary.tr),en:Dh(t.summary.en)})),us=ua.topics.map(i=>i.week).filter(i=>ps(i).length),ca=i=>!i.concept&&i.year>=Le;function g4(i,t){let e=Zt[i[t].event];if(ca(e))return e.y;for(let n=t-1;n>=0;n--)if(ca(Zt[i[n].event]))return Zt[i[n].event].y;for(let n=t+1;n<i.length;n++)if(ca(Zt[i[n].event]))return Zt[i[n].event].y;return e.y}function tr(){if(!B.tour){let a=En.get("v2tours",{});return Si(Gl(bt("storyT"),bt("storyP"))+`<ol class="topics">${ua.topics.filter(o=>us.includes(o.week)).map(o=>`<li><button type="button" data-tour="${o.week}" ${a[o.week]?'class="seen"':""}><b>${o.from<Le?Le:o.from}</b><span>${$t(Wt(o.title))}</span>${a[o.week]?'<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>':""}</button></li>`).join("")}</ol>`)}let i=ps(B.tour),t=i[B.step],e=Zt[t.event],n=ua.topics.find(a=>a.week===B.tour),s=B.step===i.length-1,r=us[us.indexOf(B.tour)+1];Si(`<button class="txt" type="button" data-act="tours"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${bt("allTopics")}</button>
    <p class="when">${$t(Wt(n.title))}</p><div class="dots" role="group" aria-label="${bt("step")}">${i.map((a,o)=>`<button type="button" data-step="${o}" aria-label="${bt("step")} ${o+1}" ${o===B.step?'aria-current="step"':""} class="${o<=B.step?"on":""}"></button>`).join("")}</div>
    ${ca(e)?`<h2 class="yr">${e.year}</h2>`:`<h2>${$t(Wt(e.title))}</h2>`}<p class="tale" aria-live="polite">${$t(Wt(t))}</p><button class="txt u" type="button" data-ev="${e.id}">${$t(ca(e)?Wt(e.title):bt("openEv"))}</button>
    <div class="nav"><button class="btn" type="button" data-act="prev" ${B.step?"":"disabled"}>${bt("prev")}</button><button class="btn pri" type="button" data-act="${s?r?"nextTopic":"tours":"next"}">${bt(s?r?"nextTopic":"done":"next")}</button>${Bl()?`<button class="btn ico" type="button" data-act="speak" aria-pressed="${B.speak}" title="${bt(B.speak?"mute":"listen")}" aria-label="${bt(B.speak?"mute":"listen")}"><svg viewBox="0 0 24 24">${B.speak?'<path d="M8 6v12M16 6v12"/>':'<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>'}</svg></button>`:""}</div>`)}function ti(i,t){ms(),Vi(),B.mode="hikaye",B.sel=null;let e=ps(i);B.tour=i,B.step=Math.max(0,Math.min(e.length-1,t)),Hi(),ma();let n=Zt[e[B.step].event];if(At.setXray(!1),At.clearThreads(),B.step){let r=Zt[e[B.step-1].event];r!==n&&r.pos.distanceTo(n.pos)>.4&&At.thread(r.year<=n.year?r.pos:n.pos,r.year<=n.year?n.pos:r.pos,on.effect,!0)}let s=g4(e,B.step);if(ds(Math.min(Ce,s+.3),1500),At.flyTo(Md(n,s),1800),Sn(),tr(),fs(`h/${i}/${B.step+1}`),B.step===e.length-1){let r=En.get("v2tours",{});r[i]=1,En.set("v2tours",r)}B.speak&&Td(Wt(e[B.step]))}var bd=[],ei=window.speechSynthesis,gd=()=>{bd=ei?ei.getVoices():[]};ei&&(gd(),ei.addEventListener&&ei.addEventListener("voiceschanged",()=>{let i=!!Bl();gd(),!i&&Bl()&&B.mode==="hikaye"&&B.tour&&tr()}));var Bl=()=>{let i=bd.filter(t=>t.lang.toLowerCase().startsWith(ln));return i.find(t=>/natural|online/i.test(t.name))||i.find(t=>/google/i.test(t.name))||i[0]},la=0;function Td(i){if(!ei)return;ei.cancel();let t=Bl();if(!t)return;let e=new SpeechSynthesisUtterance(i),n=++la;e.voice=t,e.lang=t.lang,e.rate=.98,e.onend=()=>{if(n!==la||!B.speak||B.mode!=="hikaye"||!B.tour)return;let s=ps(B.tour);B.step<s.length-1?setTimeout(()=>{n===la&&B.speak&&ti(B.tour,B.step+1)},700):(B.speak=!1,tr())},setTimeout(()=>{n===la&&ei.speak(e)},60)}function hs(){B.speak=!1,la++,ei&&ei.cancel()}var _4=["1923-republic","1918-mudros","1908-young-turk-revolution","1878-parliament-suspended","1876-first-constitution","1856-islahat-edict","1839-gulhane","1826-auspicious-incident"].filter(i=>Zt[i]),x4=1775,kh=new Set(["1894-armenian-massacres","1915-armenian-deportations"]),Ul=i=>{i=i.slice();for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i};function Ch(i){ms(),B.mode="kazi",B.sel=null,B.dig={start:i,cur:i,chain:[i],first:0,asked:0,wrong:[],q:null,end:!1},Vi(),Hi(),ma(),ds(Ce,700),At.setXray(!0),At.clearThreads(),Ad()}function wd(i,t,e=new Set){return e.has(i.id)?i.y:(e.add(i.id),Mi(i,"caused_by").reduce((n,s)=>t.has(s.id)||kh.has(s.id)||s.year>i.year?n:Math.min(n,wd(s,t,e)),i.y))}function Ad(){let i=B.dig,t=Zt[i.cur],e=new Set(i.chain),n=Mi(t,"caused_by").filter(s=>!kh.has(s.id)&&!e.has(s.id)&&s.year<=t.year&&(s.year<t.year||!s.concept));if(i.wrong=[],i.right=null,!n.length||t.year<=x4)i.end=!0,i.q=null;else{let s=n.filter(h=>wd(h,e)<=1800),r=h=>Mi(h,"caused_by").filter(d=>!e.has(d.id)).length,a=Ul(s.length?s:n).sort((h,d)=>d.importance+Math.min(2,r(d))+(d.year<t.year?1:0)-(h.importance+Math.min(2,r(h))+(h.year<t.year?1:0))),o=a[Math.floor(Math.random()*Math.min(2,a.length))],l=new Set([...t.caused_by||[],...t.led_to||[],t.id]);Mi(t,"caused_by").forEach(h=>(h.caused_by||[]).forEach(d=>l.add(d)));let c=Gi.filter(h=>!kh.has(h.id)&&!l.has(h.id)&&!e.has(h.id)&&!(h.led_to||[]).includes(t.id)&&h.year<t.year&&h.importance>=2).sort((h,d)=>Math.abs(h.year-o.year)-Math.abs(d.year-o.year)).slice(0,9);i.q={ans:o.id,opts:Ul([o,...Ul(c).slice(0,3)]).map(h=>h.id)},i.asked++}At.flyTo(Hh(t,i),1300),Sn(),er()}var Hh=(i,t)=>{let e=vd(i,(t.end?t.chain:t.chain.slice(-3)).map(n=>Zt[n]));return e.dist=Math.max(e.dist,dn()?40:32),e};function y4(i){let t=B.dig;if(!t.q||t.right)return;if(i!==t.q.ans)return t.wrong.includes(i)||t.wrong.push(i),er(!0);t.wrong.length||t.first++;let e=Zt[t.cur],n=Zt[i];t.right=i,t.from=t.cur,At.thread(n.pos,e.pos,on.cause,!0),t.chain.push(i),t.cur=i,At.flyTo(Hh(n,t),1500),Sn(),er(!0)}var v4=()=>{let i=B.dig.chain.slice().reverse().map(t=>Zt[t]);return i.map((t,e)=>`${t.year} ${Wt(t.title)}`+(e<i.length-1?`
   \u2192 ${Wt((i[e+1].link_notes||{})[t.id])||""}`:"")).join(`
`)};function er(i){let t=B.dig;if(!t)return Si(Gl(bt("digT"),bt("digP"))+`<h3>${bt("digFrom")}</h3><ul class="evs">${_4.map(r=>`<li><button type="button" data-dig="${r}"><b>${Zt[r].year}</b><span>${$t(Wt(Zt[r].title))}</span></button></li>`).join("")}</ul>`);let e=Zt[t.start].year-Math.max(Le,Zt[t.cur].year),n=`<div class="meter"><div style="--p:${Math.min(1,e/(Zt[t.start].year-Le))}"></div><span><b>${e}</b> ${bt("dug")}</span><span>${t.first}/${t.asked} ${bt("digFirst")}</span></div>`;if(t.end)return En.set("v2dig",{...En.get("v2dig",{}),[t.start]:Math.max(e,En.get("v2dig",{})[t.start]||0)}),Si(n+`<h2>${bt("digEnd")}</h2><p class="lead">${bt("digEndP")}</p><ol class="chain">${t.chain.map((r,a)=>{let o=Zt[r],l=t.chain[a-1];return`<li><button type="button" data-ev="${r}"><b>${o.year}</b><span>${$t(Wt(o.title))}</span></button>${l?`<em>${$t(Wt((Zt[l].link_notes||{})[r]))}</em>`:""}</li>`}).join("")}</ol><div class="nav"><button class="btn pri" type="button" data-act="copy">${bt("copy")}</button><button class="btn" type="button" data-act="digAgain">${bt("digAgain")}</button><button class="btn" type="button" data-act="digOther">${bt("digOther")}</button></div>`);let s=Zt[t.right?t.from:t.cur];if(Si(n+`<p class="when">${$t(Wt(s.date_label)||s.year)}</p><h2>${$t(Wt(s.title))}</h2><p class="lead">${$t(Wt(s.summary))}</p><h3>${bt("digQ")}</h3><ul class="opts">${t.q.opts.map(r=>{let a=Zt[r],o=t.wrong.includes(r),l=t.right===r;return`<li><button type="button" data-opt="${r}" class="${o?"no":l?"yes":""}" ${o||t.right?"disabled":""}><b>${a.year}</b><span>${$t(Wt(a.title))}</span></button>${o?`<p class="fb"><b>${bt("digNo")}</b> ${$t(Dh(Wt(a.consequence)))}</p>`:l?`<p class="fb ok"><b>${bt("digYes")}</b> ${$t(Wt((s.link_notes||{})[r]))}</p>`:""}</li>`}).join("")}</ul>
    <div class="nav">${t.right?`<button class="btn pri" type="button" data-act="digOn">${bt("digOn")}</button>`:""}${t.chain.length>2?`<button class="btn" type="button" data-act="digStop">${bt("stop")}</button>`:""}<button class="btn" type="button" data-act="digOther">${bt("digOther")}</button></div>`,i),i&&t.right){let r=De("[data-act=digOn]",cs);r&&r.focus({preventScroll:!0}),r&&r.scrollIntoView({block:"nearest",behavior:zl?"auto":"smooth"})}}var Fl=(Lh.decisions||[]).slice().sort((i,t)=>i.year-t.year);function Ph(i){let t=Fl.find(n=>n.id===i);if(!t)return;ms(),Vi(),B.mode="karar",B.sel=null,B.dec=t,B.pick=null,Hi(),ma(),t.order=t.order||Ul([0,1,2]),At.setXray(!1),At.clearThreads();let e=Zt[t.event];ds(t.year,1300),e&&At.flyTo({...Md(e),dist:dn()?30:22,el:28*Mn},1700),Sn(),kl(),fs("k/"+i)}function kl(i){let t=B.dec,e=En.get("v2dec",{});if(!t)return Si(Gl(bt("decT"),bt("decP"))+`<ul class="evs dec">${Fl.map(r=>`<li><button type="button" data-dec="${r.id}" class="${e[r.id]?"seen":""}"><b>${r.year}</b><span>${$t(Wt(r.title))}<small>${$t(Wt(r.who))}</small></span>${e[r.id]?'<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>':""}</button></li>`).join("")}</ul>`);let n=B.pick,s=Fl[Fl.indexOf(t)+1];Si(`<button class="txt" type="button" data-act="decs"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${bt("decAll")}</button><p class="when">${t.year}, ${$t(Wt(t.who))}</p><h2>${$t(Wt(t.title))}</h2><div class="scene">${Nl(Wt(t.scene))}</div>
    <h3>${bt("decPick")}</h3><ul class="opts">${t.order.map(r=>{let a=t.options[r],o=n===r;return`<li><button type="button" data-pick="${r}" ${n!=null?"disabled":""} class="${n!=null?a.history?"yes":o?"mine":"":""}"><span>${$t(Wt(a.label))}</span></button>${n!=null?`<p class="fb ${a.history?"ok":""}"><b>${a.history?o?bt("decSame"):bt("decReal")+".":o?bt("decYou")+".":bt("decOther")+"."}</b> ${$t(Wt(a.result))}</p>`:""}</li>`}).join("")}</ul>
    ${n!=null?`<div class="lesson"><h3>${bt("decLesson")}</h3><p>${$t(Wt(t.lesson))}</p></div><div class="nav">${Zt[t.event]?`<button class="btn" type="button" data-ev="${t.event}">${bt("openEv")}</button>`:""}${s?`<button class="btn pri" type="button" data-dec="${s.id}">${bt("decNext")}</button>`:`<button class="btn pri" type="button" data-act="decs">${bt("decAll")}</button>`}</div>`:""}`,i)}var xi=De("#profile"),vi=De("#year"),Ed=0;function M4(){let i=Ed=xi.clientWidth,t=78,e=6,n=52,s=Ce-Le,r=i/(s+1),a=(n-e)/xd,o="";da.forEach(([c,h],d)=>{let u=_d(Le+d).c,f=c*a,g=h*a,v=d*r;o+=`<g data-i="${d}"><rect x="${v.toFixed(2)}" y="${(n-f).toFixed(1)}" width="${Math.max(.6,r-.7).toFixed(2)}" height="${f.toFixed(1)}" fill="${u}"/><rect x="${v.toFixed(2)}" y="${(n-f-g).toFixed(1)}" width="${Math.max(.6,r-.7).toFixed(2)}" height="${g.toFixed(1)}" fill="${u}" opacity=".5"/></g>`}),Gi.forEach(c=>{c.importance>=3&&!c.concept&&c.year>=Le&&(o+=`<circle cx="${((Math.min(c.year,Ce)-Le+.5)*r).toFixed(1)}" cy="${n+5}" r="1.5" fill="#fff6dd" opacity=".75"/>`)});let l=i<560?40:20;for(let c=1780;c<=1920;c+=l)o+=`<text x="${((c-Le+.5)*r).toFixed(1)}" y="${t-6}" text-anchor="middle">${c}</text>`;xi.innerHTML=`<svg width="${i}" height="${t}" aria-hidden="true">${o}<line id="hand" y1="0" y2="${n+9}" x1="0" x2="0"/></svg>`,xi._g=Ol("g",xi),xi._i=-1,Wh()}function Wh(){let i=Math.round(B.year),t=i-Le;De("#yearNo").textContent=i;let e=_d(i);De("#yearWho").textContent=Nh(e);let[n,s]=da[t];De("#yearLand").textContent=bt("land").replace("{n}",Math.round((n+s)/xd*100)),(document.activeElement!==vi||+vi.value!==i)&&(vi.value=i),vi.setAttribute("aria-valuetext",`${i}, ${Nh(e)}`);let r=De("#hand");r&&r.setAttribute("transform",`translate(${((B.year-Le+.5)*Ed/(Ce-Le+1)).toFixed(1)} 0)`),xi._g&&xi._i!==t&&(xi._i=t,xi._g.forEach((a,o)=>a.setAttribute("class",o<=t?"":"fut")))}var zh=0;function S4(){B.year>=Ce-.5&&yi(Le),(B.mode!=="gez"||B.sel)&&(B.mode="gez",B.sel=null,At.clearThreads(),At.setXray(!1),Hi(),Qs()),B.play=!0,Xh(),At.flyTo(pa(),1200);let i=performance.now(),t=e=>{if(!B.play)return;let n=Math.min(.1,(e-i)/1e3);i=e;let s=B.year+n*5.5;if(yi(s),s>=Ce)return Vi();zh=requestAnimationFrame(t)};zh=requestAnimationFrame(t)}function Vi(){B.play&&(B.play=!1,cancelAnimationFrame(zh),Xh(),Vh())}function Xh(){let i=De("#play");i.setAttribute("aria-label",bt(B.play?"pause":"play")),i.title=bt(B.play?"pause":"play"),i.innerHTML=`<svg viewBox="0 0 24 24"><path d="${B.play?"M8 5v14M16 5v14":"M8 5l11 7-11 7z"}"/></svg>`,i.classList.toggle("on",B.play)}function Hi(){Ol("#tabs button").forEach(i=>i.setAttribute("aria-selected",i.dataset.mode===B.mode))}function Ih(i){Vi(),hs(),ms(),B.mode=i,B.sel=null,B.tour=null,B.dig=null,B.dec=null,Hi(),ma(),At.clearThreads(),At.setXray(i==="kazi"),i==="kazi"?(ds(Ce,900),At.flyTo(yd(),1400)):(i!=="gez"&&B.year>1900&&ds(Ce,600),At.flyTo(pa(),1400)),Sn(),Qs(),fs("")}function ms(){document.body.classList.contains("intro")&&(document.body.classList.remove("intro"),At.setSpin(0),At.setRod(!0),ha())}function b4(){ms(),hs(),ds(Le,3200),At.flyTo(pa(),3e3),B.mode="hikaye",B.tour=null,Hi(),setTimeout(()=>ti(us[0],0),zl?0:3100)}function Gh(){document.documentElement.lang=ln,document.title=`${bt("title")} \xB7 HIST 101`,Ol("[data-t]").forEach(i=>{i.textContent=bt(i.dataset.t)}),Ol("[data-l]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.l===ln)),De("#panel").setAttribute("aria-label",bt("panel")),vi.setAttribute("aria-label",bt("year")),d4(),Xh(),Wh(),At&&At.setLang(ln),Sn(),B.mode!=="intro"&&Qs()}function ha(){let i=dn(),t=js.classList.contains("open"),e=De("#stage"),n=i?e.clientHeight:innerHeight;At&&At.resize(innerWidth,n,document.body.classList.contains("intro")?{r:i?0:-innerWidth*.5,b:i?n*.36:0}:{r:i||!t?0:js.offsetWidth,b:i?0:104}),M4(),fa.forEach(s=>{s.w=s.el.offsetWidth,s.h=s.el.offsetHeight})}function T4(){Gh(),document.body.classList.add("nogl"),De("#intro").innerHTML=`<h1>${bt("title")}</h1><p>${bt("noGL")}</p><a class="btn pri" href="../">${bt("classic")}</a>`}function w4(){try{At=fd(aa,Pl,Js,{events:Gi,axis:Fh,rodAt:Bh,small:dn(),reduced:zl,onFrame:u4,onGrab:()=>{B.mode==="intro"&&At.setSpin(0)}})}catch(n){return console.error(n),T4()}At.setNow(we(Ce)),At.setRod(!1),ha(),At.flyTo(dn()?{target:new P(-.5,2,1),dist:92,el:34*Mn,az:150*Mn}:{target:new P(-.5,3,1),dist:74,el:29*Mn,az:152*Mn},0),Gh(),Sn(),At.setSpin(.05),document.body.classList.add("ready"),document.addEventListener("click",n=>{let s=n.target.closest("button,[data-ev]");if(!s)return;let r=s.dataset;if(r.mode)return Ih(r.mode);if(r.l)return ln=r.l,En.set("lang",ln),hs(),Gh();if(r.ev)return hs(),Eh(r.ev);if(r.tour)return ti(+r.tour,0);if(r.step)return ti(B.tour,+r.step);if(r.dig)return Ch(r.dig);if(r.opt)return y4(r.opt);if(r.dec)return Ph(r.dec);if(r.pick){B.pick=+r.pick;let o=En.get("v2dec",{});return o[B.dec.id]=1,En.set("v2dec",o),kl(!0)}let a={close:Rh,more:()=>{B.more=!B.more;let o=De(".detail",cs);o.hidden=!B.more,s.setAttribute("aria-expanded",B.more),s.textContent=bt(B.more?"less":"more")},tours:()=>{hs(),B.tour=null,At.clearThreads(),At.flyTo(pa(),1200),Sn(),tr(),fs("")},prev:()=>ti(B.tour,B.step-1),next:()=>ti(B.tour,B.step+1),nextTopic:()=>ti(us[us.indexOf(B.tour)+1],0),speak:()=>{B.speak?hs():(B.speak=!0,Td(Wt(ps(B.tour)[B.step]))),tr()},digOn:Ad,digStop:()=>{B.dig.end=!0,At.flyTo(Hh(Zt[B.dig.cur],B.dig),1300),er()},digAgain:()=>Ch(B.dig.start),digOther:()=>{B.dig=null,At.clearThreads(),At.flyTo(yd(),1200),Sn(),er()},copy:()=>{let o=()=>{s.textContent=bt("copied")};navigator.clipboard&&navigator.clipboard.writeText(v4()).then(o,()=>{})},decs:()=>{B.dec=null,Sn(),kl(),fs("")},start:b4,free:()=>Ih("gez")};a[r.act]&&a[r.act]()}),De("#play").addEventListener("click",()=>{B.play?Vi():S4()}),vi.addEventListener("input",()=>{Vi(),B.mode!=="gez"?(hs(),B.mode="gez",B.tour=B.dig=B.dec=null,At.clearThreads(),At.setXray(!1),Hi(),yi(+vi.value),Qs()):B.sel?(B.sel=null,At.clearThreads(),At.setXray(!1),yi(+vi.value),Qs()):yi(+vi.value)}),document.addEventListener("keydown",n=>{if(!(n.target.matches("input[type=range]")||n.metaKey||n.ctrlKey||n.altKey)){if(n.key==="Escape"&&B.sel)Rh();else if(B.mode==="hikaye"&&B.tour&&(n.key==="ArrowRight"||n.key==="ArrowLeft")){let s=B.step+(n.key==="ArrowRight"?1:-1);s>=0&&s<ps(B.tour).length&&ti(B.tour,s)}}});let i=null,t=(n,s,r)=>{if(!n){Zs.hidden=!0,At.setHot(-1);return}At.setHot(n.i);let a=n.piece;Zs.innerHTML=`<b>${$t(a[ln])}</b><span>${a.spans.map(c=>`${c[0]}\u2013${c[1]>=Ce?"":c[1]}`).join(", ")}</span><p>${$t(Wt(a.note)||(ln==="tr"?"Ba\u015Ftan sona elde kalan toprak.":"Held from beginning to end."))}</p>`,Zs.hidden=!1;let o=Zs.offsetWidth,l=Zs.offsetHeight;Zs.style.transform=`translate(${Math.max(8,Math.min(innerWidth-o-8,s+16))}px,${Math.max(8,r-l-14<60?r+18:r-l-14)}px)`};aa.addEventListener("pointermove",n=>{if(!(n.pointerType!=="mouse"||n.buttons||B.mode==="intro")){if(B.sel||B.mode==="kazi")return t(null);t(At.pick(n.offsetX,n.offsetY),n.clientX,n.clientY)}}),aa.addEventListener("pointerleave",()=>t(null)),aa.addEventListener("pointerdown",n=>{i=[n.clientX,n.clientY],t(null)}),aa.addEventListener("pointerup",n=>{if(!(!i||Math.hypot(n.clientX-i[0],n.clientY-i[1])>6||B.mode==="intro")){if(B.sel)return Rh();n.pointerType!=="mouse"&&B.mode!=="kazi"&&t(At.pick(n.offsetX,n.offsetY),n.clientX,n.clientY)}}),addEventListener("resize",()=>ha()),document.fonts&&document.fonts.ready.then(()=>{At.setLang(ln),ha()});let e=()=>{let n=location.hash.match(/^#\/([ehk])\/([^/]+)(?:\/(\d+))?/);n&&(ms(),n[1]==="e"&&Zt[n[2]]?Eh(n[2],{silent:!0}):n[1]==="h"&&us.includes(+n[2])?ti(+n[2],(+n[3]||1)-1):n[1]==="k"&&Ph(n[2]))};addEventListener("hashchange",e),e(),window.__v2={S:B,model:At,setYear:yi,select:Eh,goStep:ti,digStart:Ch,decStart:Ph,setMode:Ih,EV:Gi,byId:Zt}}w4();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
