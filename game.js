var tg=0,Ad=1,ng=2;var Qr=1,ig=2,ea=3,ss=0,rn=1,Mi=2,zs=0,mr=1,rs=2,Rd=3,Cd=4,sg=5;var jr=100,rg=101,og=102,ag=103,lg=104,cg=200,hg=201,ug=202,fg=203,Id=204,Pd=205,dg=206,pg=207,mg=208,gg=209,xg=210,_g=211,yg=212,vg=213,Mg=214,yh=0,vh=1,Mh=2,Lo=3,bh=4,Sh=5,Th=6,Eh=7,$h=0,bg=1,Sg=2,os=0,Tl=1,El=2,wl=3,eo=4,Al=5,Rl=6,Cl=7,md="attached",Tg="detached",Ld=300,Hs=301,gr=302,Il=303,Pl=304,_i=1e3,mi=1001,No=1002,kt=1003,ta=1004;var Ll=1005;var xn=1006,Zh=1007;var as=1008;var ni=1009,Nd=1010,Dd=1011,na=1012,Kh=1013,ki=1014,On=1015,yn=1016,Jh=1017,Qh=1018,to=1020,Ud=35902,Fd=35899,Od=1021,Bd=1022,bi=1023,es=1026,ls=1027,jh=1028,eu=1029,xr=1030,tu=1031;var nu=1033,Nl=33776,Dl=33777,Ul=33778,Fl=33779,iu=35840,su=35841,ru=35842,ou=35843,au=36196,lu=37492,cu=37496,hu=37488,uu=37489,Ol=37490,fu=37491,du=37808,pu=37809,mu=37810,gu=37811,xu=37812,_u=37813,yu=37814,vu=37815,Mu=37816,bu=37817,Su=37818,Tu=37819,Eu=37820,wu=37821,Au=36492,Ru=36494,Cu=36495,Iu=36283,Pu=36284,Bl=36285,Lu=36286,Eg=2200,wg=2201,Ag=2202,Gr=2300,Vr=2301,xh=2302,gd=2303,kr=2400,zr=2401,Wa=2402,Nu=2500,Rg=2501,kd=0,kl=1,ia=2,Cg=3200;var zl=0,Ig=1,Gs="",nn="srgb",Xn="srgb-linear",Xa="linear",Ct="srgb";var _h=7680;var Pg=519,Lg=512,Ng=513,Dg=514,zd=515,Ug=516,Fg=517,Hd=518,Gd=519,Vd=35044;var Wd="300 es",gi=2e3,Do=2001;function V_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var W_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W_.Float16Array=Float16Array);function X_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Og(){let i=Uo("canvas");return i.style.display="block",i}var o0={},Fo=null;function qa(...i){let e="THREE."+i.shift();Fo?Fo("log",e,...i):console.log(e,...i)}function Bg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Bg(i);let e="THREE."+i.shift();if(Fo)Fo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Bg(i);let e="THREE."+i.shift();if(Fo)Fo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xi(...i){let e=i.join(" ");e in o0||(o0[e]=!0,ke(...i))}function kg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zg={[yh]:yh,[Mh]:Th,[bh]:bh,[Lo]:Sh,[vh]:vh,[Th]:Mh,[Eh]:Eh,[Sh]:Lo},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],a0=1234567,za=Math.PI/180,Wr=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Xd(i,e){return(i%e+e)%e}function q_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Y_(i,e,t){return i!==e?(t-i)/(e-i):0}function Ha(i,e,t){return(1-t)*i+t*e}function $_(i,e,t,n){return Ha(i,e,1-Math.exp(-t*n))}function Z_(i,e=1){return e-Math.abs(Xd(i,e*2)-e)}function K_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function J_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Q_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function j_(i,e){return i+Math.random()*(e-i)}function ey(i){return i*(.5-Math.random())}function ty(i){i!==void 0&&(a0=i);let e=a0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ny(i){return i*za}function iy(i){return i*Wr}function sy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ry(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oy(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pn={DEG2RAD:za,RAD2DEG:Wr,generateUUID:zi,clamp:ht,euclideanModulo:Xd,mapLinear:q_,inverseLerp:Y_,lerp:Ha,damp:$_,pingpong:Z_,smoothstep:K_,smootherstep:J_,randInt:Q_,randFloat:j_,randFloatSpread:ey,seededRandom:ty,degToRad:ny,radToDeg:iy,isPowerOfTwo:sy,ceilPowerOfTwo:ry,floorPowerOfTwo:Hl,setQuaternionFromProperEuler:oy,normalize:Yd,denormalize:qd},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let x=1-a;if(g<.9995){let S=Math.acos(g),E=Math.sin(S);x=Math.sin(x*S)/E,a=Math.sin(a*S)/E,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+y*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zf.copy(this).projectOnVector(e),this.sub(zf)}reflect(e){return this.sub(zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zf=new N,l0=new it,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],g=s[3],x=s[6],S=s[1],E=s[4],_=s[7],b=s[2],v=s[5],m=s[8];return r[0]=o*y+a*S+l*b,r[3]=o*g+a*E+l*v,r[6]=o*x+a*_+l*m,r[1]=c*y+h*S+u*b,r[4]=c*g+h*E+u*v,r[7]=c*x+h*_+u*m,r[2]=f*y+d*S+p*b,r[5]=f*g+d*E+p*v,r[8]=f*x+d*_+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(e,t)),this}rotate(e){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-e)),this}translate(e,t){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hf=new nt,c0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ay(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:c0,fromXYZ:h0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:c0,fromXYZ:h0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var at=ay();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xo,wh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xo===void 0&&(xo=Uo("canvas")),xo.width=e.width,xo.height=e.height;let s=xo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ly=0,Oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gf(s[o].image)):r.push(Gf(s[o]))}else r=Gf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var cy=0,Vf=new N,_n=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=xn,o=as,a=bi,l=ni,c=i.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=zi(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ld;_n.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(d+1)/2,b=(x+1)/2,v=(h+f)/4,m=(u+y)/4,M=(p+g)/4;return E>_&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=m/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=m/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-y)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ya=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rh=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,y,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_o.setFromMatrixColumn(e,0).length(),r=1/_o.setFromMatrixColumn(e,1).length(),o=1/_o.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hy,e,uy)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ar.crossVectors(n,oi),ar.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ar.crossVectors(n,oi)),ar.normalize(),kc.crossVectors(oi,ar),s[0]=ar.x,s[4]=kc.x,s[8]=oi.x,s[1]=ar.y,s[5]=kc.y,s[9]=oi.y,s[2]=ar.z,s[6]=kc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],x=n[14],S=n[3],E=n[7],_=n[11],b=n[15],v=s[0],m=s[4],M=s[8],w=s[12],T=s[1],C=s[5],L=s[9],P=s[13],U=s[2],k=s[6],H=s[10],F=s[14],$=s[3],X=s[7],j=s[11],ce=s[15];return r[0]=o*v+a*T+l*U+c*$,r[4]=o*m+a*C+l*k+c*X,r[8]=o*M+a*L+l*H+c*j,r[12]=o*w+a*P+l*F+c*ce,r[1]=h*v+u*T+f*U+d*$,r[5]=h*m+u*C+f*k+d*X,r[9]=h*M+u*L+f*H+d*j,r[13]=h*w+u*P+f*F+d*ce,r[2]=p*v+y*T+g*U+x*$,r[6]=p*m+y*C+g*k+x*X,r[10]=p*M+y*L+g*H+x*j,r[14]=p*w+y*P+g*F+x*ce,r[3]=S*v+E*T+_*U+b*$,r[7]=S*m+E*C+_*k+b*X,r[11]=S*M+E*L+_*H+b*j,r[15]=S*w+E*P+_*F+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],x=e[15],S=l*d-c*f,E=a*d-c*u,_=a*f-l*u,b=o*d-c*h,v=o*f-l*h,m=o*u-a*h;return t*(y*S-g*E+x*_)-n*(p*S-g*b+x*v)+s*(p*E-y*b+x*m)-r*(p*_-y*v+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],x=e[15],S=t*a-n*o,E=t*l-s*o,_=t*c-r*o,b=n*l-s*a,v=n*c-r*a,m=s*c-r*l,M=h*y-u*p,w=h*g-f*p,T=h*x-d*p,C=u*g-f*y,L=u*x-d*y,P=f*x-d*g,U=S*P-E*L+_*C+b*T-v*w+m*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(a*P-l*L+c*C)*k,e[1]=(s*L-n*P-r*C)*k,e[2]=(y*m-g*v+x*b)*k,e[3]=(f*v-u*m-d*b)*k,e[4]=(l*T-o*P-c*w)*k,e[5]=(t*P-s*T+r*w)*k,e[6]=(g*_-p*m-x*E)*k,e[7]=(h*m-f*_+d*E)*k,e[8]=(o*L-a*T+c*M)*k,e[9]=(n*T-t*L-r*M)*k,e[10]=(p*v-y*_+x*S)*k,e[11]=(u*_-h*v-d*S)*k,e[12]=(a*w-o*C-l*M)*k,e[13]=(t*C-n*w+s*M)*k,e[14]=(y*E-p*b-g*S)*k,e[15]=(h*b-u*E+f*S)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,g=o*u,x=a*u,S=l*c,E=l*h,_=l*u,b=n.x,v=n.y,m=n.z;return s[0]=(1-(y+x))*b,s[1]=(d+_)*b,s[2]=(p-E)*b,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(f+x))*v,s[6]=(g+S)*v,s[7]=0,s[8]=(p+E)*m,s[9]=(g-S)*m,s[10]=(1-(f+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),l=_o.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,h=1/a,u=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,t.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===gi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Do)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===gi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Do)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_o=new N,Ii=new Ue,hy=new N(0,0,0),uy=new N(1,1,1),ar=new N,kc=new N,oi=new N,u0=new Ue,f0=new it,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return u0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(u0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return f0.setFromEuler(this),this.setFromQuaternion(f0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fy=0,d0=new N,yo=new it,Es=new Ue,zc=new N,Ca=new N,dy=new N,py=new it,p0=new N(1,0,0),m0=new N(0,1,0),g0=new N(0,0,1),x0={type:"added"},my={type:"removed"},vo={type:"childadded",child:null},Wf={type:"childremoved",child:null},Xf=!0,qf=!0,zt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Rn,n=new it,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new nt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Xf,this.matrixWorldAutoUpdate=qf,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(p0,e)}rotateY(e){return this.rotateOnAxis(m0,e)}rotateZ(e){return this.rotateOnAxis(g0,e)}translateOnAxis(e,t){return d0.copy(e).applyQuaternion(this.quaternion),this.position.add(d0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(p0,e)}translateY(e){return this.translateOnAxis(m0,e)}translateZ(e){return this.translateOnAxis(g0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zc.copy(e):zc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(Ca,zc,this.up):Es.lookAt(zc,Ca,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(Es),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x0),vo.child=e,this.dispatchEvent(vo),vo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(my),Wf.child=e,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x0),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf=e}};zt.DEFAULT_UP=new N(0,1,0);var Mt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Yf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Xd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yf(o,r,e+1/3),this.g=Yf(o,r,e),this.b=Yf(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Hg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return at.workingToColorSpace(Un.copy(this),e),Math.round(ht(Un.r*255,0,255))*65536+Math.round(ht(Un.g*255,0,255))*256+Math.round(ht(Un.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=nn){at.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Dr),Pi.s===0&&(Pi.h=Dr.h),Dr.s===0&&(Dr.h=Pi.h);let n=Ha(Pi.h,Dr.h,t),s=Ha(Pi.s,Dr.s,t),r=Ha(Pi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ue;ue.NAMES=Hg;var Za=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new N,ws=new N,$f=new N,As=new N,Mo=new N,bo=new N,_0=new N,Zf=new N,Kf=new N,Jf=new N,Qf=new wt,jf=new wt,ed=new wt,Ka=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),ws.subVectors(n,t),$f.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(ws),l=Li.dot($f),c=ws.dot(ws),h=ws.dot($f),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qf.setScalar(0),jf.setScalar(0),ed.setScalar(0),Qf.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qf,r.x),o.addScaledVector(jf,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),ws.subVectors(e,t),Li.cross(ws).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Li.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mo.subVectors(s,n),bo.subVectors(r,n),Zf.subVectors(e,n);let l=Mo.dot(Zf),c=bo.dot(Zf);if(l<=0&&c<=0)return t.copy(n);Kf.subVectors(e,s);let h=Mo.dot(Kf),u=bo.dot(Kf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Mo,o);Jf.subVectors(e,r);let d=Mo.dot(Jf),p=bo.dot(Jf);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bo,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return _0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(_0,a);let x=1/(g+y+f);return o=y*x,a=f*x,t.copy(n).addScaledVector(Mo,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(e.matrixWorld),this.union(Hc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ia),Gc.subVectors(this.max,Ia),So.subVectors(e.a,Ia),To.subVectors(e.b,Ia),Eo.subVectors(e.c,Ia),!td(xy,So,To,Eo,Gc)))return!1;lr.subVectors(To,So),cr.subVectors(Eo,To),Ur.subVectors(So,Eo);let t=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-Ur.z,Ur.y,lr.z,0,-lr.x,cr.z,0,-cr.x,Ur.z,0,-Ur.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-Ur.y,Ur.x,0];return td(t,So,To,Eo,Gc)?(Vc.crossVectors(lr,cr),t=[Vc.x,Vc.y,Vc.z],td(t,So,To,Eo,Gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new N,new N,new N,new N,new N,new N,new N,new N],Ni=new N,Hc=new dn,So=new N,To=new N,Eo=new N,lr=new N,cr=new N,Ur=new N,Ia=new N,Gc=new N,Vc=new N,Fr=new N,xy=[1,0,0,0,1,0,0,0,1];function td(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fr.fromArray(i,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new N,Wc=new ne,_y=0,Bt=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_y++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Du(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wc.fromBufferAttribute(this,t),Wc.applyMatrix3(e),this.setXY(t,Wc.x,Wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}};var fr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ko=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yy=new dn,Pa=new N,nd=new N,jn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(nd)),this.expandByPoint(Pa.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vy=0,pi=new Ue,id=new zt,wo=new N,ai=new dn,La=new dn,Ji=new N,Xc=new N,qc=new N,bt=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V_(e)?ko:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Xc.addVectors(this.boundingBox.min,ai.min),qc.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Xc),this.boundingBox.expandByPoint(qc)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];La.setFromBufferAttribute(a),this.morphTargetsRelative?(Xc.addVectors(ai.min,La.min),qc.addVectors(ai.max,La.max),ai.expandByPoint(Xc),ai.expandByPoint(qc)):(ai.expandByPoint(La.min),ai.expandByPoint(La.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ji.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ji));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ji.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(e,c),Ji.add(wo)),s=Math.max(s,n.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new N,l[w]=new N;let h=new N,u=new N,f=new N,d=new ne,p=new ne,y=new ne,g=new N,x=new N;function S(w,T,C){c[w]=c[T]=c[C]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let L=1/(p.x*y.y-y.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(L),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(L),a[w].add(g),a[T].add(g),a[C].add(g),l[w].add(x),l[T].add(x),l[C].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,T=E.length;w<T;++w){let C=E[w],L=C.start,P=C.count;for(let U=L,k=Math.min(e.count,L+P);U<k;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new N,b=new N,v=new N,m=new N;function M(w){v.fromBufferAttribute(s,w),m.copy(v);let T=a[w];_.copy(T),_.sub(v.multiplyScalar(v.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),b.crossVectors(m,T);let L=b.dot(l[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,L)}for(let w=0,T=n.count;w<T;++w)c[w]&&M(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ji.fromBufferAttribute(e,t),Ji.normalize(),e.setXYZ(t,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Bt(f,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vd,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=y0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=y0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function y0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new N,Ho=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Du(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.data.array)}},sd=new N,My=new N,by=new nt,Di=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sd.subVectors(n,t).cross(My.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||by.getNormalMatrix(e),s=this.coplanarPoint(sd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sy=0,qn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=mr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_h,this.stencilZFail=_h,this.stencilZPass=_h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Cs=new N,rd=new N,Yc=new N,$c=new N,Xr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rd.copy(e).add(t).multiplyScalar(.5),Yc.copy(t).sub(e).normalize(),$c.copy(this.origin).sub(rd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yc),a=$c.dot(this.direction),l=-$c.dot(Yc),c=$c.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rd).addScaledVector(Yc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Cs.subVectors(e.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,x=n.x-o.x,S=n.y-o.y,E=n.z-o.z,_=Math.abs(l),b=Math.abs(c),v=Math.abs(h),m,M,w,T,C,L,P,U,k,H,F,$;if(_>=b&&_>=v?(w=l,L=u,k=p,$=x,l>=0?(m=c,M=h,T=f,C=d,P=y,U=g,H=S,F=E):(m=h,M=c,T=d,C=f,P=g,U=y,H=E,F=S)):b>=v?(w=c,L=f,k=y,$=S,c>=0?(m=h,M=l,T=d,C=u,P=g,U=p,H=E,F=x):(m=l,M=h,T=u,C=d,P=p,U=g,H=x,F=E)):(w=h,L=d,k=g,$=E,h>=0?(m=l,M=c,T=u,C=f,P=p,U=y,H=x,F=S):(m=c,M=l,T=f,C=u,P=y,U=p,H=S,F=x)),w===0)return null;let X=m/w,j=M/w,ce=1/w,Ae=T-X*L,je=C-j*L,K=P-X*k,fe=U-j*k,Re=H-X*$,Ge=F-j*$,ye=Re*fe-Ge*K,Ve=Ae*Ge-je*Re,xt=K*je-fe*Ae;if(s){if(ye<0||Ve<0||xt<0)return null}else if((ye<0||Ve<0||xt<0)&&(ye>0||Ve>0||xt>0))return null;let De=ye+Ve+xt;if(De===0)return null;let He=ce*(ye*L+Ve*k+xt*$);return(De>0?He<0:He>0)?null:this.at(He/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},v0=new Ue,Or=new Xr,Zc=new jn,M0=new N,Kc=new N,Jc=new N,Qc=new N,b0=new N,S0=new N,T0=new N,jc=new ne,eh=new ne,th=new ne,od=new wt,nh=new wt,E0=new N,ih=new N,Qe=class extends zt{constructor(e=new bt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(od.fromBufferAttribute(o[c],t),a?nh.addScaledVector(od,u):nh.addScaledVector(od.sub(n),u))}n.add(nh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(Zc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Zc,M0)===null||Or.origin.distanceToSquared(M0)>(e.far-e.near)**2))&&(v0.copy(r).invert(),Or.copy(e.ray).applyMatrix4(v0),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],x=o[g.materialIndex],S=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,b=E;_<b;_+=3){let v=a.getX(_),m=a.getX(_+1),M=a.getX(_+2);s=sh(this,x,e,n,c,h,u,v,m,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,x=y;g<x;g+=3){let S=a.getX(g),E=a.getX(g+1),_=a.getX(g+2);s=sh(this,o,e,n,c,h,u,S,E,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],x=o[g.materialIndex],S=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,b=E;_<b;_+=3){let v=_,m=_+1,M=_+2;s=sh(this,x,e,n,c,h,u,v,m,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,x=y;g<x;g+=3){let S=g,E=g+1,_=g+2;s=sh(this,o,e,n,c,h,u,S,E,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ty(i,e,t,n,s,r,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ss,a),l===null)return null;ih.copy(a),ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ih);return c<t.near||c>t.far?null:{distance:c,point:ih.clone(),object:i}}function sh(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Kc),i.getVertexAttribute("position",l,Jc),i.getVertexAttribute("position",c,Qc);let h=Ty(i,e,t,n,Kc,Jc,Qc,E0);if(h){let u=new N;Ka.getBarycoord(E0,Kc,Jc,Qc,u),s&&(i.getVertexAttribute("uv",a,jc),i.getVertexAttribute("uv",l,eh),i.getVertexAttribute("uv",c,th),h.uv=new ne().addScaledVector(jc,u.x).addScaledVector(eh,u.y).addScaledVector(th,u.z)),r&&(i.getVertexAttribute("uv1",a,jc),i.getVertexAttribute("uv1",l,eh),i.getVertexAttribute("uv1",c,th),h.uv1=new ne().addScaledVector(jc,u.x).addScaledVector(eh,u.y).addScaledVector(th,u.z)),o&&(i.getVertexAttribute("normal",a,b0),i.getVertexAttribute("normal",l,S0),i.getVertexAttribute("normal",c,T0),h.normal=new N().addScaledVector(b0,u.x).addScaledVector(S0,u.y).addScaledVector(T0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Ka.getNormal(Kc,Jc,Qc,f.normal),h.face=f,h.barycoord=u}return h}var Na=new wt,w0=new wt,A0=new wt,R0=new wt,Da=new wt,rh=new N,ad=new jn,C0=new Ue,ld=new Xr,Ja=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=md,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rh),this.boundingBox.expandByPoint(rh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rh),this.boundingSphere.expandByPoint(rh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(s),e.ray.intersectsSphere(ad)!==!1&&(C0.copy(s).invert(),ld.copy(e.ray).applyMatrix4(C0),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Da.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Da),n.x=Da.x,n.y=Da.y,n.z=Da.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tg?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;w0.fromBufferAttribute(s.attributes.skinIndex,e),A0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Na.copy(t),t.set(0,0,0,0)):(Na.set(t.x,t.y,t.z,1),t.set(0,0,0)),Na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=A0.getComponent(r);if(o!==0){let a=w0.getComponent(r);R0.copy(Na).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(R0,o)}}return t.isVector4&&(t.w=Na.w),t.applyMatrix4(this.bindMatrixInverse)}},Go=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vo=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=kt,h=kt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},I0=new Ue,Ey=new Ue,Qa=class i{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ey;I0.multiplyMatrices(a,t[r]),I0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vo(t,e,e,bi,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},li=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ao=new Ue,P0=new Ue,oh=[],L0=new dn,wy=new Ue,Ua=new Qe,Fa=new jn,Fi=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ao),L0.copy(e.boundingBox).applyMatrix4(Ao),this.boundingBox.union(L0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ao),Fa.copy(e.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),e.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ao),P0.multiplyMatrices(n,Ao),Ua.matrixWorld=P0,Ua.raycast(e,oh);for(let o=0,a=oh.length;o<a;o++){let l=oh[o];l.instanceId=r,l.object=this,t.push(l)}oh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(s*this.count),s,this.count,jh,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new jn,Ay=new ne(.5,.5),ah=new N,dr=class{constructor(e=new Di,t=new Di,n=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],x=r[11],S=r[12],E=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,x-p,b-S).normalize(),s[1].setComponents(c+o,d+h,x+p,b+S).normalize(),s[2].setComponents(c+a,d+u,x+y,b+E).normalize(),s[3].setComponents(c-a,d-u,x-y,b-E).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,x-g,b-_).normalize();else if(s[4].setComponents(c-l,d-f,x-g,b-_).normalize(),t===gi)s[5].setComponents(c+l,d+f,x+g,b+_).normalize();else if(t===Do)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=Ay.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ah.x=s.normal.x>0?e.max.x:e.min.x,ah.y=s.normal.y>0?e.max.y:e.min.y,ah.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},N0=new Ue,Ch=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];N0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new dr),n[s].setFromProjectionMatrix(N0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wo=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ih=new N,Ph=new N,D0=new Ue,Oa=new Xr,lh=new jn,cd=new N,U0=new N,qr=class extends zt{constructor(e=new bt,t=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ih.fromBufferAttribute(t,s-1),Ph.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ih.distanceTo(Ph);e.setAttribute("lineDistance",new Xe(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(s),lh.radius+=r,e.ray.intersectsSphere(lh)===!1)return;D0.copy(s).invert(),Oa.copy(e.ray).applyMatrix4(D0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let x=h.getX(y),S=h.getX(y+1),E=ch(this,e,Oa,l,x,S,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(d),x=ch(this,e,Oa,l,y,g,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let x=ch(this,e,Oa,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=ch(this,e,Oa,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ch(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ih.fromBufferAttribute(a,s),Ph.fromBufferAttribute(a,r),t.distanceSqToSegment(Ih,Ph,cd,U0)>n)return;cd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cd);if(!(c<e.near||c>e.far))return{distance:c,point:U0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var F0=new N,O0=new N,ja=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)F0.fromBufferAttribute(t,s),O0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+F0.distanceTo(O0);e.setAttribute("lineDistance",new Xe(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},el=class extends qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xo=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},B0=new Ue,xd=new Xr,hh=new jn,uh=new N,tl=class extends zt{constructor(e=new bt,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(s),hh.radius+=r,e.ray.intersectsSphere(hh)===!1)return;B0.copy(s).invert(),xd.copy(e.ray).applyMatrix4(B0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=c.getX(p);uh.fromBufferAttribute(u,g),k0(uh,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)uh.fromBufferAttribute(u,p),k0(uh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function k0(i,e,t,n,s,r,o){let a=xd.distanceSqToPoint(i);if(a<t){let l=new N;xd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nl=class extends _n{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cn=class extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends _n{constructor(e,t,n=ki,s,r,o,a=kt,l=kt,c,h=es,u=1){if(h!==es&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends Ls{constructor(e,t=ki,n=Hs,s,r,o=kt,a=kt,l,c=es){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vt=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function p(y,g,x,S,E,_,b,v,m,M,w){let T=_/m,C=b/M,L=_/2,P=b/2,U=v/2,k=m+1,H=M+1,F=0,$=0,X=new N;for(let j=0;j<H;j++){let ce=j*C-P;for(let Ae=0;Ae<k;Ae++){let je=Ae*T-L;X[y]=je*S,X[g]=ce*E,X[x]=U,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[x]=v>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ae/m),u.push(1-j/M),F+=1}}for(let j=0;j<M;j++)for(let ce=0;ce<m;ce++){let Ae=f+ce+k*j,je=f+ce+k*(j+1),K=f+(ce+1)+k*(j+1),fe=f+(ce+1)+k*j;l.push(Ae,je,fe),l.push(je,K,fe),$+=6}a.addGroup(d,$,w),d+=$,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},rl=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,y=s+1,g=new N,x=new N;for(let S=0;S<=p;S++){let E=0,_=0,b=0,v=0;if(S<=n){let w=S/n,T=w*Math.PI/2;_=-h-e*Math.cos(T),b=e*Math.sin(T),v=-e*Math.cos(T),E=w*u}else if(S<=n+r){let w=(S-n)/r;_=-h+w*t,b=e,v=0,E=u+w*f}else{let w=(S-n-r)/n,T=w*Math.PI/2;_=h+e*Math.sin(T),b=e*Math.cos(T),v=e*Math.sin(T),E=u+f+w*u}let m=Math.max(0,Math.min(1,E/d)),M=0;S===0?M=-.5/s:S===p&&(M=.5/s);for(let w=0;w<=s;w++){let T=w/s,C=T*Math.PI*2,L=Math.sin(C),P=Math.cos(C);x.x=-b*P,x.y=_,x.z=b*L,a.push(x.x,x.y,x.z),g.set(-b*P,v,b*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+M,m)}if(S>0){let w=(S-1)*y;for(let T=0;T<s;T++){let C=w+T,L=w+T+1,P=S*y+T,U=S*y+T+1;o.push(C,L,P),o.push(L,U,P)}}}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ol=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],g=n/2,x=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function S(){let _=new N,b=new N,v=0,m=(t-e)/n;for(let M=0;M<=r;M++){let w=[],T=M/r,C=T*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,U=P*l+a,k=Math.sin(U),H=Math.cos(U);b.x=C*k,b.y=-T*n+g,b.z=C*H,u.push(b.x,b.y,b.z),_.set(k,m,H).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-T),w.push(p++)}y.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let T=y[w][M],C=y[w+1][M],L=y[w+1][M+1],P=y[w][M+1];(e>0||w!==0)&&(h.push(T,C,P),v+=3),(t>0||w!==r-1)&&(h.push(C,L,P),v+=3)}c.addGroup(x,v,0),x+=v}function E(_){let b=p,v=new ne,m=new N,M=0,w=_===!0?e:t,T=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let U=L/s*l+a,k=Math.cos(U),H=Math.sin(U);m.x=w*H,m.y=g*T,m.z=w*k,u.push(m.x,m.y,m.z),f.push(0,T,0),v.x=k*.5+.5,v.y=H*.5*T+.5,d.push(v.x,v.y),p++}for(let L=0;L<s;L++){let P=b+L,U=C+L;_===!0?h.push(U,U+1,P):h.push(U+1,U,P),M+=3}c.addGroup(x,M,_===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class i extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Ue;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lh=class extends qo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var z0=new N,H0=new N,hd=new $d,ud=new $d,fd=new $d,$r=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(H0.subVectors(s[0],s[1]).add(s[0]),c=H0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(z0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=z0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),hd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,g),ud.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,g),fd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ud.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),fd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hd.calc(l),ud.calc(l),fd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function G0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ry(i,e){let t=1-i;return t*t*e}function Cy(i,e){return 2*(1-i)*i*e}function Iy(i,e){return i*i*e}function Ga(i,e,t,n){return Ry(i,e)+Cy(i,t)+Iy(i,n)}function Py(i,e){let t=1-i;return t*t*t*e}function Ly(i,e){let t=1-i;return 3*t*t*i*e}function Ny(i,e){return 3*(1-i)*i*i*e}function Dy(i,e){return i*i*i*e}function Va(i,e,t,n,s){return Py(i,e)+Ly(i,t)+Ny(i,n)+Dy(i,s)}var al=class extends ci{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,s.x,r.x,o.x,a.x),Va(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nh=class extends ci{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,s.x,r.x,o.x,a.x),Va(e,s.y,r.y,o.y,a.y),Va(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends ci{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dh=class extends ci{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends ci{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ga(e,s.x,r.x,o.x),Ga(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends ci{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ga(e,s.x,r.x,o.x),Ga(e,s.y,r.y,o.y),Ga(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(G0(a,l.x,c.x,h.x,u.x),G0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:Lh,CatmullRomCurve3:$r,CubicBezierCurve:al,CubicBezierCurve3:Nh,EllipseCurve:qo,LineCurve:ll,LineCurve3:Dh,QuadraticBezierCurve:cl,QuadraticBezierCurve3:hl,SplineCurve:ul}),Fh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fl=class extends Fh{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new cl(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new al(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ul(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new qo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends fl{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fl().fromJSON(s))}return this}};function Uy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=zy(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return dl(r,o,t,a,l,c,0),o}function Gg(i,e,t,n,s){let r;if(s===Jy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=V0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=V0(o/n|0,i[o],i[o+1],r);return r&&Yo(r,r.next)&&(ml(r),r=r.next),r}function Zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yo(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Oy(i,n,s,r):Fy(i)){e.push(l.i,i.i,c.i),ml(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=By(Zr(i),e),dl(i,e,t,n,s,r,2)):o===2&&ky(i,e,t,n,s,r):dl(Zr(i),e,t,n,s,r,1);break}}}function Fy(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ba(s,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Oy(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),g=Math.max(h,u,f),x=_d(d,p,e,t,n),S=_d(y,g,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=x&&_&&_.z<=S;){if(E.x>=d&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==o&&Ba(a,h,l,u,c,f,E.x,E.y)&&Zt(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ba(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=x;){if(E.x>=d&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==o&&Ba(a,h,l,u,c,f,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ba(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function By(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Yo(n,s)&&Wg(n,t,t.next,s)&&pl(n,s)&&pl(s,n)&&(e.push(n.i,t.i,s.i),ml(t),ml(t.next),t=i=s),t=t.next}while(t!==i);return Zr(t)}function ky(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$y(o,a)){let l=Xg(o,a);o=Zr(o,o.next),l=Zr(l,l.next),dl(o,e,t,n,s,r,0),dl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zy(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Gg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yy(c))}s.sort(Hy);for(let r=0;r<s.length;r++)t=Gy(s[r],t);return t}function Hy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gy(i,e){let t=Vy(i,e);if(!t)return e;let n=Xg(t,i);return Zr(n,n.next),Zr(t,t.next)}function Vy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Yo(i,t))return t;do{if(Yo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);pl(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Wy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Wy(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function Xy(i,e,t,n){let s=i;do s.z===0&&(s.z=_d(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qy(s)}function qy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _d(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ba(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Vg(i,e,t,n,s,r,o,a)}function $y(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zy(i,e)&&(pl(i,e)&&pl(e,i)&&Ky(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Yo(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yo(i,e){return i.x===e.x&&i.y===e.y}function Wg(i,e,t,n){let s=dh(Zt(i,e,t)),r=dh(Zt(i,e,n)),o=dh(Zt(t,n,i)),a=dh(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&fh(i,t,e)||r===0&&fh(i,n,e)||o===0&&fh(t,i,n)||a===0&&fh(t,e,n))}function fh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dh(i){return i>0?1:i<0?-1:0}function Zy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pl(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Ky(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xg(i,e){let t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function V0(i,e,t,n){let s=yd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ml(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vd=class{static triangulate(e,t,n=2){return Uy(e,t,n)}},Hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];W0(e),X0(n,e);let o=e.length;t.forEach(W0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,X0(n,t[l]);let a=vd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function W0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function X0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pr=class i extends bt{constructor(e=new Ns([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Qy,E,_=!1,b,v,m,M;if(x){E=x.getSpacedPoints(h),_=!0,f=!1;let ee=x.isCatmullRomCurve3?x.closed:!1;b=x.computeFrenetFrames(h,ee),v=new N,m=new N,M=new N}f||(g=0,d=0,p=0,y=0);let w=a.extractPoints(c),T=w.shape,C=w.holes;!Hr.isClockWise(T)&&(T=T.reverse());for(let ee=0,oe=C.length;ee<oe;ee++){let ae=C[ee];Hr.isClockWise(ae)&&(C[ee]=ae.reverse())}function P(ee){let ae=10000000000000001e-36,ve=ee[0];for(let le=1;le<=ee.length;le++){let qe=le%ee.length,Be=ee[qe],rt=Be.x-ve.x,_t=Be.y-ve.y,Rt=rt*rt+_t*_t,B=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ve.x),Math.abs(ve.y)),cn=ae*B*B;if(Rt<=cn){ee.splice(qe,1),le--;continue}ve=Be}}P(T),C.forEach(P);let U=C.length,k=T;for(let ee=0;ee<U;ee++){let oe=C[ee];T=T.concat(oe)}function H(ee,oe,ae){return oe||Ke("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(oe,ae)}let F=T.length;function $(ee,oe,ae){let ve,le,qe,Be=ee.x-oe.x,rt=ee.y-oe.y,_t=ae.x-ee.x,Rt=ae.y-ee.y,B=Be*Be+rt*rt,cn=Be*Rt-rt*_t;if(Math.abs(cn)>Number.EPSILON){let pt=Math.sqrt(B),Dt=Math.sqrt(_t*_t+Rt*Rt),de=oe.x-rt/pt,Qt=oe.y+Be/pt,Ze=ae.x-Rt/Dt,tt=ae.y+_t/Dt,I=((Ze-de)*Rt-(tt-Qt)*_t)/(Be*Rt-rt*_t);ve=de+Be*I-ee.x,le=Qt+rt*I-ee.y;let A=ve*ve+le*le;if(A<=2)return new ne(ve,le);qe=Math.sqrt(A/2)}else{let pt=!1;Be>Number.EPSILON?_t>Number.EPSILON&&(pt=!0):Be<-Number.EPSILON?_t<-Number.EPSILON&&(pt=!0):Math.sign(rt)===Math.sign(Rt)&&(pt=!0),pt?(ve=-rt,le=Be,qe=Math.sqrt(B)):(ve=Be,le=rt,qe=Math.sqrt(B/2))}return new ne(ve/qe,le/qe)}let X=[];for(let ee=0,oe=k.length,ae=oe-1,ve=ee+1;ee<oe;ee++,ae++,ve++)ae===oe&&(ae=0),ve===oe&&(ve=0),X[ee]=$(k[ee],k[ae],k[ve]);let j=[],ce,Ae=X.concat();for(let ee=0,oe=U;ee<oe;ee++){let ae=C[ee];ce=[];for(let ve=0,le=ae.length,qe=le-1,Be=ve+1;ve<le;ve++,qe++,Be++)qe===le&&(qe=0),Be===le&&(Be=0),ce[ve]=$(ae[ve],ae[qe],ae[Be]);j.push(ce),Ae=Ae.concat(ce)}let je;if(g===0)je=Hr.triangulateShape(k,C);else{let ee=[],oe=[];for(let ae=0;ae<g;ae++){let ve=ae/g,le=d*Math.cos(ve*Math.PI/2),qe=p*Math.sin(ve*Math.PI/2)+y;for(let Be=0,rt=k.length;Be<rt;Be++){let _t=H(k[Be],X[Be],qe);Ve(_t.x,_t.y,-le),ve===0&&ee.push(_t)}for(let Be=0,rt=U;Be<rt;Be++){let _t=C[Be];ce=j[Be];let Rt=[];for(let B=0,cn=_t.length;B<cn;B++){let pt=H(_t[B],ce[B],qe);Ve(pt.x,pt.y,-le),ve===0&&Rt.push(pt)}ve===0&&oe.push(Rt)}}je=Hr.triangulateShape(ee,oe)}let K=je.length,fe=p+y;for(let ee=0;ee<F;ee++){let oe=f?H(T[ee],Ae[ee],fe):T[ee];_?(m.copy(b.normals[0]).multiplyScalar(oe.x),v.copy(b.binormals[0]).multiplyScalar(oe.y),M.copy(E[0]).add(m).add(v),Ve(M.x,M.y,M.z)):Ve(oe.x,oe.y,0)}for(let ee=1;ee<=h;ee++)for(let oe=0;oe<F;oe++){let ae=f?H(T[oe],Ae[oe],fe):T[oe];_?(m.copy(b.normals[ee]).multiplyScalar(ae.x),v.copy(b.binormals[ee]).multiplyScalar(ae.y),M.copy(E[ee]).add(m).add(v),Ve(M.x,M.y,M.z)):Ve(ae.x,ae.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let oe=ee/g,ae=d*Math.cos(oe*Math.PI/2),ve=p*Math.sin(oe*Math.PI/2)+y;for(let le=0,qe=k.length;le<qe;le++){let Be=H(k[le],X[le],ve);Ve(Be.x,Be.y,u+ae)}for(let le=0,qe=C.length;le<qe;le++){let Be=C[le];ce=j[le];for(let rt=0,_t=Be.length;rt<_t;rt++){let Rt=H(Be[rt],ce[rt],ve);_?Ve(Rt.x,Rt.y+E[h-1].y,E[h-1].x+ae):Ve(Rt.x,Rt.y,u+ae)}}}Re(),Ge();function Re(){let ee=s.length/3;if(f){let oe=0,ae=F*oe;for(let ve=0;ve<K;ve++){let le=je[ve];xt(le[2]+ae,le[1]+ae,le[0]+ae)}oe=h+g*2,ae=F*oe;for(let ve=0;ve<K;ve++){let le=je[ve];xt(le[0]+ae,le[1]+ae,le[2]+ae)}}else{for(let oe=0;oe<K;oe++){let ae=je[oe];xt(ae[2],ae[1],ae[0])}for(let oe=0;oe<K;oe++){let ae=je[oe];xt(ae[0]+F*h,ae[1]+F*h,ae[2]+F*h)}}n.addGroup(ee,s.length/3-ee,0)}function Ge(){let ee=s.length/3,oe=0;ye(k,oe),oe+=k.length;for(let ae=0,ve=C.length;ae<ve;ae++){let le=C[ae];ye(le,oe),oe+=le.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,oe){let ae=ee.length;for(;--ae>=0;){let ve=ae,le=ae-1;le<0&&(le=ee.length-1);for(let qe=0,Be=h+g*2;qe<Be;qe++){let rt=F*qe,_t=F*(qe+1),Rt=oe+ve+rt,B=oe+le+rt,cn=oe+le+_t,pt=oe+ve+_t;De(Rt,B,cn,pt)}}}function Ve(ee,oe,ae){l.push(ee),l.push(oe),l.push(ae)}function xt(ee,oe,ae){He(ee),He(oe),He(ae);let ve=s.length/3,le=S.generateTopUV(n,s,ve-3,ve-2,ve-1);st(le[0]),st(le[1]),st(le[2])}function De(ee,oe,ae,ve){He(ee),He(oe),He(ve),He(oe),He(ae),He(ve);let le=s.length/3,qe=S.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);st(qe[0]),st(qe[1]),st(qe[3]),st(qe[1]),st(qe[2]),st(qe[3])}function He(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function st(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uh[s.type]().fromJSON(s)),new i(n,e.options)}},Qy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-u),new ne(f,1-p),new ne(y,1-x)]:[new ne(a,1-l),new ne(h,1-u),new ne(d,1-p),new ne(g,1-x)]}};function jy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Tn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let S=x*f-o;for(let E=0;E<c;E++){let _=E*u-r;p.push(_,-S,0),y.push(0,0,1),g.push(E/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<a;S++){let E=S+c*x,_=S+c*(x+1),b=S+1+c*(x+1),v=S+1+c*x;d.push(E,_,v),d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fn=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],p=[],y=[],g=[];for(let x=0;x<=n;x++){let S=[],E=x/n,_=o+E*a,b=e*Math.cos(_),v=Math.sqrt(e*e-b*b),m=0;x===0&&o===0?m=.5/t:x===n&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let w=M/t,T=s+w*r;u.x=-v*Math.cos(T),u.y=b,u.z=v*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(w+m,1-E),S.push(c++)}h.push(S)}for(let x=0;x<n;x++)for(let S=0;S<t;S++){let E=h[x][S+1],_=h[x][S],b=h[x+1][S],v=h[x+1][S+1];(x!==0||o>0)&&d.push(E,_,v),(x!==n-1||l<Math.PI)&&d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new N,d=new N,p=new N;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let x=0;x<=s;x++){let S=x/s*r;d.x=(e+t*Math.cos(g))*Math.cos(S),d.y=(e+t*Math.cos(g))*Math.sin(S),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,S=(s+1)*(y-1)+g-1,E=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,S,_),l.push(S,E,_)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var $o=class i extends bt{constructor(e=new hl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ne,h=new N,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function y(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),S(),x()}function g(E){h=e.getPointAt(E/t,h);let _=o.normals[E],b=o.binormals[E];for(let v=0;v<=s;v++){let m=v/s*Math.PI*2,M=Math.sin(m),w=-Math.cos(m);l.x=w*_.x+M*b.x,l.y=w*_.y+M*b.y,l.z=w*_.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let E=1;E<=t;E++)for(let _=1;_<=s;_++){let b=(s+1)*(E-1)+(_-1),v=(s+1)*E+(_-1),m=(s+1)*E+_,M=(s+1)*(E-1)+_;p.push(b,v,M),p.push(v,m,M)}}function S(){for(let E=0;E<=t;E++)for(let _=0;_<=s;_++)c.x=E/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function no(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(q0(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(q0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=no(i[t]);for(let s in n)e[s]=n[s]}return e}function q0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Vs={clone:no,merge:Bn},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kr=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=$h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oh=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bh=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function iv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Y0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function sv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kh=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kr,endingEnd:kr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zr:r=e,a=2*t-n;break;case Wa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zr:o=e,l=2*n-t;break;case Wa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,x=-f*g+2*f*y-f*p,S=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,E=(-1-d)*g+(1.5+d)*y+.5*p,_=d*g-d*y;for(let b=0;b!==a;++b)r[b]=x*o[h+b]+S*o[c+b]+E*o[l+b]+_*o[u+b];return r}},gl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},zh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hh=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],g=o[l+p],x=d*f+p*2,S=u[x],E=u[x+1],_=e*f+p*2,b=h[_],v=h[_+1],m=ov(n,t,S,b,s);r[p]=qg(m,y,E,v,g)}return r}};function qg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ov(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=qg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ka(e.settings)&&(n.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case xh:t=this.InterpolantFactoryMethodSmooth;break;case gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return xh;case this.InterpolantFactoryMethodBezier:return gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ka(this.settings)&&($0(this.settings.inTangents,e),$0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ka(this.settings)&&(Z0(this.settings.inTangents,e),Z0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&X_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Z0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Vr;var Ds=class extends ei{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Gr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="color";var Us=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Us.prototype.ValueTypeName="number";var Gh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)it.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oi=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ei{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Gr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="vector";var Os=class{constructor(e="",t=-1,n=[],s=Nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=iv(l);l=Y0(l,1,h),c=Y0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Us(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function av(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return xl;case"quaternion":return Oi;case"bool":case"boolean":return Ds;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=av(i.type);if(i.times===void 0){let n=[],s=[];sv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ka(i.settings)&&(t.settings={inTangents:ur(i.settings.inTangents,Float32Array),outTangents:ur(i.settings.outTangents,Float32Array)}),t}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(K0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!K0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function K0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yg=new Vh,is=class{constructor(e){this.manager=e!==void 0?e:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is={},Md=class extends Error{constructor(e,t){super(e),this.response=t}},Ko=class extends is{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Is[e]!==void 0){Is[e].push({onLoad:t,onProgress:n,onError:s});return}Is[e]=[],Is[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Is[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,g=new ReadableStream({start(x){S();function S(){u.read().then(({done:E,value:_})=>{if(E)x.close();else{y+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let v=0,m=h.length;v<m;v++){let M=h[v];M.onProgress&&M.onProgress(b)}x.enqueue(_),S()}},E=>{x.error(E)})}}});return new Response(g)}else throw new Md(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ji.add(`file:${e}`,c);let h=Is[e];delete Is[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Is[e];if(h===void 0)throw this.manager.itemError(e),c;delete Is[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ro=new WeakMap,Wh=class extends is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ro.get(o);u===void 0&&(u=[],Ro.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Uo("img");function l(){h(),t&&t(this);let u=Ro.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ro.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ji.remove(`image:${e}`);let f=Ro.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _l=class extends is{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new Wh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Jr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bs=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dd=new Ue,J0=new N,Q0=new N,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;J0.setFromMatrixPosition(e.matrixWorld),t.position.copy(J0),Q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Do||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ph=new N,mh=new it,Qi=new N,yl=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ph,mh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ph,mh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hr=new N,j0=new ne,eg=new ne,fn=class extends yl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,j0,eg),t.subVectors(eg,j0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bd=class extends Jo{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vl=class extends Jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sd=class extends Jo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},ti=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bi=class extends yl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends Jo{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ml=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pd=new WeakMap,bl=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{pd.has(o)===!0?(s&&s(pd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),pd.set(l,c),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Co=-90,Io=1,Qo=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Co,Io,e,t);s.layers=this.layers,this.add(s);let r=new fn(Co,Io,e,t);r.layers=this.layers,this.add(r);let o=new fn(Co,Io,e,t);o.layers=this.layers,this.add(o);let a=new fn(Co,Io,e,t);a.layers=this.layers,this.add(a);let l=new fn(Co,Io,e,t);l.layers=this.layers,this.add(l);let c=new fn(Co,Io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xh=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cv(){this._document.hidden===!1&&this.reset()}var qh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){it.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;it.multiplyQuaternionsFlat(e,o,e,t,e,n),it.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Kd="\\[\\]\\.:\\/",hv=new RegExp("["+Kd+"]","g"),Jd="[^"+Kd+"]",uv="[^"+Kd.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",Jd),dv=/(WCOD+)?/.source.replace("WCOD",uv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),gv=new RegExp("^"+fv+dv+pv+mv+"$"),xv=["material","materials","bones","map"],gh=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(gh.includes(n)||gh.includes(t.objectIndex)||gh.includes(s)||gh.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Ed;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:kr,endingEnd:kr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=wg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Rg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Nu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Ag;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Eg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=zr,s.endingEnd=zr):(e?s.endingStart=this.zeroSlopeAtStart?zr:kr:s.endingStart=Wa,t?s.endingEnd=this.zeroSlopeAtEnd?zr:kr:s.endingEnd=Wa),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},_v=new Float32Array(1),jo=class extends Ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;p=new qh(Pt.create(n,d,y),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new gl(new Float32Array(2),new Float32Array(2),1,_v),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Os.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Nu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Yh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Os.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var wd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Qd(i,e,t,n){let s=yv(n);switch(t){case Od:return i*e;case jh:return i*e/s.components*s.byteLength;case eu:return i*e/s.components*s.byteLength;case xr:return i*e*2/s.components*s.byteLength;case tu:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case nu:return i*e*4/s.components*s.byteLength;case Nl:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:case ou:return Math.max(i,16)*Math.max(e,8)/4;case iu:case ru:return Math.max(i,8)*Math.max(e,8)/2;case au:case lu:case hu:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cu:case Ol:case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Au:case Ru:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Iu:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case Lu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(i){switch(i){case ni:case Nd:return{byteLength:1,components:1};case na:case Dd:case yn:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case ki:case Kh:case On:return{byteLength:4,components:1};case Ud:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mv(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],g=f[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lM=`#ifdef USE_GRADIENTMAP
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
}`,cM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dM=`#ifdef USE_ANISOTROPY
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
#endif`,pM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_M=`PhysicalMaterial material;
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
#endif`,yM=`uniform sampler2D dfgLUT;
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
}`,vM=`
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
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
#endif`,bM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PM=`#if defined( USE_POINTS_UV )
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
#endif`,LM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UM=`#if defined( USE_MORPHCOLORS )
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
#endif`,FM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OM=`#ifdef USE_MORPHTARGETS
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
#endif`,BM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,HM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WM=`#ifdef USE_NORMALMAP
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
#endif`,XM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$M=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ZM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ob=`float getShadowMask() {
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
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform float backgroundBlurriness;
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`#include <common>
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
}`,Rb=`#if DEPTH_PACKING == 3200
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
}`,Cb=`#define DISTANCE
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
}`,Ib=`#define DISTANCE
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
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,Bb=`#define LAMBERT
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
}`,kb=`#define MATCAP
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
}`,zb=`#define MATCAP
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
}`,Hb=`#define NORMAL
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
}`,Gb=`#define NORMAL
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
}`,Vb=`#define PHONG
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
}`,Wb=`#define PHONG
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
}`,Xb=`#define STANDARD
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
}`,qb=`#define STANDARD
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
}`,Yb=`#define TOON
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
}`,$b=`#define TOON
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
}`,Zb=`uniform float size;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Qb=`uniform vec3 color;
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
}`,jb=`uniform float rotation;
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
}`,eS=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:bv,alphahash_pars_fragment:Sv,alphamap_fragment:Tv,alphamap_pars_fragment:Ev,alphatest_fragment:wv,alphatest_pars_fragment:Av,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Iv,batching_vertex:Pv,begin_vertex:Lv,beginnormal_vertex:Nv,bsdfs:Dv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:zv,color_fragment:Hv,color_pars_fragment:Gv,color_pars_vertex:Vv,color_vertex:Wv,common:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:$v,emissivemap_fragment:Zv,emissivemap_pars_fragment:Kv,colorspace_fragment:Jv,colorspace_pars_fragment:Qv,envmap_fragment:jv,envmap_common_pars_fragment:eM,envmap_pars_fragment:tM,envmap_pars_vertex:nM,envmap_physical_pars_fragment:dM,envmap_vertex:iM,fog_vertex:sM,fog_pars_vertex:rM,fog_fragment:oM,fog_pars_fragment:aM,gradientmap_pars_fragment:lM,lightmap_pars_fragment:cM,lights_lambert_fragment:hM,lights_lambert_pars_fragment:uM,lights_pars_begin:fM,lights_toon_fragment:pM,lights_toon_pars_fragment:mM,lights_phong_fragment:gM,lights_phong_pars_fragment:xM,lights_physical_fragment:_M,lights_physical_pars_fragment:yM,lights_fragment_begin:vM,lights_fragment_maps:MM,lights_fragment_end:bM,lightprobes_pars_fragment:SM,logdepthbuf_fragment:TM,logdepthbuf_pars_fragment:EM,logdepthbuf_pars_vertex:wM,logdepthbuf_vertex:AM,map_fragment:RM,map_pars_fragment:CM,map_particle_fragment:IM,map_particle_pars_fragment:PM,metalnessmap_fragment:LM,metalnessmap_pars_fragment:NM,morphinstance_vertex:DM,morphcolor_vertex:UM,morphnormal_vertex:FM,morphtarget_pars_vertex:OM,morphtarget_vertex:BM,normal_fragment_begin:kM,normal_fragment_maps:zM,normal_pars_fragment:HM,normal_pars_vertex:GM,normal_vertex:VM,normalmap_pars_fragment:WM,clearcoat_normal_fragment_begin:XM,clearcoat_normal_fragment_maps:qM,clearcoat_pars_fragment:YM,iridescence_pars_fragment:$M,opaque_fragment:ZM,packing:KM,premultiplied_alpha_fragment:JM,project_vertex:QM,dithering_fragment:jM,dithering_pars_fragment:eb,roughnessmap_fragment:tb,roughnessmap_pars_fragment:nb,shadowmap_pars_fragment:ib,shadowmap_pars_vertex:sb,shadowmap_vertex:rb,shadowmask_pars_fragment:ob,skinbase_vertex:ab,skinning_pars_vertex:lb,skinning_vertex:cb,skinnormal_vertex:hb,specularmap_fragment:ub,specularmap_pars_fragment:fb,tonemapping_fragment:db,tonemapping_pars_fragment:pb,transmission_fragment:mb,transmission_pars_fragment:gb,uv_pars_fragment:xb,uv_pars_vertex:_b,uv_vertex:yb,worldpos_vertex:vb,background_vert:Mb,background_frag:bb,backgroundCube_vert:Sb,backgroundCube_frag:Tb,cube_vert:Eb,cube_frag:wb,depth_vert:Ab,depth_frag:Rb,distance_vert:Cb,distance_frag:Ib,equirect_vert:Pb,equirect_frag:Lb,linedashed_vert:Nb,linedashed_frag:Db,meshbasic_vert:Ub,meshbasic_frag:Fb,meshlambert_vert:Ob,meshlambert_frag:Bb,meshmatcap_vert:kb,meshmatcap_frag:zb,meshnormal_vert:Hb,meshnormal_frag:Gb,meshphong_vert:Vb,meshphong_frag:Wb,meshphysical_vert:Xb,meshphysical_frag:qb,meshtoon_vert:Yb,meshtoon_frag:$b,points_vert:Zb,points_frag:Kb,shadow_vert:Jb,shadow_frag:Qb,sprite_vert:jb,sprite_frag:eS},Wl=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:zs});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=xn),new Qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new Qe(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hs||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$g(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bu(i,e,t){return new Wl(i,{minFilter:as,generateMipmaps:e,type:yn,colorSpace:Xn,depthBuffer:t})}function ra(i,e,t){return new en({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:rn,blending:zs,depthTest:!1,depthWrite:!1})}function $g(i){return ra(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zg(i){return ra(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tS=256,Kg=256,nS=512,tp=class{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hl(6/r),16),tS),a=Math.min(2*o,Kg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bu(o,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iS());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hs||e.mapping===gr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hl(s),Kg),nS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function iS(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},hs={basic:{uniforms:Bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Bn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Bn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Bn([Te.points,Te.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Bn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Bn([Te.common,Te.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Bn([Te.sprite,Te.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Bn([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Bn([Te.lights,Te.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};hs.physical={uniforms:Bn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Uu={r:0,b:0,g:0},sS=new Ue,gx=new nt;gx.set(-1,0,0,0,1,0,0,0,1);function rS(i,e,t,n,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Hs||m===gr||m===Il||m===Pl)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(b):v=e.get(v)}return v}function g(b){let v=b.background,m=d.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(b,m));let M=b.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==M){let w=v.image;if(!(w&&(v.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new tp(i)),m.renderTarget=p.fromTexture(v,M,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function x(b){let v=!1,m=y(b);m===null?E(o,a):m&&m.isColor&&(E(m,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,v){let m=y(v);m&&m.isCubeTexture?(c===void 0&&(c=new Qe(new vt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:no(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gx),c.material.toneMapped=at.getTransfer(m.colorSpace)!==Ct,(h!==m||u!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Qe(new Tn(2,2),new en({name:"BackgroundMaterial",uniforms:no(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=at.getTransfer(m.colorSpace)!==Ct,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function E(b,v){b.getRGB(Uu,Zd(i)),t.buffers.color.setClear(Uu.r,Uu.g,Uu.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,E(o,a)},render:x,addToRenderList:S,dispose:_}}function oS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,L,P,U,k){let H=!1,F=u(C,U,P,L);r!==F&&(r=F,c(r.object)),H=d(C,U,P,k),H&&p(C,U,P,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(C,L,P,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,P,U){let k=U.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let F=C.isInstancedMesh===!0?C.id:0,$=H[F];$===void 0&&($={},H[F]=$);let X=$[P.id];X===void 0&&(X={},$[P.id]=X);let j=X[k];return j===void 0&&(j=f(l()),X[k]=j),j}function f(C){let L=[],P=[],U=[];for(let k=0;k<t;k++)L[k]=0,P[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,L,P,U){let k=r.attributes,H=L.attributes,F=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let ce=k[X],Ae=H[X];if(Ae===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Ae=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Ae=C.instanceColor)),ce===void 0||ce.attribute!==Ae||Ae&&ce.data!==Ae.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(C,L,P,U){let k={},H=L.attributes,F=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let ce=H[X];ce===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));let Ae={};Ae.attribute=ce,ce&&ce.data&&(Ae.data=ce.data),k[X]=Ae,F++}r.attributes=k,r.attributesNum=F,r.index=U}function y(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function g(C){x(C,0)}function x(C,L){let P=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;P[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function S(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function E(C,L,P,U,k,H,F){F===!0?i.vertexAttribIPointer(C,L,P,k,H):i.vertexAttribPointer(C,L,P,U,k,H)}function _(C,L,P,U){y();let k=U.attributes,H=P.getAttributes(),F=L.defaultAttributeValues;for(let $ in H){let X=H[$];if(X.location>=0){let j=k[$];if(j===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ce=j.normalized,Ae=j.itemSize,je=e.get(j);if(je===void 0)continue;let K=je.buffer,fe=je.type,Re=je.bytesPerElement,Ge=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===Kh;if(j.isInterleavedBufferAttribute){let ye=j.data,Ve=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,xt=j.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)x(X.location+De,ye.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let De=0;De<X.locationSize;De++)g(X.location+De);i.bindBuffer(i.ARRAY_BUFFER,K);for(let De=0;De<X.locationSize;De++)E(X.location+De,Ae/X.locationSize,fe,ce,Ve*Re,(xt+Ae/X.locationSize*De)*Re,Ge)}else{if(j.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)x(X.location+ye,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<X.locationSize;ye++)g(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ye=0;ye<X.locationSize;ye++)E(X.location+ye,Ae/X.locationSize,fe,ce,Ae*Re,Ae/X.locationSize*ye*Re,Ge)}}else if(F!==void 0){let ce=F[$];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}S()}function b(){w();for(let C in n){let L=n[C];for(let P in L){let U=L[P];for(let k in U){let H=U[k];for(let F in H)h(H[F].object),delete H[F];delete U[k]}}delete n[C]}}function v(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let U=L[P];for(let k in U){let H=U[k];for(let F in H)h(H[F].object),delete H[F];delete U[k]}}delete n[C.id]}function m(C){for(let L in n){let P=n[L];for(let U in P){let k=P[U];if(k[C.id]===void 0)continue;let H=k[C.id];for(let F in H)h(H[F].object),delete H[F];delete k[C.id]}}}function M(C){for(let L in n){let P=n[L],U=C.isInstancedMesh===!0?C.id:0,k=P[U];if(k!==void 0){for(let H in k){let F=k[H];for(let $ in F)h(F[$].object),delete F[$];delete k[H]}delete P[U],Object.keys(P).length===0&&delete n[L]}}}function w(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function aS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==bi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let M=m===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ni&&m!==On&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:v}}function cS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Di,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,E=S*4,_=x.clippingState||null;l.value=_,_=h(p,f,E,d);for(let b=0;b!==E;++b)_[b]=t[b];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=d+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,_=d;E!==y;++E,_+=4)o.copy(u[E]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Jg=256,hS=3,uS=20,xx=256,_x=16,fS=3,dS=new N,pS=new ue,Ws=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(pS));let g=new Qo(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jg,Hl(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===gr?this._setSize(e.image.length===0?Jg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-hS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mS(),this._integrationMaterial=gS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_x);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(xx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mS(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xx}u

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
	`)}function gS(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_x}},`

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
	`)}function xS(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uS}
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
	`)}function _S(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Il||d===Pl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Wl(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Il||d===Pl,y=d===Hs||d===gr;if(p||y){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ws(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Ws(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Il?f.mapping=Hs:d===Pl&&(f.mapping=gr),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function vS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,E=g.count>=65535?ko:fr,_=new E(Math.ceil(S/3)*6,1),b=_.array;if(y!==null){let m=y.array;x=y.version;for(let M=0,w=0;M<S;M+=3){let T=m[M+0],C=m[M+1],L=m[M+2];b[w++]=T,b[w++]=C,b[w++]=C,b[w++]=L,b[w++]=L,b[w++]=T}}else{x=g.version;for(let m=0,M=0;m<S;m+=3){let w=m+0,T=m+1,C=m+2;b[M++]=w,b[M++]=T,b[M++]=T,b[M++]=C,b[M++]=C,b[M++]=w}}_.version=x;let v=r.get(p);v&&e.remove(v),r.set(p,_)}function f(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function MS(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function SS(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let _=a.attributes.position.count*E,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*b*4*u),m=new Ya(v,_,b,u);m.type=On,m.needsUpdate=!0;let M=E*4;for(let T=0;T<u;T++){let C=g[T],L=x[T],P=S[T],U=_*b*4*T;for(let k=0;k<C.count;k++){let H=k*M;d===!0&&(s.fromBufferAttribute(C,k),v[U+H+0]=s.x,v[U+H+1]=s.y,v[U+H+2]=s.z,v[U+H+3]=0),p===!0&&(s.fromBufferAttribute(L,k),v[U+H+4]=s.x,v[U+H+5]=s.y,v[U+H+6]=s.z,v[U+H+7]=0),y===!0&&(s.fromBufferAttribute(P,k),v[U+H+8]=s.x,v[U+H+9]=s.y,v[U+H+10]=s.z,v[U+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new ne(_,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function TS(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ES={[Tl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[Rl]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function wS(i,e,t,n,s,r){let o=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new bt;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let u=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qe(h,u),d=new Bi(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,S=null,E=[],_=!1,b=performance.now();this.setSize=function(v,m){o.setSize(v,m),a!==null&&a.setSize(v,m),l!==null&&l.setSize(v,m);for(let M=0;M<E.length;M++){let w=E[M];w.setSize&&w.setSize(v,m)}},this.setEffects=function(v){E=v,_=E.length>0&&E[0].isRenderPass===!0;let m=o.width,M=o.height;E.length>0&&a===null&&(a=new sn(m,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(m,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(T=>T.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ls(m,M),r===!0&&(c.format=ls,c.type=to)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let T=0;T<E.length;T++){let C=E[T];C.setSize&&C.setSize(m,M),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,m){if(g||v.toneMapping===os&&E.length===0)return!1;if(S=m,m!==null){let M=m.width,w=m.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return _===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=os,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,g=!0;let m=performance.now(),M=(m-b)/1e3;b=m;let w=o,T=a;for(let C=0;C<E.length;C++){let L=E[C];L.enabled!==!1&&(L.render(v,T,w,M),L.needsSwap!==!1&&(w=T,T=T===a?l:a))}if(p!==v.outputColorSpace||y!==v.toneMapping){p=v.outputColorSpace,y=v.toneMapping,u.defines={},at.getTransfer(p)===Ct&&(u.defines.SRGB_TRANSFER="");let C=ES[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(S),v.render(f,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var yx=new _n,vx=new Ls(1,1),Mx=new il(1),bx=new Ya,Sx=new Rh,Tx=new nl,Qg=[],jg=[],ex=new Float32Array(16),tx=new Float32Array(9),nx=new Float32Array(4);function oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qg[s];if(r===void 0&&(r=new Float32Array(s),Qg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ku(i,e){let t=jg[e];t===void 0&&(t=new Int32Array(e),jg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function AS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function CS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function IS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function PS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;nx.set(n),i.uniformMatrix2fv(this.addr,!1,nx),Mn(t,n)}}function LS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;tx.set(n),i.uniformMatrix3fv(this.addr,!1,tx),Mn(t,n)}}function NS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;ex.set(n),i.uniformMatrix4fv(this.addr,!1,ex),Mn(t,n)}}function DS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function US(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function BS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function zu(i){return i.version===0&&(i.compareFunction=Gd,i.needsUpdate=!0),i}function GS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zu(vx):r=yx,t.setTexture2D(e||r,s)}function VS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sx,s)}function WS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zu(Mx):r=Tx,t.setTextureCube(e||r,s)}function XS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bx,s)}function qS(i){switch(i){case 5126:return AS;case 35664:return RS;case 35665:return CS;case 35666:return IS;case 35674:return PS;case 35675:return LS;case 35676:return NS;case 5124:case 35670:return DS;case 35667:case 35671:return US;case 35668:case 35672:return FS;case 35669:case 35673:return OS;case 5125:return BS;case 36294:return kS;case 36295:return zS;case 36296:return HS;case 35678:case 36198:case 36298:case 36306:case 35682:return GS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return WS;case 36289:case 36303:case 36311:case 36292:return XS}}function YS(i,e){i.uniform1fv(this.addr,e)}function $S(i,e){let t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function ZS(i,e){let t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function KS(i,e){let t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function JS(i,e){let t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QS(i,e){let t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jS(i,e){let t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e2(i,e){i.uniform1iv(this.addr,e)}function t2(i,e){i.uniform2iv(this.addr,e)}function n2(i,e){i.uniform3iv(this.addr,e)}function i2(i,e){i.uniform4iv(this.addr,e)}function s2(i,e){i.uniform1uiv(this.addr,e)}function r2(i,e){i.uniform2uiv(this.addr,e)}function o2(i,e){i.uniform3uiv(this.addr,e)}function a2(i,e){i.uniform4uiv(this.addr,e)}function l2(i,e,t){let n=this.cache,s=e.length,r=ku(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=zu(vx):o=yx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c2(i,e,t){let n=this.cache,s=e.length,r=ku(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sx,r[o])}function h2(i,e,t){let n=this.cache,s=e.length,r=ku(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=zu(Mx):o=Tx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function u2(i,e,t){let n=this.cache,s=e.length,r=ku(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bx,r[o])}function f2(i){switch(i){case 5126:return YS;case 35664:return $S;case 35665:return ZS;case 35666:return KS;case 35674:return JS;case 35675:return QS;case 35676:return jS;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return u2}}var np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qS(t.type)}},ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function ix(i,e){i.seq.push(e),i.map[e.id]=e}function d2(i,e,t){let n=i.name,s=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),o=jd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ix(t,c===void 0?new np(a,i,e):new ip(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sp(a),ix(t,u)),t=u}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);d2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p2=37297,m2=0;function g2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rx=new nt;function x2(i){at._getMatrix(rx,at.workingColorSpace,i);let e=`mat3( ${rx.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ox(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+g2(i.getShaderSource(e),a)}else return r}function _2(i,e){let t=x2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y2={[Tl]:"Linear",[El]:"Reinhard",[wl]:"Cineon",[eo]:"ACESFilmic",[Rl]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function v2(i,e){let t=y2[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fu=new N;function M2(){at.getLuminanceCoefficients(Fu);let i=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)}function S2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vl(i){return i!==""}function ax(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(i){return i.replace(E2,w2)}function w2(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rp(t)}var A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cx(i){return i.replace(A2,R2)}function R2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hx(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var C2={[Qr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function I2(i){return C2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P2={[gr]:"ENVMAP_MODE_REFRACTION"};function L2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N2={[$h]:"ENVMAP_BLENDING_MULTIPLY",[bg]:"ENVMAP_BLENDING_MIX",[Sg]:"ENVMAP_BLENDING_ADD"};function D2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N2[i.combine]||"ENVMAP_BLENDING_NONE"}function U2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L2(t),u=D2(t),f=b2(t),d=S2(r),p=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vl).join(`
`),g.length>0&&(g+=`
`)):(y=[hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),g=[hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?ut.tonemapping_pars_fragment:"",t.toneMapping!==os?v2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vl).join(`
`)),o=rp(o),o=ax(o,t),o=lx(o,t),a=rp(a),a=ax(a,t),a=lx(a,t),o=cx(o),a=cx(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+y+o,E=x+g+a,_=sx(s,s.VERTEX_SHADER,S),b=sx(s,s.FRAGMENT_SHADER,E);s.attachShader(p,_),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",U=C.trim(),k=L.trim(),H=P.trim(),F=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,b);else{let X=ox(s,_,"vertex"),j=ox(s,b,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+X+`
`+j)}else U!==""?ke("WebGLProgram: Program Info Log:",U):(k===""||H==="")&&($=!1);$&&(T.diagnostics={runnable:F,programLog:U,vertexShader:{log:k,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(_),s.deleteShader(b),m=new sa(s,p),M=T2(s,p)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,p2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}var F2=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ap(e),t.set(e,n)),n}},ap=class{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}};function O2(i){return i===xr||i===Ol||i===Bl}function B2(i,e,t,n,s,r){let o=new $a,a=new op,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,w,T,C,L){let P=T.fog,U=C.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||k,H),$=f[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&ke("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=j!==void 0?j.length:0,Ae=0;U.morphAttributes.position!==void 0&&(Ae=1),U.morphAttributes.normal!==void 0&&(Ae=2),U.morphAttributes.color!==void 0&&(Ae=3);let je,K,fe,Re;if($){let Se=hs[$];je=Se.vertexShader,K=Se.fragmentShader}else{je=m.vertexShader,K=m.fragmentShader;let Se=a.getVertexShaderStage(m),ct=a.getFragmentShaderStage(m);a.update(m,Se,ct),fe=Se.id,Re=ct.id}let Ge=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ve=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,De=!!m.map,He=!!m.matcap,st=!!F,ee=st&&F.isPMREMTexture===!0,oe=!!m.aoMap,ae=!!m.lightMap,ve=!!m.bumpMap&&m.wireframe===!1,le=!!m.normalMap,qe=!!m.displacementMap,Be=!!m.emissiveMap,rt=!!m.metalnessMap,_t=!!m.roughnessMap,Rt=m.anisotropy>0,B=m.clearcoat>0,cn=m.diffuseRoughness>0,pt=m.dispersion>0,Dt=m.retroreflectivity>0,de=m.iridescence>0,Qt=m.sheen>0,Ze=m.transmission>0,tt=Rt&&!!m.anisotropyMap,I=B&&!!m.clearcoatMap,A=B&&!!m.clearcoatNormalMap,G=B&&!!m.clearcoatRoughnessMap,ie=cn&&!!m.diffuseRoughnessMap,te=de&&!!m.iridescenceMap,pe=de&&!!m.iridescenceThicknessMap,ge=Qt&&!!m.sheenColorMap,J=Qt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,me=!!m.specularColorMap,Ie=!!m.specularIntensityMap,D=Ze&&!!m.transmissionMap,Z=Ze&&!!m.thicknessMap,se=!!m.gradientMap,he=!!m.alphaMap,Me=m.alphaTest>0,be=!!m.alphaHash,Je=!!m.extensions,re=os;m.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(re=i.toneMapping);let ot=ee?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Oe={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:je,fragmentShader:K,defines:m.defines,customVertexShaderID:fe,customFragmentShaderID:Re,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&C.instanceColor!==null,instancingMorph:Ve&&C.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:He,envMap:st,envMapMode:st&&F.mapping,envMapPMREM:ee,envMapMaxLod:ee?ot.length-1:null,envMapSize:ee?ot[0].width:null,aoMap:oe,lightMap:ae,bumpMap:ve,normalMap:le,displacementMap:qe,emissiveMap:Be,normalMapObjectSpace:le&&m.normalMapType===Ig,normalMapTangentSpace:le&&m.normalMapType===zl,packedNormalMap:le&&m.normalMapType===zl&&O2(m.normalMap.format),metalnessMap:rt,roughnessMap:_t,anisotropy:Rt,anisotropyMap:tt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:cn,diffuseRoughnessMap:ie,dispersion:pt,retroreflection:Dt,iridescence:de,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:Qt,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:Q,specularColorMap:me,specularIntensityMap:Ie,transmission:Ze,transmissionMap:D,thicknessMap:Z,gradientMap:se,opaque:m.transparent===!1&&m.blending===mr&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:be,combine:m.combine,mapUv:De&&d(m.map.channel),aoMapUv:oe&&d(m.aoMap.channel),lightMapUv:ae&&d(m.lightMap.channel),bumpMapUv:ve&&d(m.bumpMap.channel),normalMapUv:le&&d(m.normalMap.channel),displacementMapUv:qe&&d(m.displacementMap.channel),emissiveMapUv:Be&&d(m.emissiveMap.channel),metalnessMapUv:rt&&d(m.metalnessMap.channel),roughnessMapUv:_t&&d(m.roughnessMap.channel),anisotropyMapUv:tt&&d(m.anisotropyMap.channel),clearcoatMapUv:I&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(m.sheenRoughnessMap.channel),specularMapUv:Q&&d(m.specularMap.channel),specularColorMapUv:me&&d(m.specularColorMap.channel),specularIntensityMapUv:Ie&&d(m.specularIntensityMap.channel),transmissionMapUv:D&&d(m.transmissionMap.channel),thicknessMapUv:Z&&d(m.thicknessMap.channel),alphaMapUv:he&&d(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(le||Rt),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(De||he),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===Ct,decodeVideoTextureEmissive:Be&&m.emissiveMap.isVideoTexture===!0&&at.getTransfer(m.emissiveMap.colorSpace)===Ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Mi,flipSided:m.side===rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let w in m.defines)M.push(w),M.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(g(M,m),x(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function x(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function S(m){let M=f[m.type],w;if(M){let T=hs[M];w=Vs.clone(T.uniforms)}else w=m.uniforms;return w}function E(m,M){let w=h.get(M);return w!==void 0?++w.usedTimes:(w=new U2(i,M,m,s),c.push(w),h.set(M,w)),w}function _(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function b(m){a.remove(m)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:v}}function k2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,g,x){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},i[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=p,S.materialVariant=o(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=g,S.group=x),e++,S}function l(f,d,p,y,g,x,S){S.reversedDepth===!0&&(g=-g);let E=a(f,d,p,y,g,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(f,d,p,y,g,x){let S=a(f,d,p,y,g,x);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,d){t.length>1&&t.sort(f||z2),n.length>1&&n.sort(d||ux),s.length>1&&s.sort(d||ux)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function H2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fx,i.set(n,[o])):s>=r.length?(o=new fx,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ue};break;case"SpotLight":t={position:new N,direction:new N,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function V2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W2=0;function X2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q2(i){let e=new G2,t=V2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ue,o=new Ue;function a(c){let h=0,u=0,f=0,d=0,p=0,y=0,g=0,x=0,S=0,E=0,_=0,b=0,v=0,m=0,M=0,w=0;c.sort(X2);for(let C=0,L=c.length;C<L;C++){let P=c[C],U=P.color,k=P.intensity,H=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xr?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=F;let ce=X.getViewportCount();for(let Ae=0;Ae<ce;Ae++)n.sunShadowMatrix[y+Ae]=X.getMatrix(Ae),n.sunShadowCascade[y+Ae]=X._cascadeData[Ae];y+=ce,p++}n.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=P.shadow.matrix,b++}n.directional[g]=$,g++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(U).multiplyScalar(k),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[S]=$;let X=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[S]=X.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=F,m++}S++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(U).multiplyScalar(k),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=$,E++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=$,x++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(k),$.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[_]=$,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==x||T.spotLength!==S||T.rectAreaLength!==E||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==v||T.numSpotShadows!==m||T.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=g,n.spot.length=S,n.rectArea.length=E,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,T.sunLength=d,T.directionalLength=g,T.pointLength=x,T.spotLength=S,T.rectAreaLength=E,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=v,T.numSpotShadows=m,T.numSpotMaps=M,n.version=W2++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let _=c[S];if(_.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),f++}else if(_.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function dx(i){let e=new q2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Y2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dx(i),e.set(s,[a])):r>=o.length?(a=new dx(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z2=`uniform sampler2D shadow_pass;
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
}`,K2=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],J2=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],px=new Ue,Gl=new N,ep=new N;function Q2(i,e,t){let n=new dr,s=new ne,r=new ne,o=new wt,a=new Oh,l=new Bh,c={},h=t.maxTextureSize,u={[ss]:rn,[rn]:ss,[Mi]:Mi},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:$2,fragmentShader:Z2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let x=this.type;this.render=function(v,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===ig&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(zs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=x!==this.type;P&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=v.length;U<k;U++){let H=v[U],F=H.shadow;if(F===void 0){ke("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let $=F.getFrameExtents();s.multiply($),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,F.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ea){if(H.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new sn(s.x,s.y,{format:xr,type:yn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Ls(s.x,s.y,On),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=es,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt}else H.isPointLight?(F.map=new Wl(s.x),F.map.depthTexture=new il(s.x,ki)):(F.map=new sn(s.x,s.y),F.map.depthTexture=new Ls(s.x,s.y,ki)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=es,this.type===Qr?(F.map.depthTexture.compareFunction=X?Hd:zd,F.map.depthTexture.minFilter=xn,F.map.depthTexture.magFilter=xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,M);let ce=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let Ae=0;Ae<j;Ae++){let je=F.getCamera(Ae);if(H.isPointLight){let K=F.camera,fe=F.matrix,Re=H.distance||K.far;Re!==K.far&&(K.far=Re,K.updateProjectionMatrix()),Gl.setFromMatrixPosition(H.matrixWorld),K.position.copy(Gl),ep.copy(K.position),ep.add(K2[Ae]),K.up.copy(J2[Ae]),K.lookAt(ep),K.updateMatrixWorld(),fe.makeTranslation(-Gl.x,-Gl.y,-Gl.z),px.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(px,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(F.map),i.clear());let K=F.getViewport(Ae);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(o)}n=F.getFrustum(Ae),_(m,M,je,H,ce,this.type)}F.isPointLightShadow!==!0&&this.type===ea&&S(F,M),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(w,T,C)};function S(v,m){let M=e.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new sn(s.x,s.y,{format:xr,type:yn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,M,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,M,d,y,null)}function E(v,m,M,w){let T=null,C=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=T.uuid,P=m.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let k=U[P];k===void 0&&(k=T.clone(),U[P]=k,m.addEventListener("dispose",b)),T=k}if(T.visible=m.visible,T.wireframe=m.wireframe,w===ea?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:u[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=M}return T}function _(v,m,M,w,T,C){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===ea)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let U=e.update(v),k=v.material;if(Array.isArray(k)){let H=U.groups;for(let F=0,$=H.length;F<$;F++){let X=H[F],j=k[X.materialIndex];if(j&&j.visible){let ce=E(v,j,w,C);v.onBeforeShadow(i,v,m,M,U,ce,X),i.renderBufferDirect(M,null,U,ce,v,X),v.onAfterShadow(i,v,m,M,U,ce,X)}}}else if(k.visible){let H=E(v,k,w,C);v.onBeforeShadow(i,v,m,M,U,H,null),i.renderBufferDirect(M,null,U,H,v,null),v.onAfterShadow(i,v,m,M,U,H,null)}}let P=v.children;for(let U=0,k=P.length;U<k;U++)_(P[U],m,M,w,T,C)}function b(v){v.target.removeEventListener("dispose",b);for(let M in c){let w=c[M],T=v.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function j2(i,e){function t(){let D=!1,Z=new wt,se=null,he=new wt(0,0,0,0);return{setMask:function(Me){se!==Me&&!D&&(i.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){D=Me},setClear:function(Me,be,Je,re,ot){ot===!0&&(Me*=re,be*=re,Je*=re),Z.set(Me,be,Je,re),he.equals(Z)===!1&&(i.clearColor(Me,be,Je,re),he.copy(Z))},reset:function(){D=!1,se=null,he.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,se=null,he=null,Me=null;return{setReversed:function(be){if(Z!==be){let Je=e.get("EXT_clip_control");be?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Z=be;let re=Me;Me=null,this.setClear(re)}},getReversed:function(){return Z},setTest:function(be){be?ye(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(be){se!==be&&!D&&(i.depthMask(be),se=be)},setFunc:function(be){if(Z&&(be=zg[be]),he!==be){switch(be){case yh:i.depthFunc(i.NEVER);break;case vh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case bh:i.depthFunc(i.EQUAL);break;case Sh:i.depthFunc(i.GEQUAL);break;case Th:i.depthFunc(i.GREATER);break;case Eh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=be}},setLocked:function(be){D=be},setClear:function(be){Me!==be&&(Me=be,Z&&(be=1-be),i.clearDepth(be))},reset:function(){D=!1,se=null,he=null,Me=null,Z=!1}}}function s(){let D=!1,Z=null,se=null,he=null,Me=null,be=null,Je=null,re=null,ot=null;return{setTest:function(Oe){D||(Oe?ye(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!D&&(i.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,Se,ct){(se!==Oe||he!==Se||Me!==ct)&&(i.stencilFunc(Oe,Se,ct),se=Oe,he=Se,Me=ct)},setOp:function(Oe,Se,ct){(be!==Oe||Je!==Se||re!==ct)&&(i.stencilOp(Oe,Se,ct),be=Oe,Je=Se,re=ct)},setLocked:function(Oe){D=Oe},setClear:function(Oe){ot!==Oe&&(i.clearStencil(Oe),ot=Oe)},reset:function(){D=!1,Z=null,se=null,he=null,Me=null,be=null,Je=null,re=null,ot=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,g=!1,x=null,S=null,E=null,_=null,b=null,v=null,m=null,M=new ue(0,0,0),w=0,T=!1,C=null,L=null,P=null,U=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=$>=2);let j=null,ce={},Ae=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),K=new wt().fromArray(Ae),fe=new wt().fromArray(je);function Re(D,Z,se,he){let Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(D,be),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<se;Je++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Z+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}let Ge={};Ge[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(Lo),le(!1),qe(Ad),ye(i.CULL_FACE),ae(zs);function ye(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ve(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function xt(D,Z){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[D]===Z?!1:(i.bindFramebuffer(D,Z),f[D]=Z,!0)}function De(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function He(D,Z){let se=p,he=!1;if(D){se=d.get(Z),se===void 0&&(se=[],d.set(Z,se));let Me=D.textures;if(se.length!==Me.length||se[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Je=Me.length;be<Je;be++)se[be]=i.COLOR_ATTACHMENT0+be;se.length=Me.length,he=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,he=!0);he&&i.drawBuffers(se)}function st(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let ee={[jr]:i.FUNC_ADD,[rg]:i.FUNC_SUBTRACT,[og]:i.FUNC_REVERSE_SUBTRACT};ee[ag]=i.MIN,ee[lg]=i.MAX;let oe={[cg]:i.ZERO,[hg]:i.ONE,[ug]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[xg]:i.SRC_ALPHA_SATURATE,[mg]:i.DST_COLOR,[dg]:i.DST_ALPHA,[fg]:i.ONE_MINUS_SRC_COLOR,[Pd]:i.ONE_MINUS_SRC_ALPHA,[gg]:i.ONE_MINUS_DST_COLOR,[pg]:i.ONE_MINUS_DST_ALPHA,[_g]:i.CONSTANT_COLOR,[yg]:i.ONE_MINUS_CONSTANT_COLOR,[vg]:i.CONSTANT_ALPHA,[Mg]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(D,Z,se,he,Me,be,Je,re,ot,Oe){if(D===zs){g===!0&&(Ve(i.BLEND),g=!1);return}if(g===!1&&(ye(i.BLEND),g=!0),D!==sg){if(D!==x||Oe!==T){if((S!==jr||b!==jr)&&(i.blendEquation(i.FUNC_ADD),S=jr,b=jr),Oe)switch(D){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",D);break}else switch(D){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rd:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",D);break}E=null,_=null,v=null,m=null,M.set(0,0,0),w=0,x=D,T=Oe}return}Me=Me||Z,be=be||se,Je=Je||he,(Z!==S||Me!==b)&&(i.blendEquationSeparate(ee[Z],ee[Me]),S=Z,b=Me),(se!==E||he!==_||be!==v||Je!==m)&&(i.blendFuncSeparate(oe[se],oe[he],oe[be],oe[Je]),E=se,_=he,v=be,m=Je),(re.equals(M)===!1||ot!==w)&&(i.blendColor(re.r,re.g,re.b,ot),M.copy(re),w=ot),x=D,T=!1}function ve(D,Z){D.side===Mi?Ve(i.CULL_FACE):ye(i.CULL_FACE);let se=D.side===rn;Z&&(se=!se),le(se),D.blending===mr&&D.transparent===!1?ae(zs):ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;a.setTest(he),he&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function qe(D){D!==tg?(ye(i.CULL_FACE),D!==L&&(D===Ad?i.cullFace(i.BACK):D===ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),L=D}function Be(D){D!==P&&(F&&i.lineWidth(D),P=D)}function rt(D,Z,se){D?(ye(i.POLYGON_OFFSET_FILL),(U!==Z||k!==se)&&(U=Z,k=se,o.getReversed()&&(Z=-Z,se=-se),i.polygonOffset(Z,se))):Ve(i.POLYGON_OFFSET_FILL)}function _t(D){D?ye(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function Rt(D){D===void 0&&(D=i.TEXTURE0+H-1),j!==D&&(i.activeTexture(D),j=D)}function B(D,Z,se){se===void 0&&(j===null?se=i.TEXTURE0+H-1:se=j);let he=ce[se];he===void 0&&(he={type:void 0,texture:void 0},ce[se]=he),(he.type!==D||he.texture!==Z)&&(j!==se&&(i.activeTexture(se),j=se),i.bindTexture(D,Z||Ge[D]),he.type=D,he.texture=Z)}function cn(){let D=ce[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function de(){try{i.texSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function te(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function pe(D,Z){u[D]!==Z&&(i.pixelStorei(D,Z),u[D]=Z)}function ge(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function J(D){fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Q(D,Z){let se=c.get(Z);se===void 0&&(se=new WeakMap,c.set(Z,se));let he=se.get(D);he===void 0&&(he=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,he,he),se.set(D,he))}function me(D,Z,se){let Me=c.get(Z).get(D);l[Me]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,se),l[Me]=se)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ce={},f={},l={},d=new WeakMap,p=[],y=null,g=!1,x=null,S=null,E=null,_=null,b=null,v=null,m=null,M=new ue(0,0,0),w=0,T=!1,C=null,L=null,P=null,U=null,k=null,K.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Ve,bindFramebuffer:xt,getBoundFramebuffer:De,drawBuffers:He,useProgram:st,setBlending:ae,setMaterial:ve,setFlipSided:le,setCullFace:qe,setLineWidth:Be,setPolygonOffset:rt,setScissorTest:_t,activeTexture:Rt,bindTexture:B,unbindTexture:cn,compressedTexImage2D:pt,compressedTexImage3D:Dt,texImage2D:G,texImage3D:ie,pixelStorei:pe,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:I,texStorage3D:A,texSubImage2D:de,texSubImage3D:Qt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:tt,scissor:ge,viewport:J,reset:Ie}}function eT(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return g?new OffscreenCanvas(I,A):Uo("canvas")}function S(I,A,G){let ie=1,te=tt(I);if((te.width>G||te.height>G)&&(ie=G/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(ie*te.width),ge=Math.floor(ie*te.height);f===void 0&&(f=x(pe,ge));let J=A?x(pe,ge):f;return J.width=pe,J.height=ge,J.getContext("2d").drawImage(I,0,0,pe,ge),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+ge+")."),J}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function E(I){return I.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,A,G,ie,te,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),G===i.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),A===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),G===i.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),G===i.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),A===i.RGBA){let Q=pe?Xa:at.getTransfer(te);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Q===Ct?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),G===i.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(I,A){let G;return I?A===null||A===ki||A===to?G=i.DEPTH24_STENCIL8:A===On?G=i.DEPTH32F_STENCIL8:A===na&&(G=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===to?G=i.DEPTH_COMPONENT24:A===On?G=i.DEPTH_COMPONENT32F:A===na&&(G=i.DEPTH_COMPONENT16),G}function M(I,A){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=new WeakRef(I);n.get(I).__ref=A,p.add(A),y.register(I,A,A)}function T(I){let A=n.get(I).__ref;A!==void 0&&(p.delete(A),y.unregister(A))}function C(I){P(I.target)}function L(I){U(I.target)}function P(I){I.removeEventListener("dispose",C),T(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",L),T(I),$(I)}function k(){for(let I of p){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}p.clear(),u.clear()}function H(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,ie=d.get(G);if(ie){let te=ie[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(I),Object.keys(ie).length===0&&d.delete(G)}n.remove(I)}function F(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let G=I.source,ie=d.get(G);delete ie[A.__cacheKey],o.memory.textures--}function $(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&P(G),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let pe=0;pe<A.__webglFramebuffer[te].length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[te][pe]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ie=I.textures;for(let te=0,pe=ie.length;te<pe;te++){let ge=n.get(ie[te]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(ie[te])}n.remove(I)}let X=0;function j(){X=0}function ce(){return X}function Ae(I){X=I}function je(){let I=X;return I>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function K(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function fe(I,A){let G=n.get(I);if(I.isVideoTexture&&Qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ie=I.image;if(ie===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function Re(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ae(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Ge(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ae(G,I,A);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function ye(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){ve(G,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Ve={[_i]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},xt={[kt]:i.NEAREST,[ta]:i.NEAREST_MIPMAP_NEAREST,[Ll]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},De={[Lg]:i.NEVER,[Gd]:i.ALWAYS,[Ng]:i.LESS,[zd]:i.LEQUAL,[Dg]:i.EQUAL,[Hd]:i.GEQUAL,[Ug]:i.GREATER,[Fg]:i.NOTEQUAL};function He(I,A){let G=A.magFilter,ie=A.minFilter;if(A.type===On&&A.format!==es&&A.format!==ls&&e.has("OES_texture_float_linear")===!1&&((G!==kt||ie!==kt&&ie!==ta)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=kt,ie=ie!==kt&&ie!==xn&&A.mipmaps.length>0?ta:kt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ve[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ve[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ve[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xt[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xt[ie]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===kt||A.minFilter!==Ll&&A.minFilter!==as||A.type===On&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function st(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),w(A));let ie=A.source,te=d.get(ie);te===void 0&&(te={},d.set(ie,te));let pe=K(A);if(pe!==I.__cacheKey){te[pe]===void 0&&(te[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[pe].usedTimes++;let ge=te[I.__cacheKey];ge!==void 0&&(te[I.__cacheKey].usedTimes--,ge.usedTimes===0&&F(A)),I.__cacheKey=pe,I.__webglTexture=te[pe].texture}return G}function ee(I,A,G){return Math.floor(Math.floor(I/G)/A)}function oe(I,A,G,ie){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,ie,A.data);else{pe.sort((Ie,D)=>Ie.start-D.start);let ge=0;for(let Ie=1;Ie<pe.length;Ie++){let D=pe[ge],Z=pe[Ie],se=D.start+D.count,he=ee(Z.start,A.width,4),Me=ee(D.start,A.width,4);Z.start<=se+1&&he===Me&&ee(Z.start+Z.count-1,A.width,4)===he?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++ge,pe[ge]=Z)}pe.length=ge+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ie=0,D=pe.length;Ie<D;Ie++){let Z=pe[Ie],se=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),Me=se%A.width,be=Math.floor(se/A.width),Je=he,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Me,be,Je,re,G,ie,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ae(I,A,G){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);let te=st(I,A),pe=A.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+G);let ge=n.get(pe);if(pe.version!==ge.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let re=at.getPrimaries(at.workingColorSpace),ot=A.colorSpace===Gs?null:at.getPrimaries(A.colorSpace),Oe=A.colorSpace===Gs||re===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=S(A.image,!1,s.maxTextureSize);Q=Ze(A,Q);let me=r.convert(A.format,A.colorSpace),Ie=r.convert(A.type),D=v(A.internalFormat,me,Ie,A.normalized,A.colorSpace,A.isVideoTexture);He(ie,A);let Z,se=A.mipmaps,he=A.isVideoTexture!==!0,Me=ge.__version===void 0||te===!0,be=pe.dataReady,Je=M(A,Q);if(A.isDepthTexture)D=m(A.format===ls,A.type),Me&&(he?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,me,Ie,null));else if(A.isDataTexture)if(se.length>0){he&&Me&&t.texStorage2D(i.TEXTURE_2D,Je,D,se[0].width,se[0].height);for(let re=0,ot=se.length;re<ot;re++)Z=se[re],he?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,me,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,re,D,Z.width,Z.height,0,me,Ie,Z.data);A.generateMipmaps=!1}else he?(Me&&t.texStorage2D(i.TEXTURE_2D,Je,D,Q.width,Q.height),be&&oe(A,Q,me,Ie)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,me,Ie,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,se[0].width,se[0].height,Q.depth);for(let re=0,ot=se.length;re<ot;re++)if(Z=se[re],A.format!==bi)if(me!==null)if(he){if(be)if(A.layerUpdates.size>0){let Oe=Qd(Z.width,Z.height,A.format,A.type);for(let Se of A.layerUpdates){let ct=Z.data.subarray(Se*Oe/Z.data.BYTES_PER_ELEMENT,(Se+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Se,Z.width,Z.height,1,me,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,Q.depth,me,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,D,Z.width,Z.height,Q.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,Q.depth,me,Ie,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,D,Z.width,Z.height,Q.depth,0,me,Ie,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(i.TEXTURE_2D,Je,D,se[0].width,se[0].height);for(let re=0,ot=se.length;re<ot;re++)Z=se[re],A.format!==bi?me!==null?he?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,me,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,re,D,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,me,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,re,D,Z.width,Z.height,0,me,Ie,Z.data)}else if(A.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,Q.width,Q.height,Q.depth),be)if(A.layerUpdates.size>0){let re=Qd(Q.width,Q.height,A.format,A.type);for(let ot of A.layerUpdates){let Oe=Q.data.subarray(ot*re/Q.data.BYTES_PER_ELEMENT,(ot+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,Q.width,Q.height,1,me,Ie,Oe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Ie,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,me,Ie,Q.data);else if(A.isData3DTexture)he?(Me&&t.texStorage3D(i.TEXTURE_3D,Je,D,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Ie,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,me,Ie,Q.data);else if(A.isFramebufferTexture){if(Me)if(he)t.texStorage2D(i.TEXTURE_2D,Je,D,Q.width,Q.height);else{let re=Q.width,ot=Q.height;for(let Oe=0;Oe<Je;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,D,re,ot,0,me,Ie,null),re>>=1,ot>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),u.add(A),re.onpaint=ct=>{let hn=ct.changedElements;for(let Ri of u)hn.includes(Ri.image)&&(Ri.needsUpdate=!0)},re.requestPaint();return}let ot;try{ot=re.getElementImageDefaultSize(Q)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;re.requestPaint();return}let Oe=Math.ceil(ot.width),Se=Math.ceil(ot.height);if(Oe===0||Se===0)return;(Me||I.__width!==Oe||I.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Oe,I.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Oe,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&Me){let re=tt(se[0]);t.texStorage2D(i.TEXTURE_2D,Je,D,re.width,re.height)}for(let re=0,ot=se.length;re<ot;re++)Z=se[re],he?be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me,Ie,Z):t.texImage2D(i.TEXTURE_2D,re,D,me,Ie,Z);A.generateMipmaps=!1}else if(he){if(Me){let re=tt(Q);t.texStorage2D(i.TEXTURE_2D,Je,D,re.width,re.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ie,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,me,Ie,Q);E(A)&&A.mipmapsAutoUpdate===!0&&_(ie),ge.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ve(I,A,G){if(A.image.length!==6)return;let ie=st(I,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let pe=n.get(te);if(te.version!==pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let ge=at.getPrimaries(at.workingColorSpace),J=A.colorSpace===Gs?null:at.getPrimaries(A.colorSpace),Q=A.colorSpace===Gs||ge===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,Ie=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Se=0;Se<6;Se++)!me&&!Ie?D[Se]=S(A.image[Se],!0,s.maxCubemapSize):D[Se]=Ie?A.image[Se].image:A.image[Se],D[Se]=Ze(A,D[Se]);let Z=D[0],se=r.convert(A.format,A.colorSpace),he=r.convert(A.type),Me=v(A.internalFormat,se,he,A.normalized,A.colorSpace),be=A.isVideoTexture!==!0,Je=pe.__version===void 0||ie===!0,re=te.dataReady,ot=M(A,Z);He(i.TEXTURE_CUBE_MAP,A);let Oe;if(A.isDepthTexture){if(Me=m(A.format===ls,A.type),Je)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,Z.width,Z.height,0,se,he,null)}else if(me){be&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Me,Z.width,Z.height);for(let Se=0;Se<6;Se++){Oe=D[Se].mipmaps;for(let ct=0;ct<Oe.length;ct++){let hn=Oe[ct];A.format!==bi?se!==null?be?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,hn.width,hn.height,se,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,Me,hn.width,hn.height,0,hn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,hn.width,hn.height,se,he,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,Me,hn.width,hn.height,0,se,he,hn.data)}}}else{if(Oe=A.mipmaps,be&&Je){Oe.length>0&&ot++;let Se=tt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ie){be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,D[Se].width,D[Se].height,se,he,D[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,D[Se].width,D[Se].height,0,se,he,D[Se].data);for(let ct=0;ct<Oe.length;ct++){let Ri=Oe[ct].image[Se].image;be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,Ri.width,Ri.height,se,he,Ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,Me,Ri.width,Ri.height,0,se,he,Ri.data)}}else{be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se,he,D[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,se,he,D[Se]);for(let ct=0;ct<Oe.length;ct++){let hn=Oe[ct];be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,se,he,hn.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,Me,se,he,hn.image[Se])}}}E(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pe.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function le(I,A,G,ie,te,pe){let ge=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=v(G.internalFormat,ge,J,G.normalized,G.colorSpace),me=n.get(A),Ie=n.get(G);if(Ie.__renderTarget=A,!me.__hasExternalTextures){let D=Math.max(1,A.width>>pe),Z=Math.max(1,A.height>>pe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,Q,D,Z,A.depth,0,ge,J,null):t.texImage2D(te,pe,Q,D,Z,0,ge,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,Ie.__webglTexture,0,Dt(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,Ie.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let ie=A.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,pe=m(A.stencilBuffer,te),ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(A),pe,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(A),pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,I)}else{let ie=A.textures;for(let te=0;te<ie.length;te++){let pe=ie[te],ge=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),Q=v(pe.internalFormat,ge,J,pe.normalized,pe.colorSpace);de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(A),Q,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(I,A,G){let ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let pe=ie?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||pe.width!==A.width||pe.height!==A.height)&&(pe.width=A.width,pe.height=A.height,A.depthTexture.needsUpdate=!0),ie?ye(A.depthTexture,0):fe(A.depthTexture,0);let ge=te.__webglTexture,J=Dt(A),Q=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,me=A.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===es)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ge,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ge,0);else if(A.depthTexture.format===ls)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ge,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=ie}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)Be(A.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Be(A.__webglFramebuffer[0],I,0):Be(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),qe(A.__webglDepthbuffer[ie],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qe(A.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,A,G){let ie=n.get(I);A!==void 0&&le(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&rt(I)}function Rt(I){let A=I.texture,G=n.get(I),ie=n.get(A);I.addEventListener("dispose",L),w(I);let te=I.textures,pe=I.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,o.memory.textures++),pe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<A.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ge)for(let J=0,Q=te.length;J<Q;J++){let me=n.get(te[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let Q=te[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let me=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),D=v(Q.internalFormat,me,Ie,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=Dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),He(i.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)le(G.__webglFramebuffer[J][Q],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else le(G.__webglFramebuffer[J],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,Q=te.length;J<Q;J++){let me=te[J],Ie=n.get(me),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ie.__webglTexture),He(D,me),le(G.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+J,D,0),E(me)&&_(D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),He(J,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)le(G.__webglFramebuffer[Q],I,A,i.COLOR_ATTACHMENT0,J,Q);else le(G.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,J,0);E(A)?_(J):A.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&rt(I)}function B(I){let A=I.textures;for(let G=0,ie=A.length;G<ie;G++){let te=A[G];if(E(te)&&te.mipmapsAutoUpdate===!0){let pe=b(I),ge=n.get(te).__webglTexture;t.bindTexture(pe,ge),_(pe),t.unbindTexture()}}}let cn=[];function pt(I){if(I.samples>0){if(de(I)===!1){let A=I.textures,G=I.width,ie=I.height,te=i.COLOR_BUFFER_BIT,pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(I),J=A.length>1;if(J)for(let me=0;me<A.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<A.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ie=n.get(A[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,te,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&cn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<A.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ie=n.get(A[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Dt(I){return Math.min(s.maxSamples,I.samples)}function de(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ze(I,A){let G=I.colorSpace,ie=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Xn&&G!==Gs&&(at.getTransfer(G)===Ct?(ie!==bi||te!==ni)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",G)),A}function tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=j,this.getTextureUnits=ce,this.setTextureUnits=Ae,this.setTexture2D=fe,this.setTexture2DArray=Re,this.setTexture3D=Ge,this.setTextureCube=ye,this.rebindTextures=_t,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=le,this.useMultisampledRTT=de,this.dispose=k}function tT(i,e){function t(n,s=Gs){let r,o=at.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Jh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nd)return i.BYTE;if(n===Dd)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Kh)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===Bd)return i.RGB;if(n===bi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===jh)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===tu)return i.RG_INTEGER;if(n===nu)return i.RGBA_INTEGER;if(n===Nl||n===Dl||n===Ul||n===Fl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===iu||n===su||n===ru||n===ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===au||n===lu||n===cu||n===hu||n===uu||n===Ol||n===fu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===au||n===lu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hu)return r.COMPRESSED_R11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ol)return r.COMPRESSED_RG11_EAC;if(n===fu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===du||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu||n===vu||n===Mu||n===bu||n===Su||n===Tu||n===Eu||n===wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===du)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Su)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Au||n===Ru||n===Cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Au)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===Pu||n===Bl||n===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iT=`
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

}`,lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:nT,fragmentShader:iT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cp=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new lp,x={},S=t.getContextAttributes(),E=null,_=null,b=[],v=[],m=new ne,M=null,w=null,T=new fn;T.viewport=new wt;let C=new fn;C.viewport=new wt;let L=[T,C],P=new Xh,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=b[K];return fe===void 0&&(fe=new Bo,b[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=b[K];return fe===void 0&&(fe=new Bo,b[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=b[K];return fe===void 0&&(fe=new Bo,b[K]=fe),fe.getHandSpace()};function H(K){let fe=v.indexOf(K.inputSource);if(fe===-1)return;let Re=b[fe];Re!==void 0&&(Re.update(K.inputSource,K.frame,c||o),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",$);for(let K=0;K<b.length;K++){let fe=v[K];fe!==null&&(v[K]=null,b[K].disconnect(fe))}U=null,k=null,g.reset();for(let K in x)delete x[K];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,_=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ge=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?ls:es,Ge=S.stencil?to:ki);let Ve={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new sn(f.textureWidth,f.textureHeight,{format:bi,type:ni,depthTexture:new Ls(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new sn(d.framebufferWidth,d.framebufferHeight,{format:bi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(K){for(let fe=0;fe<K.removed.length;fe++){let Re=K.removed[fe],Ge=v.indexOf(Re);Ge>=0&&(v[Ge]=null,b[Ge].disconnect(Re))}for(let fe=0;fe<K.added.length;fe++){let Re=K.added[fe],Ge=v.indexOf(Re);if(Ge===-1){for(let Ve=0;Ve<b.length;Ve++)if(Ve>=v.length){v.push(Re),Ge=Ve;break}else if(v[Ve]===null){v[Ve]=Re,Ge=Ve;break}if(Ge===-1)break}let ye=b[Ge];ye&&ye.connect(Re)}}function X(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let fe=K.near,Re=K.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),P.near=C.near=T.near=fe,P.far=C.far=T.far=Re,(U!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,k=P.far),P.layers.mask=K.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ge=K.parent,ye=P.cameras;X(P,Ge);for(let Ve=0;Ve<ye.length;Ve++)X(ye[Ve],Ge);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),j(K,P,Ge)};function j(K,fe,Re){Re===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(K){return x[K]};let ce=null;function Ae(K,fe){if(h=fe.getViewerPose(c||o),p=fe,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ge=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Ge=!0);for(let De=0;De<Re.length;De++){let He=Re[De],st=null;if(d!==null)st=d.getViewport(He);else{let oe=u.getViewSubImage(f,He);st=oe.viewport,De===0&&(e.setRenderTargetTextures(_,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(_))}let ee=L[De];ee===void 0&&(ee=new fn,ee.layers.enable(De),ee.viewport=new wt,L[De]=ee),ee.matrix.fromArray(He.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(He.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(st.x,st.y,st.width,st.height),De===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ge===!0&&P.cameras.push(ee)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let De=u.getDepthInformation(Re[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<Re.length;De++){let He=Re[De].camera;if(He){let st=x[He];st||(st=new sl,x[He]=st);let ee=u.getCameraImage(He);st.sourceTexture=ee}}}}for(let Re=0;Re<b.length;Re++){let Ge=v[Re],ye=b[Re];Ge!==null&&ye!==void 0&&ye.update(Ge,fe,c||o)}ce&&ce(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let je=new mx;je.setAnimationLoop(Ae),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},sT=new Ue,Ex=new nt;Ex.set(-1,0,0,0,1,0,0,0,1);function rT(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Zd(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,E,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,S,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===rn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===rn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=e.get(x),E=S.envMap,_=S.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(sT.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ex),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=E*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let S=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oT(i,e,t,n){let s={},r={};function o(S,E){let _=E.program;n.uniformBlockBinding(S,_,s[S.id])}function a(S,E){let _=s[S.id];_===void 0&&(p(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",g));let b=E.program;n.updateUBOMapping(S,b);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let E=i.createBuffer(),_=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],_=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,m=_.length;v<m;v++){let M=_[v];if(Array.isArray(M))for(let w=0,T=M.length;w<T;w++)h(M[w],v,w,b);else h(M,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,_,b){if(f(S,E,_,b)===!0){let v=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let w=0;w<m.length;w++){let T=m[w],C=y(T,!0);u(T,S.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function u(S,E,_){typeof S=="number"||typeof S=="boolean"?E[_]=S:S.isMatrix3?(E[_]=S.elements[0],E[_+1]=S.elements[1],E[_+2]=S.elements[2],E[_+3]=0,E[_+4]=S.elements[3],E[_+5]=S.elements[4],E[_+6]=S.elements[5],E[_+7]=0,E[_+8]=S.elements[6],E[_+9]=S.elements[7],E[_+10]=S.elements[8],E[_+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-_),_):S.toArray(E,_)}function f(S,E,_,b){let v=S.value,m=E+"_"+_;if(Array.isArray(v)){b[m]===void 0&&(b[m]=[]);let M=b[m],w=!1;for(let T=0;T<v.length;T++)d(v[T],M,T)===!0&&(w=!0);return w}return d(v,b,m)}function d(S,E,_){if(E[_]===void 0)return typeof S=="number"||typeof S=="boolean"?E[_]=S:ArrayBuffer.isView(S)?E[_]=S.slice():E[_]=S.clone(),!0;{let b=E[_];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return E[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function p(S){let E=S.uniforms,_=0,b=16;for(let m=0,M=E.length;m<M;m++){let w=Array.isArray(E[m])?E[m]:[E[m]];for(let T=0,C=w.length;T<C;T++){let L=w[T],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(E[m])||Array.isArray(L.value),k=_;for(let F=0,$=P.length;F<$;F++){let X=P[F],j=y(X,U),ce=_%b,Ae=ce%j.boundary,je=ce+Ae;_+=Ae,je!==0&&b-je<j.storage&&(_+=b-je),F===0&&(k=_),_+=j.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((_-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let v=_%b;return v>0&&(_+=b-v),S.__size=_,S.__cache={},this}function y(S,E){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(S){let E=S.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var aT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function lT(){return cs===null&&(cs=new Vo(aT,16,16,xr,yn),cs.name="DFG_LUT",cs.minFilter=xn,cs.magFilter=xn,cs.wrapS=mi,cs.wrapT=mi,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Xl=class{constructor(e={}){let{canvas:t=Og(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ni}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([nu,tu,eu]),x=new Set([ni,ki,na,to,Jh,Qh]),S=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,m=[],M=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,P=null,U=null,k=null;this._outputColorSpace=nn;let H=0,F=0,$=null,X=-1,j=null,ce=new wt,Ae=new wt,je=null,K=new ue(0),fe=0,Re=t.width,Ge=t.height,ye=1,Ve=null,xt=null,De=new wt(0,0,Re,Ge),He=new wt(0,0,Re,Ge),st=!1,ee=new dr,oe=new Ch,ae=!1,ve=!1,le=new Ue,qe=new N,Be=new wt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Rt(){return $===null?ye:1}let B=n;function cn(R,O){return t.getContext(R,O)}let pt,Dt,de,Qt,Ze,tt,I,A,G,ie,te,pe,ge,J,Q,me,Ie,D,Z,se,he,Me,be;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let O="webgl2";if(B=cn(O,R),B===null)throw cn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(R){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ke("WebGLRenderer: "+R.message),R}function Je(){pt=new yS(B),pt.init(),he=new tT(B,pt),Dt=new lS(B,pt,e,he),de=new j2(B,pt),Dt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),k=B.createFramebuffer(),Qt=new bS(B),Ze=new k2,tt=new eT(B,pt,de,Ze,Dt,he,Qt),I=new _S(T),A=new Mv(B),Me=new oS(B,A),G=new vS(B,A,Qt,Me),ie=new TS(B,G,A,Me,Qt),D=new SS(B,Dt,tt),Q=new cS(Ze),te=new B2(T,I,pt,Dt,Me,Q),pe=new rT(T,Ze),ge=new H2,J=new Y2(pt),Ie=new rS(T,I,de,ie,p,l),me=new Q2(T,ie,Dt),be=new oT(B,Qt,Dt,de),Z=new aS(B,pt,Qt),se=new MS(B,pt,Qt),Qt.programs=te.programs,T.capabilities=Dt,T.extensions=pt,T.properties=Ze,T.renderLists=ge,T.shadowMap=me,T.state=de,T.info=Qt}y!==ni&&(w=new wS(y,t.width,t.height,a,s,r));let re=new cp(T,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(R){R===void 0||R===ye||(ye=R,this.setSize(Re,Ge,!1))},this.getSize=function(R){return R.set(Re,Ge)},this.setSize=function(R,O,q=!0){if(re.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=R,Ge=O,t.width=Math.floor(R*ye),t.height=Math.floor(O*ye),q===!0&&(t.style.width=R+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Re*ye,Ge*ye).floor()},this.setDrawingBufferSize=function(R,O,q){Re=R,Ge=O,ye=q,t.width=Math.floor(R*q),t.height=Math.floor(O*q),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(y===ni){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(De)},this.setViewport=function(R,O,q,V){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,O,q,V),de.viewport(ce.copy(De).multiplyScalar(Rt()).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,O,q,V){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,O,q,V),de.scissor(Ae.copy(He).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){de.setScissorTest(st=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,q=!0){let V=0;if(R){let W=!1;if($!==null){let xe=$.texture.format;W=g.has(xe)}if(W){let xe=$.texture.type,Le=x.has(xe),_e=Ie.getClearColor(),Ee=Ie.getClearAlpha(),We=_e.r,et=_e.g,yt=_e.b;Le?(S[0]=We,S[1]=et,S[2]=yt,S[3]=Ee,B.clearBufferuiv(B.COLOR,0,S)):(E[0]=We,E[1]=et,E[2]=yt,E[3]=Ee,B.clearBufferiv(B.COLOR,0,E))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),w!==null&&w.dispose(),Ie.dispose(),ge.dispose(),J.dispose(),tt.dispose(),Ze.dispose(),I.dispose(),ie.dispose(),G.dispose(),Me.dispose(),be.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",Km),re.removeEventListener("sessionend",Jm),Pr.stop()};function ot(R){R.preventDefault(),qa("WebGLRenderer: Context Lost."),C=!0}function Oe(){qa("WebGLRenderer: Context Restored."),C=!1;let R=Qt.autoReset,O=me.enabled,q=me.autoUpdate,V=me.needsUpdate,W=me.type;Je(),Qt.autoReset=R,me.enabled=O,me.autoUpdate=q,me.needsUpdate=V,me.type=W}function Se(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){let O=R.target;O.removeEventListener("dispose",ct),hn(O)}function hn(R){Ri(R),Ze.remove(R)}function Ri(R){let O=Ze.get(R).programs;O!==void 0&&(O.forEach(function(q){te.releaseProgram(q)}),(R.isShaderMaterial||R.isNodeMaterial)&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,q,V,W,xe){O===null&&(O=rt);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=z_(R,O,q,V,W);de.setMaterial(V,Le);let Ee=q.index,We=1;if(V.wireframe===!0){if(Ee=G.getWireframeAttribute(q),Ee===void 0)return;We=2}let et=q.drawRange,yt=q.attributes.position,Fe=et.start*We,mt=(et.start+et.count)*We;xe!==null&&(Fe=Math.max(Fe,xe.start*We),mt=Math.min(mt,(xe.start+xe.count)*We)),Ee!==null?(Fe=Math.max(Fe,0),mt=Math.min(mt,Ee.count)):yt!=null&&(Fe=Math.max(Fe,0),mt=Math.min(mt,yt.count));let jt=mt-Fe;if(jt<0||jt===1/0)return;Me.setup(W,V,_e,q,Ee);let Ot,Ut=Z;if(Ee!==null&&(Ot=A.get(Ee),Ut=se,Ut.setIndex(Ot)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Rt()),Ut.setMode(B.LINES)):Ut.setMode(B.TRIANGLES);else if(W.isLine){let Ln=V.linewidth;Ln===void 0&&(Ln=1),de.setLineWidth(Ln*Rt()),W.isLineSegments?Ut.setMode(B.LINES):W.isLineLoop?Ut.setMode(B.LINE_LOOP):Ut.setMode(B.LINE_STRIP)}else W.isPoints?Ut.setMode(B.POINTS):W.isSprite&&Ut.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ln=W._multiDrawStarts,Ne=W._multiDrawCounts,Vn=W._multiDrawCount,It=Ee?A.get(Ee).bytesPerElement:1,Lr=Ze.get(V).currentProgram.getUniforms();for(let Nn=0;Nn<Vn;Nn++)Lr.setValue(B,"_gl_DrawID",Nn),Ut.render(Ln[Nn]/It,Ne[Nn])}else if(W.isInstancedMesh)Ut.renderInstances(Fe,jt,W.count);else if(q.isInstancedBufferGeometry){let Ln=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Ln);Ut.renderInstances(Fe,jt,Ne)}else Ut.render(Fe,jt)};function Zm(R,O,q,V){L!==null&&R.isNodeMaterial&&L.setObject(V,R),ae===!0&&Q.setState(R,q,!1),R.transparent===!0&&R.side===Mi&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,Ra(R,O,V),R.side=ss,R.needsUpdate=!0,Ra(R,O,V),R.side=Mi):Ra(R,O,V)}this.compile=function(R,O,q=null){q===null&&(q=R),L!==null&&L.renderStart(R,O,q),v=J.get(q),v.init(O),M.push(v),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),R!==q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),ve=this.localClippingEnabled,ae=Q.init(this.clippingPlanes,ve),ae===!0&&Q.setGlobalState(this.clippingPlanes,O),L!==null&&me.render(v.state.shadowsArray,q,O);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){let _e=xe[Le];Zm(_e,q,O,W),V.add(_e)}else Zm(xe,q,O,W),V.add(xe)}),v=M.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(R,O,q=null){let V=this.compile(R,O,q);return new Promise(W=>{function xe(){if(V.forEach(function(Le){let Ee=Ze.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Le)}),V.size===0){W(R);return}setTimeout(xe,10)}pt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Bf=null;function B_(R){Bf&&Bf(R)}function Km(){Pr.stop()}function Jm(){Pr.start()}let Pr=new mx;Pr.setAnimationLoop(B_),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(R){Bf=R,re.setAnimationLoop(R),R===null?Pr.stop():Pr.start()},re.addEventListener("sessionstart",Km),re.addEventListener("sessionend",Jm),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,O);let q=re.enabled===!0&&re.isPresenting===!0,V=w!==null&&($===null||q)&&w.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,O,$),v=J.get(R,M.length),v.init(O),v.state.textureUnits=tt.getTextureUnits(),M.push(v),le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?oe.setFromArrayCamera(O):ee.setFromProjectionMatrix(le,gi,O.reversedDepth),ve=this.localClippingEnabled,ae=Q.init(this.clippingPlanes,ve),b=ge.get(R,m.length),b.init(),m.push(b),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Le=T.xr.getDepthSensingMesh();Le!==null&&kf(Le,O,-1/0,T.sortObjects)}kf(R,O,0,T.sortObjects),b.finish(),L!==null&&L.updateLights(v.state.lightsArray),T.sortObjects===!0&&b.sort(Ve,xt),_t=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,_t&&Ie.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Q.beginShadows();let W=v.state.shadowsArray;if(me.render(W,R,O),ae===!0&&Q.endShadows(),(V&&w.hasRenderPass())===!1){let Le=b.opaque,_e=b.transmissive;if(v.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(_e.length>0)for(let We=0,et=Ee.length;We<et;We++){let yt=Ee[We];jm(Le,_e,R,yt)}_t&&Ie.render(R);for(let We=0,et=Ee.length;We<et;We++){let yt=Ee[We];Qm(b,R,yt,yt.viewport)}}else _e.length>0&&jm(Le,_e,R,O),_t&&Ie.render(R),Qm(b,R,O)}$!==null&&F===0&&(tt.updateMultisampleRenderTarget($),tt.updateRenderTargetMipmap($)),V&&w.end(T),R.isScene===!0&&R.onAfterRender(T,R,O),Me.resetDefaultState(),X=-1,j=null,M.pop(),M.length>0?(v=M[M.length-1],tt.setTextureUnits(v.state.textureUnits),ae===!0&&Q.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,L!==null&&L.renderEnd()};function kf(R,O,q,V){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let Le=O.isArrayCamera?oe:ee;if(!R.frustumCulled||R.intersectsFrustum(Le)){V&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);let _e=ie.update(R),Ee=R.material;Ee.visible&&b.push(R,_e,Ee,q,Be.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Le=O.isArrayCamera?oe:ee;if(!R.frustumCulled||R.intersectsFrustum(Le)){let _e=ie.update(R),Ee=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Be.copy(_e.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(Ee)){let We=_e.groups;for(let et=0,yt=We.length;et<yt;et++){let Fe=We[et],mt=Ee[Fe.materialIndex];mt&&mt.visible&&b.push(R,_e,mt,q,Be.z,Fe,O)}}else Ee.visible&&b.push(R,_e,Ee,q,Be.z,null,O)}}}let xe=R.children;for(let Le=0,_e=xe.length;Le<_e;Le++)kf(xe[Le],O,q,V)}function Qm(R,O,q,V){let{opaque:W,transmissive:xe,transparent:Le}=R;v.setupLightsView(q),ae===!0&&Q.setGlobalState(T.clippingPlanes,q),V&&de.viewport(ce.copy(V)),W.length>0&&Oc(W,O,q),xe.length>0&&Oc(xe,O,q),Le.length>0&&Oc(Le,O,q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function jm(R,O,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[V.id]===void 0){let Fe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Fe?yn:ni,minFilter:as,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let xe=v.state.transmissionRenderTarget[V.id],Le=V.viewport||ce;xe.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);let _e=T.getRenderTarget(),Ee=T.getActiveCubeFace(),We=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(K),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),_t&&Ie.render(q);let et=T.toneMapping;T.toneMapping=os;let yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),v.setupLightsView(V),ae===!0&&Q.setGlobalState(T.clippingPlanes,V),Oc(R,q,V),tt.updateMultisampleRenderTarget(xe),tt.updateRenderTargetMipmap(xe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let mt=0,jt=O.length;mt<jt;mt++){let Ot=O[mt],{object:Ut,geometry:Ln,material:Ne,group:Vn}=Ot;if(Ne.side===Mi&&Ut.layers.test(V.layers)){let It=Ne.side;Ne.side=rn,Ne.needsUpdate=!0,e0(Ut,q,V,Ln,Ne,Vn),Ne.side=It,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(tt.updateMultisampleRenderTarget(xe),tt.updateRenderTargetMipmap(xe))}T.setRenderTarget(_e,Ee,We),T.setClearColor(K,fe),yt!==void 0&&(V.viewport=yt),T.toneMapping=et}function Oc(R,O,q){let V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,xe=R.length;W<xe;W++){let Le=R[W],{object:_e,geometry:Ee,group:We}=Le,et=Le.material;et.allowOverride===!0&&V!==null&&(et=V),_e.layers.test(q.layers)&&e0(_e,O,q,Ee,et,We)}}function e0(R,O,q,V,W,xe){L!==null&&W.isNodeMaterial&&L.setObject(R,W),R.onBeforeRender(T,O,q,V,W,xe),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(T,O,q,V,R,xe),W.transparent===!0&&W.side===Mi&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,T.renderBufferDirect(q,O,V,W,R,xe),W.side=ss,W.needsUpdate=!0,T.renderBufferDirect(q,O,V,W,R,xe),W.side=Mi):T.renderBufferDirect(q,O,V,W,R,xe),R.onAfterRender(T,O,q,V,W,xe)}function t0(R){let O=0;for(let q of R)q.texture!==null&&O++;return O}function Ra(R,O,q){O.isScene!==!0&&(O=rt);let V=Ze.get(R),W=v.state.lights,xe=v.state.shadowsArray,Le=W.state.version,_e=te.getParameters(R,W.state,xe,O,q,v.state.lightProbeGridArray),Ee=te.getProgramCacheKey(_e),We=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=I.get(R.envMap||V.environment,et),V.envMapRotation=V.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",ct),We=new Map,V.programs=We,V.programVariants=new Map);let yt=We.get(Ee);if(yt!==void 0){if(V.currentProgram===yt&&V.lightsStateVersion===Le)return i0(R,_e),yt}else _e.uniforms=te.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,q,_e),R.onBeforeCompile(_e,T),yt=te.acquireProgram(_e,Ee),We.set(Ee,yt),V.uniforms=_e.uniforms;let Fe=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),i0(R,_e),V.needsLights=G_(R),V.lightsStateVersion=Le,V.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=t0(v.state.lightProbeGridArray),V.currentProgram=yt,V.uniformsList=null,yt}function k_(R,O,q,V,W){let xe=Ze.get(R),Le=xe.currentProgram.id+","+V+","+W,_e=xe.programVariants.get(Le);return _e===void 0?(_e=Ra(R,O,q),xe.programVariants.set(Le,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=W),_e}function n0(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function i0(R,O){let q=Ze.get(R);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function z_(R,O,q,V,W){O.isScene!==!0&&(O=rt),tt.resetTextureUnits();let xe=O.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,_e=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:at.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,We=I.get(V.envMap||Le,Ee),et=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,yt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,jt=!!q.morphAttributes.color,Ot=os;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=T.toneMapping);let Ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ln=Ut!==void 0?Ut.length:0,Ne=Ze.get(V),Vn=v.state.lights;if(ae===!0&&(ve===!0||R!==j)){let Gt=R===j&&V.id===X;Q.setState(V,R,Gt)}let It=!1,Lr=!1;V.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Vn.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==We||V.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==et||Ne.vertexTangents!==yt||Ne.morphTargets!==Fe||Ne.morphNormals!==mt||Ne.morphColors!==jt||Ne.morphTargetsCount!==Ln||Ne.numLightProbeGrids!==t0(v.state.lightProbeGridArray)?It=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==Ot)&&(Lr=!0):(It=!0,Ne.__version=V.version);let Nn=Ne.currentProgram;(It===!0||Lr===!0)&&(Nn=Lr===!0?k_(V,O,W,_e,Ot):Ra(V,O,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Nn,Ne));let Bc=!1,or=!1,Nr=!1,Et=Nn.getUniforms(),Sn=Ne.uniforms;if(de.useProgram(Nn.program)&&(Bc=!0,or=!0,Nr=!0),V.id!==X&&(X=V.id,or=!0),Bc||j!==R){de.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(B,"projectionMatrix",R.projectionMatrix),Et.setValue(B,"viewMatrix",R.matrixWorldInverse);let gn=Et.map.cameraPosition;gn!==void 0&&gn.setValue(B,qe.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Et.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,or=!0,Nr=!0)}if(Ne.needsLights&&(Vn.state.sunShadowMap.length>0&&Et.setValue(B,"sunShadowMap",Vn.state.sunShadowMap,tt),Vn.state.directionalShadowMap.length>0&&Et.setValue(B,"directionalShadowMap",Vn.state.directionalShadowMap,tt),Vn.state.spotShadowMap.length>0&&Et.setValue(B,"spotShadowMap",Vn.state.spotShadowMap,tt),Vn.state.pointShadowMap.length>0&&Et.setValue(B,"pointShadowMap",Vn.state.pointShadowMap,tt)),W.isSkinnedMesh){Et.setOptional(B,W,"bindMatrix"),Et.setOptional(B,W,"bindMatrixInverse");let Gt=W.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Et.setValue(B,"boneTexture",Gt.boneTexture,tt))}W.isBatchedMesh&&(Et.setOptional(B,W,"batchingTexture"),Et.setValue(B,"batchingTexture",W._matricesTexture,tt),Et.setOptional(B,W,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",W._indirectTexture,tt),Et.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",W._colorsTexture,tt));let Ci=q.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&D.update(W,q,Nn),(or||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,Et.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=lT()),or){if(Et.setValue(B,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&H_(Sn,Nr),xe&&V.fog===!0&&pe.refreshFogUniforms(Sn,xe),pe.refreshMaterialUniforms(Sn,V,ye,Ge,v.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Gt=_,gn=0;for(let Ki of v.state.lightProbeGridArray)Ki.texture!==null&&(Gt.textures[gn]=Ki.texture,Gt.min[gn]=Ki.boundingBox.min,Gt.max[gn]=Ki.boundingBox.max,Gt.resolution[gn]=Ki.resolution,Gt.intensity[gn]=Ki.intensity,gn++);for(let Ki in Gt)Gt[Ki].length=gn;Sn.probesSH.value=Gt.textures,Sn.probesMin.value=Gt.min,Sn.probesMax.value=Gt.max,Sn.probesResolution.value=Gt.resolution,Sn.probesIntensity.value=Gt.intensity}sa.upload(B,n0(Ne),Sn,tt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(sa.upload(B,n0(Ne),Sn,tt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Et.setValue(B,"center",W.center),Et.setValue(B,"modelViewMatrix",W.modelViewMatrix),Et.setValue(B,"normalMatrix",W.normalMatrix),Et.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Gt=V.uniformsGroups;for(let gn=0,Ki=Gt.length;gn<Ki;gn++){let r0=Gt[gn];be.update(r0,Nn),be.bind(r0,Nn)}}return Nn}function H_(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function G_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,O,q){let V=Ze.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=O,Ze.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let q=Ze.get(R);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,q=0){$=R,H=O,F=q;let V=null,W=!1,xe=!1;if(R){let _e=Ze.get(R);if(_e.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),ce.copy(R.viewport),Ae.copy(R.scissor),je=R.scissorTest,de.viewport(ce),de.scissor(Ae),de.setScissorTest(je),X=-1;return}else if(_e.__webglFramebuffer===void 0)tt.setupRenderTarget(R);else if(_e.__hasExternalTextures)tt.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(_e.__boundDepthTexture!==et){if(et!==null&&Ze.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(R)}}let Ee=R.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let We=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[O])?V=We[O][q]:V=We[O],W=!0):R.samples>0&&tt.useMultisampledRTT(R)===!1?V=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[q]:V=We,ce.copy(R.viewport),Ae.copy(R.scissor),je=R.scissorTest}else ce.copy(De).multiplyScalar(ye).round(),Ae.copy(He).multiplyScalar(ye).round(),je=st;if(q!==0&&(V=P),de.bindFramebuffer(B.FRAMEBUFFER,V)&&de.drawBuffers(R,V),de.viewport(ce),de.scissor(Ae),de.setScissorTest(je),W){let _e=Ze.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,q)}else if(xe){let _e=O;for(let Ee=0;Ee<R.textures.length;Ee++){let We=Ze.get(R.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,We.__webglTexture,q,_e)}}else if(R!==null&&q!==0){let _e=Ze.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,q)}X=-1};function s0(R){let O=Ze.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Dt.textureFormatReadable(R.format),O.__typeReadable=Dt.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,q,V,W,xe,Le,_e=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let We=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);try{let et=R.textures[_e],yt=et.format,Fe=et.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let mt=s0(et);if(mt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-V&&q>=0&&q<=R.height-W&&B.readPixels(O,q,V,W,he.convert(yt),he.convert(Fe),xe)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,O,q,V,W,xe,Le,_e=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=R.width-V&&q>=0&&q<=R.height-W){let We=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);let et=R.textures[_e],yt=et.format,Fe=et.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let mt=s0(et);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(O,q,V,W,he.convert(yt),he.convert(Fe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,We);let Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kg(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(jt),B.deleteSync(Ot),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,q=0){let V=Math.pow(2,-q),W=Math.floor(R.image.width*V),xe=Math.floor(R.image.height*V),Le=O!==null?O.x:0,_e=O!==null?O.y:0;tt.setTexture2D(R,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Le,_e,W,xe),de.unbindTexture()},this.copyTextureToTexture=function(R,O,q=null,V=null,W=0,xe=0){let Le,_e,Ee,We,et,yt,Fe,mt,jt,Ot=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(q!==null)Le=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,et=q.min.y,yt=q.isBox3?q.min.z:0;else{let Et=Math.pow(2,-W);Le=Math.floor(R.width*Et),_e=Math.floor(R.height*Et),R.isDataArrayTexture?Ee=Ot.depth:R.isData3DTexture?Ee=Math.floor(Ot.depth*Et):Ee=1,We=0,et=0,yt=0}V!==null?(Fe=V.x,mt=V.y,jt=V.z):(Fe=0,mt=0,jt=0);let Ut=he.convert(O.format),Ln=he.convert(O.type),Ne;O.isData3DTexture?(tt.setTexture3D(O,0),Ne=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(tt.setTexture2DArray(O,0),Ne=B.TEXTURE_2D_ARRAY):(tt.setTexture2D(O,0),Ne=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Vn=de.getParameter(B.UNPACK_ROW_LENGTH),It=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Lr=de.getParameter(B.UNPACK_SKIP_PIXELS),Nn=de.getParameter(B.UNPACK_SKIP_ROWS),Bc=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,We),de.pixelStorei(B.UNPACK_SKIP_ROWS,et),de.pixelStorei(B.UNPACK_SKIP_IMAGES,yt);let or=R.isDataArrayTexture||R.isData3DTexture,Nr=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let Et=Ze.get(R),Sn=Ze.get(O),Ci=Ze.get(Et.__renderTarget),Gt=Ze.get(Sn.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,Ci.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let gn=0;gn<Ee;gn++)or&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,W,yt+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(O).__webglTexture,xe,jt+gn)),B.blitFramebuffer(We,et,We+Le,et+_e,Fe,mt,Fe+Le,mt+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Ze.has(R)){let Et=Ze.get(R),Sn=Ze.get(O);de.bindFramebuffer(B.READ_FRAMEBUFFER,U),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Ci=0;Ci<Ee;Ci++)or?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.__webglTexture,W,yt+Ci):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,W),Nr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,xe,jt+Ci):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,xe),W!==0?B.blitFramebuffer(We,et,We+Le,et+_e,Fe,mt,Fe+Le,mt+_e,B.COLOR_BUFFER_BIT,B.NEAREST):Nr?B.copyTexSubImage3D(Ne,xe,Fe,mt,jt+Ci,We,et,Le,_e):B.copyTexSubImage2D(Ne,xe,Fe,mt,We,et,Le,_e);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Nr?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ne,xe,Fe,mt,jt,Le,_e,Ee,Ut,Ln,Ot.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,xe,Fe,mt,jt,Ot.width,Ot.height,Ee,Ut,Ot.data):B.texSubImage3D(Ne,xe,Fe,mt,jt,Le,_e,Ee,Ut,Ln,Ot):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Fe,mt,Le,_e,Ut,Ln,Ot.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Fe,mt,Ot.width,Ot.height,Ut,Ot.data):B.texSubImage2D(B.TEXTURE_2D,xe,Fe,mt,Le,_e,Ut,Ln,Ot);de.pixelStorei(B.UNPACK_ROW_LENGTH,Vn),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Lr),de.pixelStorei(B.UNPACK_SKIP_ROWS,Nn),de.pixelStorei(B.UNPACK_SKIP_IMAGES,Bc),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ne),de.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&tt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?tt.setTextureCube(R,0):R.isData3DTexture?tt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?tt.setTexture2DArray(R,0):tt.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){H=0,F=0,$=null,de.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cT=new Bi(-1,1,1,-1,0,1),hp=class extends bt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},hT=new hp,yr=class{constructor(e){this._mesh=new Qe(hT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hu=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vs.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ql=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gu=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ne);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hu(aa),this.copyPass.material.blending=zs,this.timer=new Sl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ql!==void 0&&(o instanceof ql?n=!0:o instanceof Gu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yl=class extends ui{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var wx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var la=class i extends ui{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(r,o,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new sn(r,o,{type:yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=wx;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vs.clone(aa.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,premultipliedAlpha:!0,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ue,this._oldClearAlpha=1,this._basic=new Vt,this._fsQuad=new yr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};la.BlurDirectionX=new ne(1,0);la.BlurDirectionY=new ne(0,1);var $l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Wu=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vs.clone($l.uniforms),this.material=new Zo({name:$l.name,uniforms:this.uniforms,vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader}),this._fsQuad=new yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===El?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zl=new N;function Si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Zl.copy(e),Zl[n]=0,Zl.normalize();let c=.5*o/(o+a),h=1-Zl.angleTo(i)/l;return Math.sign(Zl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var fi=class i extends vt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,y=new N,g=.5/o;for(let x=0,S=0;x<u.length;x+=3,S+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/p)){case 0:y.set(1,0,0),d[S+0]=Si(y,c,"z","y",r,n),d[S+1]=1-Si(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[S+0]=1-Si(y,c,"z","y",r,n),d[S+1]=1-Si(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[S+0]=1-Si(y,c,"x","z",r,e),d[S+1]=Si(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[S+0]=1-Si(y,c,"x","z",r,e),d[S+1]=1-Si(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[S+0]=1-Si(y,c,"x","y",r,e),d[S+1]=1-Si(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[S+0]=Si(y,c,"x","y",r,e),d[S+1]=1-Si(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Kl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ax(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=Ax(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ax(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Bt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var uT=new Float64Array(1),TR=new Int32Array(uT.buffer);function up(i,e){if(e===kd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ia||e===kl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ia)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var qt=512;function Ql(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function fT(i,e){let t=Ql(i),n=new Float32Array(e*e);for(let s=0;s<n.length;s++)n[s]=t();return(s,r)=>{s*=e,r*=e;let o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a;l=l*l*(3-2*l),c=c*c*(3-2*c);let h=(u,f)=>n[(f%e+e)%e*e+(u%e+e)%e];return(h(o,a)*(1-l)+h(o+1,a)*l)*(1-c)+(h(o,a+1)*(1-l)+h(o+1,a+1)*l)*c}}function qu(i,e,t=5){let n=[];for(let s=0;s<t;s++)n.push(fT(i+s*17,e<<s));return(s,r)=>{let o=0,a=.5,l=0;for(let c of n)o+=c(s,r)*a,l+=a,a*=.5;return o/l}}var ii=i=>[i>>16&255,i>>8&255,i&255],Hi=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t],Vi=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function dT(i,e,t){let n=()=>{let g=document.createElement("canvas");return g.width=g.height=qt,g},s=n(),r=n(),o=n(),a=new Float32Array(qt*qt),l=s.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(qt,qt),f=c.createImageData(qt,qt),d=h.createImageData(qt,qt);for(let g=0;g<qt;g++)for(let x=0;x<qt;x++){let S=i(x/qt,g/qt),E=g*qt+x,_=E*4;a[E]=S.h,u.data[_]=S.c[0],u.data[_+1]=S.c[1],u.data[_+2]=S.c[2],u.data[_+3]=255,d.data[_]=255,d.data[_+1]=(S.r??.9)*255,d.data[_+2]=(S.m??0)*255,d.data[_+3]=255}for(let g=0;g<qt;g++)for(let x=0;x<qt;x++){let S=(m,M)=>a[(M+qt)%qt*qt+(m+qt)%qt],E=(S(x-1,g)-S(x+1,g))*e,_=(S(x,g+1)-S(x,g-1))*e,b=1/Math.hypot(E,_,1),v=(g*qt+x)*4;f.data[v]=(E*b*.5+.5)*255,f.data[v+1]=(_*b*.5+.5)*255,f.data[v+2]=(b*.5+.5)*255,f.data[v+3]=255}l.putImageData(u,0,0),c.putImageData(f,0,0),h.putImageData(d,0,0);let p=(g,x)=>{let S=new Cn(g);return S.wrapS=S.wrapT=_i,S.anisotropy=t,x&&(S.colorSpace=nn),S},y=p(o);return{map:p(s,1),normalMap:p(r),roughnessMap:y,metalnessMap:y,metalness:1,roughness:1}}var Xs=qu(1,4),ca=qu(50,8),Gi=qu(99,32,3),pT=qu(200,2,4),Jl=(i,e,t,n,s,r,o=.22,a=.9)=>(l,c)=>{let h=Math.floor(c*i),u=l*e+h%2*t,f=Math.floor(u),d=u-f,p=c*i-h,y=Math.min(d/e,(1-d)/e,p/i,(1-p)/i),g=Vi(n*.3,n,y),x=Math.sin(f%e*12.9+h*78.2)*43758.5;x-=Math.floor(x);let S=Gi(l,c),E=Xs(l,c);return{c:Hi(ii(s),ii(r),Vi(.25,.75,E*.6+x*.4)).map(b=>b*(1-o/2+x*o)*(.84+S*.32)*(.5+.5*g)),h:g*.7+S*.16,r:a}},vr={pave:[3.2,1.6,Jl(8,8,0,.008,11117980,9407104,.16)],pave2:[3,2,Jl(10,5,.5,.008,12101518,9864042,.25)],terrazzo:[3,.7,Jl(5,5,0,.004,13814715,12432804,.08,.42)],brickred:[2.4,2.4,Jl(22,7,.5,.005,11556669,9913134,.32)],tile:[2,5,(i,e)=>{let s=i*8%1,r=e*6%1,o=Math.floor(e*6),a=Math.floor(i*8),l=Math.sin(a*12.9+o*38.2)*43758.5;l-=Math.floor(l);let c=Math.sin(s*Math.PI)*.8+(1-r)*.35,h=Gi(i,e),u=Xs(i,e),f=(.55+.45*Math.sin(s*Math.PI))*(r>.9?.6:1)*(.78+l*.3)*(.8+h*.35);return{c:Hi([235,230,222],[150,150,140],Vi(.5,.8,u)).map(d=>Math.min(255,d*f)),h:c,r:.78}}],grass:[3,1.5,(i,e)=>{let t=Xs(i,e),n=ca(i,e),s=Gi(i,e),r=Gi(e*1,i*1),o=Hi(ii(7311166),ii(5074992),Vi(.3,.7,t)).map(a=>a*(.55+s*.5+r*.45));return{c:Hi(o,ii(10127957),Vi(.66,.8,n)*.5),h:s*.7+r*.4,r:1}}],paint:[4,1.4,(i,e)=>{let t=Xs(i,e),n=ca(i,e),s=Gi(i,e),r=Hi([242,240,235],[214,208,196],Vi(.4,.8,t));return r=Hi(r,[120,112,98],Vi(.62,.85,n*.6+pT(i,e)*.4)*.45),{c:r.map(o=>o*(.93+s*.12)),h:.5+s*.15+t*.1,r:.9}}],plasterw:[4,.8,(i,e)=>{let t=Xs(i,e),n=Gi(i,e);return{c:Hi([232,229,220],[212,207,194],t).map(s=>s*(.95+n*.08)),h:.5+n*.1,r:.88}}],woodp:[1.6,2.5,(i,e)=>{let n=Math.floor(i*8),s=i*8-n,r=Vi(.01,.06,Math.min(s,1-s)),o=Gi(i*4+n*.17,e*.4)*.6+ca(i*4,e*.5)*.4;return{c:Hi(ii(9067060),ii(5912608),Vi(.25,.75,o)).map(a=>a*(.4+.6*r)),h:r*.7+o*.2,r:.62}}],asphalt:[5,2,(i,e)=>{let t=Xs(i,e),n=Gi(i,e),s=Hi(ii(6776938),ii(5329750),t).map(o=>o*(.72+n*.5)),r=Math.abs(ca(i,e)-.5)<.006?.65:1;return{c:s.map(o=>o*r),h:n*.5+(r<1?0:.3),r:.94}}],concrete:[4,1.8,(i,e)=>{let t=Xs(i,e),n=Gi(i,e);return{c:Hi(ii(11051928),ii(8946554),t).map(s=>s*(.88+n*.24)),h:n*.3,r:.9}}],sandstone:[2,2.5,Jl(4,2,.5,.012,12891286,11048826,.2)],watery:[6,.6,(i,e)=>({c:[70,104,100].map(t=>t*(.85+Xs(i,e)*.3)),h:ca(i,e)*.8,r:.08})],leaf:[2.6,3.2,mT()],crate:[0,4,Rx(11106623,8148008)],crate2:[0,4,Rx(7172944,5067320)]};function mT(){let i=Ql(77),e=13,t=[],n=[6966326,5521455,8019008,9137480,4864044,6964274,9598544,6114362];for(let s=0;s<e*e*3;s++)t.push([i(),i(),i()*6.283,.7+i()*.55,ii(n[Math.floor(i()*n.length)]),.75+i()*.5]);return(s,r)=>{let o=Math.floor(s*e),a=Math.floor(r*e),l=[38,29,22],c=0;for(let h=0;h<3;h++)for(let u=-1;u<2;u++)for(let f=-1;f<2;f++){let d=t[h*e*e+(a+u+e)%e*e+(o+f+e)%e],p=s*e-o-f-d[0],y=r*e-a-u-d[1],g=Math.sin(d[2]),x=Math.cos(d[2]),S=(p*x+y*g)/d[3],E=(y*x-p*g)/d[3],_=.34*Math.sqrt(Math.max(0,1-(S/.78)**2))*(1-S*.35);if(Math.abs(S)>.78||Math.abs(E)>_)continue;let b=Math.abs(E)/(_+.01),v=Math.abs(E)<.018?1.35:Math.abs(((S*9+Math.abs(E)*7)%1+1)%1-.5)<.07?1.12:1;l=d[4].map(m=>m*d[5]*v*(.8+.35*Gi(s,r))*(1.05-b*.3)),c=.3+h*.25+(1-b)*.12}return{c:l,h:c,r:.92}}}function Rx(i,e){return(t,n)=>{let s=Math.min(t,1-t,n,1-n),r=s<.11,o=6,a=Math.abs(t-n)<.075&&!r,l=r?(t<.11||t>.89?n:t)*1:n*o,c=Math.floor(l),h=l-c,u=r||a?1:Vi(.02,.07,Math.min(h,1-h)),f=r&&(t<.11||t>.89)?[t*5,n*.4]:[t*.4,n*5],d=Gi(f[0]+c*.13,f[1])*.6+ca(f[0],f[1])*.4,p=Hi(ii(i),ii(e),Vi(.25,.75,d)).map(g=>g*(.86+Xs(t,n)*.3)*(.35+.65*u)),y=(r?1:a?.9:.55)*u+d*.12;r&&(p=p.map(g=>g*1.1)),!r&&s<.125&&(p=p.map(g=>g*.5));for(let[g,x]of[[.055,.055],[.945,.055],[.055,.945],[.945,.945]])Math.hypot(t-g,n-x)<.014&&(p=[70,66,60],y=1.2);return{c:p,h:y,r:.82}}}var fp={};function Cx(i,e){if(fp[i])return fp[i];let[,t,n]=vr[i],s=dT(n,t*qt/512,e);return fp[i]=new Ht({...s,vertexColors:!0,envMapIntensity:i=="watery"?1.6:.8})}var Xu=class{constructor(e){this.b=e.map(t=>t.slice(0,6))}ray(e,t,n,s,r,o,a,l){let c=a,h=null,u=0,f=1/(s||1e-9),d=1/(r||1e-9),p=1/(o||1e-9);for(let y of this.b){let g=(y[0]-e)*f,x=(y[3]-e)*f;if(g>x){let b=g;g=x,x=b}let S=g,E=x,_=0;if(g=(y[1]-t)*d,x=(y[4]-t)*d,g>x){let b=g;g=x,x=b}if(g>S&&(S=g,_=1),x<E&&(E=x),!(S>E)){if(g=(y[2]-n)*p,x=(y[5]-n)*p,g>x){let b=g;g=x,x=b}g>S&&(S=g,_=2),x<E&&(E=x),!(S>E||E<0||S<0||S>=c)&&(c=S,h=y,u=_)}}return l&&(l.hit=!!h,l.n=[0,0,0],h&&(l.n[u]=-Math.sign([s,r,o][u]))),c}free(e,t,n,s,r){for(let o of this.b)if(e+s>o[0]&&e-s<o[3]&&n+s>o[2]&&n-s<o[5]&&t+r>o[1]&&t<o[4])return!1;return!0}},dp=class{constructor(){this.m={}}add(e,t,n,s){let r=t.index?t.toNonIndexed():t.clone();n&&r.applyMatrix4(n);let o=r.attributes.position.count;if(s!==void 0||!r.attributes.color){let a=new ue(s??16777215),l=new Float32Array(o*3);for(let c=0;c<o;c++)a.toArray(l,c*3);r.setAttribute("color",new Bt(l,3))}r.attributes.uv||r.setAttribute("uv",new Bt(new Float32Array(o*2),2)),(this.m[e]??=[]).push(r)}},Ix=(()=>{let i=[],e=Ql(5);for(let t=0;t<18;t++){let n=(t+.5)/18,s=t*2.399963,r=Math.sqrt(n);i.push([r*Math.cos(s),r*Math.sin(s),Math.sqrt(1-n)])}return i})();async function Nx(i,e,t,n){qt=t.tex;let s=new Xu(i.boxes),r=new Mt,o=i.th,a=new dp;e.add(r);let[l,c]=i.size,h=i.boxes.filter(v=>v[6]!="none"),u=Ql(42),f=0,d={};for(let v of i.boxes){if(f++,v[6]=="none")continue;let m=v[6],M=new ue(v[7]??"#ffffff"),w=v[4]<.2,T=vr[m][0],C=T>0,L=d[m]??={p:[],n:[],u:[],c:[],i:[]},P=.9+u()*.16,U=u()*7,k=h.filter(F=>F!=v&&F[4]-F[1]>.21&&F[0]<v[3]+3&&F[3]>v[0]-3&&F[2]<v[5]+3&&F[5]>v[2]-3&&F[1]<v[4]+3),H=new Xu(k);for(let[F,$]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){if(F==1&&$<0&&v[1]<=0)continue;let X=$>0?v[F+3]:v[F];if(F==0&&Math.abs(X)>=l-.01&&v[4]>0&&Math.sign(X)==$||F==2&&Math.abs(X)>=c-.01&&v[4]>0&&Math.sign(X)==$)continue;let j=F==0?2:0,ce=F==1?2:1,Ae=v[j+3]-v[j],je=v[ce+3]-v[ce],K=v[4]<=0?1:F==1&&$>0&&X>5.2?6:v[1]>5?2:.8,fe=Math.max(1,Math.round(Ae/K)),Re=Math.max(1,Math.round(je/K)),Ge=L.p.length/3,ye=[0,0,0];ye[F]=$;for(let xt=0;xt<=Re;xt++)for(let De=0;De<=fe;De++){let He=[0,0,0];He[F]=X,He[j]=v[j]+Ae*De/fe,He[ce]=v[ce]+je*xt/Re,L.p.push(...He),L.n.push(...ye);let st=j==0?He[0]:He[2];(F==0&&$>0||F==2&&$<0)&&(st=-st);let ee=ce==1?He[1]:-He[2];C?L.u.push(st/T+(v[4]<=0?0:U),ee/T):L.u.push(De/fe,xt/Re);let oe=[...He];oe[F]+=$*.03,oe[j]+=De==0?.04:De==fe?-.04:0,oe[ce]+=xt==0?.04:xt==Re?-.04:0;let ae=0;for(let le of Ix){let qe=[0,0,0];qe[F]=le[2]*$,qe[j]=le[0],qe[ce]=le[1];let rt=H.ray(oe[0],oe[1],oe[2],qe[0],qe[1],qe[2],3.2)/3.2;qe[1]<0&&oe[1]>0&&(rt=Math.min(rt,Math.min(1,oe[1]/-qe[1]/3.2+.35))),ae+=rt}let ve=ae/Ix.length;H.free(oe[0],oe[1],oe[2],.001,.001)||(ve=.25),ve=.28+.72*Math.pow(ve,1.15),F!=1&&C&&(ve*=.84+.16*Math.min(1,He[1]/1.2)),ve*=C&&!w&&v[7]===void 0?P:1,L.c.push(ve*M.r,ve*M.g,ve*M.b)}let Ve=F==0||F==1?$>0:$<0;for(let xt=0;xt<Re;xt++)for(let De=0;De<fe;De++){let He=Ge+xt*(fe+1)+De,st=He+1,ee=He+fe+1,oe=ee+1,ve=L.c[He*3]+L.c[oe*3]>L.c[st*3]+L.c[ee*3]?[He,st,oe,He,oe,ee]:[He,st,ee,st,oe,ee];if(Ve)for(let le=0;le<6;le+=3)L.i.push(ve[le],ve[le+2],ve[le+1]);else L.i.push(...ve)}}f%25==0&&(n?.(f/i.boxes.length*.5),await new Promise(F=>setTimeout(F)))}let p=0,y=Object.keys(d);for(let v of y){let m=d[v],M=new bt;M.setAttribute("position",new Xe(m.p,3)),M.setAttribute("normal",new Xe(m.n,3)),M.setAttribute("uv",new Xe(m.u,2)),M.setAttribute("color",new Xe(m.c,3)),M.setIndex(m.i);let w=new Qe(M,Cx(v,t.aniso));w.castShadow=!["pave","pave2","asphalt","grass","watery","terrazzo","leaf"].includes(v)||v=="terrazzo",w.receiveShadow=!0,r.add(w),n?.(.5+ ++p/y.length*.5),await new Promise(T=>setTimeout(T))}vT(i,a,r,t);let g={vertexColors:!0},x=v=>new Ht({...g,...v}),S={paint:x({roughness:.85}),wood:x({roughness:.6}),metal:x({roughness:.42,metalness:.55}),car:x({roughness:.22,metalness:.25,envMapIntensity:1.3}),steelg:x({roughness:.55,metalness:.35}),slate:x({roughness:.5,metalness:.2,flatShading:!0}),petal:x({roughness:.22,metalness:.25,side:2,flatShading:!0,envMapIntensity:1.2}),glass:x({roughness:.08,metalness:.55,envMapIntensity:1.5}),dark2:x({roughness:.3}),bush:x({roughness:.95,flatShading:!0}),leaf2:x({roughness:.8,side:2}),cloth:x({roughness:.9,side:2}),water:x({roughness:.05,metalness:.2,transparent:!0,opacity:.82}),spray:new Vt({...g,transparent:!0,opacity:.35,depthWrite:!1}),glow2:new Vt(g),glow:new Vt({...g,toneMapped:!1}),lant:x({roughness:.6,side:2}),far:new Kr(g),leaves:new Ht({...g,map:gT(),alphaTest:.45,side:2,roughness:.8}),text:null};S.lant.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*1.5;")};for(let v in a.m){let m=S[v]||Cx(v,t.aniso),M=new Qe(Kl(a.m[v]),m);M.castShadow=!["glow","far","water","spray","glow2","lant","asphalt"].includes(v),M.receiveShadow=!["far","lant"].includes(v),r.add(M),await new Promise(w=>setTimeout(w))}let E=MT(o);r.add(E.mesh),e.fog=new Za(o.fog,50,330);let _=new vi(o.sun,o.si);if(_.dir=E.dir,r.add(_,_.target),r.add(new Bs(o.hs,o.hg,o.hi)),t.shadow){_.castShadow=!0,_.shadow.mapSize.set(t.shadow,t.shadow);let v=_.shadow.camera,m=36;v.left=-m,v.right=m,v.top=m,v.bottom=-m,v.near=1,v.far=190,_.shadow.bias=-4e-4,_.shadow.normalBias=.04}let b=i.decor.filter(v=>v.t=="lampbig").slice(0,6).map(v=>{let m=new ti(16768168,26,17,1.6);return m.position.set(v.x,v.y-.4,v.z),r.add(m),m});return{root:r,solid:s,sun:_,sky:E,lamps:b,dispose(){e.remove(r),r.traverse(v=>{v.geometry?.dispose()})}}}function gT(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");for(let n=0;n<230;n++){let s=Math.random()*6.3,r=Math.sqrt(Math.random())*98,o=128+Math.cos(s)*r,a=128+Math.sin(s)*r,l=120+Math.random()*135;e.save(),e.translate(o,a),e.rotate(Math.random()*6.3),e.fillStyle=`rgb(${l},${l},${l*.93|0})`,e.beginPath(),e.ellipse(0,0,17,6.5,0,0,7),e.fill(),e.restore()}let t=new Cn(i);return t.colorSpace="srgb",t}function ha(i,e){let t=new Ns(i.map(s=>new ne(...s))),n=new pr(t,{depth:e,bevelEnabled:!1});return n.translate(0,0,-e/2),n}function xT(i,e,t,n=0,s=0){let r=[],o=[],c=Math.max(0,t-i)/2+0,h=p=>n?Math.pow(p,1+n*.7):p,u=(p,y,g)=>{let x=p*(1-s),S=i/2*(1-x),E=t/2+(c-t/2)*x,_=n*.55*Math.pow(Math.abs(y),5)*(1-p)**2,b=e*h(p)+_;return g==0?[S,b,y*E]:g==1?[-S,b,-y*E]:g==2?[-y*S,b,E]:[y*S,b,-E]};for(let p=0;p<4;p++)for(let y=0;y<6;y++)for(let g=0;g<8;g++){let x=y/6,S=(y+1)/6,E=g/8*2-1,_=(g+1)/8*2-1,b=u(x,E,p),v=u(x,_,p),m=u(S,_,p),M=u(S,E,p),w=T=>[(p<2?T[2]:T[0])/2,Math.hypot(p<2?i/2-Math.abs(T[0]):t/2-Math.abs(T[2]),T[1])/2];for(let T of[b,m,v,b,M,m])r.push(...T),o.push(...w(T))}let f=.12;for(let[p,y]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){let g=[p[0]*i/2,n*.55,p[1]*t/2],x=[y[0]*i/2,n*.55,y[1]*t/2],S=[(g[0]+x[0])/2,0,(g[2]+x[2])/2],E=[0,.05,0];for(let _ of[g,S,E,S,x,E])r.push(..._),o.push(.03,.03)}let d=new bt;return d.setAttribute("position",new Xe(r,3)),d.setAttribute("uv",new Xe(o,2)),d.computeVertexNormals(),d}function pp(i,e,t,n=0){let s=[],r=[],a=c=>e*(n?Math.pow(c,1.35):c);for(let c of[1,-1])for(let h=0;h<5;h++){let u=h/5,f=(h+1)/5,d=c*i/2*(1-u),p=c*i/2*(1-f),y=[d,a(u),-c*t/2],g=[d,a(u),c*t/2],x=[p,a(f),c*t/2],S=[p,a(f),-c*t/2];for(let E of[y,x,g,y,S,x])s.push(...E),r.push(E[2]/2,Math.hypot(i/2-Math.abs(E[0]),E[1])/2)}for(let c of[1,-1])for(let h of[[-i/2*c,0,t/2*c],[i/2*c,0,t/2*c],[0,e,t/2*c]])s.push(...h),r.push(.03,.03);for(let c of[[-i/2,0,-t/2],[i/2,0,-t/2],[i/2,0,t/2],[-i/2,0,-t/2],[i/2,0,t/2],[-i/2,0,t/2]])s.push(...c),r.push(.03,.03);let l=new bt;return l.setAttribute("position",new Xe(s,3)),l.setAttribute("uv",new Xe(r,2)),l.computeVertexNormals(),l}function _T(i,e){let t=i/2,n=[[-t,0],[t,0]];for(let s=0;s<=10;s++){let r=s/10*Math.PI;n.push([Math.cos(r)*t,e-t+Math.sin(r)*t])}return n}function Px(i,e,t){let n=[],r=i/2;for(let o=0;o<=12;o++){let a=o/12*Math.PI;n.push([Math.cos(a)*(r+e),Math.sin(a)*(r+e)])}for(let o=12;o>=0;o--){let a=o/12*Math.PI;n.push([Math.cos(a)*r,Math.sin(a)*r])}return ha(n,t)}function yT(i,e,t,n,s,r){let o=[],a=[],h=(f,d,p)=>{let y=i*(1-p)**2+2*e*p*(1-p)+t*p*p,g=Math.PI/s*2*r*Math.max(y,i*.8)*Math.pow(Math.sin(Math.PI*Math.min(1,.28+p*.72)),.7),x=y-.12*y*d*d*.3,S=f/s*2*Math.PI+d*g/Math.max(y,.6);return[Math.cos(S)*x,n*p,Math.sin(S)*x]};for(let f=0;f<s;f++)for(let d=0;d<10;d++)for(let p=0;p<6;p++){let y=h(f,p/6*2-1,d/10),g=h(f,(p+1)/6*2-1,d/10),x=h(f,(p+1)/6*2-1,(d+1)/10),S=h(f,p/6*2-1,(d+1)/10);for(let E of[y,x,g,y,S,x])o.push(...E)}let u=new bt;return u.setAttribute("position",new Xe(o,3)),u.computeVertexNormals(),u}var Lx={petals:i=>yT(...i),dome:i=>{let e=new Fn(i[0],20,8,0,6.2832,0,Math.PI/2);return e.scale(1,i[1]/i[0],1),e},box:i=>new vt(i[0],i[1],i[2]),cyl:i=>new $e(i[1],i[0],i[2],i[3]||12),ball:i=>{let e=new Fn(i[0],12,9);return e.scale(1,i[1]||1,1),e},gable:(i,e)=>pp(i[0],i[1],i[2],e.sw),gwall:i=>ha([[-i[0]/2,0],[i[0]/2,0],[0,i[1]]],i[2]),hip:(i,e)=>xT(i[0],i[1],i[2],e.sw,e.top),shed:i=>ha([[-i[2]/2,i[1]/2],[i[2]/2,-i[1]/2],[i[2]/2,-i[1]/2+.07],[-i[2]/2,i[1]/2+.07]],i[0]).rotateY(-Math.PI/2),ramp:(i,e)=>{let t=e.sx||1,n=[[0,0],[i[0]*t,0],[0,i[1]]];return ha(t>0?n:n.reverse(),i[2])},arch:i=>ha(_T(i[0],i[1]),i[2]),archtop:i=>Px(i[0],i[1],i[2]),ribs:i=>Px(i[0]-i[1]*2,i[1],i[2]),star:i=>{let e=[];for(let t=0;t<10;t++){let n=t%2?i[0]*.4:i[0],s=Math.PI/2+t*Math.PI/5;e.push([Math.cos(s)*n,Math.sin(s)*n])}return ha(e,.06)}};function vT(i,e,t,n){let s=new Ue,r=new it,o=new Rn,a=new N(1,1,1),l=Ql(9),c=i.th,h=(_,b,v,m=0,M=0,w=0)=>s.compose(new N(_,b,v),r.setFromEuler(o.set(M,m,w,"YXZ")),a),u=(_,b,v,m,M,w,T,C=0,L=0,P=0)=>{let U=h(v.x,v.y||0,v.z,v.ry||0).clone();e.add(_,b,U.multiply(h(m,M,w,C,L,P)),T)},f=[],d=[],p=new Map,y=_=>{let b=_.m+_.bg+_.fg;p.has(b)||(p.set(b,f.length),f.push(_)),_.i=p.get(b)};for(let _ of i.decor)switch(_.t){case"p":{if(_.g=="rose"){let m=_.s[0];u("glass",new $e(m,m,.1,32).rotateX(Math.PI/2),_,0,0,0,"#2f4a6a"),u("paint",new hi(m,.22,8,32),_,0,0,.05,"#d9c7a6"),u("paint",new hi(m*.35,.1,8,20),_,0,0,.08,"#d9c7a6");for(let M=0;M<12;M++){let w=M/12*6.283;u("paint",new vt(m*.62,.1,.12),_,Math.cos(w)*m*.67,Math.sin(w)*m*.67,.06,"#d9c7a6",0,0,w),u("glow2",new $e(m*.1,m*.1,.04,10).rotateX(Math.PI/2),_,Math.cos(w+.26)*m*.8,Math.sin(w+.26)*m*.8,.07,["#8a3a3a","#3a6a9a","#a88a3a"][M%3])}break}if(_.g=="clock"){let m=_.s[0];u("paint",new $e(m,m,.1,32).rotateX(Math.PI/2),_,0,0,0,_.c),u("metal",new hi(m,m*.07,8,32),_,0,0,.05,"#4a3a2a");for(let M=0;M<12;M++){let w=M/12*6.283;u("dark2",new vt(m*.06,m*.18,.04),_,Math.sin(w)*m*.8,Math.cos(w)*m*.8,.06,"#1a1a1a",0,0,-w)}u("dark2",new vt(m*.09,m*.55,.04),_,-m*.19,m*.17,.07,"#111",0,0,.85),u("dark2",new vt(m*.06,m*.75,.04),_,m*.28,m*.2,.08,"#111",0,0,-.95);break}if(_.g=="frame"){let[m,M,w,T]=_.s;for(let C of[-1,1])u("paint",new vt(w,M+w,T),_,C*(m/2+w/2),(M+w)/2,0,_.c);u("paint",new vt(m,w,T),_,0,M+w/2,0,_.c);break}let b=Lx[_.g](_.s,_);if(_.r2&&b.rotateY(_.r2),(_.k=="brickred"||_.k=="asphalt")&&_.g=="box"){let m=b.attributes.uv,M=vr[_.k][0],w=[[_.s[2],_.s[1]],[_.s[2],_.s[1]],[_.s[0],_.s[2]],[_.s[0],_.s[2]],[_.s[0],_.s[1]],[_.s[0],_.s[1]]];for(let T=0;T<24;T++){let C=w[T>>2];m.setXY(T,m.getX(T)*C[0]/M,m.getY(T)*C[1]/M)}}else if(vr[_.k]?.[0]&&_.g=="cyl"){let m=b.attributes.uv,M=b.attributes.position,w=b.attributes.normal,T=vr[_.k][0];for(let C=0;C<m.count;C++)Math.abs(w.getY(C))>.9?m.setXY(C,M.getX(C)/T,M.getZ(C)/T):m.setXY(C,m.getX(C)*Math.round(6.283*_.s[0]/T+.5),M.getY(C)/T)}else if(vr[_.k]?.[0]&&_.g=="ramp"){let m=b.attributes.uv;for(let M=0;M<m.count;M++)m.setXY(M,m.getX(M)/vr[_.k][0],m.getY(M)/vr[_.k][0])}else if(_.k=="brickred"){let m=b.attributes.uv;for(let M=0;M<m.count;M++)m.setXY(M,m.getX(M)/2.4,m.getY(M)/2.4)}let v=new ue(_.c);_.k=="tile"&&v.multiplyScalar(1.5),e.add(_.k,b,h(_.x,_.y,_.z,_.ry,_.rx||0),v);break}case"text":y(_);break;case"tree":{let b=_.h,v=_.r;u("wood",new $e(.17,.32,b*.62,9),_,0,b*.31,0,"#7a6a56");for(let m=0;m<5;m++){let M=m*1.26+l();u("wood",new $e(.05,.12,b*.32,6).translate(0,b*.16,0),_,0,b*.5,0,"#75654f",M,.75)}for(let m=0;m<46;m++){let M=l()*6.3,w=l()*2-1,T=Math.cbrt(.25+l()*.75),C=Math.sqrt(1-w*w),L=Math.cos(M)*C*T*v,P=w*T*v*.72,U=Math.sin(M)*C*T*v,k=1.9+l()*1.1,H=.5+.5*(P/(v*.72)*.5+.5)+l()*.12,F=new Tn(k,k),$=F.attributes.normal;F.applyMatrix4(h(L,P+b*.5+v*.72,U,l()*6.3,l()*2-1,l()*6).clone());let X=new N(L,P+v*.6,U).normalize();for(let j=0;j<4;j++)$.setXYZ(j,X.x,X.y,X.z);u("leaves",F,_,0,0,0,new ue((_.pink?["#f08cb6","#f7a9c8","#e57aa8"]:["#6f9a35","#5c8a2c","#7fa23f"])[m%3]).multiplyScalar(H))}break}case"pine":{let b=_.h;u("wood",new $e(.1,.3,b,8),_,0,b/2,0,"#6e5442");for(let v=0;v<60;v++){let m=v/60,M=b*(.36+m*.66),w=b*.21*Math.pow(1-m,.75)+.25,T=v*2.4+l()*.5,C=.35+l()*.5,L=1.1+w*.75,P=Math.cos(T)*w*C,U=Math.sin(T)*w*C,k=new Tn(L,L*.8),H=k.attributes.normal;k.applyMatrix4(h(P,M,U,T,-1+l()*1.3,l()).clone());let F=new N(P,.7,U).normalize();for(let $=0;$<4;$++)H.setXYZ($,F.x,F.y,F.z);u("leaves",k,_,0,0,0,new ue(["#3f6e3c","#345f36","#4c7c42"][v%3]).multiplyScalar(.6+m*.4+l()*.12))}break}case"swan":{let b="#f6f4ee",v=new Fn(1,18,12);v.scale(.82,.5,1.3),u("car",v,_,0,.42,0,b),u("dark2",new vt(1.1,.1,1.3),_,0,.86,.2,"#2a4a6a");for(let M of[-1,1]){let w=new Fn(1,12,8);w.scale(.14,.38,.85),u("car",w,_,M*.78,.78,.3,"#fffdf6",0,.25)}let m=new $r([[0,.6,-1],[0,1.1,-1.35],[0,1.6,-1.2],[0,1.95,-1.15],[0,2.02,-1.4]].map(M=>new N(...M)));u("car",new $o(m,16,.13,10),_,0,0,0,b),u("car",new Fn(.2,12,10),_,0,2,-1.42,b),u("car",new Yr(.09,.32,10).rotateX(-Math.PI/2),_,0,1.95,-1.7,"#e8861c");for(let M of[-.62,.62])for(let w of[-.3,.8])u("metal",new $e(.025,.025,1.1,6),_,M,1.35,w,"#c4c9cb");u("cloth",new vt(1.5,.06,1.6),_,0,1.92,.25,["#e23a5a","#2f7fb8","#f0b020"][Math.floor(l()*3)]);break}case"car":{let b=_.c,v=(w,T,C,L,P,U,k,H,F,$=.09)=>u(w,new fi(T,C,L,1,Math.min($,T/2.2,C/2.2,L/2.2)),_,P,U,k,H,0,F||0),m=(w,T,C)=>{let L=new Ns(w.map(U=>new ne(...U))),P=new pr(L,{depth:T-C*2,bevelSize:C*.8,bevelThickness:C,bevelSegments:3,curveSegments:4});return P.translate(0,0,-(T-C*2)/2),P.rotateY(-Math.PI/2),P},M=(w,T)=>{let C=[];for(let L=0;L<=8;L++){let P=Math.PI*L/8;C.push([w+Math.cos(P)*T,.3+Math.sin(P)*T])}return C};u("car",m([[-2.02,.3],[-2.06,.56],[-1.96,.74],[-1.7,.8],[-.98,.88],[1.5,.9],[1.94,.86],[2.04,.7],[2.04,.3],...M(1.3,.4),...M(-1.32,.4)],1.76,.09),_,0,0,0,b),u("glass",m([[-1.02,.86],[-.42,1.36],[.82,1.38],[1.56,.88]],1.5,.12),_,0,0,0,"#141c21"),u("car",m([[-.52,1.33],[-.36,1.42],[.72,1.44],[.96,1.34]],1.36,.05),_,0,0,0,b);for(let w of[-1,1])v("car",.05,.5,.1,w*.755,1.12,.28,b,0,.01),v("car",.05,.56,.1,w*.73,1.12,1.02,b,-.6,.01),v("car",.05,.62,.07,w*.735,1.11,-.74,b,.88,.01),v("car",.17,.12,.1,w*.95,.98,-.62,b),v("dark2",.012,.5,.012,w*.886,.62,-.72,"#0c0d0e"),v("dark2",.012,.5,.012,w*.886,.62,.3,"#0c0d0e"),v("metal",.02,.03,.14,w*.89,.78,.12,"#c4c8ca"),v("dark2",.03,.1,1.9,w*.87,.32,0,"#17191b");for(let w of[-1.32,1.3])for(let T of[-1,1]){u("dark2",new hi(.245,.085,6,16).rotateY(Math.PI/2),_,T*.78,.33,w,"#131416"),u("dark2",new $e(.24,.24,.1,18).rotateZ(Math.PI/2),_,T*.76,.33,w,"#1b1d1f");for(let C=0;C<5;C++)u("metal",new vt(.03,.22,.06).translate(0,.11,0),_,T*.82,.33,w,"#b7bdc1",0,C*1.2566);u("metal",new $e(.05,.05,.05,10).rotateZ(Math.PI/2),_,T*.825,.33,w,"#d0d4d6")}for(let w of[-.64,.64])v("glow2",.36,.14,.06,w,.67,-2.09,"#f4f1e0",0,.04),v("glow2",.34,.13,.06,w,.73,2.1,"#a01c18",0,.04);v("dark2",.84,.16,.05,0,.64,-2.12,"#0f1112",0,.03),v("dark2",1.3,.1,.05,0,.42,-2.12,"#0f1112",0,.03),v("paint",.46,.12,.03,0,.56,2.13,"#efefe8",0,.01),v("paint",.46,.12,.03,0,.47,-2.15,"#efefe8",0,.01);break}case"bike":{let b=_.c;for(let m of[-.62,.6])u("dark2",new hi(.25,.055,6,14).rotateY(Math.PI/2),_,0,.3,m,"#17181a"),u("metal",new $e(.07,.07,.1,8).rotateZ(Math.PI/2),_,0,.3,m,"#b8bcc0");let v=(m,M,w,T,C,L,P,U,k)=>u(m,new fi(M,w,T,1,.035),_,C,L,P,U,0,k||0);v("car",.2,.16,.62,0,.62,.42,b,-.12),v("dark2",.24,.1,.66,0,.77,.3,"#1c1d1f",-.05),v("metal",.16,.24,.36,0,.38,.08,"#7a7f83"),v("car",.3,.5,.1,0,.62,-.4,b,-.3),v("car",.2,.18,.2,0,.94,-.5,b),v("metal",.06,.5,.06,0,.5,-.6,"#a8adb0",-.25),v("metal",.6,.03,.03,0,1,-.44,"#2a2c2e"),v("glow2",.12,.09,.04,0,.94,-.61,"#f4f1e0"),v("glow2",.14,.06,.04,0,.66,.76,"#a01c18");for(let m of[-.27,.27])v("dark2",.1,.07,.02,m,1.14,-.42,"#1c1d1f");break}case"bus":{let b=_.c,v=2.45,m=5,M=(w,T,C,L,P,U,k,H,F=.06)=>u(w,new fi(T,C,L,1,Math.min(F,T/2.2,C/2.2,L/2.2)),_,P,U,k,H);M("car",v,.95,m*2,0,.82,0,b,.12),M("car",v,.5,m*2,0,2.82,0,b,.16),M("glass",v-.06,1.25,m*2-.1,0,1.92,0,"#1a242a",.1),M("paint",v+.02,.16,m*2-.3,0,1.12,0,"#f3f1e8",.02),M("dark2",v-.1,.3,m*2-.3,0,.36,0,"#191b1d");for(let w of[-1,1]){for(let T=0;T<7;T++)M("car",.05,1.3,.1,w*(v/2-.02),1.92,-m+.55+T*1.48,b,.01);M("metal",.16,.34,.1,w*(v/2+.17),2.2,-m+.1,"#23262a",.03);for(let T of[-3.1,2.9]){u("dark2",new $e(.5,.5,.3,20).rotateZ(Math.PI/2),_,w*(v/2-.14),.5,T,"#141517"),u("metal",new $e(.27,.27,.33,14).rotateZ(Math.PI/2),_,w*(v/2-.14),.5,T,"#9aa1a6");for(let C=0;C<6;C++)u("dark2",new $e(.035,.035,.35,6).rotateZ(Math.PI/2),_,w*(v/2-.14),.5+Math.sin(C*1.047)*.17,T+Math.cos(C*1.047)*.17,"#3a3d40")}M("glow2",.42,.2,.05,w*.85,.78,-m-.01,"#f7f3df",.02),M("glow2",.22,.36,.05,w*1,.95,m+.01,"#a01c18",.02)}for(let w of[-1.6,3.9])M("dark2",.04,2.05,1.05,v/2+.005,1.45,w,"#20262a",.01),M("glass",.05,1.6,.44,v/2+.012,1.6,w-.25,"#2c3c44",.01),M("glass",.05,1.6,.44,v/2+.012,1.6,w+.25,"#2c3c44",.01);if(M("dark2",1.7,.26,.06,0,2.86,-m-.01,"#101214",.02),M("metal",1.5,.2,2.2,0,3.12,1.4,"#d8dcdd",.05),M("metal",2.3,.22,.12,0,.42,-m-.02,"#2b2e31",.04),M("paint",.5,.13,.03,0,.56,m+.02,"#e8c33a",.01),_.n){let w=(T,C,L,P,U)=>{let k=Math.sin(_.ry),H=Math.cos(_.ry);d.push({t:"text",m:_.n,x:_.x+T*H+L*k,y:_.y+C,z:_.z-T*k+L*H,h:P,ry:_.ry+U,bg:"#101214",fg:"#ffb52e"})};w(0,2.86,-m-.03,.24,Math.PI),w(-v/2-.02,2.84,-2.4,.3,-Math.PI/2),w(v/2+.02,2.84,1.4,.3,Math.PI/2)}break}case"truck":{let b=_.c,v=(m,M,w,T,C,L,P,U,k=.05)=>u(m,new fi(M,w,T,1,Math.min(k,M/2.2,w/2.2,T/2.2)),_,C,L,P,U);v("paint",2.2,2.15,4.6,0,1.85,1,"#dfe0dc",.04);for(let m=0;m<9;m++)for(let M of[-1,1])v("metal",.04,2,.07,M*1.11,1.85,-1.1+m*.52,"#b9bdbe",.01);v("dark2",1,.24,6.2,0,.66,.2,"#1b1d1f"),v("car",2,1.15,1.7,0,1.12,-2.35,b,.14),v("car",1.92,.85,1.45,0,2,-2.2,b,.18),v("glass",1.7,.66,.1,0,1.98,-2.93,"#1a242a",.03);for(let m of[-1,1]){v("glass",.05,.56,.8,m*.955,1.98,-2.3,"#1a242a",.02),v("glow2",.32,.18,.05,m*.72,.98,-3.2,"#f7f3df",.02),v("glow2",.2,.12,.05,m*.85,.72,3.31,"#a01c18",.02),v("metal",.1,.3,.08,m*1.14,1.9,-3,"#23262a",.02);for(let M of[-2.3,2.1])u("dark2",new $e(.43,.43,.32,18).rotateZ(Math.PI/2),_,m*.9,.43,M,"#141517"),u("metal",new $e(.23,.23,.34,12).rotateZ(Math.PI/2),_,m*.9,.43,M,"#9aa1a6")}v("metal",2.1,.22,.12,0,.55,-3.2,"#2b2e31",.04);for(let m of[-.02,.02])v("dark2",.02,2,.02,m,1.85,3.31,"#555",.005);break}case"pump":{let b=(v,m,M,w,T,C,L,P)=>u(v,new fi(m,M,w,1,.03),_,T,C,L,P);b("car",1,1.05,.62,0,.55,0,"#f3f2ee"),b("car",1.04,.55,.66,0,1.38,0,_.c);for(let v of[-1,1])b("dark2",.62,.3,.02,0,1.38,v*.335,"#0f1c14"),b("glow2",.4,.07,.02,0,1.44,v*.345,"#7de08a"),b("glow2",.28,.06,.02,0,1.32,v*.345,"#7de08a"),b("dark2",.1,.3,.1,v*.54,.95,.1,"#17181a"),u("dark2",new hi(.26,.022,6,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2),_,v*.56,.85,-.12,"#17181a");break}case"flag":{u("metal",new $e(.018,.022,1.7,6),_,0,.85,0,"#d9dcdd");let b=new Tn(.95,.46,8,2),v=b.attributes.position;for(let m=0;m<v.count;m++){let M=v.getX(m)/.95+.5;v.setXYZ(m,M*.95,v.getY(m)*(1-M*.55),Math.sin(M*6+_.x)*.08*M)}b.computeVertexNormals(),u("cloth",b,_,.02,1.42,0,_.c);break}case"lamp":{u("metal",new $e(.06,.11,8,10),_,0,4,0,"#aeb6ba"),u("metal",new $e(.035,.05,2,8).rotateX(Math.PI/2-.25),_,0,8.15,-.95,"#aeb6ba"),u("metal",new fi(.26,.1,.7,2,.04),_,0,8.4,-2.05,"#8b9296"),u("glow2",new vt(.2,.02,.5),_,0,8.34,-2.08,"#fff6dc");break}case"mast":{u("metal",new $e(.11,.28,21,12),_,0,10.5,0,"#b4bbbf"),u("metal",new hi(1.1,.06,6,20).rotateX(Math.PI/2),_,0,20.6,0,"#8b9296");for(let b=0;b<10;b++){let v=b*.6283;u("metal",new vt(.5,.16,.42),_,Math.cos(v)*1.35,20.55,Math.sin(v)*1.35,"#6d757a",-v,0,-.3),u("glow2",new vt(.4,.02,.34),_,Math.cos(v)*1.35,20.46,Math.sin(v)*1.35,"#fff6dc",-v,0,-.3)}break}case"sig":{u("metal",new $e(.07,.1,5.4,10),_,0,2.7,0,"#f0b41c");let b=_.k?-1:1;u("metal",new $e(.05,.06,4.2,8).rotateZ(Math.PI/2),_,b*2.1,5.3,0,"#f0b41c");for(let v of[0,b*3.9]){let m=v?5.2:3;u("dark2",new fi(.34,.98,.26,2,.05),_,v,m,.16,"#15171a"),["#ff3a2a","#5a4a14","#16402a"].forEach((M,w)=>{u("glow2",new $e(.115,.115,.03,14).rotateX(Math.PI/2),_,v,m+.3-w*.3,.3,M),u("dark2",new $e(.14,.14,.14,12,1,!0,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),_,v,m+.3-w*.3,.36,"#15171a")})}break}case"vine":{for(let b=0;b<_.n;b++){let v=(l()-.5)*_.w,m=l()*_.h,M=(l()-.5)*_.d*(1-m/_.h*.45),w=.55+l()*.5,T=new Tn(w,w),C=T.attributes.normal;T.applyMatrix4(h(v,m+.2,M,l()*6.3,l()*1.6-.8,l()*6).clone());let L=new N(v*1.5,.5,M).normalize();for(let P=0;P<4;P++)C.setXYZ(P,L.x,L.y,L.z);u("leaves",T,_,0,0,0,new ue(_.pink&&b%5<2?["#c2458e","#d65a9f"][b%2]:["#5f8a34","#4f7a2c","#7a9a44"][b%3]).multiplyScalar(.55+.4*m/_.h+l()*.15))}break}case"litter":{let b=_.k?["#cfc9ba","#8f6a42","#b9b2a2","#6a4630","#e6e2d6"]:["#7d5638","#8f6a42","#6e3a2a","#a0522d","#9a7a4c","#5d7a34"];for(let v=0;v<_.n;v++){let m=new ol(.07+l()*.07,5);m.scale(1.6,.8,1),m.rotateX(-Math.PI/2),u("cloth",m,_,(l()-.5)*_.w,.01+l()*.03,(l()-.5)*_.d,b[Math.floor(l()*b.length)],l()*6.3,(l()-.5)*.7)}break}case"wire":{let b=new N(_.x,_.y,_.z),v=new N(_.x2,_.y2,_.z2),m=[];for(let M=0;M<=8;M++){let w=M/8,T=b.clone().lerp(v,w);T.y-=Math.sin(Math.PI*w)*_.sag,m.push(T)}e.add("dark2",new $o(new $r(m),12,.016,3),null,"#1b1c1e");break}case"cart":{let b=(v,m,M,w,T,C,L,P,U)=>u(v,new vt(m,M,w),_,T,C,L,P,0,U||0);b("paint",1.8,.75,.95,0,.67,0,_.c),b("metal",1.9,.05,1.05,0,1.07,0,"#c4c9cb"),b("glass",1.7,.42,.5,0,1.3,-.18,"#8fb0b4");for(let v of[-.85,.85])for(let m of[-.45,.45])b("metal",.04,1.2,.04,v,1.68,m,"#8b9296");for(let v=0;v<6;v++)b("cloth",.36,.04,1.4,-.9+v*.36,2.32,.05,v%2?"#f3ecd8":_.c,.12);for(let v of[-.6,.6])for(let m of[-.4,.4])u("dark2",new $e(.2,.2,.08,14).rotateZ(Math.PI/2),_,v,.2,m,"#1c1d1f");for(let v=0;v<5;v++)u("paint",new rl(.05,.16,3,8).rotateZ(1.57),_,-.55+v*.26,1.15,-.1,"#d9973f");break}case"goods":{let b=_.tall?26:34;if(_.tall)for(let v of[-1,1])for(let m=0;m<12;m++)u("cloth",new vt(.26,.6,.04),_,-_.w/2+.2+m%6*(_.w-.4)/5,.1+(m>5?.85:0),v*(_.d/2+.03),_.c[m%_.c.length]);else for(let v=0;v<b;v++){let m=(l()-.5)*(_.w-.3),M=(l()-.5)*(_.d-.3),w=_.c[Math.floor((m/_.w+.5)*2)*2+(M>0?1:0)]||_.c[0];u("paint",new Fn(.09+l()*.06,6,4),_,m,.07,M,w)}break}case"tank":{let b="#4a5a38",v=(M,w,T,C,L,P,U,k,H)=>u(M,new fi(w,T,C,1,.06),_,L,P,U,k,0,H||0);v("paint",2.1,.75,5.6,0,.85,0,b),v("paint",3.1,.12,5.8,0,1.12,0,"#55663f"),v("paint",2.6,.5,1.6,0,1,-2.2,b,.4);for(let M of[-1,1]){v("dark2",.5,.16,5.6,M*1.3,.08,0,"#26282a"),v("dark2",.5,.14,5.2,M*1.3,.95,0,"#26282a");for(let w of[-2.7,2.7])u("dark2",new $e(.42,.42,.5,14).rotateZ(Math.PI/2),_,M*1.3,.5,w,"#2b2d2f");for(let w=0;w<5;w++)u("metal",new $e(.42,.42,.44,16).rotateZ(Math.PI/2),_,M*1.3,.5,-1.85+w*.92,"#5a6648"),u("metal",new $e(.16,.16,.54,10).rotateZ(Math.PI/2),_,M*1.3,.5,-1.85+w*.92,"#39422d")}let m=new Fn(1.15,20,10,0,6.3,0,1.57);m.scale(1,.72,1.12),u("paint",m,_,0,1.4,-.25,b),u("paint",new $e(.09,.12,4,12).rotateX(Math.PI/2),_,0,1.8,-3.1,b),u("paint",new $e(.15,.15,.4,12).rotateX(Math.PI/2),_,0,1.8,-4.4,"#3e4c30"),u("paint",new $e(.3,.33,.22,14),_,.4,2.2,0,"#3e4c30"),u("glow2",Lx.star([.2]).rotateY(Math.PI/2),_,1.1,1.78,-.2,"#e2c33a");break}case"cloth":{let b=Math.hypot(_.x2-_.x,_.z2-_.z),v=Math.round(b/.5),m=M=>[_.x+(_.x2-_.x)*M,_.y+.5-Math.sin(Math.PI*M)*.7,_.z+(_.z2-_.z)*M];for(let M=0;M<v;M++){let w=m(M/v),T=m((M+1)/v);e.add("dark2",new vt(Math.hypot(T[0]-w[0],T[1]-w[1])+.02,.018,.018),h((w[0]+T[0])/2,(w[1]+T[1])/2,w[2],0,0,Math.atan2(T[1]-w[1],T[0]-w[0])),"#22201c")}break}case"lampbig":u("metal",new Yr(.42,.3,16,1,!0),_,0,0,0,"#51585c"),u("glow",new Fn(.15,10,8),_,0,-.1,0,new ue(3,2.4,1.5));break}if(d.forEach(y),f.length){let _=Math.ceil(f.length/2),b=document.createElement("canvas"),v=128;b.width=1024,b.height=_*v;let m=b.getContext("2d");f.forEach((T,C)=>{let L=C%2*512,P=(C>>1)*v;m.save(),m.beginPath(),m.rect(L,P,512,v),m.clip(),m.fillStyle=T.bg,m.fillRect(L,P,512,v),m.strokeStyle=T.fg,m.lineWidth=5,m.globalAlpha=.6,m.strokeRect(L+7,P+7,498,v-14),m.globalAlpha=1,m.fillStyle=T.fg,m.textAlign="center",m.textBaseline="middle";let U=80;do m.font=`800 ${U}px "Segoe UI",Arial,sans-serif`,U-=4;while(m.measureText(T.m).width>460);m.fillText(T.m,L+256,P+v/2+5),m.restore()});let M=new Cn(b);M.colorSpace="srgb",M.anisotropy=n.aniso;let w=[];for(let T of[...i.decor.filter(C=>C.t=="text"),...d]){let C=T.h*4*Math.min(1.35,Math.max(.8,T.m.length/9)),L=new vt(C,T.h,.06),P=L.attributes.uv;for(let U=0;U<24;U++){let k=U>=16&&U<20,H=k?P.getX(U):.02,F=k?P.getY(U):.02;P.setXY(U,(T.i%2+H)/2,1-((T.i>>1)+1-F)/_)}L.applyMatrix4(h(T.x,T.y,T.z,T.ry)),w.push(L)}t.add(new Qe(Kl(w),new Ht({map:M,roughness:.6})))}let[g,x]=i.size,S=Math.max(g,x)*1.5,E=(_,b,v,m,M,w=0)=>e.add("far",_,h(b,v,m,w),M);if(c.far=="pine"){for(let _=0;_<24;_++){let b=_/24*6.283,v=210+l()*60,m=new Fn(1,14,8);m.scale(70+l()*50,14+l()*26,45),E(m,Math.cos(b)*v,-6,Math.sin(b)*v,["#6d8f84","#7d9f96","#5f8474"][_%3],-b)}for(let _=0;_<260;_++){let b=l()*6.283,v=S-6+l()*80,m=11+l()*10;Math.sin(b)>.75&&v<S+10||E(new Yr(2+l()*1.6,m,7),Math.cos(b)*v,m*.55,Math.sin(b)*v,["#45684a","#3c5e42","#527553"][_%3])}for(let _=0;_<26;_++){let b=l()*6.283,v=S+20+l()*40,m=7+l()*4;E(new vt(m,7,m),Math.cos(b)*v,5,Math.sin(b)*v,"#e4dccb",b),E(pp(m+1,5,m+1),Math.cos(b)*v,8.4,Math.sin(b)*v,"#8a4c3c",b)}}else{let _=c.far=="city";for(let b=0;b<130;b++){let v=l()*6.283,m=S+6+l()*130,M=_?10+l()*l()*75:5+l()*7,w=_?8+l()*10:9+l()*9;if(E(new vt(w,M,w*(.7+l()*.5)),Math.cos(v)*m,M/2-1,Math.sin(v)*m,_?["#c3cbd2","#d6d2c8","#a9b8c4","#cfc4b2","#93a8b8"][b%5]:["#d9a648","#c98f3c","#b98a50"][b%3],v),!_){let T=pp(w+1,3.5,w);E(T,Math.cos(v)*m,M-1,Math.sin(v)*m,"#8c4a34",v)}}if(_){let b=(m,M,w)=>{let T=0;for(let[C,L]of w)E(new vt(C,L,C),m,T+L/2,M,T%2?"#8fa9bd":"#9fb6c6"),T+=L};for(let[m,M,w,T]of[[0,0,128,7],[6,0,112,6],[-6,0,108,6],[0,6,100,6],[0,-6,104,6],[6,6,84,6],[-6,-6,88,6],[6,-6,74,6],[-6,6,70,6]])E(new vt(T,w,T),130+m,w/2,-165+M,"#a8bccb");E(new $e(.3,1,26,6),130,140,-165,"#c0ccd4");let v=new $e(4,11,105,20);v.scale(1,1,.75),E(v,-150,52,90,"#7f9db4"),E(new $e(9,9,1.4,20),-141,78,90,"#d5dde2")}}E(new $e(420,420,.2,40),0,-1.2,0,c.far=="pine"?"#7a9464":"#a09a8e")}function MT(i){let e=new N(...i.dir).normalize(),t=new en({side:rn,depthWrite:!1,fog:!1,uniforms:{d:{value:e},z:{value:new ue(i.z)},h:{value:new ue(i.h)},t:{value:0}},vertexShader:"varying vec3 v;void main(){v=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;uniform vec3 d,z,h;uniform float t;float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
    float F(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*N(p);p=p*2.03+7.;a*=.5;}return s;}
    void main(){vec3 n=normalize(v);float y=max(n.y,0.);vec3 c=mix(h,z,pow(y,.48));float s=max(dot(n,d),0.);c+=vec3(1.,.75,.45)*(pow(s,8.)*.18+pow(s,90.)*.5)+vec3(14.,11.,7.)*smoothstep(.9994,.9998,s);
    vec2 p=n.xz/(y+.12)*1.3+t*.004;float k=smoothstep(.48,.85,F(p))*smoothstep(.0,.22,y);c=mix(c,vec3(1.05,.99,.92)*(.75+.35*F(p*1.7+3.)),k*.75);gl_FragColor=vec4(c*1.35,1.);}`}),n=new Qe(new Fn(1,32,20),t);return n.frustumCulled=!1,n.renderOrder=-10,{mesh:n,dir:e,m:t}}function jl(i){let e=new Map,t=new Map,n=i.clone();return Dx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Dx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Dx(i.children[n],e.children[n],t)}var qs=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Yu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Up(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(e);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ko(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===kx){try{o[dt.KHR_BINARY_GLTF]=new Fp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new yp;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Op(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new Bp;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new kp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function bT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_p=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ti(h),c.distance=u;break;case"spot":c=new vl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},yp=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,nn))}return Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Sp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,nn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Rp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,nn)),Promise.all(s)}},Ip=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Lp=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Np=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dp=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Yu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Up=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ti.TRIANGLES&&c.mode!==Ti.TRIANGLE_STRIP&&c.mode!==Ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let y=new Ue,g=new N,x=new it,S=new N(1,1,1),E=new Fi(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,b),l.SCALE&&S.fromBufferAttribute(l.SCALE,b),E.setMatrixAt(b,y.compose(g,x,S));let _=null;for(let b in l)if(b==="_COLOR_0"){let v=l[b];E.instanceColor=new li(v.array,v.itemSize,v.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(_===null){let m=E.geometry;_=new bt,_.name=m.name;for(let M in m.attributes)_.setAttribute(M,m.attributes[M]);for(let M in m.morphAttributes)_.morphAttributes[M]=m.morphAttributes[M];m.index!==null&&_.setIndex(m.index),_.morphTargetsRelative=m.morphTargetsRelative;for(let M of m.groups)_.addGroup(M.start,M.count,M.materialIndex);m.boundingBox!==null&&(_.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(_.boundingSphere=m.boundingSphere.clone()),_.drawRange.start=m.drawRange.start,_.drawRange.count=m.drawRange.count,_.userData=Object.assign({},m.userData),E.geometry=_}let v=l[b];_.setAttribute(b,new li(v.array,v.itemSize,v.normalized))}zt.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},kx="glTF",ec=12,Ux={JSON:1313821514,BIN:5130562},Fp=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ec,r=new DataView(e,ec),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ux.JSON){let c=new Uint8Array(e,ec+o,a);this.content=n.decode(c)}else if(l===Ux.BIN){let c=ec+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Op=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Hp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Hp[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ua[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(d)},a,c,Xn,f)})})}},Bp=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},kp=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},$u=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,y=p-c,g=-2*d+3*f,x=d-f,S=1-g,E=x-f+u;for(let _=0;_!==a;_++){let b=o[y+_+a],v=o[y+_+l]*h,m=o[p+_+a],M=o[p+_]*h;r[_]=S*b+E*v+g*m+x*M}return r}},ST=new it,zp=class extends $u{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ST.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fx={9728:kt,9729:xn,9984:ta,9985:Zh,9986:Ll,9987:as},Ox={33071:mi,33648:No,10497:_i},mp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TT={CUBICSPLINE:void 0,LINEAR:Vr,STEP:Gr},gp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ET(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ss})),i.DefaultMaterial}function io(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wT(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function AT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RT(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xp(t.attributes):e=i.indices+":"+xp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xp(i.targets[n]);return e}function xp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var IT=new Ue,Vp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _l(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new bl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ko(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return io(r,a,s),us(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=mp[s.type],a=ua[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Bt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=mp[s.type],c=ua[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==u){let x=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,E=t.cache.get(S);E||(y=new c(a,x*d,s.count*d/h),E=new zo(y,d/h),t.cache.add(S,E)),g=new Ho(E,l,f%d/h,p)}else a===null?y=new c(s.count*l):y=new c(a,f,s.count*l),g=new Bt(y,l,p);if(s.sparse!==void 0){let x=mp.SCALAR,S=ua[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new S(o[1],E,s.sparse.count*x),v=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,M=b.length;m<M;m++){let w=b[m];if(g.setX(w,v[m*l]),l>=2&&g.setY(w,v[m*l+1]),l>=3&&g.setZ(w,v[m*l+2]),l>=4&&g.setW(w,v[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Fx[f.magFilter]||xn,h.minFilter=Fx[f.minFilter]||as,h.wrapS=Ox[f.wrapS]||_i,h.wrapT=Ox[f.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==xn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(g){let x=new _n(g);x.needsUpdate=!0,d(x)}),t.load(ks.resolveURL(f,r.path),y,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),us(f,o),f.userData.mimeType=o.mimeType||CT(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xo,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wo,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ht}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,nn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mi);let h=r.alphaMode||gp.OPAQUE;if(h===gp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===gp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],Xn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,nn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),us(u,r),t.associations.set(u,{materials:e}),r.extensions&&io(s,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=RT(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bx(new bt,c,t),c.mode===Ti.TRIANGLE_STRIP?f=f.then(d=>up(d,kl)):c.mode===Ti.TRIANGLE_FAN&&(f=f.then(d=>up(d,ia))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?ET(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],g=o[d],x,S=c[d];if(g.mode===Ti.TRIANGLES||g.mode===Ti.TRIANGLE_STRIP||g.mode===Ti.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=E&&_?new Ja(y,S):new Qe(y,S),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===Ti.LINES)x=new ja(y,S);else if(g.mode===Ti.LINE_STRIP)x=new qr(y,S);else if(g.mode===Ti.LINE_LOOP)x=new el(y,S);else if(g.mode===Ti.POINTS)x=new tl(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&AT(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),us(x,r),g.extensions&&io(s,x,g),t.assignFinalMaterial(x),u.push(x)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&io(s,u[0],r),u[0];let f=new Mt;r.extensions&&io(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(pn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ue;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Qa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],y=d.target,g=y.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],y=u[3],g=u[4],x=[];for(let E=0,_=f.length;E<_;E++){let b=f[E],v=d[E],m=p[E],M=y[E],w=g[E];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=n._createAnimationTracks(b,v,m,M,w);if(T)for(let C=0;C<T.length;C++)x.push(T[C])}let S=new Os(r,void 0,x);return us(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,IT)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Go:c.length>1?h=new Mt:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),us(h,r),r.extensions&&io(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Mt;n.name&&(r.name=s.createUniqueName(n.name)),us(r,n),n.extensions&&io(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(jl(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof qn||f instanceof _n)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Mr[r.path]===Mr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Mr[r.path]){case Mr.weights:h=Us;break;case Mr.rotation:h=Oi;break;case Mr.translation:case Mr.scale:h=ns;break;default:n.itemSize===1?h=Us:h=ns;break}let u=s.interpolation!==void 0?TT[s.interpolation]:Vr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new h(l[d]+"."+Mr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?zp:$u;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function PT(i,e,t){let n=e.attributes,s=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=Gp(ua[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=Gp(ua[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Hp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),us(i,e),PT(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wT(i,e.targets,t):i})}var br={ak47:{r:{p:[.0441,-.043,.0935],f:[-.045,-.0303,-.9985],t:[.1801,.9829,-.0379],c:[[-7.4,49,30.4],[39.2,56.8,35.2],[39.2,51.6,32],[33,42,26.1]],tc:[37.4,59.9,47.9],tf:47.7},l:{p:[-.0364,-.0203,-.217],f:[.429,.0078,-.9033],t:[-.875,-.2175,-.4325],c:[[12.4,28.9,17.9],[11.7,24.8,15.4],[24.4,23,14.3],[44.6,23.8,14.8]],tc:[6.8,20,16],tf:45.8},m:{p:[-.054,-.1572,-.1397],f:[.2533,.5698,-.7818],t:[-.2743,.8098,.5186],c:[[64.1,33.6,20.8],[66.8,40.5,25.1],[62,42.9,26.6],[53.8,45.8,28.4]],tc:[3.1,-10,-8],tf:-25},b:{p:[.109,.0557,-.0728],f:[-.3072,-.2395,-.921],t:[-.1519,.9598,-.236],c:[[6.8,62.7,38.9],[7,63.1,39.1],[7.1,63.2,39.2],[7.2,63.2,39.2]],tc:[2.4,-3.9,-3.1],tf:-11.8}},deagle:{r:{p:[.0358,-.0169,.0958],f:[.0798,-.0368,-.9961],t:[-.0382,.9985,-.04],c:[[-8,55.8,34.6],[20.7,54,33.5],[18.5,47.2,29.3],[6.1,28.8,17.8]],tc:[31.5,-10,-8.7],tf:52.1},l:{p:[-.0674,-.0781,-4e-4],f:[.8572,-.0401,-.5134],t:[-.2857,.798,-.5306],c:[[43,14.7,9.1],[47.4,14.4,8.9],[51,6.1,3.8],[65.4,17.1,10.6]],tc:[-20,2.6,2.1],tf:-25},m:{p:[-.0394,-.1433,.0535],f:[.6848,.5011,-.5292],t:[-.6512,.1673,-.7403],c:[[26.1,19.5,12.1],[32.7,26.9,16.7],[29.1,30.4,18.8],[33.3,30.9,19.2]],tc:[-17.9,-10,-8.8],tf:36.6}},knife:{r:{p:[.003,-8e-4,.0679],f:[.2479,.1434,-.9581],t:[-.0311,.9897,.14],c:[[45.6,87.5,54.3],[78.4,71.8,44.5],[85.7,52.5,32.5],[88,46.7,28.9]],tc:[-9.4,-10,-9.7],tf:20.6}},he:{r:{p:[.0546,-.0147,.0829],f:[-.141,-.2558,-.9564],t:[.6459,.7092,-.2825],c:[[30.1,34.4,21.3],[29.1,33.5,20.8],[23.8,30.6,19],[28.7,30.2,18.7]],tc:[44.7,-10,-10],tf:61.8},n:{p:[-.1052,.0293,.0546],f:[.609,.4361,-.6625],t:[.17,.5195,.8374],c:[[64.7,20.3,12.6],[79.2,34.3,21.3],[81.7,36.2,22.5],[84.3,37.7,23.4]],tc:[11.4,-6.6,-5.3],tf:31.7}},m4a1:{r:{p:[.0336,-.0585,.0941],f:[.0221,.0497,-.9985],t:[.0963,.994,.0516],c:[[-8,29.1,18.1],[-1.5,69.7,43.2],[13.4,69.4,43.1],[28.1,68.1,42.2]],tc:[44.5,43.4,34.7],tf:-25},l:{p:[-.0397,-.0015,-.2261],f:[.5825,-.0607,-.8106],t:[-.7869,-.2517,-.5634],c:[[19.2,6.8,4.2],[27.8,12,7.4],[39.4,10.9,6.8],[47,12.1,7.5]],tc:[28.4,-10,-8.2],tf:22.6},c:{p:[-.0949,-.0739,-.0508],f:[.6752,.4434,-.5895],t:[-.4416,.8733,.206],c:[[88,7.9,4.9],[83.9,17.1,10.6],[85.6,23.2,14.4],[88,36.4,22.6]],tc:[-18.3,-10,-9.8],tf:24.4},m:{p:[-.0561,-.0694,-.1226],f:[.5157,.3227,-.7937],t:[-.4245,.8991,.1067],c:[[70.3,29.2,18.1],[81.4,26.8,16.6],[85.8,23.9,14.8],[77.6,30.6,19]],tc:[10.6,34.2,27.3],tf:-25}},mp5:{c:{p:[-.1167,.066,-.1976],f:[.3971,.1468,-.9059],t:[-.1699,.9837,.0597],c:[[47.8,32.9,20.4],[51.5,37.8,23.4],[56,43.4,26.9],[54.1,43.5,27]],tc:[-19.3,1.8,1.4],tf:61.4},r:{p:[.0499,-.024,.0631],f:[-.0786,-.1871,-.9792],t:[.2001,.9593,-.1994],c:[[-.2,55.1,34.1],[52.4,43.1,26.7],[49,40.1,24.9],[43.4,32.3,20]],tc:[19.1,60,48.3],tf:18.9},l:{p:[-.0459,.0109,-.2087],f:[.6251,-.118,-.7716],t:[-.7605,-.2636,-.5934],c:[[8.8,13.9,8.6],[24.5,18.9,11.7],[39.4,12.3,7.6],[47.9,15.9,9.9]],tc:[12.1,32.1,25.7],tf:41},m:{p:[-.0477,-.1461,-.1494],f:[.5366,-.0103,-.8438],t:[-.7409,.5642,-.3645],c:[[85,10.1,6.3],[67.5,21,13],[65.6,33.2,20.6],[61.7,44.8,27.8]],tc:[-20,56.8,45.5],tf:5.2}},g3:{r:{p:[.0475,-.0392,.0589],f:[-.0382,-.2909,-.956],t:[.1801,.939,-.2929],c:[[2.5,55.8,34.6],[47.5,48.8,30.2],[51,39.9,24.8],[36.9,36,22.3]],tc:[-5.6,43.4,34.7],tf:-8.2},l:{p:[-.052,.0107,-.2414],f:[.7816,-.0233,-.6233],t:[-.6128,-.0568,-.7882],c:[[20.6,40.8,25.3],[35.2,54.8,34],[50.3,41.5,25.7],[56.3,32.8,20.3]],tc:[16.4,-10,-8],tf:8.4},m:{p:[-.0442,-.1009,-.1438],f:[.3374,.387,-.8581],t:[-.542,.7994,.2591],c:[[81.2,52.6,32.6],[76.5,45.7,28.3],[81,48.6,30.1],[81.5,46.9,29.1]],tc:[-9,50.4,40.3],tf:6.7},c:{p:[-.1028,.0606,-.1776],f:[.2391,.3366,-.9108],t:[.0884,.9349,.3436],c:[[40.5,11.4,7.1],[40.2,13.6,8.5],[39.8,13.8,8.5],[41.9,13.8,8.6]],tc:[-7.1,-9.3,-7.4],tf:56.2}},type89:{r:{p:[.0463,-.081,.1249],f:[-.0677,-.0526,-.9963],t:[.2253,.972,-.0666],c:[[-5.8,51.8,32.1],[38.8,54.8,33.9],[43.4,50.9,31.6],[44.7,42.3,26.2]],tc:[31.1,49.4,39.6],tf:5.5},l:{p:[-.0475,-.024,-.1735],f:[.6763,-.062,-.7341],t:[-.7214,-.1843,-.6675],c:[[14.9,28.4,17.6],[31.4,46.6,28.9],[51,36.4,22.6],[63.7,22.4,13.9]],tc:[14.1,3.8,3.1],tf:39.5},m:{p:[-.0515,-.0931,-.0575],f:[.6621,.3366,-.6695],t:[-.6944,.6925,-.1954],c:[[54.9,33.4,20.7],[74.3,33.1,20.5],[88,30.1,18.7],[87.1,29.2,18.1]],tc:[-20,8.3,6.7],tf:-3.7},b:{p:[.102,.0392,.0215],f:[-.3145,-.182,-.9316],t:[-.2272,.9625,-.148],c:[[8.3,3.9,2.4],[10,6.9,4.3],[9.7,8.6,5.4],[9.9,8.3,5.1]],tc:[.4,.1,.1],tf:-14.7}},bullpup:{r:{p:[.049,.0185,-.0208],f:[-.0106,-.4256,-.9049],t:[.3848,.8335,-.3965],c:[[68.4,34.3,21.3],[3.9,61.3,38],[22.7,70.4,43.6],[25.7,76.4,47.4]],tc:[-8.4,60,49.4],tf:36.7},l:{p:[-.0415,.0323,-.1714],f:[.7247,-.1346,-.6757],t:[-.6743,-.027,-.7379],c:[[41.6,24,14.9],[56.8,24,14.9],[56.8,24,14.9],[64.4,24,14.9]],tc:[10,20,16],tf:20},m:{p:[-.0804,-.0412,.1409],f:[.1418,.9504,-.2769],t:[-.0544,.2738,.9603],c:[[5.6,58.7,36.4],[4.5,58.7,36.4],[-1.9,50.3,31.2],[.7,60.1,37.3]],tc:[-8.3,-8.9,-7.2],tf:18}},m870:{r:{p:[.0493,-.0656,.1449],f:[-.077,.1546,-.985],t:[.1981,.9706,.1368],c:[[-4.9,46.9,29.1],[40.6,49.4,30.6],[48.5,41.7,25.9],[48.1,29.6,18.3]],tc:[18.9,60,48.4],tf:18.8},l:{p:[-.0428,-.0214,-.3112],f:[.5748,-.0539,-.8165],t:[-.7809,-.3028,-.5464],c:[[12.2,6,3.7],[17.9,16.4,10.2],[32.6,12.5,7.7],[41.5,13.5,8.4]],tc:[26,9.4,7.6],tf:51},v:{p:[-.0775,-.0852,-.0079],f:[.6409,.6527,-.4041],t:[-.629,.7425,.2304],c:[[11.2,52.4,32.5],[18.2,58.2,36.1],[22.6,69.6,43.2],[30.2,73.3,45.5]],tc:[-9.6,-10,-8.4],tf:40.6}},pm9:{r:{p:[.0358,-.0482,.0586],f:[.1376,.1204,-.9831],t:[-.0891,.9901,.1088],c:[[-.2,39.3,24.4],[28.2,52.5,32.6],[17.3,48.4,30],[2,38.9,24.1]],tc:[32.4,-10,-9],tf:51.4},l:{p:[-.0511,-.0226,-.1429],f:[.1645,.4702,-.8671],t:[-.0395,.844,.5349],c:[[6.7,63.8,39.6],[-8,56.1,34.8],[13.5,48.2,29.9],[7.6,42.9,26.6]],tc:[-20,37.7,30.2],tf:-12.9},m:{p:[-.038,-.1952,.0105],f:[.6816,.3386,-.6486],t:[-.7105,.2873,-.6424],c:[[45.2,11.5,7.1],[51.1,20.3,12.6],[49.1,26.4,16.4],[51.4,31.2,19.3]],tc:[-5.5,-9.3,-7.4],tf:22.9}},m60:{r:{p:[.0392,.0117,.0643],f:[.1208,-.2284,-.966],t:[.1468,.9666,-.2102],c:[[10.5,45.3,28.1],[31.7,47,29.2],[40,34.1,21.1],[28.8,23.2,14.4]],tc:[45,28,22.4],tf:-25},l:{p:[-.0486,.0127,-.2195],f:[.8645,-.0376,-.5012],t:[-.4843,-.2247,-.8456],c:[[33.7,29.7,18.4],[47.5,40.1,24.8],[57.6,38.5,23.9],[56.3,32.7,20.3]],tc:[-7.9,2.1,1.7],tf:-21.9},m:{p:[-.0913,.0133,-.0679],f:[.2291,.665,-.7108],t:[-.2297,.6796,.6967],c:[[76.4,52,32.3],[86.6,52.2,32.4],[88,54.5,33.8],[80.4,51.8,32.1]],tc:[-17.9,13.4,10.7],tf:-25},c:{p:[-.054,.1358,.0515],f:[.8137,.4422,-.3774],t:[.5085,-.3586,.7828],c:[[22.9,91.2,56.6],[20.9,87.6,54.3],[20.1,82.5,51.2],[19.4,78.7,48.8]],tc:[32.3,38.5,30.8],tf:23.5}},aa12:{r:{p:[.0396,-.0521,.1038],f:[.0726,-.0807,-.9941],t:[.1771,.9819,-.0668],c:[[10.3,30.9,19.1],[24.5,51.4,31.9],[37.6,44.3,27.5],[32.9,33.7,20.9]],tc:[40.9,58,46.4],tf:18.7},l:{p:[-.0515,-.0835,-.2935],f:[.2296,.2686,-.9355],t:[-.2377,.9475,.2138],c:[[73.1,26.5,16.4],[80.4,27.5,17.1],[78.2,19.4,12],[69,17.1,10.6]],tc:[-17.4,-9.6,-7.7],tf:-25},m:{p:[-.1138,-.0878,-.0823],f:[.1999,.7381,-.6444],t:[-.0827,.5923,.8015],c:[[35.8,3.2,2],[37.2,11.4,7.1],[50.5,7.3,4.5],[50.1,16.7,10.4]],tc:[-20,4.5,3.6],tf:19.3}},minigun:{r:{p:[.0168,-.0043,.0747],f:[.4106,-.0082,-.9118],t:[.0368,.9993,.0075],c:[[32.8,34.6,21.4],[45.8,36,22.3],[44.2,29.3,18.2],[30.9,22.6,14]],tc:[39,-10,-9.9],tf:-23.7},l:{p:[-.0268,.0631,-.3257],f:[.4736,.0118,-.8806],t:[.8702,.1561,.4674],c:[[25.8,43.4,26.9],[40.9,74.6,46.2],[50.6,66.6,41.3],[50.3,60.5,37.5]],tc:[6.3,-8.4,-6.7],tf:19.4},m:{p:[.0998,-.3247,-.1538],f:[.3094,-.0497,-.9496],t:[-.0533,.9981,.0313],c:[[50.5,6.4,4],[48.2,5.1,3.2],[39.2,7.6,4.7],[44.8,16.9,10.5]],tc:[-20,-6.7,-5.4],tf:-15.6}},spr:{r:{p:[.0405,-.0242,.0668],f:[.0076,-.1065,-.9943],t:[.0926,.9901,-.1054],c:[[3.4,6.4,4],[43.5,48.2,29.9],[34.4,47.5,29.5],[20.3,45.7,28.3]],tc:[25.3,59.6,47.7],tf:16.8},l:{p:[-.0512,-.0233,-.239],f:[.6181,-.0719,-.7828],t:[-.777,-.0973,-.6219],c:[[22.6,52,32.2],[12.9,47.3,29.3],[32.8,43.6,27.1],[44.9,35.7,22.1]],tc:[21.3,-10,-8],tf:61},m:{p:[-.0546,-.0338,-.1735],f:[.5136,.0545,-.8563],t:[-.4848,.8658,-.1238],c:[[72.3,32.1,19.9],[73.3,38,23.6],[77.6,39.8,24.7],[80,31.8,19.7]],tc:[-17.3,-10,-8.7],tf:17.4},b:{p:[.1277,.0018,.0163],f:[-.3289,-.2364,-.9143],t:[-.1425,.9616,-.2348],c:[[8.9,6.2,3.9],[9.5,6.7,4.2],[9.5,6.7,4.1],[9.2,6.4,4]],tc:[8.9,-3.4,-2.7],tf:-22.7}},awm:{r:{p:[.0464,-.0351,.1044],f:[.0164,-.0224,-.9996],t:[-.072,.9971,-.0235],c:[[4.2,14.8,9.2],[16.9,21.4,13.3],[26.3,30.6,18.9],[11,22.8,14.2]],tc:[29.6,57.8,46.2],tf:21.4},l:{p:[-.053,-.0197,-.2481],f:[.7479,-.0416,-.6625],t:[-.6532,-.0099,-.7572],c:[[18,25.5,15.8],[42.6,26.3,16.3],[56.1,17.3,10.7],[59.3,11.8,7.3]],tc:[4.4,16.3,13.1],tf:17},m:{p:[-.0462,-.0836,-.1233],f:[.5899,.0508,-.8059],t:[-.8103,.3746,-.4507],c:[[43.4,22.4,13.9],[56.1,28.8,17.8],[74.9,20.3,12.6],[77.8,30.5,18.9]],tc:[-20,10,8],tf:6},b:{p:[.1178,.0417,.034],f:[-.4153,-.1607,-.8954],t:[-.1939,.9733,-.123],c:[[.3,72.2,44.7],[8.6,76.1,47.2],[6.4,76.2,47.2],[4.9,77,47.8]],tc:[9.9,-5.5,-4.4],tf:-18.8}},g18:{r:{p:[.0423,-.0229,.0919],f:[.0038,-.0517,-.9987],t:[.1466,.9879,-.0506],c:[[-8,55.6,34.5],[42.7,55.2,34.3],[40.1,51,31.6],[34.5,43.7,27.1]],tc:[40.3,-10,-9.9],tf:62},l:{p:[-.0696,-.0823,.0102],f:[.8343,.0416,-.5497],t:[-.3589,.803,-.4758],c:[[40.5,1.2,.8],[46.1,4.3,2.7],[48.2,0,0],[40.8,1,.6]],tc:[-18.2,-8.2,-6.6],tf:-1},m:{p:[-.0347,-.153,.0559],f:[.6004,.6084,-.519],t:[-.7748,.5551,-.3026],c:[[31.3,38.2,23.7],[36.4,68,42.2],[32.8,72.2,44.8],[35.9,72.3,44.8]],tc:[-20,-10,-9.2],tf:7}},magnum:{r:{p:[.0409,-.0086,.071],f:[-.0506,-.414,-.9088],t:[.2014,.8871,-.4153],c:[[5.4,76.7,47.6],[68,47.7,29.6],[69.1,34.7,21.5],[78.4,25.2,15.6]],tc:[-20,42.7,34.2],tf:-1.6},l:{p:[-.0703,-.0988,.0331],f:[.7867,.0963,-.6097],t:[-.4987,.6878,-.5274],c:[[-3.1,22.3,13.8],[13.4,28.3,17.5],[23.4,16.6,10.3],[31.1,12.2,7.5]],tc:[-.3,16.1,12.9],tf:-24.1},v:{p:[-.0912,-.0723,-.003],f:[.7909,.2602,-.5538],t:[-.4763,.8383,-.2655],c:[[53.5,16.6,10.3],[53.1,25.4,15.7],[46.3,23.1,14.3],[44.4,26.9,16.7]],tc:[13.2,-8.9,-7.2],tf:36.4}},p38:{r:{p:[.0415,-9e-4,.0465],f:[-.0563,-.2159,-.9748],t:[.4219,.8797,-.2192],c:[[7.2,68.1,42.2],[55.5,50.7,31.4],[52.4,61.1,37.9],[42.5,67.8,42]],tc:[-20,45.2,36.2],tf:37.3},l:{p:[-.062,-.0682,-.0199],f:[.7838,.0428,-.6196],t:[-.4536,.7264,-.5163],c:[[31,10.5,6.5],[45.7,8.3,5.2],[51.5,1.9,1.2],[53.8,0,0]],tc:[-19.1,20.9,16.7],tf:-25},m:{p:[-.024,-.0828,.0226],f:[.5761,.5803,-.5757],t:[-.7948,.5021,-.3408],c:[[54.9,53.8,33.4],[61.1,71,44],[56.4,72,44.6],[55.6,74.9,46.5]],tc:[-.6,-7.8,-6.2],tf:3.5}},flash:{r:{p:[.0606,-.0691,.0206],f:[-.3682,.5589,-.743],t:[.531,.7841,.3212],c:[[39.3,30.4,18.9],[51.7,36.5,22.6],[56.3,39.1,24.3],[61.2,35,21.7]],tc:[28.8,-10,-10],tf:19.2},n:{p:[-.1077,.0382,.0569],f:[.6044,.439,-.6648],t:[.0958,.5805,.8086],c:[[61.1,18,11.2],[75.8,26.1,16.2],[79.3,28.6,17.8],[79.6,28.4,17.6]],tc:[13.8,-9.2,-7.3],tf:31.2}},smoke:{r:{p:[.0699,-.0627,.0356],f:[-.2112,.5547,-.8048],t:[.2354,.8302,.5054],c:[[26.7,21.5,13.4],[39.5,26.1,16.2],[46.1,21.3,13.2],[44.5,15.6,9.6]],tc:[38.4,-10,-9.8],tf:2.6},n:{p:[-.1044,.0232,.0675],f:[.5018,.6006,-.6225],t:[.1876,.3992,.8975],c:[[38.6,32.6,20.2],[19.6,22.5,13.9],[14.6,13.6,8.4],[14.5,5.3,3.3]],tc:[8.1,-7.4,-5.9],tf:30.3}}};var qp=pn.clamp,ds=(i,e,t)=>i+(e-i)*t;function gt(i){let e=i.length,t=Array.isArray(i[0][1]),n=t?i[0][1].length:1,s=i.map(a=>t?a[1]:[a[1]]),r=i.map(a=>a[0]),o=s.map(()=>new Array(n).fill(0));for(let a=0;a<n;a++)for(let l=1;l<e-1;l++){let c=r[l]-r[l-1],h=r[l+1]-r[l],u=(s[l][a]-s[l-1][a])/c,f=(s[l+1][a]-s[l][a])/h;u*f>0&&(o[l][a]=3*(c+h)/((2*h+c)/u+(h+2*c)/f))}return a=>{if(a<=r[0])return t?[...s[0]]:s[0][0];if(a>=r[e-1])return t?[...s[e-1]]:s[e-1][0];let l=0;for(;a>r[l+1];)l++;let c=r[l+1]-r[l],h=(a-r[l])/c,u=h*h,f=u*h,d=[];for(let p=0;p<n;p++)d.push((2*f-3*u+1)*s[l][p]+(f-2*u+h)*c*o[l][p]+(3*u-2*f)*s[l+1][p]+(f-u)*c*o[l+1][p]);return t?d:d[0]}}var so=class{constructor(e,t){this.k=e,this.c=t,this.x=0,this.v=0;let n=Math.sqrt(e),s=t/(2*n),r=Math.sqrt(1-s*s);this.g=n/Math.exp(-s/r*Math.atan(r/s))}hit(e,t=0){let n=e*this.g;this.v+=n,t&&this.go(t)}go(e){let t=Math.max(1,Math.ceil(e/.004)),n=e/t;for(let s=0;s<t;s++)this.v+=(-this.k*this.x-this.c*this.v)*n,this.x+=this.v*n;return this.x}},zx={sl:[.034,.115,.012,.018,.008],tl:[.013,.011,.004,.008,.002],sg:[.07,.085,.012,.03,.012],tr:[.021,.017,.005,.01,.003],sm:[.018,.011,.005,.009,.003],bt:[.085,.1,.012,.035,.014],dao:[0,0,0,0,0]},Zu=class{constructor(){this.s=[new so(290,26),new so(240,23),new so(170,19),new so(170,19),new so(240,23)],this.n=0}shot(e,t,n){let s=zx[e.g]||zx.tr,r=e.pel&&e.auto?.62:e.rpm>1100?.3:1,o=Math.sin(t*1.7)*.75+(Math.random()-.5)*.4,a=Math.sin(t*2.3+1)*.75+(Math.random()-.5)*.4;[1,1,o,a,.7+Math.random()*.3].forEach((l,c)=>{let h=this.s[c];h.hit(s[c]*r*l),n>0&&h.go(Math.min(n,.02))})}go(e){e=Math.min(e,.1);let[t,n,s,r,o]=this.s.map(a=>a.go(e));return{z:t,rx:n,ry:s,rz:r,y:o,x:-s*.35}}reset(){for(let e of this.s)e.x=e.v=0}},fs=(i,e)=>i.map((t,n)=>t+e[n]),ps=i=>new N(...i),Wp=new Map;function Ys(i,e){let t=i+e;if(Wp.has(t))return Wp.get(t);let n=br[i]?.[e];if(!n)return null;let s=ps(n.f).normalize(),r=s.clone().cross(ps(n.t)).normalize(),o=r.clone().cross(s),a={p:n.p,q:new it().setFromRotationMatrix(new Ue().makeBasis(s,o,r)),c:n.c,tc:n.tc,tf:n.tf};return Wp.set(t,a),a}var Ku=(i,e,t,n,s)=>{let r=new Ue().makeRotationFromQuaternion(e).elements;return{pos:i,fingers:[r[0],r[1],r[2]],thumb:[r[4],r[5],r[6]],curl:t,thumbCurl:n,thumbFold:s}},Xx=(i,e)=>e>0?{...i,c:i.c.map(t=>t.map((n,s)=>ds(n,Math.min(n,[18,22,14][s]),e))),tc:i.tc.map(t=>ds(t,0,e)),tf:ds(i.tf,Math.min(i.tf,-5),e)}:i,$p=(i,e)=>{let t=Ys(i,e);return t&&Ku([...t.p],t.q,t.c,t.tc,t.tf)},LT=ps([1,0,0]),NT=ps([0,0,1]),qx=(i,e)=>{let t=new it().setFromAxisAngle(e.z?NT:LT,e.a||0),n=e.t||[0,0,0],s=ps(e.c||[0,0,0]);return{...i,p:ps(i.p).sub(s).applyQuaternion(t).add(s).toArray().map((r,o)=>r+n[o]),q:t.multiply(i.q)}};function Wi(i,e){let t=e.map(([r,o,a=[0,0,0],l=0,c])=>{let h=Ys(i,o);return c&&(h=qx(h,c)),h=Xx(h,l),{t:r,m:l,...h,p:fs(h.p,a)}}),n=gt(t.map(r=>[r.t,r.p])),s=new it;return r=>{let o=0;for(;o<t.length-2&&r>t[o+1].t;)o++;let a=t[o],l=t[o+1],c=qp((r-a.t)/(l.t-a.t),0,1),h=c*c*(3-2*c);s.copy(a.q).slerp(l.q,h);let u=Ku(n(r),s,a.c.map((f,d)=>f.map((p,y)=>ds(p,l.c[d][y],h))),a.tc.map((f,d)=>ds(f,l.tc[d],h)),ds(a.tf,l.tf,h));return u.td=qp(ds(a.m,l.m,h)*2.2,0,1),u}}var Zp=(i,e,t)=>{let n=qx(Ys(i,e),t);return Ku(n.p,n.q,n.c,n.tc,n.tf)},Sr=[-.12,-.34,.1];function DT(i,e){let t=i.id,n=e.g,s=i.magB,r={};if(i.pump){let f=[0,-.004,-.055],d=[.17,.3,.43,.56,.69],p=[[0,"l"]];return r.dan=[],d.forEach((y,g)=>{p.push([y-.062,"v",fs(f,[-.07,-.125,.07]),.15],[y-.012,"v",fs(f,[0,-.016,.012])],[y+.014,"v",fs(f,[0,.002,-.022])],[y+.026,"v",fs(f,[-.006,-.004,-.024]),.35]),r.dan.push([y-.062,y+.018])}),p.push([.81,"l",[0,-.012,0],.3],[.84,"l"],[.885,"l",[0,0,.085]],[.9,"l",[0,0,.085]],[.945,"l"],[1,"l"]),r.L=Wi(t,p),r.vien=Ys(t,"v"),r.p=gt([[0,[0,0,0]],[.09,[-.03,.05,.03]],[.72,[-.03,.05,.03]],[.84,[-.01,.012,0]],[.89,[-.01,.008,.018]],[.94,[-.008,.008,-.004]],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.09,[.2,.16,-.62]],[.72,[.22,.16,-.6]],[.84,[.05,.03,-.1]],[.89,[.1,0,-.04]],[.94,[.02,0,-.02]],[1,[0,0,0]]]),r.mz=gt([[0,0],[.845,0],[.885,.085],[.9,.085],[.945,0],[1,0]]),r}if(i.oq){let f=[.2,.32,.42,.52,.62,.72],d=[-.012,.022,-.008],p=[[0,"l"]],y=[[0,0],[.12,0]];return r.dan=[],f.forEach((g,x)=>{p.push([g-.05,"v",fs(d,[-.05,-.07,.05]),.1],[g-.01,"v",fs(d,[0,0,.012])],[g+.012,"v",fs(d,[0,0,-.012])]),r.dan.push([g-.05,g+.012]),y.push([g+.015,x*Math.PI/3],[g+.055,(x+1)*Math.PI/3])}),p.push([.8,"l",[-.03,-.02,.02],.5],[.9,"l"],[1,"l"]),y.push([.84,Math.PI*2],[.9,Math.PI*7/3],[1,Math.PI*7/3]),r.L=Wi(t,p),r.vien=Ys(t,"v"),r.p=gt([[0,[0,0,0]],[.12,[-.05,.035,.04]],[.78,[-.05,.035,.04]],[.86,[-.02,.02,.01]],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.12,[.42,.4,-.34]],[.45,[.46,.42,-.38]],[.78,[.42,.4,-.34]],[.85,[.16,.1,-.16]],[1,[0,0,0]]]),r.cyl=gt(y),r}if(i.nap){let f=y=>({a:y,c:[0,i.nap[0],i.nap[1]]}),d=[[.08,0],[.105,-.35],[.13,-.75],[.16,-1.05]],p=[[.655,-1.02],[.7,-.85],[.735,-.42],[.765,0]];return r.nap=gt([[0,0],...d,[.2,-1.03],[.62,-1.03],...p,[1,0]]),r.L=Wi(t,[[0,"l"],[.06,"c",[-.01,.02,0],.5],...d.map(([y,g])=>[y,"c",,,f(g)]),[.205,"m",[-.04,0,.01],.7],[.225,"m"],[.31,"m",Sr],[.36,"m",Sr],[.47,"m",[-.02,-.05,.02]],[.52,"m"],[.56,"m",[-.03,0,0],.7],...p.map(([y,g],x)=>[y,"c",,x?0:.3,f(g)]),[.79,"c",[0,.035,0],.5],[.835,"c",[0,.001,0],.3],[.87,"c",[0,.012,0],.5],[.97,"l"],[1,"l"]]),r.m=gt([[0,[0,0,0]],[.225,[0,0,0]],[.31,Sr],[.36,Sr],[.47,[-.02,-.05,.02]],[.52,[0,0,0]],[1,[0,0,0]]]),r.giu=[.225,.52],r.p=gt([[0,[0,0,0]],[.08,[-.05,.055,.02]],[.5,[-.055,.06,.02]],[.76,[-.05,.05,.02]],[.79,[-.05,.035,.02]],[.835,[-.045,.028,.02]],[.87,[-.03,.035,.01]],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.08,[.14,.14,.06]],[.25,[.18,.18,-.04]],[.52,[.2,.16,-.02]],[.7,[.12,.12,.06]],[.765,[.08,.1,.08]],[.835,[.06,.06,.05]],[1,[0,0,0]]]),r}if(i.quay){let f=[.05,-.36,.12];return r.tayBang="R",r.R=Wi(t,[[0,"r"],[.06,"r",[.02,0,.02],.6],[.19,"m",[.05,0,.02],.6],[.23,"m"],[.34,"m",f],[.42,"m",f],[.53,"m",[0,-.06,0]],[.58,"m"],[.63,"m",[.05,0,.02],.7],[.8,"r",[.02,0,.02],.5],[.86,"r"],[1,"r"]]),r.m=gt([[0,[0,0,0]],[.23,[0,0,0]],[.34,f],[.42,f],[.53,[0,-.06,0]],[.58,[0,0,0]],[1,[0,0,0]]]),r.giu=[.23,.58],r.L=Wi(t,[[0,"l"],[1,"l"]]),r.p=gt([[0,[0,0,0]],[.15,[-.05,.05,.02]],[.6,[-.05,.05,.02]],[.84,[-.01,.03,0]],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.15,[.05,.1,.25]],[.42,[.07,.1,.3]],[.58,[.1,.1,.25]],[.84,[.04,.02,.05]],[1,[0,0,0]]]),r}if(i.pistol)return r.L=Wi(t,[[0,"l"],[.09,"l",[-.05,-.03,.03],.7],[.24,"m",[-.09,-.3,.1],.2],[.32,"m",[-.09,-.3,.1]],[.43,"m",[-.01,-.075,.015]],[.5,"m"],[.53,"m",[0,.004,0]],[.6,"m",[-.035,-.035,.02],.7],[.74,"l",[-.02,-.01,0],.45],[.82,"l"],[1,"l"]]),r.giu=[.32,.5],r.roi=[.15,.32],r.m=gt([[0,[0,0,0]],[.32,[-.09,-.3,.1]],[.43,[-.01,-.075,.015]],[.5,[0,0,0]],[1,[0,0,0]]]),r.khoa=gt([[0,1],[.625,1],[.65,0],[1,0]]),r.p=gt([[0,[0,0,0]],[.12,[-.045,.03,.03]],[.4,[-.05,.036,.035]],[.5,[-.05,.042,.035]],[.53,[-.05,.05,.034]],[.61,[-.04,.036,.03]],[.655,[-.036,.03,.036]],[.82,[-.008,.006,.004]],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.12,[.3,.14,-.4]],[.4,[.36,.18,-.44]],[.5,[.38,.16,-.4]],[.53,[.43,.16,-.38]],[.61,[.3,.12,-.28]],[.655,[.27,.1,-.22]],[.82,[.04,.02,-.04]],[1,[0,0,0]]]),r;let o=i.bolt?"K":i.can?"P":br[t]?.c?"V":"T";r.kieu=o;let a=i.chuoi?-.24:-.1,l=i.cz||.05,c={K:[[.69,"l",[-.01,-.012,0],.3],[.73,"l"],[1,"l"]],P:[[.66,"l",[-.01,-.012,0],.3],[.7,"l"],[1,"l"]],V:[[.61,"m",[-.035,-.012,.01],.7],[.695,"c",i.hk?[-.012,.045,.01]:[-.05,.004,.012],.45],[.735,"c"],[.76,"c",i.hk?[0,-.02,.004]:[.002,0,0]],[.81,"c",[-.05,-.02,.02],.5],[.93,"l"],[1,"l"]],T:[[.63,"m",[-.004,-.055,.004],.35],[.675,"m",[0,.002,0]],[.72,"m",[-.03,-.03,.01],.6],[.88,"l"],[1,"l"]]}[o];r.L=Wi(t,[[0,"l"],[.055,"l",[-.02,-.025,.02],.65],[.115,"m",[-.022,-.018,.008],.6],[.145,"m"],[.165,"m"],[.215,"m",[-.012,-.085,.03],,{a}],[.31,"m",Sr],[.365,"m",Sr],[.46,"m",[-.012,-.075,.022]],[.515,"m",[-.002,-.012,.004]],[.545,"m"],[.57,"m",[0,.003,0]],...c]),r.giu=[.165,.545],r.m=gt([[0,[0,0,0]],[.165,[0,0,0]],[.215,[-.012,-.085,.03]],[.31,Sr],[.365,Sr],[.46,[-.012,-.075,.022]],[.515,[-.002,-.012,.004]],[.545,[0,0,0]],[1,[0,0,0]]]),r.mr=gt([[0,0],[.165,0],[.2,a],[.31,a*1.3],[.365,a*1.3],[.46,a],[.515,a*.5],[.545,0],[1,0]]),o=="P"?(r.R=Wi(t,[[0,"r"],[.6,"r"],[.635,"r",[.02,0,.01],.6],[.71,"b",[.012,.006,-.012],.3],[.738,"b"],[.795,"b",[0,0,l]],[.81,"b",[0,0,l]],[.835,"b",[.03,.004,l+.01],.5],[.93,"r",[.012,0,.004],.4],[.965,"r"],[1,"r"]]),r.b=gt([[0,0],[.738,0],[.795,l],[.81,l],[.828,0],[1,0]])):(o=="V"||o=="T")&&(r.khoa=gt([[0,1],[o=="T"?.675:.74,1],[o=="T"?.7:.765,0],[1,0]]));let h=i.cu||0,u={K:[[[.68,[-.02,.012,.012]],[.76,[-.02,.01,.024]],[.86,[-.016,.008,.006]]],[[.68,[.08,.04,.04]],[.76,[.13,.02,.02]],[.86,[.05,.01,.02]]]],P:[[[.7,[-.03,.03,.012]],[.795,[-.028,.026,.03]],[.83,[-.026,.026,.004]]],[[.7,[.1,.16,.16]],[.795,[.15,.15,.2]],[.83,[.08,.13,.14]]]],V:[[[.73,[-.02,.014+h*.4,.01]],[.76,[-.017,.004+h*.4,.012]],[.84,[-.01,.006,.004]]],[[.73,[.1,.07,i.hk?.1:-.16]],[.76,[.07,.05,i.hk?.02:-.1]],[.84,[.05,.03,-.03]]]],T:[[[.675,[-.03,.046+h,.017]],[.74,[-.02,.02+h*.5,.012]]],[[.675,[.29,.12,-.38]],[.74,[.12,.07,-.2]]]]}[o];return r.p=gt([[0,[0,0,0]],[.13,[-.03,.035+h,.015]],[.165,[-.03,.032+h,.015]],[.215,[-.032,.024+h,.018]],[.365,[-.036,.034+h,.022]],[.515,[-.034,.032+h,.02]],[.548,[-.033,.046+h,.017]],[.6,[-.03,.03+h,.016]],...u[0],[1,[0,0,0]]]),r.r=gt([[0,[0,0,0]],[.13,[.2,.1,-.36]],[.165,[.2,.11,-.4]],[.215,[.16,.12,-.43]],[.365,[.23,.14,-.46]],[.515,[.24,.13,-.43]],[.548,[.3,.13,-.41]],[.6,[.21,.11,-.34]],...u[1],[1,[0,0,0]]]),o=="K"&&(r.bo=f=>Kp(i,f<.62?0:(f-.62)/.38*1.2)),r}var UT=gt([[0,0],[.3,0],[.42,1],[.84,1],[.98,0],[1.2,0]]),FT=gt([[0,0],[.46,0],[.6,.08],[.7,.08],[.84,0],[1.2,0]]),OT=gt([[0,[0,0,0,0,0,0]],[.28,[-.012,-.012,.008,.05,0,-.06]],[.42,[-.014,-.006,.008,.07,0,-.12]],[.6,[-.012,-.012,.03,.11,.02,-.1]],[.84,[-.012,-.008,-.006,.04,0,-.1]],[.98,[-.01,-.014,0,.03,0,-.05]],[1.2,[0,0,0,0,0,0]]]),Hx=new Map;function Kp(i,e){let t=UT(e)*.95,n=FT(e),s=OT(e),r=null;if(br[i.id]?.b){let o=Hx.get(i.id);if(!o){let a=Ys(i.id,"b");Hx.set(i.id,o=[Wi(i.id,[[0,"r"],[.05,"r",[.01,0,0],.1],[.12,"r",[.03,.01,.01],.6],[.24,"b",[.022,.012,.006],.45],[.29,"b"],[.3,"b"]]),Wi(i.id,[[.98,"b"],[1,"b"],[1.05,"b",[.025,.008,.01],.5],[1.14,"r",[.012,.004,.004],.35],[1.18,"r"],[1.2,"r"]])])}r=e<.3?o[0](e):e>.98?o[1](e):Zp(i.id,"b",{z:1,a:t,c:[0,i.by,0],t:[0,0,n]})}return{p:s.slice(0,3),r:s.slice(3),R:r,bl:t,bz:n}}var Gx=new Map;function Ju(i,e,t,n){let s=Gx.get(i.id);s||Gx.set(i.id,s=DT(i,e));let r={p:s.p(t),r:s.r(t),L:s.L(t),R:s.R?.(t),m:s.m?s.m(t):[0,0,s.mz?s.mz(t):0],mr:s.mr?s.mr(t):0,bz:s.b?s.b(t):0,mv:!0};if(s.giu&&t>=s.giu[0]&&t<=s.giu[1]){let o=i.magC,a={a:r.mr,c:[0,i.magB?i.magB.max.y:o.y,o.z],t:r.m};r[s.tayBang||"L"]=Zp(i.id,"m",a)}if(s.roi){let o=(t-s.roi[0])*e.rl;t>s.roi[0]&&t<s.roi[1]?(r.m=[-.01*o,-4.9*o*o,.03*o],r.mr=-o*1.2,r.mv=o<.36):t<=s.roi[0]&&(r.m=[0,0,0])}if(n&&s.khoa&&(r.bz=Math.max(r.bz,s.khoa(t)*(i.pistol?.03:.045))),s.nap&&(r.nap=s.nap(t)),s.cyl&&(r.cyl=s.cyl(t)),s.bo){let o=s.bo(t);r.p=fs(r.p,o.p.map(a=>a*.5)),r.r=fs(r.r,o.r.map(a=>a*.5)),r.R=o.R,r.bl=o.bl,r.bz=o.bz}if(s.dan){r.dan=null;for(let[o,a]of s.dan)t>o&&t<a&&(r.dan=r.L.pos.map((l,c)=>l-s.vien.p[c]))}return r}var BT=gt([[0,0],[.18,0],[.31,.088],[.35,.088],[.5,0],[.6,0]]),kT=gt([[0,0],[.18,0],[.33,1],[.55,0],[.6,0]]),Yx=(i,e)=>{let t=BT(e),n=kT(e);return{p:[0,-.012*n,.01*n],r:[.045*n,0,-.07*n],L:Zp(i.id,"l",{t:[0,0,t]}),m:[0,0,t],mv:!0}},fa=[.14,-.135,-.36,-.5,.28,.1],Jp={A:{d:.52,hit:.13,a:.07,b:.2,f:gt([[0,fa],[.075,[.23,-.035,-.33,-.25,-.5,-.75]],[.13,[.09,-.06,-.47,-.95,.1,.35]],[.185,[-.1,-.13,-.45,-1.15,.75,1.25]],[.25,[-.17,-.2,-.38,-1.05,1,1.5]],[.33,[-.1,-.24,-.33,-.8,.8,.9]],[.52,fa]])},B:{d:.52,hit:.13,a:.07,b:.2,f:gt([[0,fa],[.08,[-.09,-.07,-.34,-.75,1.05,1.35]],[.135,[.04,-.06,-.47,-1.15,.5,.75]],[.19,[.2,-.09,-.45,-1.1,-.25,-.35]],[.25,[.28,-.15,-.38,-.85,-.5,-.7]],[.34,[.22,-.19,-.34,-.6,-.1,-.3]],[.52,fa]])},dam:{d:.98,hit:.3,a:.22,b:.33,f:gt([[0,fa],[.13,[.215,-.15,-.29,-.9,.16,.1]],[.21,[.235,-.15,-.24,-1,.16,.12]],[.3,[.105,-.1,-.61,-1.18,.1,.42]],[.35,[.085,-.092,-.64,-1.22,.1,.62]],[.44,[.09,-.105,-.6,-1.16,.1,.72]],[.62,[.14,-.15,-.39,-.82,.22,.32]],[.98,fa]])}},tc=new Rn,zT=[.2,-.12,.3],HT=[.9,-.62,.1];function nc(i,e){let t=Ys(i,"r"),n=e.map(([h,u,f,d,p=zT,y=HT])=>{let g,x;if(!f)g=u.slice(0,3),x=new it().setFromEuler(tc.set(u[3],u[4],u[5]));else{let S=ps(f).normalize(),E=S.clone().cross(ps(d)).normalize(),_=E.clone().cross(S);x=new it().setFromRotationMatrix(new Ue().makeBasis(S,_,E)).multiply(t.q.clone().invert()),g=ps(u).sub(ps(t.p).applyQuaternion(x)).toArray()}return{t:h,p:g,q:x,va:p,ku:y}});for(let h=1;h<n.length;h++)n[h].q.dot(n[h-1].q)<0&&n[h].q.set(-n[h].q.x,-n[h].q.y,-n[h].q.z,-n[h].q.w);let s=h=>gt(n.map(u=>[u.t,u[h].toArray?u[h].toArray():u[h]])),r=s("p"),o=s("q"),a=s("va"),l=s("ku"),c=new it;return h=>(c.fromArray(o(h)).normalize(),tc.setFromQuaternion(c),{B:[...r(h),tc.x,tc.y,tc.z],va:a(h),ku:l(h)})}var GT=[.13,-.125,-.4,0,.02,0],VT=[.05,-.125,-.36,.12,-.62,.1],Yp=[.25,-.16,.06],$x=[.5,-1,-.35],Vx=[[.245,-.035,-.35],[.02,.93,.3],[-.96,0,.15],Yp,$x],Wx=[[.215,-.19,-.3],[.12,-.55,-.8],[.93,.1,.1]],WT={},XT=i=>WT[i]??={rut:nc(i,[[0,GT],[.2,VT],[.33,[.05,-.125,-.358,.1,-.64,.12]],[.385,[.065,-.12,-.355,.1,-.56,.06]],[.46,[.1,-.12,-.36,.08,-.35,0]]]),gio:[nc(i,[[0,[.1,-.12,-.36,.08,-.35,0]],[.11,[.21,-.12,-.36],[-.05,.62,-.7],[-.72,.5,.25],[.22,-.14,.16],[.7,-.8,-.1]],[.24,...Vx]]),nc(i,[[0,[.1,-.12,-.36,.08,-.35,0]],[.22,...Wx]])],vung:[nc(i,[[0,...Vx],[.035,[.25,-.045,-.31],[.04,.88,.45],[-.96,0,.15],Yp,$x],[.08,[.19,.035,-.44],[-.02,.9,-.35],[-.96,.05,.1],Yp,[.7,-.8,-.2]],[.118,[.11,.045,-.56],[-.1,.45,-.88],[-.95,.1,.15],[.24,-.12,.1],[.9,-.5,0]],[.18,[.02,-.05,-.58],[-.25,-.25,-.93],[-.92,.1,.25],[.24,-.12,.12]],[.27,[-.06,-.24,-.47],[-.45,-.6,-.65],[-.85,.1,.45]],[.44,[-.08,-.56,-.3],[-.45,-.75,-.45],[-.85,.1,.45]]]),nc(i,[[0,...Wx],[.04,[.225,-.235,-.25],[.12,-.75,-.6],[.93,.1,.1]],[.118,[.13,-.14,-.5],[-.05,.1,-1],[.97,.1,0]],[.2,[.09,-.05,-.54],[-.12,.62,-.75],[.97,.1,0]],[.29,[.1,-.13,-.46],[-.1,.4,-.9],[.95,.2,0]],[.44,[.15,-.5,-.32],[-.05,0,-1],[.9,.3,0]]])],k:Wi(i,[[0,"n",[-.1,-.36,.3],.5],[.2,"n",[-.02,-.02,.035],.45],[.285,"n"],[.335,"n"],[.4,"n",[-.075,-.005,.1]],[.52,"n",[-.12,-.36,.3],.3],[.56,"n",[-.12,-.42,.3],.5]])},qT={pos:[0,0,0],fingers:[.2,.2,-.96],thumb:[.55,.82,.1],curl:[[6,10,6],[9,13,8],[13,17,10],[17,21,13]],thumbCurl:[6,8,6],thumbFold:4,cam:1},Xp=(i,e,t)=>{let n=qp((t-i)/(e-i),0,1);return n*n*(3-2*n)},Tr={chot:.46,len:.24,tha:.118,d:.44,the(i,e,t,n,s=0){let r=XT(i),o=e=="rut"?r.rut(t):r[e][n](t),a={va:o.va,ku:o.ku},l=e=="rut"?t:.46+s;if(l<.56){a.L=r.k(l);let c=Ys(i,"n").p;a.m=l>.335?a.L.pos.map((h,u)=>h-c[u]):[0,0,0]}else{a.mv=!1,a.L=null;let c=n?0:Xp(.1,.34,s)*(e=="vung"?1-Xp(.02,.2,t):1);c>.004&&(a.L={...qT,pos:[ds(-.24,-.165,c),ds(-.5,-.15,c),ds(-.34,-.5,c)]})}if(e=="vung"){let c=Xp(.095,.15,t);if(c){let h=Xx(Ys(i,"r"),c);a.R=Ku([...h.p],h.q,h.c,h.tc,h.tf)}}return{B:o.B,O:a}}};function Zx(i,e,t={}){let n=i.g,s=n.info,r=i.h;i.position.set(e[0]+(t.p?.[0]||0),e[1]+(t.p?.[1]||0),e[2]+(t.p?.[2]||0)),i.rotation.set(e[3]+(t.r?.[0]||0),e[4]+(t.r?.[1]||0),e[5]+(t.r?.[2]||0));let o=n.mag,a=n.bolt;if(o.visible=t.mv!==!1,o.rotation.set(0,0,0),o.position.set(...t.m||[0,0,0]),a.rotation.set(0,0,0),a.position.set(0,0,0),t.mr){let h=s.magC,u=t.mr,f=Math.cos(u),d=Math.sin(u),p=s.magB?s.magB.max.y:h.y,y=h.z;o.rotation.x=u,o.position.y+=p-(p*f-y*d),o.position.z+=y-(p*d+y*f)}if(t.cyl){let h=s.magC,u=Math.cos(t.cyl),f=Math.sin(t.cyl);o.rotation.z=t.cyl,o.position.x+=h.x-(h.x*u-h.y*f),o.position.y+=h.y-(h.x*f+h.y*u)}if(t.nap){let[h,u]=s.nap,f=Math.cos(t.nap),d=Math.sin(t.nap);a.rotation.x=t.nap,a.position.set(0,h-(h*f-u*d),u-(h*d+u*f))}else if(t.bl){let h=Math.cos(t.bl),u=Math.sin(t.bl);a.rotation.z=t.bl,a.position.set(s.by*u,s.by-s.by*h,t.bz||0)}else a.position.z=t.bz||0;if(t.dan!==void 0){let h=i.vien;if(t.dan&&!h){let[u,f]=s.pump?[.0095,.056]:[.0055,.03];h=i.vien=new Qe(new $e(u,u,f,14).rotateX(Math.PI/2),s.pump?new Ht({color:11018008,roughness:.5}):new Ht({color:12158010,roughness:.35,metalness:.9}));let d=new Qe(new $e(u*1.04,u*1.04,f/4,14).rotateX(Math.PI/2),new Ht({color:13212220,roughness:.3,metalness:.9}));d.position.z=f*.39,h.add(d),n.add(h)}h&&(h.visible=!!t.dan,t.dan&&h.position.set(...t.dan))}else i.vien&&(i.vien.visible=!1);i.g0??={l:r.left,r:r.right},r.left=t.L||(t.L===null?null:i.g0.l);let l=t.R||i.g0.r,c=t.co||0;r.right=c&&!t.R?{...l,curl:l.curl.map((h,u)=>u?h:h.map((f,d)=>f+c*[1,6,4][d]))}:l,t.va&&(r.right={...r.right,vai:t.va,khuyu:t.ku})}function YT(i,e){let t=document.createElement("canvas");t.width=256,t.height=64;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,64);for(let r=0;r<110;r++){n.strokeStyle=e,n.globalAlpha=.08+Math.random()*.3,n.lineWidth=Math.random()*1.6,n.beginPath();let o=Math.random()*64;n.moveTo(0,o),n.bezierCurveTo(80,o+Math.random()*10-5,160,o+Math.random()*10-5,256,o),n.stroke()}let s=new Cn(t);return s.wrapS=s.wrapT=1e3,s.repeat.set(4,8),s.colorSpace="srgb",s}var kn=(i,e,t,n={})=>new Ht({color:i,roughness:e,metalness:t,...n}),Jx={steel:kn(3816769,.38,.85),dark:kn(1908514,.5,.55),poly:kn(2303272,.72,.1),wood:kn(16777215,.5,0,{map:YT("#8a4a20","#3c1c08")}),green:kn(5003320,.7,.05),silver:kn(11843772,.25,.95),brass:kn(13212220,.3,.9),lens:kn(1454666,.05,.9,{emissive:662067}),red:kn(16719904,.5,0,{emissive:16715792,emissiveIntensity:2}),tan:kn(10848860,.75,.05),glove:kn(2434858,.85,0),skin:kn(13012584,.6,0),sleeve1:kn(8010542,.9,0),sleeve2:kn(3428459,.9,0),blade:kn(14080733,.18,1),yellow:kn(14266938,.6,.1)},Qu=class{constructor(){this.p={},this.parts=this.p}_(e,t){return t.index&&(t=t.toNonIndexed()),(this.p[e]??=[]).push(t),this}box(e,t,n,s,r,o,a,l=0,c=.004){let h=new fi(t,n,s,2,Math.min(c,t/2.2,n/2.2,s/2.2));return h.rotateX(l),h.translate(r,a,-o),this._(e,h)}cyl(e,t,n,s,r,o=0,a=t,l=18,c=!1){let h=new $e(a,t,s-n,l,1,c);return h.rotateX(-Math.PI/2),h.translate(o,r,-(n+s)/2),this._(e,h)}prof(e,t,n,s=0,r=.004){let o=new Ns;t.forEach((l,c)=>l.length==2?c?o.lineTo(...l):o.moveTo(...l):o.quadraticCurveTo(...l));let a=new pr(o,{depth:n-r*2,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:8});return a.translate(0,0,-(n-r*2)/2),a.rotateY(Math.PI/2),a.translate(s,0,0),this._(e,a)}ring(e,t,n,s,r,o=0){let a=new hi(t,n,8,22);return a.translate(o,r,-s),this._(e,a)}mesh(){let e=new Mt;for(let t in this.p){let n=new Qe(Kl(this.p[t].map(s=>{for(let r in s.attributes)["position","normal","uv"].includes(r)||s.deleteAttribute(r);return s})),Jx[t]);n.castShadow=!0,e.add(n)}return e}},$T={c4(){let i=new Qu,e=new Qu;for(let t of[-1,0,1])i.box("tan",.055,.05,.2,t*.058,0,0,0,.008);i.box("dark",.11,.03,.1,0,0,.035),i.box("red",.012,.008,.012,.035,.03,.053,0,.002),i.box("lens",.06,.004,.025,-.008,.025,.051);for(let t=0;t<9;t++)i.box("silver",.012,.006,.01,-.026+t%3*.018,0-Math.floor(t/3)*.014,.052,0,.001);return i.box("poly",.18,.054,.02,0,.06,0),i.box("poly",.18,.054,.02,0,-.06,0),{b:i,m:e,muz:[0,.1],grip:[-.05,-.01],fore:[-.05,-.01],sight:.06,c4:1}}},ro=[.022,-.03,.084],Er={ak47:{r:ro,l:[-.045,-.03,-.235],fore:[.27,0],sight:.083,chuoi:1,can:1,cz:.06},m4a1:{r:ro,l:[-.05,-.01,-.235],fore:[.28,.02],sight:.1},mp5:{r:ro,l:[-.048,.005,-.21],fore:[.25,.03],sight:.14,hk:1},m870:{r:ro,l:[-.045,-.035,-.31],fore:[.36,0],sight:.09,pump:1},awm:{r:ro,l:[-.05,-.03,-.27],fore:[.3,0],sight:.12,bolt:1,by:.066},deagle:{r:[.022,-.018,.095],l:[-.04,-.04,.09],fore:[-.02,-.06],sight:.058,pistol:1},g18:{r:[.02,-.012,.088],l:[-.04,-.034,.084],fore:[-.02,-.06],sight:.05,pistol:1},p38:{r:[.02,.006,.084],l:[-.04,-.016,.08],fore:[-.02,-.06],sight:.08,pistol:1},magnum:{r:[.022,-.012,.104],l:[-.04,-.034,.1],fore:[-.04,-.07],sight:.05,pistol:1,oq:1},pm9:{r:[.022,-.055,.072],l:[-.022,-.05,-.095],fore:[.18,-.05],sight:.09,vg:1},aa12:{r:[.022,-.07,.115],l:[-.022,-.08,-.25],fore:[.335,-.05],sight:.14,vg:1,cu:.05},type89:{r:[.022,-.085,.145],l:[-.045,-.035,-.215],fore:[.25,-.02],grip:[-.09,-.09],sight:.08,can:1,cz:.05},g3:{r:[.022,-.07,.1],l:[-.045,-.01,-.27],fore:[.32,.02],grip:[-.05,-.08],sight:.13,chuoi:1,cu:.02,hk:1},bullpup:{r:ro,l:[-.045,-.005,-.15],fore:[.2,.02],sight:.16,cu:.06},m60:{r:ro,l:[-.055,.02,-.25],fore:[.3,.04],sight:.2,nap:[.112,-.115],big:1},minigun:{r:[.022,.002,.092],l:[-.025,.062,-.315],fore:[.38,.01],grip:[-.02,0],sight:.07,big:1,quay:1},spr:{r:[.022,-.055,.09],l:[-.05,-.03,-.27],fore:[.3,0],sight:.12,bolt:1,by:.042},knife:{r:[.024,-.02,.088],fore:[0,0],sight:.05,knife:1},he:{r:[.03,-.035,.07],nade:1},flash:{r:[.03,-.035,.065],nade:1},smoke:{r:[.034,-.035,.07],nade:1}};function ZT(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4){let o=118+Math.random()*26;t.data[r]=t.data[r+1]=t.data[r+2]=o,t.data[r+3]=255}e.putImageData(t,0,0);for(let r=0;r<60;r++){let o=Math.random()*512,a=Math.random()*512,l=20+Math.random()*80,c=e.createRadialGradient(o,a,0,o,a,l),h=Math.random()<.5?255:0;c.addColorStop(0,`rgba(${h},${h},${h},.16)`),c.addColorStop(1,`rgba(${h},${h},${h},0)`),e.fillStyle=c,e.fillRect(o-l,a-l,l*2,l*2)}for(let r=0;r<260;r++){e.strokeStyle=Math.random()<.6?"#fff":"#000",e.globalAlpha=.05+Math.random()*.22,e.lineWidth=.4+Math.random()*.8;let o=Math.random()*512,a=Math.random()*512,l=6+Math.random()*46,c=Math.random()<.7?(Math.random()-.5)*.5:Math.random()*6.28;e.beginPath(),e.moveTo(o,a),e.lineTo(o+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}let n=new Cn(i);n.wrapS=n.wrapT=_i,n.anisotropy=4;let s=new Ht({vertexColors:!0,roughnessMap:n,bumpMap:n,bumpScale:.35});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 mr; varying vec2 vMR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMR = mr;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMR;`).replace("#include <roughnessmap_fragment>","float wr = texture2D(roughnessMap, vRoughnessMapUv).g; float roughnessFactor = clamp(vMR.y + (wr - .47) * .55, .06, 1.); diffuseColor.rgb *= .72 + wr * .6;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vMR.x;")},s}var da={},Qx=new Set,jx=Qx,KT=async i=>{let e=i.image,t=e?.width;if(!t||t<=512||e.nho)return;let n=await createImageBitmap(e,{resizeWidth:t/2,resizeHeight:e.height/2,resizeQuality:"medium",premultiplyAlpha:"none",colorSpaceConversion:"none"});n.nho=1,i.image=n,i.source.needsUpdate=!0,e.close?.()},ju={type89:"m4a1",g3:"ak47",pm9:"mp5",p38:"deagle",bullpup:"m4a1",spr:"awm",aa12:"m870",magnum:"deagle",m60:"ak47",minigun:"ak47"},e1,t1=i=>(e1=ZT(),Promise.all(Object.keys(Er).filter(e=>!ju[e]).map(e=>i1(e,i))));async function n1(i,e){for(let t in ju){for(let n=0;n<4&&!da[t];n++)await i1(t,i).catch(()=>new Promise(s=>setTimeout(s,1500)));da[t]&&e(t)}}function Kx(i){let e=null;for(let t of i.children){let n=t.geometry.attributes.position;for(let s=0;s<n.count;s++)(!e||n.getX(s)>e[0])&&(e=[n.getX(s),n.getY(s),n.getZ(s)])}return e}async function i1(i,e){let t=new qs;{let n=(await t.loadAsync(`gun/${i}.glb`)).scene,s={body:new Mt,mag:new Mt,bolt:new Mt,lod:new Mt},r=new dn,o=new N;n.updateMatrixWorld(!0);for(let d in s){let p=n.getObjectByName(d);if(!p)continue;let y=[];p.traverse(g=>g.isMesh&&y.push(g));for(let g of y){g.geometry.attributes.uv1&&(g.geometry.setAttribute("mr",g.geometry.attributes.uv1),g.geometry.deleteAttribute("uv1"),g.material=e1);let x=new Qe(g.geometry,g.material);x.castShadow=x.receiveShadow=!0;for(let S of["map","normalMap","roughnessMap","metalnessMap"])x.material[S]&&(x.material[S].anisotropy=4,Qx.add(x.material[S]));s[d].add(x)}}if(Er[i].bolt){let d=Kx(s.bolt),p=new Qe(new $e(.0085,.0085,.13,16).rotateX(Math.PI/2).translate(0,Er[i].by,d[2]-.06),Jx.steel);p.castShadow=!0,s.bolt.add(p)}e&&await Promise.all([...new Set(n.gun=s.body.children.concat(s.mag.children,s.bolt.children).flatMap(d=>["map","normalMap","roughnessMap"].map(p=>d.material[p])).filter(Boolean))].map(KT));let a=Er[i].quay?s.bolt:s.body,l=Er[i].quay&&new dn().setFromObject(s.bolt).getCenter(new N);r.setFromObject(a);let c=r.min.z,h=new N,u=0;for(let d of a.children){let p=d.geometry.attributes.position;for(let y=0;y<p.count;y++)p.getZ(y)<c+.012&&(h.add(o.fromBufferAttribute(p,y)),u++)}h.divideScalar(u||1),h.x=0,h.z=c-.01;let f=Er[i].pump?null:s.mag.children.length?new dn().setFromObject(s.mag).getCenter(new N):null;da[i]={id:i,grip:[-.03,-.035],fore:[0,0],...Er[i],P:s,muzV:h,magC:f,ax:l,magB:s.mag.children.length?new dn().setFromObject(s.mag):null,bh:Er[i].bolt&&Kx(s.bolt)}}}function $s(i,e){let t=da[i],n=new Mt,s=a=>new N(0,a[1],-a[0]);if(!t&&ju[i]&&(t=da[ju[i]]),!t){let a=$T[i](),l={body:a.b.mesh(),mag:new Mt,bolt:new Mt};l.lod=l.body,t=da[i]={...a,r:[.045,-.03,.12],l:[-.07,-.03,.1],P:l,muzV:s(a.muz)}}let r=t.P.mag.clone(),o=t.P.bolt.clone();return e?n.add(t.P.lod.clone()):n.add(t.P.body.clone(),r,o),Object.assign(n,{wid:i,mag:r,bolt:o,info:t,muz:t.muzV.clone(),grip:s(t.grip),fore:s(t.fore)})}var JT={fingers:[0,-.41,-.91],thumb:[0,.91,-.41],curl:[[25,40,30],65,70,75],thumbCurl:[28,30,30],thumbFold:48},QT={fingers:[.94,.09,-.33],thumb:[-.25,.3,-.92],curl:[50,55,60,65],thumbCurl:[5,10,10],thumbFold:0},jT={fingers:[.15,-.45,-.88],thumb:[.1,.88,-.45],curl:[55,60,65,70],thumbCurl:[10,15,15],thumbFold:10},eE={fingers:[0,-.41,-.91],thumb:[0,.91,-.41],curl:[58,65,70,75],thumbCurl:[28,30,30],thumbFold:48},tE={fingers:[.12,-.22,-.97],thumb:[.99,0,.1],curl:[52,56,60,64],thumbCurl:[20,25,25],thumbFold:20},ef=i=>br[i.id]?{right:$p(i.id,"r"),left:$p(i.id,"l")}:{right:{pos:i.r,...JT,...i.nade?{curl:[45,48,52,56]}:i.knife?{curl:[62,68,72,76]}:i.c4?{curl:[30,32,34,36]}:{}},left:i.l?{pos:[...i.l],...i.vg?eE:i.quay?tE:i.pistol||i.c4?jT:QT}:null};var ms=(i,e="")=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><defs>${e}</defs>${i}</svg>`),ma=(i,e,t=0,n=1)=>`<linearGradient id="${i}" x1="0" y1="0" x2="${t}" y2="${n}">${e.map(([s,r])=>`<stop offset="${s}" stop-color="${r}"/>`).join("")}</linearGradient>`,tf=(i,e,t="")=>`<radialGradient id="${i}" ${t}>${e.map(([n,s,r=1])=>`<stop offset="${n}" stop-color="${s}" stop-opacity="${r}"/>`).join("")}</radialGradient>`,o1=(i,e)=>Array.from({length:i},(t,n)=>{let[s,r]=e(n);return`${(120+Math.sin(r)*s).toFixed(1)},${(120-Math.cos(r)*s).toFixed(1)}`}).join(" "),zn={steel:["#f7fbff","#aebbc6","#566470","#141b21","#bfe0ff"],gold:["#fff6cf","#f7bf3a","#a65c08","#2b1503","#ffb52e"],bronze:["#ffe6cc","#d68a4a","#7c3d14","#241005","#ff9a4a"],red:["#ffd9cc","#f0482c","#8a0f0a","#260303","#ff4a26"],violet:["#f6dcff","#b25cf0","#4c1590","#140327","#c070ff"]},s1="M120 44C80 44 59 72 59 105c0 19 7 31 16 38l2 15q1 8 9 9l68 0q8-1 9-9l2-15c9-7 16-19 16-38C181 72 160 44 120 44Z",nE="M76 108q3-12 19-7l16 9q1 17-14 20-19 1-21-22Z",jp=i=>i+`<g transform="matrix(-1 0 0 1 240 0)">${i}</g>`;function nf(i,e,t=""){return`<g transform="${t}"><path d="${s1}" fill="${i[3]}" stroke="${i[3]}" stroke-width="11" stroke-linejoin="round"/><path d="${s1}" fill="url(#k1)"/><path d="M120 44C80 44 59 72 59 105c0 19 7 31 16 38l2 15q1 8 9 9h10c-14-20-26-44-22-70 4-26 22-44 46-53Z" fill="${i[2]}" opacity=".28"/><path d="M96 58c-14 6-23 18-26 32 10-14 24-24 44-27 8-2 6-9-2-9-6 0-11 2-16 4Z" fill="#fff" opacity=".7"/>
  ${jp(`<path d="M68 100q14-12 44 6l-3 6q-22-14-38-4Z" fill="${i[2]}"/><path d="${nE}" fill="${i[3]}"/><path d="M82 112q3-6 12-3l9 5q-1 8-9 9-10 1-12-11Z" fill="url(#ey)"/><path d="M73 140q10 6 16 4l-4 12q-7-2-9-6Z" fill="${i[2]}" opacity=".55"/>`)}
  <path d="M120 124l-9 17q3 4 9 1 6 3 9-1Z" fill="${i[3]}"/><path d="M84 150h72v5H84Z" fill="${i[3]}" opacity=".85"/>${[92,104,116,128,140,148].map((n,s)=>s<5?`<path d="M${n+(s>2,0)} 148v19" stroke="${i[3]}" stroke-width="3.2"/>`:"").join("")}
  ${e?`<g transform="translate(136 76)"><path d="M0 0l19-14-6 13 17 5-19 3 8 15-15-10-5 17-3-18-15 8 9-13-18-4 17-3-8-15Z" fill="${i[3]}"/><circle r="9.5" fill="#050303"/><circle r="9.5" fill="none" stroke="${i[0]}" stroke-width="2"/><path d="M-4 9q-2 14 1 22 3-10 3-21Z" fill="#c81208"/></g>`:""}</g>`}var ic=(i,e)=>ma("k1",[[0,i[0]],[.45,i[1]],[1,i[2]]])+tf("ey",[[0,"#fff"],[.35,e],[1,e,0]]),a1=i=>`<path d="M120 22l74 24v62c0 52-34 86-74 108-40-22-74-56-74-108V46Z" fill="${i[3]}" stroke="${i[3]}" stroke-width="8" stroke-linejoin="round"/><path d="M120 26l70 23v59c0 49-32 82-70 103-38-21-70-54-70-103V49Z" fill="url(#p1)"/><path d="M120 40l57 18v50c0 41-26 69-57 87-31-18-57-46-57-87V58Z" fill="${i[3]}"/><path d="M120 46l51 17v45c0 37-23 62-51 79Z" fill="#fff" opacity=".06"/><path d="M50 49l70-23v8L56 55v50l-6 3Z" fill="#fff" opacity=".55"/>`,l1=i=>ma("p1",[[0,i[0]],[.35,i[1]],[.5,i[2]],[.7,i[1]],[1,i[2]]],.7);function c1(i){let e="";for(let t=0;t<5;t++){let n=98-t*13,s=74+t*19;e+=`<path d="M168 ${s}q${n*.5} ${-30+t*4} ${n*.72} ${-32+t*8}q${-n*.08} 22 ${-n*.42} ${34-t}q${-n*.2} 8 ${-n*.3} 8Z" fill="url(#w1)" stroke="${i[3]}" stroke-width="4" stroke-linejoin="round"/><path d="M172 ${s}q${n*.42} ${-24+t*4} ${n*.6} ${-28+t*7}" fill="none" stroke="#fff" stroke-width="2" opacity=".65"/>`}return ms(jp(e),ma("w1",[[0,i[0]],[.5,i[1]],[1,i[2]]]))}var h1=i=>ms(`<circle cx="120" cy="120" r="118" fill="url(#b0)"/><polygon points="${o1(48,e=>[e%2?46:[118,84,104,74][(e>>1)%4],e*Math.PI/24])}" fill="url(#b1)"/>`,tf("b0",[[0,i[4],.75],[.55,i[4],.22],[1,i[4],0]])+tf("b1",[[0,"#fff"],[.42,i[4],.95],[1,i[4],0]])),iE=i=>ms(`<g fill="none"><circle cx="120" cy="120" r="97" stroke="${i[3]}" stroke-width="13"/><circle cx="120" cy="120" r="97" stroke="url(#r1)" stroke-width="7"/><circle cx="120" cy="120" r="84" stroke="${i[1]}" stroke-width="2" stroke-dasharray="3 8.3" opacity=".9"/></g>${[0,90,180,270].map(e=>`<g transform="rotate(${e} 120 120)"><path d="M112 4h16l-4 36h-8Z" fill="${i[3]}"/><path d="M115 7h10l-3 29h-4Z" fill="${i[0]}"/><path d="M120 52v14" stroke="${i[4]}" stroke-width="4"/></g>`).join("")}`,ma("r1",[[0,i[0]],[.5,i[1]],[1,i[2]]],1)),sE=ms(jp('<path d="M120 214c-52-4-84-34-86-76-1-24 12-36 14-60 10 10 14 20 13 32 10-14 14-36 8-62 24 18 34 42 32 66 8-6 14-18 14-30 10 16 15 30 5 46Z" fill="url(#f1)"/><path d="M120 204c-38-4-62-26-62-56 0-14 7-22 9-36 9 10 10 20 9 28 10-10 15-24 13-42 16 16 22 34 18 52l13 10Z" fill="url(#f2)"/>'),ma("f1",[[0,"#ffb21e"],[.45,"#ff5a12"],[1,"#a80f06"]])+ma("f2",[[0,"#fff3b0"],[.5,"#ffc02e"],[1,"#ff6a10"]])),rE=i=>`<g transform="rotate(38 120 120)"><path d="M120 34l15 26v74h-30V60Z" fill="${i[3]}" stroke="${i[3]}" stroke-width="7" stroke-linejoin="round"/><path d="M120 37l13 24v72h-13Z" fill="${i[1]}"/><path d="M120 37l-13 24v72h13Z" fill="${i[0]}"/><path d="M117 64h6v58h-6Z" fill="${i[2]}"/><rect x="92" y="132" width="56" height="13" rx="5" fill="url(#k1)" stroke="${i[3]}" stroke-width="4"/><rect x="110" y="145" width="20" height="42" rx="6" fill="#3a2418" stroke="${i[3]}" stroke-width="4"/><path d="M111 154h18M111 163h18M111 172h18" stroke="${i[1]}" stroke-width="3"/><circle cx="120" cy="192" r="8" fill="url(#k1)" stroke="${i[3]}" stroke-width="4"/></g>`,oE=i=>`<polygon points="${o1(24,e=>[e%2?48:82-e%4*6,e*Math.PI/12+.1])}" fill="url(#n1)" stroke="${i[3]}" stroke-width="4" stroke-linejoin="round"/><g transform="rotate(14 120 124)"><path d="M106 78h28v16h-28Z" fill="${i[1]}" stroke="${i[3]}" stroke-width="5"/><path d="M130 74q26 4 30 42l-8 2q-6-28-24-30Z" fill="${i[0]}" stroke="${i[3]}" stroke-width="4"/><ellipse cx="120" cy="132" rx="35" ry="41" fill="#46592c" stroke="${i[3]}" stroke-width="6"/><path d="M92 114h56M87 132h66M92 150h56M108 96v74M132 96v74" stroke="#26331a" stroke-width="4"/><path d="M96 116q6-14 18-17" stroke="#c4d89a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="78" r="10" fill="none" stroke="${i[0]}" stroke-width="5"/></g>`,aE={},Zs=(i,e)=>aE[i]??=e();function pa(i){let e=Math.min(i.n||1,6),t=e>1,n=t?["","","bronze","steel","gold","red","violet"][e]:i.h?"gold":"steel",s=zn[n],r=i.w=="knife"?"dao":["he","c4"].includes(i.w)?"no":i.h?"dau":"thuong",o=[["tia",Zs("b"+(i.h?"dau":n),()=>h1(i.h?{...s,4:"#ff8a1e"}:s))]];return i.h?o.push(["lua",sE],["vong",Zs("r"+n,()=>iE(s))]):o.push(["canh",Zs("w"+n,()=>c1(s))]),o.push(["loi",Zs("c"+n+r,()=>r=="dau"?ms(nf(s,1,"translate(4 6) scale(.966)"),ic(s,"#ff3a12")):ms(a1(s)+(r=="dao"?`<g transform="translate(20 18) scale(.83)">${rE(zn.steel)}</g>`:r=="no"?`<g transform="translate(19 14) scale(.84)">${oE(zn.gold)}</g>`:nf(s,0,"translate(38 34) scale(.68)")),l1(s)+ic(r=="thuong"?s:zn.steel,s[4])+tf("n1",[[0,"#fff6c0"],[.5,"#ffb01e"],[1,"#e2380c"]])))]),o}var sf=i=>Zs("m"+i,()=>i?ms(`<g fill="none" stroke="#ffc93c" stroke-width="12"><circle cx="120" cy="120" r="104"/><path d="M120 0v30M120 210v30M0 120h30M210 120h30"/></g>${nf(zn.gold,1,"translate(-7 -6) scale(1.06)")}`,ic(zn.gold,"#ff3a12")):ms(nf(zn.steel,0,"translate(-12 -4) scale(1.1)"),ic(zn.steel,"#9fd0ff"))),u1=()=>{for(let i of[0,1]){new Image().src=sf(i);for(let e=1;e<7;e++)for(let[,t]of pa({h:i,n:e}))new Image().src=t}},f1=i=>i.n>1?["","","DOUBLE KILL","TRIPLE KILL","ULTRA KILL","UNBELIEVABLE","GODLIKE"][Math.min(i.n,6)]:i.w=="knife"?"KNIFE KILL":i.w=="he"?"GRENADE KILL":i.h?"HEADSHOT":"KILL",bn=i=>`stroke="${i[3]}" stroke-width="5" stroke-linejoin="round"`,r1="M134 50l-52 78h30l-16 60 64-84h-34l18-54Z",Qp=(i,e,t,n=5)=>Array.from({length:n*2},(s,r)=>{let o=r*Math.PI/n,a=r%2?t*.45:t;return`${(i+Math.sin(o)*a).toFixed(1)},${(e-Math.cos(o)*a).toFixed(1)}`}).join(" "),lE={mvp:i=>`<path d="M66 92l26 26 28-46 28 46 26-26-10 74H76Z" fill="url(#k1)" ${bn(i)}/><path d="M76 172h88v15H76Z" fill="${i[1]}" ${bn(i)}/><path d="M80 158l-6-50 18 18 28-44" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>${[[66,88],[120,68],[174,88]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="9" fill="${i[0]}" ${bn(i)}/>`).join("")}<circle cx="120" cy="146" r="11" fill="#d8261c" ${bn(i)}/><circle cx="96" cy="150" r="7" fill="#2f8fe0" ${bn(i)}/><circle cx="144" cy="150" r="7" fill="#2f8fe0" ${bn(i)}/><path d="M114 142q3-5 8-4" stroke="#fff" stroke-width="3" fill="none"/>`,chuoi:i=>`<path d="${r1}" transform="translate(6 7)" fill="${i[3]}"/><path d="${r1}" fill="url(#k1)" ${bn(i)}/><path d="M128 66l-32 52h26" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`,hotro:i=>`<path d="M102 66h36v34h34v36h-34v34h-36v-34H68v-36h34Z" fill="#f4faf5" ${bn(i)}/><path d="M108 72h24v34h34v24h-34v34h-24v-34H74v-24h34Z" fill="#2fa85a"/><path d="M108 72h24v34h34v8h-42V84h-16Z" fill="#fff" opacity=".3"/>`,xa:i=>[[-34,12,-9],[0,0,0],[34,12,9]].map(([e,t,n])=>`<g transform="translate(${e} ${t}) rotate(${n} 120 120)"><path d="M107 104q0-28 13-46 13 18 13 46Z" fill="#c8794a" ${bn(i)}/><path d="M105 104h30v62h-30Z" fill="url(#k1)" ${bn(i)}/><path d="M103 166h34v11h-34Z" fill="${i[1]}" ${bn(i)}/><path d="M112 108v54" stroke="#fff" stroke-width="5" opacity=".6"/></g>`).join(""),bia:i=>`${[[60,"#f4f1e6"],[47,"#c8281c"],[34,"#f4f1e6"],[21,"#c8281c"],[9,"#ffd24a"]].map(([e,t])=>`<circle cx="120" cy="122" r="${e}" fill="${t}" ${e==60?bn(i):""}/>`).join("")}${[[98,100],[142,96],[128,128],[94,142],[150,140],[116,164]].map(([e,t])=>`<path d="M${e} ${t}l11-8-4 9 10 3-11 2 4 9-9-6-3 10-2-11-9 4 6-8-10-3 10-2-4-9Z" fill="#1c1410"/><circle cx="${e}" cy="${t}" r="5.5" fill="#000"/>`).join("")}`,c4:i=>`<path d="M72 86h96v72H72Z" fill="#c9a578" ${bn(i)}/><path d="M72 104h96M72 122h96M72 140h96" stroke="#8a6a44" stroke-width="4"/><path d="M88 80h16v84H88ZM136 80h16v84h-16Z" fill="#23282c"/><rect x="96" y="96" width="48" height="50" rx="5" fill="#1b2024" ${bn(i)}/><rect x="102" y="102" width="36" height="16" fill="#3a0d08"/><path d="M107 106v8M115 106v8M125 106v8M133 106v8" stroke="#ff4a2a" stroke-width="4"/>${[0,1,2,3,4,5].map(e=>`<rect x="${103+e%3*12}" y="${124+(e/3|0)*10}" width="9" height="7" fill="#8b979e"/>`).join("")}<path d="M96 88q24-34 48-6" fill="none" stroke="#d8261c" stroke-width="5"/><circle cx="146" cy="82" r="7" fill="#ff5a3a" ${bn(i)}/>`},cE={mvp:["gold","MVP C\u1EE6A TR\u1EACN",i=>""],hs:["gold","VUA HEADSHOT",i=>i+" ph\xE1t tr\xFAng \u0111\u1EA7u"],dao:["steel","VUA DAO",i=>i+" m\u1EA1ng b\u1EB1ng dao"],chuoi:["violet","LI\xCAN HO\xC0N",i=>"H\u1EA1 "+i+" m\u1EA1ng li\u1EC1n tay"],luu:["bronze","TR\xD9M L\u1EF0U \u0110\u1EA0N",i=>i+" m\u1EA1ng b\u1EB1ng l\u1EF1u \u0111\u1EA1n"],c4:["red","CHUY\xCAN GIA C4",i=>i+" l\u1EA7n \u0111\u1EB7t, g\u1EE1 bom"],hotro:["steel","\u0110\u1ED2NG \u0110\u1ED8I QU\u1ED0C D\xC2N",i=>i+" l\u1EA7n h\u1ED7 tr\u1EE3"],xa:["bronze","M\xC1Y X\u1EA2 \u0110\u1EA0N",i=>i.toLocaleString("vi")+" s\xE1t th\u01B0\u01A1ng"],bia:["red","BIA \u0110\u1EE0 \u0110\u1EA0N",i=>"Hy sinh "+i+" l\u1EA7n"]},d1=(i,e)=>{let[t,n,s]=cE[i],r=zn[t];return{t:n,d:s(e),l:i=="hs"?pa({h:1,n:1}):i=="dao"?pa({w:"knife",n:1}):i=="luu"?pa({w:"he",n:1}):[["tia",Zs("b"+t,()=>h1(r))],["canh",Zs("w"+t,()=>c1(r))],["loi",Zs("v"+i,()=>ms(a1(r)+`<g transform="translate(${i=="mvp"?"13 13) scale(.89":"24 21) scale(.8"})">${lE[i](i=="mvp"?zn.gold:zn.steel)}</g>`,l1(r)+ic(i=="mvp"||i=="chuoi"||i=="xa"?zn.gold:zn.steel,"#fff")))]]}},em=i=>Zs("l"+i,()=>{let e=zn.gold,t=zn.steel,n=zn.bronze,s=(a,l)=>Array.from({length:a},(c,h)=>`<path d="M58 ${182-h*34}l62-34 62 34v-20l-62-34-62 34Z" fill="${l[1]}" ${bn(l)}/>`).join(""),r=(a,l,c)=>Array.from({length:a},(h,u)=>`<polygon points="${Qp(120+(u-(a-1)/2)*52,c,a>2?28:32)}" fill="${l[1]}" ${bn(l)}/>`).join(""),o=(a,l)=>Array.from({length:a},(c,h)=>`<path d="M54 ${158+h*22}h132v13H54Z" fill="${l[1]}" ${bn(l)}/>`).join("");return ms(`<path d="M34 34h172v124l-86 60-86-60Z" fill="${i>11?"#5a0f0c":i>8?"#6a1a12":i>5?"#23405a":"#33432c"}" stroke="${i>5?e[1]:"#8b9a7a"}" stroke-width="9" stroke-linejoin="round"/><g transform="translate(0 -2)">`+(i==0?'<circle cx="120" cy="118" r="26" fill="#a5b494"/>':i<3?s(i,n):i<6?s(i-2,i==5?e:t):i<9?r(i-5,t,104)+o(1,t):i<12?r(i-8,e,100)+o(2,e):`<polygon points="${Qp(120,118,74)}" fill="${e[1]}" ${bn(e)}/><polygon points="${Qp(120,118,36)}" fill="${e[0]}"/>`)+"</g>")});var rf=Math.PI/180,uE=["Index","Middle","Ring","Pinky"],sc=new N,fE=new N,dE=new N,pE=new N,rc=new it,mE=new it,p1=new Ue,m1=new Ue;function of(i,e,t,n,s){let r=(o,a,l)=>{let c=dE.copy(o).normalize(),h=pE.crossVectors(c,a).normalize(),u=fE.crossVectors(h,c);return l.makeBasis(c,u,h)};return r(i,e,p1),r(t,n,m1),s.setFromRotationMatrix(m1.multiply(p1.transpose()))}function gE(i,e,t){let n=i.skeleton,s=i.geometry,r=s.attributes.position,o=s.attributes.skinIndex,a=s.attributes.skinWeight,l=h=>new N().setFromMatrixPosition(h.matrixWorld),c=new Int16Array(r.count);for(let h=0;h<r.count;h++){let u=-1;for(let f=0;f<4;f++){let d=a.getComponent(h,f);d>u&&(u=d,c[h]=o.getComponent(h,f))}}for(let h of["R","L"]){let u=e(`UpperArm.${h}`),f=e(`LowerArm.${h}`),d=e(`Wrist.${h}`),p=l(u),y=l(f),g=l(d),x=y.clone().sub(p),S=x.length();x.divideScalar(S);let E=g.clone().sub(y),_=E.length();E.divideScalar(_);let b=n.bones.indexOf(u),v=n.bones.indexOf(f),m=new Set;d.traverse(T=>{T.isBone&&m.add(n.bones.indexOf(T))});let M=new N,w=new N;for(let T=0;T<r.count;T++){let C=c[T];if(C!==b&&C!==v&&!m.has(C))continue;M.fromBufferAttribute(r,T);let L=C===v?pn.clamp(w.subVectors(M,y).dot(E),0,_):_;M.addScaledVector(x,(t-1)*(C===b?pn.clamp(w.subVectors(M,p).dot(x),0,S):S)),C!==b&&M.addScaledVector(E,(t-1)*L),r.setXYZ(T,M.x,M.y,M.z)}for(let[T,C]of[[f,x.clone().multiplyScalar((t-1)*S)],[d,E.clone().multiplyScalar((t-1)*_)]])T.position.copy(T.parent.worldToLocal(l(T).add(C))),T.updateMatrixWorld(!0)}r.needsUpdate=!0,s.computeBoundingSphere(),n.calculateInverses()}var af=class{constructor(e,t={},n){this.root=new Mt,this.root.name="ViewArms";let s=e.scene,r=null;if(s.traverse(p=>{p.isSkinnedMesh&&!r&&(r=p)}),!r)throw new Error("arms model without a skinned mesh");this.model=s;let o=r.skeleton,a=p=>o.bones.find(y=>y.name===Pt.sanitizeNodeName(p));o.pose(),s.updateMatrixWorld(!0);let l=p=>new N().setFromMatrixPosition(p.matrixWorld);(t.stretch??1)!==1&&gE(r,a,t.stretch);let c=p=>p.getWorldQuaternion(new it);this.sides={};for(let p of["R","L"]){let y={s:p,sign:p==="R"?1:-1};if(y.upper=a(`UpperArm.${p}`),y.lower=a(`LowerArm.${p}`),y.wrist=a(`Wrist.${p}`),!y.upper||!y.lower||!y.wrist)throw new Error(`arms model: missing ${p} arm bones`);y.fingers=uE.map(m=>[1,2,3].map(M=>a(`${m}${M}.${p}`)).filter(Boolean)),y.thumb=[1,2,3].map(m=>a(`Thumb${m}.${p}`)).filter(Boolean);let g=l(y.upper),x=l(y.lower),S=l(y.wrist);y.lenU=x.distanceTo(g),y.lenF=S.distanceTo(x),y.shoulder0=y.upper.position.clone(),y.qU=c(y.upper),y.qF=c(y.lower),y.qW=c(y.wrist),y.lowerBind=y.lower.matrixWorld.clone(),y.wristBind=S.clone(),y.dU0=x.clone().sub(g).normalize(),y.dF0=S.clone().sub(x).normalize();let E=m=>y.fingers[m]?.[0]?l(y.fingers[m][0]):S.clone();y.dH0=E(1).sub(S).normalize(),y.t0=E(0).sub(E(3)),y.t0.addScaledVector(y.dH0,-y.t0.dot(y.dH0)).normalize();let _=new N().crossVectors(y.dH0,y.t0).multiplyScalar(-y.sign);y.fwd0=new N(0,0,1),y.rest=new Map,y.curlAxis=new Map;let b=[...y.fingers,y.thumb];for(let m of b)m.forEach((M,w)=>{let T=m[w+1]??null,C=T?l(T).sub(l(M)):l(M).sub(l(m[w-1]??y.wrist)),L=new N().crossVectors(m===y.thumb?y.dH0:C.normalize(),_).normalize();y.rest.set(M,M.quaternion.clone()),y.curlAxis.set(M,L.applyQuaternion(c(M).invert()))});y.thumbAxis=new Map;let v=new N().crossVectors(y.t0,_).normalize();for(let m of y.thumb)y.thumbAxis.set(m,v.clone().applyQuaternion(c(m).invert()));this.sides[p]=y}r.frustumCulled=!1,s.traverse(p=>{p.isMesh&&(p.castShadow=!1),p.material&&(p.material.envMapIntensity=t.envMap??1)});let h=l(this.sides.R.upper).add(l(this.sides.L.upper)).multiplyScalar(.5);s.rotation.y=Math.PI-(t.yaw??0)*rf,s.scale.setScalar(t.scale??1);let u=new N(0,...(t.shoulder??[0,-.26,.02]).slice(1));s.position.copy(u).sub(h.applyQuaternion(s.quaternion).multiplyScalar(s.scale.x)),this.root.add(s),n.add(this.root),this.pole=new N(...t.pole??[.5,-1,.15]),this.reach=t.reach??.1,this.mesh=r;let f=()=>new N,d=()=>new it;this._t={T:f(),fingers:f(),thumb:f(),S:f(),E:f(),W:f(),n:f(),m:f(),dU:f(),dF:f(),bend:f(),fwd0:f(),along:f(),t0:f(),rootQ:d(),camQ:d(),wq:d(),g:d(),g2:d()}}set visible(e){this.root.visible=e}get visible(){return this.root.visible}update(e,t,{leftAway:n=0,awayOffset:s=null}={}){let r=this._t;this.root.updateMatrixWorld(!0),this.model.getWorldQuaternion(r.rootQ),e.getWorldQuaternion(r.wq),this.root.parent.getWorldQuaternion(r.camQ);for(let o of Object.values(this.sides)){let a=o.s==="R"?t?.right:t?.left;a?(a.cam&&r.wq.copy(r.camQ),r.T.fromArray(a.pos).applyMatrix4(a.cam?this.root.parent.matrixWorld:e.matrixWorld),r.fingers.fromArray(a.fingers).applyQuaternion(r.wq).normalize(),r.thumb.fromArray(a.thumb).applyQuaternion(r.wq),n>0&&o.s==="L"&&s&&r.T.addScaledVector(sc.copy(s).applyQuaternion(r.camQ),n)):(o.upper.getWorldPosition(r.T).add(sc.set(.05*o.sign,-.5,.05).applyQuaternion(r.camQ)),r.fingers.set(0,-1,0).applyQuaternion(r.camQ),r.thumb.set(0,0,-1).applyQuaternion(r.camQ)),e.getWorldQuaternion(r.wq),r.vai=a?.vai,r.khuyu=a?.khuyu,r.td=a?.td||0,this._solve(o,r),this._curl(o,a)}}_solve(e,t){let{T:n,fingers:s,thumb:r,rootQ:o,camQ:a,S:l,E:c,W:h,n:u,m:f,dU:d,dF:p,bend:y,fwd0:g,along:x,t0:S,g:E,g2:_}=t,b=this.model.scale.x,v=e.lenU*b,m=e.lenF*b;e.upper.position.copy(e.shoulder0),this.vai?(l.fromArray(t.vai||this.vai[e.s]).applyMatrix4(this.root.parent.matrixWorld),e.upper.position.copy(e.upper.parent.worldToLocal(u.copy(l)))):e.upper.parent.localToWorld(l.copy(e.shoulder0));let M=l.distanceTo(n)-(v+m)*.955;M>0&&(l.addScaledVector(u.subVectors(n,l).normalize(),Math.min(M,this.reach)),e.upper.position.copy(e.upper.parent.worldToLocal(u.copy(l)))),e.upper.updateMatrixWorld(!0);let w=pn.clamp(u.subVectors(n,l).length(),Math.abs(v-m)+1e-4,v+m-1e-4);u.normalize(),this.khuyu?f.fromArray(t.khuyu||this.khuyu[e.s]):(f.copy(this.pole),e.sign<0&&(f.x=-f.x)),f.applyQuaternion(a),f.addScaledVector(u,-f.dot(u)).normalize();let T=(v*v+w*w-m*m)/(2*v*w);c.copy(l).addScaledVector(u,v*T).addScaledVector(f,v*Math.sqrt(Math.max(0,1-T*T))),h.copy(l).addScaledVector(u,w),g.copy(e.fwd0).applyQuaternion(o),S.copy(e.t0).applyQuaternion(o),d.subVectors(c,l).normalize(),y.subVectors(h,c).addScaledVector(d,-y.dot(d)),of(x.copy(e.dU0).applyQuaternion(o),g,d,y,E),this._setWorld(e.upper,mE.copy(E).multiply(o).multiply(e.qU)),p.subVectors(h,c);{let C=t.td,L=Math.acos(pn.clamp(p.dot(s)/p.length(),-1,1)),P=(L-.72)*C;C>0&&P>0&&(sc.crossVectors(s,p).normalize(),s.applyAxisAngle(sc,P),r.applyAxisAngle(sc,P))}e.gap=Math.acos(pn.clamp(p.dot(s)/p.length(),-1,1)),(e.dF1??=new N).copy(p).normalize(),(e.W1??=new N).copy(h),x.copy(e.dF0).applyQuaternion(o),of(x,g,p,y.copy(g).applyQuaternion(E),_),of(x,S,p,r,E),this._setWorld(e.lower,_.slerp(E,this.van??.5).multiply(o).multiply(e.qF)),of(x.copy(e.dH0).applyQuaternion(o),S,s,r,E),this._setWorld(e.wrist,E.multiply(o).multiply(e.qW))}_setWorld(e,t){e.parent.getWorldQuaternion(rc).invert(),e.quaternion.copy(rc.multiply(t)),e.updateMatrixWorld(!0)}_curl(e,t){let n=t?.curl??[25,30,35,40];e.fingers.forEach((o,a)=>{let l=Array.isArray(n[a])?n[a]:[n[a],n[a],n[a]];o.forEach((c,h)=>c.quaternion.copy(e.rest.get(c)).multiply(rc.setFromAxisAngle(e.curlAxis.get(c),(l[h]??l[0])*rf)))});let s=t?.thumbCurl??[10,10,10],r=t?.thumbFold??20;e.thumb.forEach((o,a)=>{o.quaternion.copy(e.rest.get(o)),a===0&&o.quaternion.multiply(rc.setFromAxisAngle(e.thumbAxis.get(o),r*rf)),o.quaternion.multiply(rc.setFromAxisAngle(e.curlAxis.get(o),(s[a]??0)*rf))})}};var xE={R:[.2,-.12,.3],L:[-.24,-.3,.02]},_E={R:[.9,-.62,.1],L:[-.75,-.75,.1]},yE={long:[.112,-.134,-.305,.008,.065,-.045],pistol:[.082,-.1,-.355,.025,.1,-.05],knife:[.14,-.135,-.36,-.5,.28,.1],nade:[.13,-.125,-.4,0,.02,0],c4:[.02,-.165,-.5,.4,0,0]},vE={awm:[.112,-.15,-.31,.008,.06,-.04],m870:[.112,-.13,-.31,.008,.06,-.04],mp5:[.112,-.146,-.31,.008,.065,-.045],aa12:[.12,-.205,-.33,.008,.06,-.04],bullpup:[.12,-.215,-.32,.008,.06,-.04],m60:[.125,-.235,-.34,.008,.06,-.04],g3:[.112,-.172,-.31,.008,.062,-.045],type89:[.112,-.142,-.31,.008,.065,-.045],pm9:[.112,-.15,-.34,.008,.07,-.045],spr:[.112,-.152,-.31,.008,.06,-.04],magnum:[.082,-.088,-.38,.025,.1,-.05],minigun:[.2,-.215,-.4,.22,.25,-.02],m4a1:[.115,-.145,-.3,.008,.068,-.045]},x1=i=>vE[i.id]||yE[i.pistol?"pistol":i.knife?"knife":i.nade?"nade":i.c4?"c4":"long"];function _1(i,e){let t=new vi(16777215,2.5),n=new Bs(15922682,9207923,1),s=new vi(14674431,.9),r=new ti(16756832,0,3);if(s.position.set(-1.2,.55,.35),i.add(t,t.target,n,s,r),t.target.position.set(.05,-.14,-.42),e){t.castShadow=!0,t.shadow.mapSize.set(e,e);let o=t.shadow.camera;o.left=o.bottom=-.62,o.right=o.top=.62,o.near=.05,o.far=4,t.shadow.bias=-6e-4,t.shadow.normalBias=.0025,t.shadow.radius=3}return{sun:t,hemi:n,rim:s,fl:r}}function y1(i,e){let t=new yi,n=new ue(e.z).lerp(new ue("#aeb4ba"),.72),s=new ue(e.h).lerp(new ue("#c9c6c0"),.5),r=new ue(e.hg).lerp(new ue("#5d564e"),.5),o=new Fn(6,32,20),a=[],l=o.attributes.position,c=new ue;for(let d=0;d<l.count;d++){let p=l.getY(d)/6;p>0?c.copy(s).lerp(n,Math.sqrt(p)):c.copy(s).multiplyScalar(.55).lerp(r,Math.min(1,-p*3)).multiplyScalar(.7),a.push(c.r,c.g,c.b)}o.setAttribute("color",new Xe(a,3)),t.add(new Qe(o,new Vt({vertexColors:!0,side:rn})));let h=(d,p,y,g,x,S,E="#ffffff")=>{let _=new Qe(new Tn(d,p),new Vt({color:new ue(E).multiplyScalar(S),side:2}));_.position.set(y,g,x),_.lookAt(0,0,0),t.add(_)};h(5,1.5,-1,4.6,-1,6.5,e.sun),h(1,4,4.6,1.4,1,3.2),h(.7,4,-4.8,1,.4,3.6,"#e4eeff"),h(3,.5,.5,1.6,5,2.2);let u=new Ws(i),f=u.fromScene(t,.025).texture;return u.dispose(),f}function g1(i,e=.72){let t=i.attributes,n=[...i.index.array],s=["position","normal","uv"],r={},o=[...t.skinIndex.array],a=[];for(let y of s)r[y]=[...t[y].array];for(let y=0;y<t.skinWeight.count;y++)for(let g=0;g<4;g++)a.push(t.skinWeight.getComponent(y,g));let l=r.position,c=r.normal,h=r.uv,u=new Map,f=[],d=(y,g)=>{let x=y<g?y+"_"+g:g+"_"+y,S=u.get(x);if(S!==void 0)return S;S=l.length/3,u.set(x,S);let E=[0,0,0],_=[0,0,0];for(let T=0;T<3;T++)E[T]=(l[y*3+T]+l[g*3+T])/2,_[T]=c[y*3+T]+c[g*3+T];let b=[...E];for(let T of[y,g]){let C=0;for(let L=0;L<3;L++)C+=(E[L]-l[T*3+L])*c[T*3+L];for(let L=0;L<3;L++)b[L]-=C*c[T*3+L]*e/2*1}let v=Math.hypot(..._)||1;l.push(...b),c.push(_[0]/v,_[1]/v,_[2]/v),h.push((h[y*2]+h[g*2])/2,(h[y*2+1]+h[g*2+1])/2);let m=new Map;for(let T of[y,g])for(let C=0;C<4;C++){let L=a[T*4+C];L>0&&m.set(o[T*4+C],(m.get(o[T*4+C])||0)+L/2)}let M=[...m].sort((T,C)=>C[1]-T[1]).slice(0,4);for(;M.length<4;)M.push([0,0]);let w=M.reduce((T,C)=>T+C[1],0)||1;for(let[T,C]of M)o.push(T),a.push(C/w);return S};for(let y=0;y<n.length;y+=3){let[g,x,S]=n.slice(y,y+3),E=d(g,x),_=d(x,S),b=d(S,g);f.push(g,E,b,E,x,_,b,_,S,E,_,b)}let p=new bt;return p.setAttribute("position",new Xe(l,3)),p.setAttribute("normal",new Xe(c,3)),p.setAttribute("uv",new Xe(h,2)),p.setAttribute("skinIndex",new fr(o,4)),p.setAttribute("skinWeight",new Xe(a,4)),p.setIndex(f),p}function ME(i,e){let t=document.createElement("canvas"),n=t.width=i.width,s=t.height=i.height,r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let o=r.getImageData(0,0,n,s),a=o.data,l=e==1?[98,76,52]:[62,64,68],c=e==1?[1.12,.98,.78]:[.82,.92,1.1];for(let u=0;u<s;u++)for(let f=0;f<n;f++){let d=(u*n+f)*4,p=u/s,y=a[d],g=a[d+1],x=a[d+2];if(p>.705){let S=(y*.3+g*.59+x*.11)/112,E=Math.pow(Math.min(1.9,S),1.25);a[d]=l[0]*E,a[d+1]=l[1]*E,a[d+2]=l[2]*E}else if(p>.375){let S=y*.3+g*.59+x*.11;a[d]=Math.min(255,(S+(y-S)*.8)*1.1),a[d+1]=Math.min(255,(S+(g-S)*.8)*1.1),a[d+2]=Math.min(255,(S+(x-S)*.8)*1.12)}else a[d]=Math.min(255,y*c[0]),a[d+1]=Math.min(255,g*c[1]),a[d+2]=Math.min(255,x*c[2])}r.putImageData(o,0,0);let h=new Cn(t);return h.flipY=!1,h.colorSpace="srgb",h.anisotropy=8,h}function bE(i){let e=i.skeleton,t=i.geometry,n=t.attributes.position,s=t.attributes.skinIndex,r=t.attributes.skinWeight;e.pose(),i.updateWorldMatrix(!0,!0);for(let o of["R","L"]){let a=p=>e.bones.findIndex(y=>y.name==p+o),l=p=>new N().setFromMatrixPosition(new Ue().copy(e.boneInverses[p]).invert()),c=a("LowerArm"),h=a("Wrist"),u=l(h),f=u.clone().sub(l(c)).normalize(),d=new N;for(let p=0;p<n.count;p++){let y=0,g=-1,x=-1;for(let _=0;_<4;_++){let b=s.getComponent(p,_),v=r.getComponent(p,_);v<=0||(b==c&&(y+=v,g=_),b==h&&(y+=v,x=_))}if(y<.999&&!(y>.5))continue;let S=d.fromBufferAttribute(n,p).sub(u).dot(f);if(S<-.09||S>.05)continue;let E=pn.smoothstep(S,-.055,.032)*y;if(g<0){if(g=[0,1,2,3].find(_=>r.getComponent(p,_)<=0)??-1,g<0)continue;s.setComponent(p,g,c)}if(x<0){if(x=[0,1,2,3].find(_=>_!=g&&r.getComponent(p,_)<=0)??-1,x<0)continue;s.setComponent(p,x,h)}r.setComponent(p,x,E),r.setComponent(p,g,y-E)}}}function v1(i,e,t=!0){let n;i.scene.traverse(a=>{a.isSkinnedMesh&&(n=a)});let s=n.material.map.image;bE(n),t&&(n.geometry=g1(g1(n.geometry),.5));let r=new af(i,{shoulder:[0,-.2,.02],yaw:25,stretch:1.12,reach:2,pole:[.72,-1,.12]},e);r.vai=xE,r.khuyu=_E,r.van=.82,n=r.mesh,n.castShadow=n.receiveShadow=!0;let o={};return n.material.roughness=1,n.material.normalScale.set(1.25,1.25),n.material.normalMap&&(n.material.normalMap.anisotropy=8),r.team=a=>{a=a==1?1:2,r.tm!=a&&(r.tm=a,n.material.map=o[a]??=ME(s,a),n.material.needsUpdate=!0)},r.team(2),TE(r),r}var lf=new N,tm=new N,oc=new it,SE=[.42,.75];function M1(i,e,t){e.update(i,t);let n=e.sides.R,[s,r]=SE,o=n.gap;if(o<=s)return;let a=s+(r-s)*(1-Math.exp(-(o-s)/(r-s)));if(tm.fromArray(t.right.fingers).transformDirection(i.matrixWorld),lf.crossVectors(tm,n.dF1),lf.lengthSq()<1e-8)return;i.parent.getWorldQuaternion(oc).invert(),lf.normalize().applyQuaternion(oc);let l=i.parent.worldToLocal(tm.copy(n.W1));oc.setFromAxisAngle(lf,o-a),i.position.sub(l).applyQuaternion(oc).add(l),i.quaternion.premultiply(oc),i.updateMatrixWorld(!0),e.update(i,t)}function TE(i){let e=i.sides.L,t=e.wristBind.clone(),n=new Mt,s=(p,y,g,x)=>new Ht({color:p,roughness:y,metalness:g,...x}),r=(p,y,g=0,x=0)=>{let S=new Qe(p,y);S.position.set(0,g,x),S.castShadow=S.receiveShadow=!0,n.add(S)},o=new $e(.0298,.031,.017,32,1,!0);o.scale(1.12,1,.9),r(o,s(1513498,.8,0,{side:2}));let a=(p,y,g,x)=>{let S=new $e(p,p,y,28);S.rotateX(Math.PI/2),r(S,x,0,g)};a(.0155,.008,.0295,s(2763823,.35,.9)),a(.0138,.0085,.0302,s(724239,.12,.2));for(let p=0;p<12;p++){let y=p/12*6.283,g=new vt(.001,.0025,4e-4);g.rotateZ(-y);let x=new Qe(g,s(15266528,.4,0,{emissive:3359795}));x.position.set(Math.sin(y)*.0113,Math.cos(y)*.0113,.0346),n.add(x)}for(let[p,y]of[[.0065,.9],[.0095,-.6]]){let g=new vt(.0012,p,4e-4).translate(0,p/2,0);g.rotateZ(-y);let x=new Qe(g,s(16777215,.4,0));x.position.z=.0348,n.add(x)}let l=e.dF0.clone(),c=new N().crossVectors(e.dH0,e.t0).multiplyScalar(-e.sign),h=c.addScaledVector(l,-c.dot(l)).normalize(),u=new N().crossVectors(l,h),f=new Ue().makeBasis(u,l,h).setPosition(t.addScaledVector(l,-.052)),d=new Ue().copy(e.lowerBind).invert();n.applyMatrix4(d.multiply(f)),n.scale.multiply(new N(.98,1,.98)),e.lower.add(n),i.watch=n}var cf=class extends yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new vt;e.deleteAttribute("uv");let t=new Ht({side:rn}),n=new Ht,s=new ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fi(e,n,6),a=new zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Qe(e,ga(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,ga(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qe(e,ga(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qe(e,ga(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Qe(e,ga(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Qe(e,ga(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ga(i){return new Kr({color:0,emissive:16777215,emissiveIntensity:i})}function nm(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);if(i=="smoke")for(let r=0;r<26;r++){let o=Math.random()*6.3,a=Math.random()*30,l=64+Math.cos(o)*a,c=64+Math.sin(o)*a,h=18+Math.random()*16,u=t.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(255,255,255,.22)"),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.fillRect(0,0,128,128)}else if(i=="flash"){t.translate(64,64);for(let o=0;o<9;o++){t.rotate(6.283/9+Math.random()*.3);let a=30+Math.random()*32,l=t.createLinearGradient(0,0,a,0);l.addColorStop(0,"rgba(255,240,190,1)"),l.addColorStop(1,"rgba(255,130,20,0)"),t.fillStyle=l,t.beginPath(),t.moveTo(0,-7),t.lineTo(a,0),t.lineTo(0,7),t.fill()}let r=t.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,"#fff"),r.addColorStop(1,"rgba(255,170,50,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128)}else n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=new Cn(e);return s.colorSpace="srgb",s}var ac=class{constructor(e,t,n,s){this.max=s,this.l=[];let r=this.g=new Ml,o=new Tn(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv),this.a=new li(new Float32Array(s*4),4),this.c=new li(new Float32Array(s*4),4),this.r=new li(new Float32Array(s),1),r.setAttribute("a",this.a),r.setAttribute("c",this.c),r.setAttribute("r",this.r),this.m=new Qe(r,new en({transparent:!0,depthWrite:!1,blending:n?rs:mr,uniforms:{t:{value:t}},vertexShader:"attribute vec4 a,c;attribute float r;varying vec2 u;varying vec4 k;void main(){u=uv;k=c;vec4 p=viewMatrix*vec4(a.xyz,1.);float s=sin(r),q=cos(r);p.xy+=mat2(q,s,-s,q)*position.xy*a.w;p.z+=a.w*.15;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying vec4 k;void main(){vec4 x=texture2D(t,u);gl_FragColor=vec4(k.rgb,x.a*k.a);if(gl_FragColor.a<.004)discard;}"})),n&&(this.m.material.fragmentShader="uniform sampler2D t;varying vec2 u;varying vec4 k;void main(){vec4 x=texture2D(t,u);gl_FragColor=vec4(k.rgb*x.rgb,x.a*k.a);}"),this.m.frustumCulled=!1,this.m.renderOrder=n?6:5,e.add(this.m)}add(e){this.l.length>=this.max&&this.l.shift(),this.l.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.1,s1:.1,a:1,life:1,t:0,c:[1,1,1],rot:Math.random()*6.3,vr:0,fin:.01,...e})}update(e,t){let n=this.l,s=0;for(let r=0;r<n.length;r++){let o=n[r];if(o.t+=e,o.t>=o.life)continue;let a=Math.exp(-o.drag*e);o.vx*=a,o.vy=o.vy*a-o.g*e,o.vz*=a,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.g>0&&o.y<.02&&(o.y=.02,o.vy=0,o.vx*=.8,o.vz*=.8),o.rot+=o.vr*e,n[s++]=o}if(n.length=s,t){for(let r of n)r.d=(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2;n.sort((r,o)=>o.d-r.d)}for(let r=0;r<s;r++){let o=n[r],a=o.t/o.life,l=o.ease?1-Math.pow(1-Math.min(1,o.t/o.ease),3):a;this.a.setXYZW(r,o.x,o.y,o.z,o.s0+(o.s1-o.s0)*l),this.c.setXYZW(r,...o.c,o.a*Math.min(1,o.t/o.fin)*(o.hold?Math.min(1,(1-a)/(1-o.hold)):1-a)),this.r.setX(r,o.rot)}this.g.instanceCount=s,this.a.needsUpdate=this.c.needsUpdate=this.r.needsUpdate=!0}},$n=(i=1)=>(Math.random()*2-1)*i,hf=class{constructor(e){this.scene=e,this.smoke=new ac(e,nm("smoke"),!1,900),this.fire=new ac(e,nm("glow"),!0,700),this.mz=new ac(e,nm("flash"),!0,60),this.light=new ti(16756832,0,14,1.8),e.add(this.light),this.boomL=new ti(16747056,0,30,1.5),e.add(this.boomL);let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,30);s.addColorStop(0,"rgba(8,7,6,1)"),s.addColorStop(.22,"rgba(20,17,14,.95)"),s.addColorStop(.35,"rgba(120,108,92,.55)"),s.addColorStop(1,"rgba(90,80,70,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Cn(t);r.colorSpace="srgb",this.dec=new Fi(new Tn(.13,.13),new Vt({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),240),this.dec.frustumCulled=!1,this.dec.count=0,this.di=0,e.add(this.dec),this.tr=[];let o=new $e(.009,.009,1,5);o.rotateX(Math.PI/2),this.tm=new Fi(o,new Vt({color:new ue(5,3.6,1.6),transparent:!0,opacity:.7,blending:rs,depthWrite:!1}),80),this.tm.frustumCulled=!1,e.add(this.tm),this.sh=[];let a=new $e(.006,.006,.03,7);this.sm=new Fi(a,new Ht({color:13803587,metalness:.9,roughness:.3}),50),this.sm.frustumCulled=!1,e.add(this.sm),this.O=new zt,this.shake=0}clear(){for(let e of[this.smoke,this.fire,this.mz])e.l.length=0;this.dec.count=0,this.di=0}tracer(e,t){this.tr.length<80&&e.distanceTo(t)>3&&this.tr.push({a:e.clone(),d:t.clone().sub(e).normalize(),L:e.distanceTo(t),p:0})}muzzle(e,t=1,n=!0){this.mz.add({x:e.x,y:e.y,z:e.z,s0:.38*t,s1:.5*t,life:.05,c:[2.6,2.1,1.5],hold:.5}),this.smoke.add({x:e.x,y:e.y,z:e.z,vy:.4,s0:.1,s1:.5,a:.16,life:.5,c:[.8,.8,.8]}),n&&(this.light.position.copy(e),this.light.intensity=26)}shell(e,t){this.sh.push({p:e.clone(),v:t.clone().multiplyScalar(1.7+Math.random()).add(new N($n(.3),1.6+Math.random(),$n(.3))),r:Math.random()*6,t:0}),this.sh.length>50&&this.sh.shift()}impact(e,t,n){let s=this.O;s.position.set(e.x+t[0]*.006,e.y+t[1]*.006,e.z+t[2]*.006),s.up.set(0,t[1]?0:1,t[1]?1:0),s.lookAt(e.x+t[0],e.y+t[1],e.z+t[2]),s.rotateZ(Math.random()*6),s.scale.setScalar(.7+Math.random()*.5),s.updateMatrix(),this.dec.setMatrixAt(this.di,s.matrix),this.di=(this.di+1)%240,this.dec.count=Math.max(this.dec.count,this.di),this.dec.instanceMatrix.needsUpdate=!0,s.up.set(0,1,0);let r=n;for(let o=0;o<5;o++)this.smoke.add({x:e.x,y:e.y,z:e.z,vx:t[0]*(1+Math.random()*2)+$n(.6),vy:t[1]*2+$n(.6)+.4,vz:t[2]*(1+Math.random()*2)+$n(.6),drag:4,s0:.08,s1:.5+Math.random()*.4,a:.5,life:.5+Math.random()*.4,c:r});for(let o=0;o<5;o++)this.fire.add({x:e.x,y:e.y,z:e.z,vx:t[0]*3+$n(2.5),vy:t[1]*3+$n(2.5)+1,vz:t[2]*3+$n(2.5),g:9,s0:.05,s1:.015,life:.25+Math.random()*.2,c:[4,2.4,.8]})}hit(e){for(let t=0;t<9;t++)this.smoke.add({x:e.x,y:e.y,z:e.z,vx:$n(1.6),vy:$n(1.2)+.5,vz:$n(1.6),g:4,drag:2,s0:.07,s1:.28,a:.75,life:.35+Math.random()*.2,c:[.42,.03,.02]})}boom(e,t=1){this.boomL.position.set(e.x,e.y+1,e.z),this.boomL.intensity=260*t;for(let n=0;n<26;n++){let s=Math.random()*6.3,r=(2+Math.random()*6)*t;this.fire.add({x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(s)*r,vy:Math.random()*6*t,vz:Math.sin(s)*r,drag:4.5,s0:.8*t,s1:2.6*t,life:.3+Math.random()*.3,c:[4,1.9-Math.random()*.7,.5]})}for(let n=0;n<34;n++){let s=Math.random()*6.3,r=(1+Math.random()*5)*t;this.smoke.add({x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(s)*r,vy:.8+Math.random()*3.6*t,vz:Math.sin(s)*r,drag:2.6,s0:.8*t,s1:3.6*t,a:.6,life:1.4+Math.random()*1.6,vr:$n(.6),c:[.2,.18,.16]})}for(let n=0;n<40;n++)this.fire.add({x:e.x,y:e.y+.2,z:e.z,vx:$n(13),vy:Math.random()*11,vz:$n(13),g:14,s0:.09,s1:.02,life:.6+Math.random()*.6,c:[5,2.6,.8]})}flash(e){this.boomL.position.set(e.x,e.y+.5,e.z),this.boomL.intensity=500,this.fire.add({x:e.x,y:e.y+.3,z:e.z,s0:5,s1:7,life:.18,c:[8,8,9]})}cloud(e){for(let t=0;t<60;t++){let n=Math.random()*6.3,s=Math.sqrt(Math.random())*2.6,r=Math.random()*2.6;this.smoke.add({x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(n)*s*1.5,vz:Math.sin(n)*s*1.5,vy:r*1.5,drag:1.5,s0:.5,s1:3.6,ease:2,a:.85,life:13.5+Math.random()*2,hold:.85,vr:$n(.12),c:Array(3).fill(.62+Math.random()*.14)})}}update(e,t){this.smoke.update(e,t),this.fire.update(e),this.mz.update(e),this.light.intensity*=Math.exp(-e*40),this.boomL.intensity*=Math.exp(-e*9);let n=this.O,s=0;for(let r of this.tr)r.p+=e*170,r.p<r.L&&(this.tr[s++]=r);this.tr.length=s,this.tr.forEach((r,o)=>{let a=Math.min(3.5,r.L-r.p);n.position.copy(r.a).addScaledVector(r.d,r.p+a/2),n.lookAt(n.position.clone().add(r.d)),n.scale.set(1,1,a),n.updateMatrix(),this.tm.setMatrixAt(o,n.matrix)}),this.tm.count=s,this.tm.instanceMatrix.needsUpdate=!0,this.sh=this.sh.filter(r=>(r.t+=e)<4),this.sh.forEach((r,o)=>{r.v.y-=11*e,r.p.addScaledVector(r.v,e),r.p.y<r.fl+.01||r.fl===void 0&&r.p.y<.01?(r.p.y=(r.fl||0)+.01,r.v.y*=-.3,r.v.x*=.5,r.v.z*=.5):r.r+=e*14,n.position.copy(r.p),n.scale.setScalar(1),n.rotation.set(r.r,r.r*.7,1.57),n.updateMatrix(),this.sm.setMatrixAt(o,n.matrix)}),this.sm.count=this.sh.length,this.sm.instanceMatrix.needsUpdate=!0}};var oo,ff={},b1={1:[1,.6,.5],2:[.55,.8,1.35]},A1={1:[1.06,.84,.79],2:[.82,.94,1.14]},EE={1:14165532,2:1401048},mf=[["giap","L\xEDnh gi\xE1p"],["bodoi","B\u1ED9 \u0111\u1ED9i"],["nubodoi","N\u1EEF b\u1ED9 \u0111\u1ED9i"],["dacnhiem","\u0110\u1EB7c nhi\u1EC7m"],["codong","C\u01A1 \u0111\u1ED9ng"],["baove","B\u1EA3o v\u1EC7"],["canbo","C\xE1n b\u1ED9"],["lanhdao","L\xE3nh \u0111\u1EA1o"],["vanphong","Ch\u1ECB v\u0103n ph\xF2ng"],["ketoan","Ch\u1ECB k\u1EBF to\xE1n"],["kysu","K\u1EF9 s\u01B0"],["nukysu","N\u1EEF k\u1EF9 s\u01B0"],["thanhnien","Thanh ni\xEAn"]],Ks={Hips:"Pelvis",Spine:"Spine",Spine1:"Spine1",Spine2:"Spine2",Neck:"Neck",Head:"Head"};for(let[i,e]of[["Left","L"],["Right","R"]]){for(let[t,n]of[["Shoulder","Clavicle"],["Arm","UpperArm"],["ForeArm","Forearm"],["Hand","Hand"],["UpLeg","Thigh"],["Leg","Calf"],["Foot","Foot"],["ToeBase","Toe0"]])Ks[i+t]=e+"_"+n;["Thumb","Index","Middle","Ring","Pinky"].forEach((t,n)=>{for(let s=0;s<3;s++)Ks[i+"Hand"+t+(s+1)]=`${e}_Finger${n}${s||""}`})}var sm=i=>{let e={};return i.traverse(t=>{t.isBone&&(e[t.name.replace(/^mixamorig:?/,"")]=t)}),e},uf=i=>i.getWorldQuaternion(new it),on=i=>i.getWorldPosition(new N),R1=(i,e,t)=>{let n=i.clone();return n.color.setRGB(...t[e]),n.metalness=0,n.roughness=Math.max(.7,i.roughness),n};async function C1(){oo=await new qs().loadAsync("soldier.glb");for(let i in b1)ff[i]={},oo.scene.traverse(e=>{e.isMesh&&(ff[i][e.name]=R1(e.material,i,b1))});_a.giap={scene:oo.scene,clips:oo.animations,mt:ff,sung:.17}}var _a={},im={},df=i=>_a[i]||im[i]||(im[i]=new qs().loadAsync(`nv/${i}.glb`).then(e=>_a[i]=wE(e)).catch(()=>{delete im[i]}));function wE(i){let e=jl(oo.scene),t=sm(e),n=oo.animations.find(b=>b.name=="TPose"),s=new jo(e),r=new Mt,o=new Mt;o.add(i.scene),r.add(o);let a=sm(i.scene),l={};for(let b in Ks)a["Bip01_"+Ks[b]]&&(l[b]=a["Bip01_"+Ks[b]]);let c=s.clipAction(n);c.play(),s.setTime(0),e.updateMatrixWorld(!0),r.updateMatrixWorld(!0);let h=b=>{let v=on(b.RightUpLeg).sub(on(b.LeftUpLeg));return Math.atan2(v.z,v.x)};o.rotation.y=h(l)-h(t),o.scale.setScalar(on(t.Head).y/on(l.Head).y),r.updateMatrixWorld(!0);let u=Object.keys(Ks).filter(b=>l[b]&&t[b]&&!/Hand./.test(b)),f={Arm:"ForeArm",ForeArm:"Hand",UpLeg:"Leg",Leg:"Foot",Foot:"ToeBase"},d={},p={};r.traverse(b=>{b.isBone&&(p[b.uuid]=b.quaternion.clone())});for(let b of u){let v=uf(t[b]).invert(),m=uf(l[b]),M=b.match(/^(Left|Right)(.*)$/),w=M&&f[M[2]]&&M[1]+f[M[2]],T=new it;if(w&&l[w]&&T.setFromUnitVectors(on(l[w]).sub(on(l[b])).normalize(),on(t[w]).sub(on(t[b])).normalize()),M?.[2]=="Hand"){let C=M[1]+"HandMiddle1",L=on(l[C]).sub(on(l[b])).normalize(),P=on(t[C]).sub(on(t[b])).normalize();T.setFromUnitVectors(L,P)}d[b]=v.multiply(T.multiply(m))}let y=on(t.Hips),g=on(l.Hips),x=g.y/y.y,S=on(l.RightArm).y+(on(t.Spine2).y+.17-on(t.RightArm).y)-on(l.Spine2).y;c.stop();let E=oo.animations.filter(b=>b!=n).map(b=>{let v=s.clipAction(b);v.reset().play();let m=Math.max(2,Math.round(b.duration*24)+1),M=[],w={},T=[];for(let C of u)w[C]=[];for(let C=0;C<m;C++){let L=b.duration*C/(m-1);M.push(L),s.setTime(Math.min(L,b.duration-1e-4)),e.updateMatrixWorld(!0);let P=on(t.Hips),U=l.Hips;U.position.copy(U.parent.worldToLocal(new N(P.x*x,P.y*x,P.z*x))),T.push(...U.position.toArray());for(let k of u){let H=l[k];H.quaternion.copy(uf(H.parent).invert().multiply(uf(t[k]).multiply(d[k]))),H.updateMatrixWorld(!0);let F=w[k],$=F.length;$&&H.quaternion.x*F[$-4]+H.quaternion.y*F[$-3]+H.quaternion.z*F[$-2]+H.quaternion.w*F[$-1]<0&&H.quaternion.set(-H.quaternion.x,-H.quaternion.y,-H.quaternion.z,-H.quaternion.w),F.push(...H.quaternion.toArray())}}return v.stop(),new Os(b.name,b.duration,[new ns(l.Hips.name+".position",M,T),...u.map(C=>new Oi(l[C].name+".quaternion",M,w[C]))])});r.traverse(b=>{p[b.uuid]&&b.quaternion.copy(p[b.uuid])}),AE(r,l);let _={};for(let b in A1)_[b]={},r.traverse(v=>{v.isMesh&&(_[b][v.name]=RE(R1(v.material,b,{[b]:[1,1,1]}),b))});return{scene:r,clips:E,mt:_,sung:S,bip:1}}function AE(i,e){i.updateMatrixWorld(!0);let t=new N,n={},s=new Set([e.Hips,e.Spine,e.Spine1,e.Spine2,e.LeftShoulder,e.RightShoulder]);for(let o of["Left","Right"]){let a=on(e[o+"Arm"]),l=on(e[o+"ForeArm"]).sub(a),c=l.length();n[o]=[e[o+"Arm"],a,l.normalize(),c*.36,c*.7]}let r=(n.Left[1].y+n.Right[1].y)/2-.13;i.traverse(o=>{if(!o.isSkinnedMesh)return;let a=o.geometry,l=a.attributes.skinIndex,c=a.attributes.skinWeight,h=o.skeleton.bones,u=new Float32Array(l.count),f=new Set([e.Head,e.Neck]);for(let d=0;d<l.count;d++){let p=0;for(let g=1;g<4;g++)c.getComponent(d,g)>c.getComponent(d,p)&&(p=g);let y=h[l.getComponent(d,p)];if(u[d]=f.has(y)?-9:-2,o.getVertexPosition(d,t),t.applyMatrix4(o.matrixWorld),s.has(y))u[d]=S1((t.y-r+.17)/.17);else for(let g in n)if(n[g][0]==y){let[,x,S,E,_]=n[g];u[d]=S1((t.sub(x).dot(S)-E)/(_-E))}}a.setAttribute("doi",new Bt(u,1))})}var S1=i=>Math.max(-2,Math.min(3,i));function RE(i,e){let t=new ue(EE[e]);return i.onBeforeCompile=n=>{n.uniforms.mauDoi={value:t},n.uniforms.amDoi={value:new ue(...A1[e])},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float doi; varying float vDoi;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDoi = doi;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vDoi; uniform vec3 mauDoi, amDoi;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float w = fwidth(vDoi) + .01, k = smoothstep(-w, w, vDoi) * (1. - smoothstep(1. - w, 1. + w, vDoi)), s = min(abs(vDoi - .09), abs(vDoi - .91)); float l = dot(diffuseColor.rgb, vec3(.3, .6, .1)); vec3 c = mauDoi * (.75 + .9 * min(l, .5)); c = mix(vec3(.85), c, smoothstep(.025, .025 + w, s)); diffuseColor.rgb = mix(diffuseColor.rgb * mix(amDoi, vec3(1.), step(vDoi, -4.)), c, k); }`)},i.customProgramCacheKey=()=>"doi",i}var Ei=()=>new N,gs=Ei(),wr=Ei(),lc=Ei(),Xi=Ei(),cc=Ei(),ao=new it,ya=new it,va=new it;function T1(i,e,t){ao.setFromUnitVectors(e.normalize(),t.normalize()),i.getWorldQuaternion(ya),i.parent.getWorldQuaternion(va).invert(),i.quaternion.copy(va.multiply(ao.multiply(ya))),i.updateMatrixWorld(!0)}function xa(i,e,t,n,s){i.getWorldPosition(gs),e.getWorldPosition(wr),t.getWorldPosition(lc);let r=gs.distanceTo(wr),o=wr.distanceTo(lc);Xi.copy(n).sub(gs);let a=Math.min(r+o-.002,Math.max(.05,Xi.length()));Xi.normalize();let l=(r*r+a*a-o*o)/(2*r*a),c=Math.sqrt(Math.max(0,1-l*l));cc.copy(s).addScaledVector(Xi,-s.dot(Xi)).normalize();let h=Xi.clone().multiplyScalar(l*r).addScaledVector(cc,c*r).add(gs),u=gs.clone().addScaledVector(Xi,a);T1(i,wr.clone().sub(gs),h.clone().sub(gs)),e.getWorldPosition(wr),t.getWorldPosition(lc),T1(e,lc.clone().sub(wr),u.sub(wr))}var CE=["Index","Middle","Ring","Pinky"],I1=(i,e)=>{let t=i.clone().cross(e).normalize(),n=t.clone().cross(i);return new it().setFromRotationMatrix(new Ue().makeBasis(i,n,t))},eC=new Ue;function E1(i,e){let t=i[e+"Hand"],n=t.matrixWorld.clone().invert(),s=h=>i[e+"Hand"+h].getWorldPosition(Ei()).applyMatrix4(n),r=s("Middle1").normalize(),o=s("Index1").sub(s("Pinky1"));o.addScaledVector(r,-o.dot(r)).normalize();let a=t.getWorldQuaternion(new it).invert(),l=o.clone().multiplyScalar(e=="Right"?1:-1),c=[];return CE.forEach((h,u)=>{for(let f=0;f<3;f++){let d=i[e+"Hand"+h+(f+1)];d&&c.push([d,d.quaternion.clone(),l.clone().applyQuaternion(a.clone().multiply(d.getWorldQuaternion(new it)).invert()),u,f])}}),{H:t,q0:I1(r,o).invert(),L:c}}function w1(i,e,t){t.matrixWorld.decompose(gs,ya,wr),ao.copy(I1(lc.fromArray(e.fingers).normalize(),Xi.fromArray(e.thumb))).premultiply(ya).multiply(i.q0),i.H.parent.getWorldQuaternion(va).invert(),i.H.quaternion.copy(va.multiply(ao));for(let[n,s,r,o,a]of i.L){let l=e.curl[o],c=Array.isArray(l)?l[a]:l;n.quaternion.copy(s).multiply(ao.setFromAxisAngle(r,c*.0165))}}var rm=[[0,[.24,.12,-.05],[0,.93,.35],[-1,0,.1]],[.09,[.2,.27,-.2],[0,.95,-.1],[-1,0,.1]],[.16,[.1,.2,-.5],[-.1,.4,-.9],[-1,.1,.1]],[.26,[-.02,-.08,-.52],[-.3,-.4,-.88],[-.9,.1,.3]],[.38,[-.06,-.25,-.36],[-.4,-.7,-.6],[-.85,.1,.45]],[.55,[.12,-.02,-.36],[-.1,0,-1],[-.4,.9,0]]],IE=gt(rm.map(i=>[i[0],i[1]])),PE=gt(rm.map(i=>[i[0],i[2]])),LE=gt(rm.map(i=>[i[0],i[3]])),NE=[[14,18,12],[16,20,12],[20,24,14],[24,28,16]],pf=class{constructor(e,t,n="giap"){this.team=t,this.scene=e,this.root=new Mt,e.add(this.root),this.gp=new Mt,e.add(this.gp),this.than("giap"),this.skin=n,n!="giap"&&df(n),this.sp=0,this.leg=0,this.cr=0,this.dead=0,this.kick=0,this.wid="",this.pos=Ei(),this.prev=null,this.muz=Ei(),this.rl=0,_a[n]&&this.than(n)}than(e){let t=this.K=_a[e];this.cur=e,this.o&&(this.mix.stopAllAction(),this.root.remove(this.o));let n=this.o=jl(t.scene);this.root.position.set(0,0,0),this.root.rotation.set(0,0,0),this.root.add(n);let s=sm(n);if(t.bip){let r=s;s={};for(let o in Ks)r["Bip01_"+Ks[o]]&&(s[o]=r["Bip01_"+Ks[o]])}this.B=s,n.traverse(r=>{r.isMesh&&(r.material=t.mt[this.team][r.name],r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1)}),this.root.updateMatrixWorld(!0),this.TR=E1(s,"Right"),this.TL=E1(s,"Left"),this.mix=new jo(n),this.act={};for(let r of t.clips){let o=this.act[r.name]=this.mix.clipAction(r);r.name!="TPose"&&(o.play(),o.setEffectiveWeight(r.name=="Idle"?1:0))}}setSkin(e){e&&e!=this.skin&&(this.skin=e,df(e))}setTeam(e){e==this.team||!ff[e]||(this.team=e,this.o.traverse(t=>{t.isMesh&&this.K.mt[e][t.name]&&(t.material=this.K.mt[e][t.name])}))}weapon(e){e!=this.wid&&(this.wid=e,this.g&&this.gp.remove(this.g),this.g=$s(e,1),this.gp.add(this.g))}die(e){this.dead=1e-4,this.dv=e,this.act.Run.setEffectiveWeight(0),this.act.Walk.setEffectiveWeight(0)}revive(){this.dead=0,this.o.rotation.set(0,0,0),this.o.position.set(0,0,0),this.prev=null,this.root.visible=!0}update(e,t,n,s,r,o,a,l){this.cur!=this.skin&&_a[this.skin]&&!this.dead&&this.than(this.skin);let c=this.root,h=this.B;if(this.dead){this.dead+=e;let P=Math.min(1,this.dead/.55),U=P*P*(3-2*P);return c.position.copy(this.pos),this.o.rotation.x=this.dv*U*1.5,this.o.position.y=.12*U-Math.max(0,this.dead-6)*.4,this.gp.visible=!1,this.mix.update(e*.2*(1-P)),this.dead<7.5}this.prev||(this.prev={x:t,z:s});let u=(t-this.prev.x)/Math.max(e,.001),f=(s-this.prev.z)/Math.max(e,.001);this.prev.x=t,this.prev.z=s;let d=Math.min(7,Math.hypot(u,f));this.sp+=(d-this.sp)*Math.min(1,e*10),this.pos.set(t,n,s);let p=-(u*Math.sin(r)+f*Math.cos(r)),y=u*Math.cos(r)-f*Math.sin(r),g=0,x=1;this.sp>.5&&(g=Math.atan2(-y,Math.abs(p)+.001),p<-.3&&(g=-g,x=-1),g=Math.max(-1,Math.min(1,g))),this.leg+=(g-this.leg)*Math.min(1,e*9);let S=pn.clamp((this.sp-2.2)/1.6,0,1),E=pn.clamp(this.sp/1.2,0,1),_=l&&l.distanceToSquared(this.pos)>3600;this.act.Idle.setEffectiveWeight(1-E),this.act.Walk.setEffectiveWeight(E*(1-S)),this.act.Run.setEffectiveWeight(E*S),this.act.Walk.timeScale=x*Math.max(.5,this.sp/1.7),this.act.Run.timeScale=x*Math.max(.5,this.sp/4.6),this.mix.update(e),this.cr+=((a&1?1:0)-this.cr)*Math.min(1,e*12),c.position.set(t,n,s),c.rotation.y=r+this.leg,c.updateMatrixWorld(!0);let b=new N(-Math.sin(r),0,-Math.cos(r)),v=new N(Math.cos(r),0,-Math.sin(r));if(this.cr>.02){let P=Ei(),U=Ei();h.LeftFoot.getWorldPosition(P),h.RightFoot.getWorldPosition(U),this.sp<.5&&(P.addScaledVector(b,.22*this.cr),U.addScaledVector(b,-.28*this.cr)),h.Hips.getWorldPosition(cc),cc.y-=.46*this.cr,h.Hips.position.copy(h.Hips.parent.worldToLocal(cc)),h.Hips.updateMatrixWorld(!0),xa(h.LeftUpLeg,h.LeftLeg,h.LeftFoot,P,b),xa(h.RightUpLeg,h.RightLeg,h.RightFoot,U,b)}let m=-this.leg/3,M=o*.55/3;for(let P of["Spine","Spine1","Spine2"]){let U=h[P];U.getWorldQuaternion(ya),U.parent.getWorldQuaternion(va).invert(),ao.setFromAxisAngle(v,M-(P=="Spine"?.1*this.cr:0)).multiply(new it().setFromAxisAngle(Xi.set(0,1,0),m)),U.quaternion.copy(va.multiply(ao.multiply(ya))),U.updateMatrixWorld(!0)}this.kick*=Math.exp(-e*16),this.gp.visible=!0;let w=this.g?.info||{},T=w.pistol||w.knife||w.nade||w.c4;this.rl>0&&(this.rl-=e);let C=this.rl>0?.5:a&8?.9:0;h.Spine2.getWorldPosition(gs);let L=this.gp;if(L.position.set(t,gs.y+this.K.sung,s).addScaledVector(b,.06),L.rotation.set(o-C,r,0,"YXZ"),this.g&&(this.g.position.set(T?.06:.13,T?.04:0,(T?-.44:-.27)+this.kick*.07),this.g.scale.setScalar(1.12),this.g.rotation.set(w.knife?-.75:0,0,0),this.chem)){let P=this.chT+=e,U=(H,F)=>pn.smoothstep(P,H,F),k=this.g;if(this.chem==1){let H=U(0,.09)-U(.09,.22)*2+U(.24,.5);k.position.x+=H*.26,k.position.z-=(U(.05,.14)-U(.2,.45))*.16,k.rotation.set(-1.1,-H*.9,0)}else if(this.chem==2){let H=U(0,.16)-U(.2,.3)*2.2+U(.4,.85)*1.2;k.position.z+=H*.2,k.rotation.x=-1.35}else this.chem==3&&(k.visible=P>.52);P>(this.chem==2?.9:.55)&&(this.chem=0,k.visible=!0)}if(L.updateMatrixWorld(!0),!this.g)return!0;if(!_&&br[w.id]){this.rl>0?(this.rl<=this.r0||(this.r0=this.rl),this.r0=Math.max(this.r0,this.rl)):this.r0=0;let P=this.hd?.id==w.id?this.hd:this.hd={id:w.id,...ef(w)};if(this.rl>0&&w.id!="knife"&&!w.nade){let F=Ju(w,{rl:this.r0},1-this.rl/this.r0,!0);P={right:F.R||P.right,left:F.L||P.left}}let U=new N(0,-1,0),k=this.chem==3&&this.chT<.55;k&&(P={left:null,right:{pos:IE(this.chT),fingers:PE(this.chT),thumb:LE(this.chT),curl:NE}});let H=k?L:this.g;xa(h.RightArm,h.RightForeArm,h.RightHand,H.localToWorld(Ei().fromArray(P.right.pos)),U.clone().addScaledVector(v,.75)),P.left&&xa(h.LeftArm,h.LeftForeArm,h.LeftHand,this.g.localToWorld(Ei().fromArray(P.left.pos)),U.clone().addScaledVector(v,-.5)),(!l||l.distanceToSquared(this.pos)<900)&&(w1(this.TR,P.right,H),P.left&&w1(this.TL,P.left,this.g))}else if(!_){let P=this.g.localToWorld(this.g.grip.clone().add(Xi.set(0,-.02,.05))),U=this.g.localToWorld(this.g.fore.clone().add(Xi.set(0,-.045,.04)));this.rl>0&&(U.y-=.12+Math.sin(this.rl*5)*.08);let k=new N(0,-1,0);xa(h.RightArm,h.RightForeArm,h.RightHand,P,k.clone().addScaledVector(v,.55)),!w.knife&&!w.nade&&xa(h.LeftArm,h.LeftForeArm,h.LeftHand,U,k.clone().addScaledVector(v,-.5))}return this.muz.copy(this.g.muz),this.g.localToWorld(this.muz),!0}dispose(){this.scene.remove(this.root,this.gp),this.mix.stopAllAction()}};var am="bietdoibq/v1/",DE=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],L1=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],lo=window.BQV||"0",xf=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghjkmnpqrstuvwxyz23456789"[e%31]).join(""),cm=new TextEncoder,P1=new TextDecoder,gf=i=>{let e=cm.encode(i);return[e.length>>8,e.length&255,...e]},om=(i,e)=>{let t=[i],n=e.length;do{let r=n%128;n=n/128|0,t.push(n?r|128:r)}while(n);let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},lm=class{constructor(e,t){this.url=e,this.bus=t,this.cho=1500,this.noi()}noi(){let e;try{e=this.w=new WebSocket(this.url,"mqtt")}catch{return}e.binaryType="arraybuffer";let t=new Uint8Array(0),n=setTimeout(()=>e.close(),9e3);e.onopen=()=>e.send(om(16,[...gf("MQTT"),4,2,0,40,...gf("bq"+xf(14))])),e.onmessage=s=>{let r=new Uint8Array(s.data),o=new Uint8Array(t.length+r.length);for(o.set(t),o.set(r,t.length),t=o;;){let a=1,l=0,c=1,h;do{if(a>=t.length||a>4)return;h=t[a++],l+=(h&127)*c,c*=128}while(h&128);if(t.length<a+l)return;let u=t[0]>>4,f=t.subarray(a,a+l);if(u==2){if(f[1])return e.close();clearTimeout(n),this.ok=!0,this.cho=1500;for(let d of this.bus.nghe)this.sub(d);this.bus.doi()}else if(u==3){let d=f[0]<<8|f[1];try{this.bus.den(P1.decode(f.subarray(2,2+d)),JSON.parse(P1.decode(f.subarray(2+d))))}catch{}}t=t.slice(a+l)}},this.nhip=setInterval(()=>this.ok&&e.readyState==1&&e.send(new Uint8Array([192,0])),25e3),e.onclose=()=>{clearTimeout(n),clearInterval(this.nhip),this.ok=!1,this.bus.doi(),this.bus.tat||setTimeout(()=>this.noi(),this.cho=Math.min(6e4,this.cho*2))}}sub(e){this.ok&&this.w.send(om(130,[0,1,...gf(am+e),0]))}pub(e,t){this.ok&&this.w.readyState==1&&this.w.send(om(48,[...gf(am+e),...cm.encode(t)]))}},_f=class{constructor(){this.toi=xf(12),this.nghe=new Set,this.thay=new Set,this.vao={},this.khi=()=>{};let e=window.BQTRAM||DE;this.L=e.map(t=>new lm(t,this))}get song(){return this.L.filter(e=>e.ok).length}doi(){this.khi(this.song)}sub(e,t){this.nghe.add(e),this.vao[e.replace("/+","/")]=t;for(let n of this.L)n.sub(e)}pub(e,t){let n=JSON.stringify({...t,_:xf(12)});for(let s of this.L)s.pub(e,n)}den(e,t){if(!t||typeof t!="object"||typeof t._!="string"||this.thay.has(t._))return;this.thay.add(t._),this.thay.size>2e3&&(this.thay=new Set([...this.thay].slice(1e3))),e=e.slice(am.length),(this.vao[e]||this.vao[e.slice(0,e.indexOf("/")+1)])?.(t,e)}},N1=i=>new Promise(e=>{if(i.iceGatheringState=="complete")return e();let t=setTimeout(e,3e3);i.addEventListener("icecandidate",n=>{n.candidate?/ srflx /.test(n.candidate.candidate)&&(clearTimeout(t),t=setTimeout(e,500)):(clearTimeout(t),e())})}),D1=async i=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",cm.encode(i)))].map(e=>e.toString(16).padStart(2,"0")).join("").slice(0,32),U1=(i,e)=>{let t=performance.now();return setInterval(()=>{let n=performance.now(),s=n-t;t=n,s>2500?i():e()},1e3)},UE=i=>i.startsWith('{"t":"st"'),yf=class{constructor(e,t){this.tin=e,this.id=xf(8),this.o=t,this.P=new Map,this.so=1,this.tt={}}async mo(e=()=>{}){this.mk=this.o.mk?await D1(this.id+this.o.mk):"";let t=this.w=new Worker("may-chu.js?v="+lo),n=this.nha={readyState:0,send:s=>t.postMessage({k:"tin",id:1,d:s}),close:()=>this.dong()};return await new Promise((s,r)=>{t.onerror=a=>r(Error(a.message||"kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7 ph\xF2ng")),t.onmessage=({data:a})=>{if(a.k=="xong")s();else if(a.k=="hong")r(Error(a.d)),n.readyState=3,n.onclose?.();else if(a.k=="so")try{localStorage.bl_so=a.d}catch{}else if(a.id==1)a.k=="tin"&&n.onmessage?.({data:a.d});else{let l=this.P.get(a.id);if(!l)return;if(a.k=="dong")return setTimeout(()=>this.bo(a.id),400);let c=a.vt?l.vt:l.tin;if(c?.readyState=="open"&&!(a.vt&&c.bufferedAmount>65536))try{c.send(a.d)}catch{}}};let o;try{o=localStorage.bl_so}catch{}t.postMessage({k:"dau",so:o,dat:this.o.dat})}),n.readyState=1,this.o.an||(this.tin.sub("n/"+this.id,s=>this.xin(s)),this.tin.sub("hoi",()=>setTimeout(()=>this.rao(),Math.random()*500)),this.nhip=setInterval(()=>this.rao(),5e3),setTimeout(()=>this.rao(),300),addEventListener("pagehide",()=>this.dong())),this.canh=U1(()=>{for(let s of this.P.values())s.luc=performance.now()},()=>{let s=performance.now();for(let[r,o]of this.P)s-o.luc>45e3&&this.bo(r)}),setTimeout(()=>t.postMessage({k:"mo",id:1})),n}rao(){!this.het&&this.tt.map&&this.tin.pub("phong/"+this.id,{id:this.id,ten:this.o.ten,k:this.mk?1:0,v:lo,...this.tt})}async xin(e){if(this.het||typeof e.f!="string"||!/^[a-z0-9]{6,20}$/.test(e.f))return;let t=o=>this.tin.pub("n/"+e.f,{tc:o});if(e.v!=lo)return t("cu");if(this.mk&&e.mk!=this.mk)return t(e.mk?"sai":"mk");if(this.P.size>=31)return t("day");if(typeof e.sdp!="string"||e.sdp.length>2e4)return;let n=++this.so,s=new RTCPeerConnection({iceServers:L1}),r={pc:s,luc:performance.now()};this.P.set(n,r),s.onconnectionstatechange=()=>{["failed","closed"].includes(s.connectionState)&&this.bo(n)},s.ondatachannel=o=>{let a=o.channel;if(a.label!="tin"&&a.label!="vt")return;r[a.label]=a,a.onmessage=c=>{r.luc=performance.now(),r.mo&&typeof c.data=="string"&&c.data.length<=8192&&this.w.postMessage({k:"tin",id:n,d:c.data})},a.onclose=()=>this.bo(n);let l=()=>{!r.mo&&r.tin?.readyState=="open"&&r.vt?.readyState=="open"&&(r.mo=1,this.w.postMessage({k:"mo",id:n}))};a.onopen=l,l()};try{await s.setRemoteDescription({type:"offer",sdp:e.sdp}),await s.setLocalDescription(await s.createAnswer()),await N1(s),this.tin.pub("n/"+e.f,{sdp:s.localDescription.sdp})}catch{this.bo(n)}}bo(e){let t=this.P.get(e);if(t){this.P.delete(e),t.mo&&this.w.postMessage({k:"thoat",id:e});try{t.pc.close()}catch{}}}dong(){if(!this.het){this.het=1,clearInterval(this.nhip),clearInterval(this.canh),this.o.an||this.tin.pub("phong/"+this.id,{id:this.id,dong:1});for(let e of[...this.P.keys()])this.bo(e);setTimeout(()=>this.w.terminate(),200)}}};async function F1(i,e,t){let n=new RTCPeerConnection({iceServers:L1}),s=n.createDataChannel("tin"),r=n.createDataChannel("vt",{ordered:!0,maxRetransmits:0}),o={readyState:0,send:u=>{let f=UE(u)?r:s;if(f.readyState=="open")try{f.send(u)}catch{}},close:()=>h()},a=0,l,c,h=()=>{if(c)return;c=1,clearInterval(l);let u=o.readyState==1;o.readyState=3;try{n.close()}catch{}u&&o.onclose?.()};s.onmessage=r.onmessage=u=>{a=performance.now(),o.onmessage?o.onmessage(u):(o.dem??=[]).push(u)},await n.setLocalDescription(await n.createOffer()),await N1(n);try{await new Promise((u,f)=>{let d=0,p=async()=>i.pub("n/"+e,{f:i.toi,v:lo,mk:t?await D1(e+t):"",sdp:n.localDescription.sdp}),y=setTimeout(()=>d||f(Error("khong")),12e3),g=setTimeout(()=>f(Error(d?"chan":"khong")),3e4);i.sub("n/"+i.toi,async S=>{if(S.tc)return f(Error(S.tc));if(!(d||typeof S.sdp!="string")){d=1;try{await n.setRemoteDescription({type:"answer",sdp:S.sdp})}catch{f(Error("chan"))}}});let x=()=>{s.readyState=="open"&&r.readyState=="open"&&(clearTimeout(y),clearTimeout(g),u())};s.onopen=r.onopen=x,n.onconnectionstatechange=()=>{n.connectionState=="failed"&&(o.readyState==1?h():f(Error("chan")))},setTimeout(p,250)})}catch(u){throw h(),u}return o.readyState=1,a=performance.now(),s.onclose=h,l=U1(()=>{a=performance.now()},()=>{performance.now()-a>12e3&&h()}),o}var St=i=>document.getElementById(i),co=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},B1={tdm:"\u0110\u1EA5u \u0111\u1ED9i",bomb:"\u0110\u1EB7t C4",ffa:"\u0110\u1EA5u t\u1EF1 do"},k1={sai:"Sai m\u1EADt kh\u1EA9u.",mk:"Ph\xF2ng n\xE0y c\xF3 m\u1EADt kh\u1EA9u.",day:"Ph\xF2ng \u0111\xE3 \u0111\u1EA7y.",cu:"Ch\u1EE7 ph\xF2ng d\xF9ng b\u1EA3n game kh\xE1c. C\u1EA3 hai b\u1EA5m F5 r\u1ED3i th\u1EED l\u1EA1i.",khong:"Ph\xF2ng kh\xF4ng tr\u1EA3 l\u1EDDi, c\xF3 th\u1EC3 ch\u1EE7 ph\xF2ng v\u1EEBa tho\xE1t.",chan:"Hai m\u1EA1ng kh\xF4ng n\u1ED1i th\u1EB3ng v\u1EDBi nhau \u0111\u01B0\u1EE3c. Th\u1EED \u0111\u1ED5i m\u1EA1ng kh\xE1c, ho\u1EB7c \u0111\u1EC3 ng\u01B0\u1EDDi kh\xE1c t\u1EA1o ph\xF2ng."},xs=null,ho,Js=new Map,hm=!1,_s,Qs=(i,e)=>{St("saB").textContent=i,St("saB").className=e?"xau":""},O1=(i,e,t)=>Math.max(e,Math.min(t,Math.floor(+i)||0)),z1=()=>{let i=St("saT").value.trim();return i?(_s.ten(i),i):(St("saT").classList.add("err"),St("saT").focus(),Qs("Nh\u1EADp t\xEAn c\u1EE7a b\u1EA1n tr\u01B0\u1EDBc \u0111\xE3.",1),"")};async function H1(i){if(!hm){hm=!0,St("sanh").classList.add("ban");try{await i()}catch(e){console.warn(e),Qs(k1[e.message]||"L\u1ED7i: "+e.message,1),e.message=="mk"&&St("saL").querySelector(".on input")?.focus(),hm=!1,St("sanh").classList.remove("ban");return}St("sanh").hidden=!0}}var um=i=>{let e=z1();e&&H1(async()=>{Qs("\u0110ang m\u1EDF ph\xF2ng\u2026"),xs=new yf(ho,{ten:St("saP").value.trim().slice(0,32)||"Ph\xF2ng c\u1EE7a "+e,mk:i?"":St("saK").value,an:i,dat:_s.dat()});let t;try{t=await xs.mo(),Qs("\u0110ang t\u1EA3i h\xECnh v\xE0 ti\u1EBFng\u2026"),await _s.san}catch(n){throw xs=null,n}_s.vao(t,i?"":G1(xs.id))})},G1=i=>location.origin+location.pathname+"?p="+i,V1=(i,e)=>{z1()&&H1(async()=>{Qs("\u0110ang v\xE0o ph\xF2ng\u2026"),_s.xong||Qs("\u0110ang t\u1EA3i h\xECnh v\xE0 ti\u1EBFng\u2026"),await _s.san,Qs("\u0110ang v\xE0o ph\xF2ng\u2026");let t=await F1(ho,i,e);_s.vao(t,G1(i))})};function hc(){let i=Date.now();for(let[r,o]of Js)i-o.luc>16e3&&Js.delete(r);let e=[...Js.values()].sort((r,o)=>o.n-r.n||(r.id<o.id?-1:1)),t=new Map([...St("saL").children].map(r=>[r.dataset.id,r])),n=[];for(let r of e){let o=t.get(r.id);if(!o){o=co("li"),o.dataset.id=r.id,o.append(co("i"),co("b"),co("small"),co("span"));let f=co("input","in");f.type="password",f.placeholder="M\u1EADt kh\u1EA9u",f.maxLength=32,f.hidden=!0;let d=co("button","","V\xE0o"),p=()=>{for(let g of St("saL").children)g.classList.toggle("on",g==o);if(Js.get(r.id)?.k&&!f.value){f.hidden=!1,f.focus();return}V1(r.id,f.value)};d.onclick=p,f.onkeydown=y=>{y.key=="Enter"&&p()},o.append(f,d)}let[a,l,c,h,,u]=o.children;a.style.backgroundImage=`url(thumb/${r.map}.jpg)`,l.textContent=r.ten,c.textContent=`${B1[r.mode]} \xB7 ${_s.map(r.map)}${r.k?" \xB7 C\xF3 m\u1EADt kh\u1EA9u":""}`,h.textContent=`${r.n}/${r.mx}`,u.disabled=r.v!=lo||r.n>=r.mx,u.textContent=r.v!=lo?"Kh\xE1c b\u1EA3n":r.n>=r.mx?"\u0110\u1EA7y":"V\xE0o",n.push(o)}let s=[...St("saL").children];(s.length!=n.length||n.some((r,o)=>r!=s[o]))&&St("saL").replaceChildren(...n),St("saE").hidden=e.length>0,St("saE").textContent=ho.song?"Ch\u01B0a c\xF3 ph\xF2ng n\xE0o \u0111ang m\u1EDF. B\u1EA1n t\u1EA1o ph\xF2ng \u0111\u1EA7u ti\xEAn \u0111i, ng\u01B0\u1EDDi kh\xE1c s\u1EBD th\u1EA5y ngay \u1EDF \u0111\xE2y.":"\u0110ang t\xECm ph\xF2ng\u2026"}function W1(i){_s=i,i.san.then(()=>i.xong=1),St("sanh").hidden=!1,St("load").hidden=!0,ho=new _f;let e=new URLSearchParams(location.search).get("p"),t;ho.khi=s=>{St("saS").textContent=s?"":"Ch\u01B0a n\u1ED1i \u0111\u01B0\u1EE3c danh s\xE1ch ph\xF2ng, \u0111ang th\u1EED l\u1EA1i\u2026 L\xE2u qu\xE1 th\xEC m\u1EDF trang kiem-tra.html \u0111\u1EC3 xem m\u1EA1ng b\u1ECB ch\u1EB7n g\xEC.",s&&(clearTimeout(t),t=setTimeout(()=>ho.pub("hoi",{}),400)),hc()},ho.sub("phong/+",(s,r)=>{if(!(typeof s.id!="string"||r!="phong/"+s.id||!/^[a-z0-9]{8}$/.test(s.id)||s.id==xs?.id)){if(s.dong)return Js.delete(s.id),hc();!_s.map(s.map)||!B1[s.mode]||typeof s.ten!="string"||Js.size>80&&!Js.has(s.id)||(Js.set(s.id,{id:s.id,ten:s.ten.replace(/\s+/g," ").slice(0,32),map:s.map,mode:s.mode,n:O1(s.n,0,32),mx:O1(s.mx,2,32),k:s.k?1:0,v:String(s.v),luc:Date.now()}),hc())}}),St("saT").oninput=()=>St("saT").classList.remove("err"),St("saC").onclick=()=>um(!1),St("saM").onclick=()=>um(!0),St("saP").onkeydown=St("saK").onkeydown=s=>{s.key=="Enter"&&um(!1)},setInterval(()=>{St("sanh").hidden||hc()},2e3),hc(),e&&/^[a-z0-9]{8}$/.test(e)&&(St("saI").hidden=!1,St("saIv").onclick=()=>{if(Js.get(e)?.k&&!St("saIk").value)return St("saIk").hidden=!1,St("saIk").focus(),Qs(k1.mk);V1(e,St("saIk").value)});let n="";try{n=sessionStorage.bq_bao||"",sessionStorage.removeItem("bq_bao")}catch{}n&&Qs(n,1),matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches&&(St("saD").hidden=!1)}function uc(i){try{i&&(sessionStorage.bq_bao=i)}catch{}xs?.dong(),setTimeout(()=>location.replace(location.pathname),250)}var we,ys,Mf,fm,qi={},Ma={x:0,y:0,z:0},FE="ak47 m4a1 mp5 m870 awm deagle g18 p38 magnum pm9 aa12 type89 g3 bullpup m60 minigun spr".split(" ").flatMap(i=>[i+"_0",i+"_1",i+"_far"]).concat("ar15_mag_out ar15_mag_slide_in ar15_mag_seat ar15_charge_back ar15_charge_fwd ar15_dry bolt_bolt_lift bolt_bolt_back bolt_bolt_fwd bolt_bolt_down pistol_mag_out pistol_mag_seat pistol_rack_back pistol_rack_fwd pump_pump_back pump_pump_fwd shell draw boom flash hiss rev_twist rev_dong rev_dan0 rev_dan1 day_nap day_ra day_vao day_dai day_day day_vo quay_len quay quay_xuong".split(" "));function di(i,e,t=0,n=1,s=1){let r=qi[i];if(!r)return!1;let o=we.createBufferSource(),a=we.createGain();return o.buffer=r,o.playbackRate.value=s,a.gain.value=n,o.connect(a).connect(e),o.start(we.currentTime+t),!0}function X1(){we&&!di("draw",Jt(null,.05),0,.5)&&vs(1500,.15)}var dm=.7;function pm(i){dm=i,ys&&(ys.gain.value=i)}function mm(){if(we){we.resume();return}we=new(window.AudioContext||window.webkitAudioContext);let i=we.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,ys=we.createGain(),ys.gain.value=dm,ys.connect(i).connect(we.destination);for(let s of FE)fetch(`snd/${s}.ogg`).then(r=>r.arrayBuffer()).then(r=>we.decodeAudioData(r)).then(r=>qi[s]=r).catch(()=>{});fm=we.createBuffer(1,we.sampleRate*2,we.sampleRate);let e=fm.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=we.createBuffer(2,we.sampleRate*1.3,we.sampleRate);for(let s=0;s<2;s++){let r=t.getChannelData(s);for(let o=0;o<r.length;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/r.length,3.2)*(o<900?o/900:1)}Mf=we.createConvolver(),Mf.buffer=t;let n=we.createGain();n.gain.value=.55,Mf.connect(n).connect(ys)}function q1(i,e){if(!we)return;Ma.x=i.x,Ma.y=i.y,Ma.z=i.z;let t=we.listener;t.positionX?(t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.forwardX.value=e.x,t.forwardY.value=e.y,t.forwardZ.value=e.z):(t.setPosition(i.x,i.y,i.z),t.setOrientation(e.x,e.y,e.z,0,1,0))}function Jt(i,e=.3,t=4){let n=we.createGain(),s=n;if(i){let r=we.createPanner();r.panningModel="equalpower",r.distanceModel="inverse",r.refDistance=t,r.rolloffFactor=1.1,r.positionX?(r.positionX.value=i.x,r.positionY.value=i.y,r.positionZ.value=i.z):r.setPosition(i.x,i.y,i.z),n.connect(r),s=r}if(s.connect(ys),e){let r=we.createGain();r.gain.value=e,s.connect(r).connect(Mf)}return n}function En(i,e,t,n,s,r,o,a,l=.001){let c=we.createBufferSource();c.buffer=fm,c.loop=!0;let h=we.createBiquadFilter();h.type=n,h.Q.value=o,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(r,e+t);let u=we.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(a,e+l),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(h).connect(u).connect(i),c.start(e,Math.random()),c.stop(e+t+.02)}function mn(i,e,t,n,s,r,o){let a=we.createOscillator();a.type=n,a.frequency.setValueAtTime(s,e),a.frequency.exponentialRampToValueAtTime(r,e+t);let l=we.createGain();l.gain.setValueAtTime(o,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(l).connect(i),a.start(e),a.stop(e+t+.02)}var OE={ak47:[1,2600,.2,130],m4a1:[.85,3400,.16,150],mp5:[.6,3e3,.11,170],m870:[1.2,1700,.32,90],awm:[1.5,2e3,.5,75],deagle:[1.05,2400,.24,110],g18:[.6,3600,.12,190],p38:[.65,3400,.13,180],magnum:[1.2,2200,.3,100],pm9:[.55,3200,.1,180],aa12:[1.05,1800,.24,95],type89:[.85,3300,.16,150],g3:[1.1,2400,.24,115],bullpup:[.88,3200,.17,145],m60:[1.05,2300,.2,110],minigun:[.75,2800,.09,130],spr:[1.25,2200,.4,90]},BE={deagle:"sl",g18:"sl",p38:"sl",awm:"bt",spr:"bt",m870:"sg",magnum:"oq",m60:"day",minigun:"day"};function gm(i,e){if(!we)return;let t=OE[i];if(!t)return dc(e);if(qi[i+"_0"]&&qi[i+"_1"]){let o=e?Math.hypot(e.x-Ma.x,e.y-Ma.y,e.z-Ma.z):0,a=Math.min(1,Math.max(0,(o-18)/35)),l=Jt(e,.22,8),c=.97+Math.random()*.06,h=.75+t[0]*.4;di(i+(Math.random()<.5?"_0":"_1"),l,0,h*(1-a*.75),c),a&&di(i+"_far",l,0,h*a*1.3,c);return}let n=we.currentTime,s=Jt(e,.5,7),r=.94+Math.random()*.12;En(s,n,.03,"highpass",3e3,1800,.5,.75*t[0]),En(s,n,t[2],"lowpass",t[1]*2*r,260,.8,1.25*t[0]),mn(s,n,t[2]*.9,"sine",t[3]*1.8*r,38,1.1*t[0]),mn(s,n,.04,"square",420*r,120,.22*t[0])}function dc(i,e){if(!we)return;let t=we.currentTime+(e&&!i?.17:.03),n=Jt(i,.1),s=.92+Math.random()*.16;En(n,t,e?.24:.17,"bandpass",500*s,(e?2600:4200)*s,1.4,e?.75:.55,.06),En(n,t+.03,.12,"highpass",3500,6500*s,.7,.16,.04)}function Y1(i){if(!we)return;let e=we.currentTime,t=Jt(null,.08);En(t,e,.07,"lowpass",1500,180,1.2,i?1.7:1.1),En(t,e+.012,.11,"bandpass",2400,500,1.6,i?.75:.5),mn(t,e,.1,"sine",i?150:190,50,i?1:.6)}function $1(){if(!we)return;let i=we.currentTime,e=Jt(null,.06);Zn(i+.2,2600,.16,e),Zn(i+.33,3400,.3,e),mn(e,i+.34,.16,"triangle",5200,4700,.09)}var Zn=(i,e,t=.35,n)=>{En(n,i,.035,"bandpass",e,e*.7,5,t*2.4),mn(n,i,.025,"square",e*.4,e*.2,t*.3)};function xm(i,e,t=2.4,n=!0){if(!we)return;let s=we.currentTime,r=Jt(e,.08,2.5);if(qi.shell&&qi.ar15_mag_seat&&qi.pistol_rack_fwd&&qi.pump_pump_fwd){let o=BE[i],a=o=="oq"?[["rev_twist",.1],["rev_dan0",.2],["rev_dan1",.32],["rev_dan0",.42],["rev_dan1",.52],["rev_dan0",.62],["rev_dan1",.72],["rev_dong",.86]]:o=="day"?[["day_nap",.08],["day_ra",.2],["day_vao",.42],["day_dai",.58],["day_day",.76],["day_vo",.84]]:o=="sg"?[...[0,1,2,3,4].map(l=>["shell",.165+l*.13]),["pump_pump_back",.87],["pump_pump_fwd",.93]]:o=="sl"?[["pistol_mag_out",.16],["pistol_mag_seat",.5],...n?[["pistol_rack_fwd",.63]]:[]]:o=="bt"?[["ar15_mag_out",.16],["ar15_mag_slide_in",.46],["ar15_mag_seat",.54],["bolt_bolt_back",.74],["bolt_bolt_fwd",.82]]:[["ar15_mag_out",.16],["ar15_mag_slide_in",.47],["ar15_mag_seat",.55],...i=="ak47"||i=="type89"?[["ar15_charge_back",.74],["ar15_charge_fwd",.815]]:i=="mp5"||i=="g3"?[["ar15_charge_fwd",.745]]:i=="m4a1"?[[n?"ar15_charge_fwd":"ar15_mag_seat",.74]]:[["ar15_mag_seat",.675],...n?[["ar15_charge_fwd",.69]]:[]]];for(let[l,c]of a)di(l,r,t*c,.8);return}if(i=="m870"){for(let o=0;o<5;o++)Zn(s+.25+o*t*.15,1500,.3,r);Zn(s+t*.86,1100,.5,r),Zn(s+t*.93,1700,.5,r);return}Zn(s+t*.16,1300,.4,r),Zn(s+t*.52,900,.5,r),Zn(s+t*.55,1900,.35,r),Zn(s+t*.8,1500,.5,r),Zn(s+t*.86,2200,.5,r)}var fc=null;function Z1(i){if(we){if(i){if(fc||!qi.quay)return;let e=we.createGain(),t=we.createBufferSource();t.buffer=qi.quay,t.loop=!0,e.gain.setValueAtTime(1e-4,we.currentTime),e.gain.linearRampToValueAtTime(.42,we.currentTime+.6),t.connect(e).connect(ys),t.start(),di("quay_len",ys,0,.5),fc={g:e,s:t}}else if(fc){let{g:e,s:t}=fc,n=we.currentTime;fc=null,e.gain.cancelScheduledValues(n),e.gain.setValueAtTime(e.gain.value,n),e.gain.linearRampToValueAtTime(1e-4,n+.25),t.stop(n+.3),di("quay_xuong",ys,0,.4)}}}function K1(i=1){if(!we)return;let e=we.currentTime,t=Jt(null,.08);if(qi.bolt_bolt_down){[["lift",.32],["back",.48],["fwd",.82],["down",.98]].forEach(([n,s])=>di("bolt_bolt_"+n,t,s*i,.7));return}Zn(e+.35,1700,.3,t),Zn(e+.5,1100,.3,t),Zn(e+.85,1300,.3,t),Zn(e+1,2100,.3,t)}function vs(i=1800,e=.2){we&&Zn(we.currentTime,i,e,Jt(null,0))}function pc(i,e,t){if(!we)return;let n=we.currentTime,s=Jt(i,.05,t?3:2.6),r=e?t?.16:.75:.1;En(s,n,.09,"lowpass",900+Math.random()*500,160,1,r),En(s,n+.02,.06,"bandpass",2600,1500,1,r*.28)}function J1(i){if(!we)return;let e=we.currentTime,t=Jt(null,.05);i?(mn(t,e,.22,"triangle",2100,1500,.4),mn(t,e,.12,"sine",3300,2900,.22),En(t,e,.05,"highpass",4e3,3e3,1,.3)):En(t,e,.06,"bandpass",1700,700,2,.7)}function Q1(){if(!we)return;let i=we.currentTime,e=Jt(null,.05);En(e,i,.12,"lowpass",700,150,1,1),mn(e,i,.12,"sine",160,60,.6)}function _m(i,e=1){if(!we)return;let t=we.currentTime,n=Jt(i,.9,12*e);if(di("boom",n,0,1.5,1/Math.sqrt(e))){mn(n,t,.8*e,"sine",95,24,1.2);return}En(n,t,1.1*e,"lowpass",2600,60,.7,2.2),mn(n,t,.8*e,"sine",95,24,2),En(n,t,.08,"highpass",1800,900,.5,1)}function j1(i){if(!we)return;let e=we.currentTime,t=Jt(i,.8,12);di("flash",t,0,1.3)||(En(t,e,.4,"highpass",900,300,.5,1.8),mn(t,e,.3,"sine",160,40,1))}function e_(i){if(!we)return;let e=we.currentTime;mn(Jt(null,0),e,2.6,"sine",4300,4250,.14*i)}function t_(i){we&&!di("hiss",Jt(i,.2,5),0,1.6)&&En(Jt(i,.3,5),we.currentTime,1.8,"highpass",3200,1800,.5,.5,.05)}function n_(i){if(we){let e=we.currentTime,t=Jt(i,.2,3);mn(t,e,.06,"triangle",1500,900,.4),En(t,e,.03,"bandpass",2600,1800,3,.5)}}function i_(i){we&&mn(Jt(i,.2,7),we.currentTime,.11,"square",2350,2340,.22)}function s_(i){if(!we)return;let e=we.currentTime,t=Jt(null,.5);(i?[392,523,659,784]:[392,349,311,262]).forEach((s,r)=>{for(let[o,a]of[[1,.22],[.5,.16],[2,.05]])mn(t,e+r*.16,r==3?1.4:.35,"sawtooth",s*o,s*o,a*.5)})}function ym(i,e){if(!we)return;let t=we.currentTime,n=Jt(null,.4),s=523*Math.pow(1.122,Math.min(i,7));if(mn(n,t,.22,"sine",150,48,e?1:.55),En(n,t,.05,"highpass",2600,1400,1,.3),mn(n,t+.03,.3,"triangle",s,s,.28),mn(n,t+.11,.5,"triangle",s*1.5,s*1.5,.28),e)for(let[r,o,a]of[[2.76,.16,.9],[5.4,.09,.55],[8.9,.05,.3]])mn(n,t+.02,a,"sine",640*r,636*r,o);i>2&&mn(n,t+.2,.6,"triangle",s*2,s*2,.2)}var vf;function mc(i,e){if(!e||!window.speechSynthesis||(vf||=speechSynthesis.getVoices().find(n=>/^vi/i.test(n.lang)),!vf))return;speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i);t.voice=vf,t.lang=vf.lang,t.rate=1.2,t.volume=dm,speechSynthesis.speak(t)}function r_(){if(!we)return;let i=Jt(null,.08);di("pump_pump_back",i,.2,.7),di("pump_pump_fwd",i,.38,.7)}function o_(){we&&!di("ar15_dry",Jt(null,.05),0,.7)&&vs(2200,.3)}var z=i=>document.getElementById(i),Lt=(i,e,t)=>new N(i,e,t),Yt=pn.clamp,Ce=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Hn={get(i,e){try{return JSON.parse(localStorage["bl_"+i])??e}catch{return e}},set(i,e){try{localStorage["bl_"+i]=JSON.stringify(e)}catch{}}},lt={name:Hn.get("name",""),nv:Hn.get("nv","bodoi"),sens:Hn.get("sens",1),vol:Hn.get("vol",.7),q:Hn.get("dh",2),fov:Hn.get("fov",78),voice:Hn.get("voice",!0)},Xt,Ea,Tt,Nt,fo,tn=0,ft={},Qn=new Map,Wt=new Map,nr=[],Ar=null,ri=!0,Tc=!0;var $t={st:"wait",until:0,s:[0,0],n:0,lim:50},Ft={st:"none"},Pe={al:!1,hp:0,tm:0},Lm=[],a_=[],yc=new Map,gc,wn=new Xl({canvas:z("c"),antialias:lt.q>0,powerPreference:"high-performance"});wn.toneMapping=eo;wn.toneMappingExposure=.92;wn.shadowMap.enabled=lt.q>0;wn.shadowMap.type=Qr;wn.autoClear=!1;var Jn=new yi,ze=new fn(lt.fov,1,.05,900),Ai=new yi,Ic=new fn(56,1,.01,10);ze.rotation.order="YXZ";var{sun:vc,hemi:zE,rim:HE,fl:Nm}=_1(Ai,[0,1024,2048][lt.q]),ir,l_,vm=1;function Bm(){let i=innerWidth,e=innerHeight;vm=[.75,1,Math.min(devicePixelRatio,1.5)][lt.q]*Dm,wn.setPixelRatio(vm),wn.setSize(i,e),ze.aspect=Ic.aspect=i/e,ze.updateProjectionMatrix(),Ic.updateProjectionMatrix(),ir?.setPixelRatio(vm),ir?.setSize(i,e)}var Dm=1;addEventListener("resize",Bm);if(lt.q==2){ir=new Vu(wn,new sn(4,4,{type:yn,samples:4})),ir.addPass(new Yl(Jn,ze));let i=new Yl(Ai,Ic);i.clear=!1,i.clearDepth=!0,ir.addPass(i),l_=new la(new ne(4,4),.22,.5,.95),ir.addPass(l_),ir.addPass(new Wu)}Bm();var ln=i=>{fo?.readyState==1&&fo.send(JSON.stringify(i))};var Aa=i=>Qn.get(i)?.n??"?",Pc=i=>{let e=Qn.get(i);return e&&i!=tn&&(ft.mode=="ffa"||e.tm!=Pe.tm)},Ir=!!window.BQWEB,b_="";function Um(i){fo=i||new WebSocket((location.protocol=="https:"?"wss://":"ws://")+location.host+"/ws"),fo.onmessage=e=>{let t=JSON.parse(e.data);(S_[t.t]||(()=>{}))(t)};for(let e of fo.dem||[])fo.onmessage(e);fo.onclose=()=>{if(Ir)return An=!1,uc(Rf?"":"M\u1EA5t k\u1EBFt n\u1ED1i: ch\u1EE7 ph\xF2ng \u0111\xE3 tho\xE1t ho\u1EB7c m\u1EA1ng b\u1ECB ng\u1EAFt.");Rf||(Cc("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7, \u0111ang th\u1EED l\u1EA1i\u2026","#ff6b57",3e3),An=!1,go(!0),setTimeout(Um,2e3))}}var Rf=!1,An=!1,Mm=null;function c_(){xs&&(xs.tt={map:ft.map,mode:ft.mode,n:[...Qn.values()].filter(i=>!i.b).length,mx:ft.mode=="ffa"?16:Math.max(8,ft.fill||0)*2})}var S_={hi(i){tn=i.id,lt.name&&ln({t:"nm",s:lt.name}),Ar=null,nr=[],Ir?z("ips").replaceChildren(Ce("b","",b_||"Ph\xF2ng ch\u01A1i m\u1ED9t m\xECnh")):z("ips").replaceChildren(...(i.ips.length?i.ips:[location.host]).map(e=>Ce("b","","http://"+e)))},full(){if(Rf=!0,Ir)return uc("Ph\xF2ng \u0111\xE3 \u0111\u1EA7y.");alert("Ph\xF2ng \u0111\xE3 \u0111\u1EA7y (32 ng\u01B0\u1EDDi)")},kick(){if(Rf=!0,Ir)return uc("B\u1EA1n \u0111\xE3 b\u1ECB ch\u1EE7 ph\xF2ng m\u1EDDi ra.");alert("B\u1EA1n \u0111\xE3 b\u1ECB ch\u1EE7 ph\xF2ng m\u1EDDi ra")},room(i){Object.assign(ft,i),ft.map!=Tt?.id&&T_(ft.map),yw(),wi(),c_()},ps(i){Qn=new Map(i.l.map(e=>[e.id,e])),c_();for(let e of i.l)e.nv&&df(e.nv);Hm&&Df(),xw(),F_();for(let[e,t]of Wt){let n=Qn.get(e);n&&n.tm&&(t.setTeam(n.tm),t.setSkin(n.nv)),n||(t.dispose(),Wt.delete(e))}wi()},s(i){let e=i.n-performance.now()/1e3;for(Ar==null||Math.abs(e-Ar)>1?Ar=e:Ar+=(e-Ar)*(e>Ar?.3:.02),i.m=new Map(i.p.map(t=>[t[0],t])),nr.push(i);nr.length>40;)nr.shift();KE(i.g)},me(i){let e=Pe.pr,t=Lc();Object.assign(Pe,i),i.re&&(Pe.reAt=performance.now()/1e3+i.re),Pe.al&&!Lc().includes(Ye)&&!Kn?sr(Pe.pr||Pe.se):Pe.al&&i.pr&&i.pr!=e&&Pe.tm&&(js[i.pr]=null,i.al&&sr(i.pr)),wi(),z("buy").hidden||Nc()},spawn(i){if(Y.pos.set(...i.p),Y.vel.set(0,0,0),Y.yaw=i.y,Y.pitch=0,Y.seq=i.q,Y.alive=!0,Y.cr=0,i.fresh||ft.mode!="bomb")for(let e in js)delete js[e];else for(let e in js)js[e]&&(js[e][0]=Xt[e].mag,js[e][1]=Xt[e].res);si=0,Gn=null,uo=null,Ye="",setTimeout(()=>{Y.alive&&!Ye&&sr(Pe.pr||Pe.se||"g18")},60),wi()},corr(i){Y.pos.set(...i.p),Y.vel.set(0,0,0)},fire(i){let e=Wt.get(i.id);if(!e||e.dead)return;let t=i.id==Ts&&!Y.alive?e.muz:e.muz.clone();if(e.kick=1,i.w=="knife"?dc(t,i.n):gm(i.w,t),i.w=="knife"){e.chem=i.n?2:1,e.chT=0;return}Nt.muzzle(t,Xt[i.w].pel?1.4:1,ze.position.distanceTo(t)<25),E_.set(i.id,performance.now());for(let n of i.e){let s=Lt(...n);Nt.tracer(t,s);let r=s.clone().sub(t),o=r.length();r.normalize();let a={},l=Tt.solid.ray(t.x,t.y,t.z,r.x,r.y,r.z,o+.3,a);a.hit&&l>o-.4&&Nt.impact(t.clone().addScaledVector(r,l),a.n,Tt.dust)}},rl(i){let e=Wt.get(i.id);e&&(e.rl=Xt[e.wid]?.rl||2,xm(e.wid,e.pos,e.rl))},thr(i){let e=Wt.get(i.id);e&&(e.chem=3,e.chT=0)},hitc(i){Ye=="knife"?Y1(i.k||i.d>70):J1(i.h);let e=z("hm");e.className="",e.offsetWidth,e.className=i.k?"k":i.h?"h":"o";let t=Wt.get(i.id);t&&!t.dead&&Nt.hit(Lt(t.pos.x,t.pos.y+(i.h?1.6:1.1),t.pos.z))},hurt(i){Q1(),Ac=Math.min(1,Ac+i.d/45);let e=Math.atan2(i.p[0]-Y.pos.x,-(i.p[2]-Y.pos.z))+Y.yaw,t=Ce("i");Math.hypot(i.p[0]-Y.pos.x,i.p[2]-Y.pos.z)>.5&&(t.style.transform=`rotate(${e}rad)`,z("dirs").append(t),setTimeout(()=>t.remove(),900)),Y.pT+=.014},kill(i){let e=Wt.get(i.v);if(e&&!e.dead){let t=Wt.get(i.k),n=t?Math.sign((t.pos.x-e.pos.x)*-Math.sin(e.root.rotation.y)+(t.pos.z-e.pos.z)*-Math.cos(e.root.rotation.y)):1;e.die((n||1)*-VE)}uw(i),i.v==tn&&(Y.alive=!1,Cr=i.k,zm=performance.now()/1e3,Gn=null,Ts=0,Pn=0,wi()),i.k==tn&&D_(i)},round(i){Object.assign($t,i),$t.until=performance.now()/1e3+i.left,i.st=="freeze"&&(Cr=0,Ts=0,Cc("V\xD2NG "+i.n+(Pe.tm==1?" \u2013 \u0110\u1EB7t C4 t\u1EA1i khu A ho\u1EB7c B":" \u2013 B\u1EA3o v\u1EC7 khu A v\xE0 B"),"#ffd76a",3500),y_("Nh\u1EA5n B \u0111\u1EC3 mua s\xFAng")),i.st=="live"&&ft.mode=="bomb"&&!i.planted&&mc("B\u1EAFt \u0111\u1EA7u",lt.voice),i.st!="over"&&(z("end").hidden=!0),wi()},bomb(i){let e=Ft.st;if(Object.assign(Ft,i),Ft.by=i.by,Ft.at=performance.now()/1e3+i.left,i.st=="planted"&&e!="planted"&&(Cc("C4 \u0110\xC3 \u0110\u01AF\u1EE2C \u0110\u1EB6T T\u1EA0I KHU "+"AB"[i.sit],"#ff6b57",3500),mc("Bom \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u1EB7t",lt.voice)),i.st=="exploded"&&e!="exploded"){let t=Lt(...i.p);Nt.boom(t,2.6),_m(t,1.8),Nt.shake=1.4}i.st=="defused"&&mc("Bom \u0111\xE3 \u0111\u01B0\u1EE3c g\u1EE1",lt.voice),JE(),wi()},use(i){i.id==tn?Gn=i.k?{k:i.k,t:performance.now()/1e3,d:i.d}:null:i.k&&vs(1200,.2)},items(i){Lm=i.i;for(let e of a_)Jn.remove(e);a_=Lm.map(e=>{let t=$s(e[1],1);return t.position.set(e[2][0],e[2][1]+.06,e[2][2]),t.rotation.set(0,e[0],Math.PI/2),Jn.add(t),t})},eq(i){js[i.w]=null,sr(i.w),vs(900,.4)},boom(i){let e=Lt(...i.p);if(i.k=="he")Nt.boom(e),_m(e),Nt.shake=Math.max(Nt.shake,Yt(1.2-e.distanceTo(ze.position)/16,0,1));else if(i.k=="smoke")Nt.cloud(e),t_(e);else{Nt.flash(e),j1(e);let t=e.clone().sub(ze.position),n=t.length();t.normalize();let s=Tt.solid.ray(ze.position.x,ze.position.y,ze.position.z,t.x,t.y,t.z,n);if(Y.alive&&s>n-.3&&n<26){let r=ze.getWorldDirection(Lt()).dot(t),o=Yt((r+.45)/1.1,.12,1)*Yt(1.35-n/24,.2,1);Rc=Math.max(Rc,o*3.2),e_(o)}}},bnc(i){n_(Lt(...i.p))},clear(){Nt?.clear();for(let[i,e]of Wt)e.dead&&(e.dispose(),Wt.delete(i))},win(i){let e=i.w==Pe.tm;s_(i.w==0||e);let t=i.w==1?"\u0110\u1ED8I \u0110\u1ECE TH\u1EAENG":i.w==2?"\u0110\u1ED8I XANH TH\u1EAENG":"K\u1EBET TH\xDAC";Cc(t+(i.m?" \u2013 "+i.m:""),i.w==1?"#ff8a70":i.w==2?"#7cc4ff":"#ffd76a",5e3),mc(i.w==1?"\u0110\u1ED9i \u0111\u1ECF th\u1EAFng":i.w==2?"\u0110\u1ED9i xanh th\u1EAFng":"",lt.voice&&i.w),i.over&&(z("endT").textContent=t,z("endM").textContent=i.m,z("kq").hidden=!0,fw(i.aw||[]),z("end").hidden=!1,z("banner").className="",Ss(0),setTimeout(()=>{z("end").hidden||Df()},300))},kq(i){let e=z("kq"),t=Ce("img");t.src=em(i.l),e.replaceChildren(t,Ce("span","",i.up?"L\xEAn c\u1EA5p ":"Tr\u1EADn n\xE0y "),Ce("b","",i.up?i.lv+"!":"+"+i.got+" \u0111i\u1EC3m"),Ce("span","",` \xB7 ${i.up?"+"+i.got+" \u0111i\u1EC3m, t\u1ED5ng":i.lv+", t\u1ED5ng"} ${i.tot.toLocaleString("vi")} \xB7 h\u1EA1ng ${i.pos}/${i.of}`)),e.className=i.up?"up":"",e.hidden=!1,i.up&&setTimeout(()=>ym(5,1),900)},top(i){Sc=i,Nf&&U_()},chat(i){v_(i.n,i.m,i.tm,i.team)},sys(i){v_("",i.m,0)},note(i){y_(i.m)},tfull(i){Pe.tm||(An=!1),go(!0),z("whoS").hidden=!1,z("whoS").textContent=i.m},pong(i){km=Math.round(performance.now()-i.c)}},km=0;setInterval(()=>ln({t:"ping",y:performance.now(),n:km}),2e3);async function T_(i){if(Mm=i,Tc=="busy")return;Tc="busy",z("load").hidden=!1;let e=Ea.find(s=>s.id==i);z("loadN").textContent=e.name,await new Promise(s=>setTimeout(s,30)),Tt?.dispose(),Tt=await Nx(e,Jn,{tex:[256,512,512][lt.q],shadow:[0,2048,4096][lt.q],aniso:[2,8,16][lt.q]},s=>z("loadB").style.width=s*100+"%"),Tt.id=i,Tt.def=e,Tt.dust=e.th.dust;let t=new Ws(wn),n=new yi;n.add(Tt.sky.mesh.clone()),Jn.environment=t.fromScene(n,.03,.1,10).texture,Ai.environment=y1(wn,e.th),Jn.environmentIntensity=.45,Ai.environmentIntensity=.62,vc.color.copy(Tt.sun.color),Nt||=new hf(Jn),Nt.clear(),aw(e),wn.compile(Jn,ze),z("load").hidden=!0,Tc=!1,Mm!=i&&T_(Mm)}var Y={pos:Lt(0,1,0),vel:Lt(0,0,0),yaw:0,pitch:0,alive:!1,gr:!0,cr:0,seq:0,punch:0,pv:0,ry:0,pT:0,rT:0,stepD:0,heat:0},an={},uo=null,Ye="",js={},si=0,$i=0,Pn=0,Mc=0,Gn=null,Cf=0,Ec="",rr=!1,er=0,At=null,po=null,GE=0;var wc=0,Cr=0,zm=0,Ts=0,Ac=0,Rc=0,Hm=!1,Zi=0,Ff=0,E_=new Map,VE=1,Lc=()=>[Pe.pr,Pe.se,"knife",Pe.he&&"he",Pe.fl&&"flash",Pe.sm&&"smoke",Pe.bomb&&"c4"].filter(Boolean),Dc=i=>i=="he"||i=="flash"||i=="smoke",mo=i=>js[i]??=Xt[i]?[Xt[i].mag,Xt[i].res]:[0,0];function sr(i){!i||i==Ye||!Y.alive||!Lc().includes(i)||(Ye&&!Dc(Ye)&&(Ec=Ye),Ye=i,si=0,Pn=0,Cf=performance.now()/1e3,$i=Cf+.42,er=0,In=Kn=null,qm.reset(),Rr=-9,w_(i),X1(),wi())}function w_(i){At&&Ai.remove(At),At=new Mt;let e=At.g=$s(i),t=e.info;At.add(e),At.h=ef(t),Ai.add(At)}function Fm(){let i=mo(Ye),e=Xt[Ye];!e?.mag||si||In||i[0]>=e.mag||i[1]<=0||!Y.alive||(si=performance.now()/1e3+e.rl,C_=i[0]<=0,Pn=0,xm(Ye,null,e.rl,i[0]<=0),ln({t:"reload"}))}var Of=()=>Y.pos.y+1.62-Y.cr*.5,h_=()=>Y.alive&&!Zi&&!($t.st=="freeze"&&ft.mode=="bomb")&&!Gn&&$t.st!="over";function WE(i,e,t,n){return n==0?[i.x-.16,e+t-.3,i.z-.16,i.x+.16,e+t+.02,i.z+.16]:n==1?[i.x-.27,e+t*.45,i.z-.27,i.x+.27,e+t-.3,i.z+.27]:[i.x-.24,e,i.z-.24,i.x+.24,e+t*.45,i.z+.24]}var XE=(i,e,t,n)=>{let s=0,r=n;for(let o=0;o<3;o++){let a=e.getComponent(o),l=t.getComponent(o)||1e-9,c=(i[o]-a)/l,h=(i[o+3]-a)/l;if(c>h&&([c,h]=[h,c]),s=Math.max(s,c),r=Math.min(r,h),s>r)return-1}return s};function Gm(i,e,t){let n={},s=Tt.solid.ray(i.x,i.y,i.z,e.x,e.y,e.z,t,n),r=null;for(let[o,a]of Wt){if(o==tn||a.dead||!a.vis||!Pc(o))continue;let l=a.fl&1?1.3:1.8;for(let c=0;c<3;c++){let h=XE(WE(a.pos,a.pos.y,l,c),i,e,s);h>=0&&h<s&&(s=h,r=[o,c])}}return{t:s,hit:r,n:n.hit&&!r?n.n:null}}var qE=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;function Vm(i,e){let t=Xt[Ye];if(i<$i||si||!Y.alive||Gn||$t.st!="live"&&$t.st!="wait")return;if(Ye=="c4"){e&&A_();return}if(Dc(Ye)){e&&P_(i,1);return}if(!t||!t.auto&&!e)return;let n=mo(Ye);if(t.wu&&Ef<1&&n[0]>0)return;if(t.mag&&n[0]<=0){e&&(o_(),Fm());return}let s=60/t.rpm,r=er&&i-$i<Math.min(s,.05)?$i:i,o=i-r;if($i=r+s,Ye=="knife"){I_(i,tw^=1);return}let a=Lt(ze.position.x,Of(),ze.position.z),l=[],c=[],h=(t.spun&&!Pn?t.spun:t.sp)+(Y.gr?0:.05)+Ff*(t.s==2||t.g=="tl"?.014:t.g=="sm"?.036:.026)*(Pn?1.4:1)+Math.min(Y.heat,1)*(t.auto?.013:.02)*(Y.cr>.5?.6:1);n[0]--;let u=Lt(0,0,0);At.g.localToWorld(u.copy(At.g.muz)),u.applyMatrix4(ze.matrixWorld);let f=u;for(let p=0;p<(t.pel||1);p++){let y=If(h),g=Gm(a,y,t.rg),x=a.clone().addScaledVector(y,g.t);g.hit&&l.push(g.hit),g.n&&Nt.impact(x,g.n,Tt.dust),c.push(x.toArray().map(S=>+S.toFixed(2))),(!p||p%3==0)&&Nt.tracer(f,x)}if(ln({t:"fire",w:Ye,o:a.toArray().map(p=>+p.toFixed(3)),h:l,e:c}),gm(Ye),Pn||(Nt.light.position.copy(f),Nt.light.intensity=16,Nm.intensity=5,YE()),!t.pel&&t.g!="bt"&&Ye!="magnum"){let p=Lt(1,0,0).applyQuaternion(ze.quaternion),y=ze.position.clone().addScaledVector(p,.16).addScaledVector(ze.getWorldDirection(Lt()),.4);y.y-=.1,Nt.shell(y,p),Nt.sh.at(-1).fl=Y.pos.y}if(Rr=r,qm.shot(t,er,o),!Pn)for(let p=0;p<(t.pel?3:1);p++)Nt.smoke.add({x:f.x,y:f.y,z:f.z,vx:(Math.random()-.5)*.5,vy:.35+Math.random()*.3,vz:(Math.random()-.5)*.5,drag:2,s0:.05,s1:.34,a:.1,life:.55,c:[.82,.82,.8]});er++;let d=t.rc*(Y.cr>.5?.72:1);if(Y.pT+=d*1.12*(er<9?1:.55),Y.rT+=d*(er<5?Math.sin(er*2.1)*.14:Math.sin(er*.55)*.55+qE()*.1),Y.heat=Math.min(1.2,Y.heat+(t.auto?.14:.5)),At.g.info.pump&&n[0]>0&&r_(),t.g=="bt"&&(Mc=i,K1(Math.min(1.2,s-.04)/1.2),Pn)){let p=Ye;setTimeout(()=>{Ye==p&&(Pn=0)},180)}n[0]<=0&&n[1]>0&&setTimeout(Fm,250),wi()}function If(i,e=0){let t=new Rn(Yt(Y.pitch+Y.punch,-1.55,1.55),Y.yaw+Y.ry+e,0,"YXZ"),n=Lt(0,0,-1);if(i){let s=Math.sqrt(Math.random())*i,r=Math.random()*6.283;n.x=Math.cos(r)*s,n.y=Math.sin(r)*s,n.normalize()}return n.applyEuler(t)}var Yi=new Mt;{let i=(r,o,a)=>{let l=document.createElement("canvas");l.width=r,l.height=o,a(l.getContext("2d"));let c=new Cn(l);return c.colorSpace="srgb",new Vt({map:c,blending:rs,depthWrite:!1,transparent:!0,side:2,color:new ue(2.6,2.1,1.5)})},e=(r,o,a,l,c,h)=>{let u=r.createRadialGradient(o,a,0,o,a,l);u.addColorStop(0,c),u.addColorStop(.35,h),u.addColorStop(1,"rgba(255,90,10,0)"),r.fillStyle=u,r.fillRect(o-l,a-l,l*2,l*2)},t=i(256,256,r=>{r.translate(128,128);for(let o=0;o<11;o++){r.save(),r.rotate(o*.571+o*37%10*.03);let a=60+o*53%62,l=r.createLinearGradient(0,0,a,0);l.addColorStop(0,"rgba(255,240,190,.95)"),l.addColorStop(.5,"rgba(255,170,60,.6)"),l.addColorStop(1,"rgba(255,90,10,0)"),r.fillStyle=l,r.beginPath(),r.moveTo(0,-11),r.quadraticCurveTo(a*.6,-9,a,0),r.quadraticCurveTo(a*.6,9,0,11),r.fill(),r.restore()}e(r,0,0,96,"rgba(255,255,245,1)","rgba(255,190,90,.5)")}),n=i(256,96,r=>{for(let o=0;o<9;o++)e(r,24+o*22,48+Math.sin(o*2.1)*4,34-o*2.6,`rgba(255,${240-o*14},${200-o*20},.85)`,"rgba(255,150,40,.38)")}),s=new Qe(new Tn(1,1),t);Yi.add(s);for(let r of[0,Math.PI/2]){let o=new Qe(new Tn(1.5,.5).translate(.62,0,0),n);o.rotation.set(0,Math.PI/2,0),o.geometry.rotateX(r),Yi.add(o)}Yi.renderOrder=9}var Om=0;function YE(){Yi.removeFromParent(),At.g.add(Yi),Yi.position.copy(At.g.muz),Yi.position.z-=.05,Yi.scale.setScalar((At.g.info.pistol?.13:At.g.info.pump?.24:.17)*(.8+Math.random()*.5)),Yi.rotation.z=Math.random()*6,Yi.visible=!0,Om=.045}function A_(){ln({t:"use",n:1})}function $E(i){let e=0,t=0;h_()&&!ri&&(e=(an.KeyW||an.ArrowUp?1:0)-(an.KeyS||an.ArrowDown?1:0),t=(an.KeyD||an.ArrowRight?1:0)-(an.KeyA||an.ArrowLeft?1:0));let n=Tt.solid,s=Y.pos,r=Y.vel,o=(an.KeyC||an.ControlLeft)&&!Zi&&!ri,a=1.8-.5*Y.cr;if(o)Y.cr=Math.min(1,Y.cr+i*8);else{let b=Math.max(0,Y.cr-i*7);n.free(s.x,s.y+.02,s.z,.29,1.8-.5*b)&&(Y.cr=b)}let l=1.8-.5*Y.cr,c=an.ShiftLeft||Pn,h=(Xt[Ye]?.mv||1.05)*(Y.cr>.5?2.2:c?2.6:5.2),u=Math.hypot(e,t)||1,f=Math.sin(Y.yaw),d=Math.cos(Y.yaw),p=(-f*e+d*t)/u*h,y=(-d*e-f*t)/u*h,g=Y.gr?11:2.2;!Y.gr&&!e&&!t||(r.x+=(p-r.x)*Math.min(1,g*i),r.z+=(y-r.z)*Math.min(1,g*i)),an.Space&&Y.gr&&h_()&&!ri&&!Y.jl&&(r.y=5.9,Y.gr=!1,Y.jl=1,pc(null,!1,1)),an.Space||(Y.jl=0),r.y-=15.5*i;let x=.29,S=(b,v)=>{if(!v)return;let m=s.clone();if(m[b]+=v,n.free(m.x,m.y+.005,m.z,x,l)){s[b]=m[b];return}if(Y.gr||r.y<1){for(let M of[.22,.46])if(n.free(m.x,s.y+M,m.z,x,l)&&n.free(s.x,s.y+M,s.z,x,l)){let w=0,T=M;for(let C=0;C<6;C++){let L=(w+T)/2;n.free(m.x,s.y+L,m.z,x,l)?T=L:w=L}s.y+=T,s[b]=m[b],r.y<0&&(r.y=0);return}}r[b]=0};S("x",r.x*i),S("z",r.z*i);let E=r.y*i;if(n.free(s.x,s.y+E,s.z,x,l)){if(s.y+=E,Y.gr&&r.y<0){let b=0;for(let v=.05;v<=.46;v+=.05)if(!n.free(s.x,s.y-v,s.z,x,l)){b=v;break}if(b){for(s.y-=b-.05;n.free(s.x,s.y-.01,s.z,x,l);)s.y-=.01;r.y=0}else Y.gr=!1}}else{if(r.y<0){let b=0,v=-E;for(let m=0;m<7;m++){let M=(b+v)/2;n.free(s.x,s.y-M,s.z,x,l)?b=M:v=M}s.y-=b,!Y.gr&&r.y<-4&&pc(null,!0,1),Y.gr=!0}r.y=0}let _=Math.hypot(r.x,r.z);Ff=Y.gr?Yt((_-2.8)/2.4,0,1):1,Y.gr&&_>.5&&(Y.stepD+=_*i,wc+=_*i*1.9,Y.stepD>2.1&&(Y.stepD=0,_>3.2&&pc(null,!0,1)))}var R_=0,bm=0,u_=performance.now(),Sm=0,ZE=0,Tm=0,xc=0,Em=0,Wm=0,Xm=0;function KE(i){let e=new Set;for(let t of i){e.add(t[0]);let n=yc.get(t[0]);n||(n=$s(t[1]),n.position.set(t[2],t[3],t[4]),Jn.add(n),yc.set(t[0],n)),n.to=Lt(t[2],t[3]+.03,t[4])}for(let[t,n]of yc)e.has(t)||(Jn.remove(n),yc.delete(t))}function JE(){gc||=$s("c4"),gc.scale.setScalar(1.4),Ft.st=="planted"||Ft.st=="dropped"?(gc.position.set(Ft.p[0],Ft.p[1]+.06,Ft.p[2]),Jn.add(gc)):Jn.remove(gc)}var f_=0;function QE(i){if(nr.length<2)return;let e=R_+(Ar??0)-.1,t=nr.length-2;for(;t>0&&nr[t].n>e;)t--;let n=nr[t],s=nr[t+1],r=Yt((e-n.n)/Math.max(.001,s.n-n.n),0,1.4),o=new Set;for(let[a,l]of s.m){if(a==tn){if(!Y.alive)continue;continue}let c=n.m.get(a)||l,h=Math.hypot(c[1]-l[1],c[3]-l[3])>2,u=h?l:c;o.add(a);let f=Wt.get(a),d=Qn.get(a);if(!d||!d.tm||(f?.dead&&f.dead>.3&&(f.ghost=1,_c.push(f),Wt.delete(a),f=null),f||(f=new pf(Jn,d.tm,d.nv),Wt.set(a,f),f.born=1),f.dead))continue;let p=g=>u[g]+(l[g]-u[g])*r,y=l[4]-u[4];y=Math.atan2(Math.sin(y),Math.cos(y)),f.fl=l[6],f.hp=l[7],f.weapon(s.w[a]||"g18"),f.vis=!0,f.yaw=u[4]+y*r,f.pit=p(5),f.update(i,p(1),p(2),p(3),f.yaw,f.pit,l[6],ze.position),f.root.visible=!0,f.sp>3.2&&!(l[6]&2)&&(f.sd=(f.sd||0)+f.sp*i,f.sd>2.1&&(f.sd=0,ze.position.distanceToSquared(f.pos)<900&&pc(f.pos,!0)))}for(let[a,l]of Wt)l.dead?l.update(i)||(l.dispose(),Wt.delete(a)):o.has(a)?l.goneT=0:(l.goneT||(l.goneT=0),l.goneT+=i,l.goneT>.3&&(l.dispose(),Wt.delete(a)));for(let a=_c.length-1;a>=0;a--)_c[a].update(i)||(_c[a].dispose(),_c.splice(a,1))}var _c=[];function jE(i,e){Y.pT*=Math.exp(-i*7),Y.rT*=Math.exp(-i*7);{let o=1-Math.exp(-i*26);Y.punch+=(Y.pT-Y.punch)*o,Y.ry+=(Y.rT-Y.ry)*o}if(wf+=((Y.gr?Ff:0)-wf)*(1-Math.exp(-i*10)),Pf*=Math.exp(-i*9),Y.heat=Math.max(0,Y.heat-i*1.7),Nt.shake*=Math.exp(-i*3.5),e-$i>.2&&(er=0),Y.alive){let o=Of();uo=uo==null||Math.abs(o-uo)>1?o:uo+(o-uo)*Math.min(1,i*(Y.gr?18:60)),ze.position.set(Y.pos.x,uo+Math.sin(wc)**2*.026*wf,Y.pos.z),ze.rotation.set(Yt(Y.pitch+Y.punch,-1.56,1.56),Y.yaw+Y.ry,Math.sin(e*50)*Nt.shake*.02+Pf);let a=Pn&&Xt[Ye]?.zoom?Xt[Ye].zoom[Pn-1]:lt.fov;ze.fov+=(a-ze.fov)*Math.min(1,i*22),ze.updateProjectionMatrix();return}ze.fov=lt.fov,ze.updateProjectionMatrix();let t=null,n=3.4;if(An&&e-zm<2.6&&Wt.get(Cr)?.vis){t=Wt.get(Cr);let o=Lt(Y.pos.x,Y.pos.y+1.5,Y.pos.z),a=Lt(t.pos.x,t.pos.y+1.3,t.pos.z).sub(o),l=Math.max(.1,a.length());a.normalize(),ze.position.copy(o),ze.position.y+=.25,ze.rotation.set(Math.asin(a.y),Math.atan2(-a.x,-a.z),0);return}if(An){let o=[...Wt].filter(([l,c])=>!c.dead&&(Pe.tm==0||!Pc(l))),a=o.find(([l])=>l==Ts);if(!a&&o.length&&(a=o[0]),a){Ts=a[0],t=a[1];let l=Y.yaw,c=Y.pitch,h=Lt(t.pos.x,t.pos.y+1.6,t.pos.z),u=Lt(Math.sin(l)*Math.cos(c),-Math.sin(c)+.12,Math.cos(l)*Math.cos(c)).normalize(),f=Tt.solid.ray(h.x,h.y,h.z,u.x,u.y,u.z,n+.3)-.25;ze.position.copy(h).addScaledVector(u,Math.max(.3,f)),ze.lookAt(h),z("spec").textContent="\u0110ang xem: "+Aa(Ts)+"  (chu\u1ED9t tr\xE1i: \u0111\u1ED5i ng\u01B0\u1EDDi)";return}}let s=Tt.def.size[0]*.72,r=e*.05;ze.position.set(Math.sin(r)*s,15,Math.cos(r)*s),ze.lookAt(0,4,0)}var Ef=0,bf=0;function ew(i){let e=Xt?.[Ye],t=!!e?.wu&&rr&&Y.alive&&!si&&!ri&&!Zi&&mo(Ye)[0]>0&&($t.st=="live"||$t.st=="wait");if(Z1(t),Ef=Yt(Ef+(t?i/e.wu:-i/1.1),0,1),bf+=i*Ef*38,At?.g.info.ax){let n=At.g.info.ax,s=At.g.bolt,r=Math.cos(bf),o=Math.sin(bf);s.rotation.z=bf,s.position.set(n.x-r*n.x+o*n.y,n.y-o*n.x-r*n.y,0)}}var qm=new Zu,Rr=-9,C_=!1,In=null,Kn=null,tw=0,Ym=!1,wf=0,Pf=0,wm=0,ba=0,Am=0,Rm=0,Cm=0,Im=0,d_=0;var tr=null;function I_(i,e){let t=e=="dam"?"dam":e?"A":"B";In={m:t,t:i,hit:!1},$i=i+(t=="dam"?1.02:.54),dc(null,t=="dam")}function nw(i){let e=Xt.knife,t=Lt(ze.position.x,Of(),ze.position.z),n=[],s=null;for(let r of i?[0,-.07,.07]:[0,-.14,.14,-.26,.26]){let o=Gm(t,If(0,r),i?2.25:e.rg);if(o.hit){n.push(o.hit);break}o.n&&!r&&(s=o)}n.length?(Pf+=i?.02:.008,i&&(Nt.shake=Math.max(Nt.shake,.22))):s&&(vs(700,.5),Nt.impact(t.clone().addScaledVector(If(0),s.t),s.n,Tt.dust)),ln({t:"fire",w:"knife",n:i?1:0,o:t.toArray(),h:n,e:[]})}function P_(i,e){Kn||i<$i||(Kn={st:"rut",t:i,manh:e},$i=i+9,$1())}function iw(i){let e=Kn;if(e.st=="rut"&&i-e.t>=Tr.chot&&(e.st="gio",e.t+=Tr.chot,e.g0=e.t),ri||Zi)return;let t=e.manh?rr:Ym;if(e.st=="gio"&&i-e.t>=Tr.len&&!t&&(e.st="vung",e.t=Math.max(e.t+Tr.len,i-.02),dc(null,1)),e.st=="vung"&&!e.da&&i-e.t>=Tr.tha){e.da=1;let n=If(0),s=Lt(1,0,0).applyQuaternion(ze.quaternion);ln({t:"throw",w:Ye,y:e.manh?1:.42,o:[ze.position.x+s.x*.1,Of()-(e.manh?.02:.25),ze.position.z+s.z*.1],d:[n.x,n.y+(e.manh?.08:.16),n.z]})}e.st=="vung"&&i-e.t>=Tr.d&&(Kn=null,$i=i,Ye="",sr(Lc().includes(Ec)&&Ec!="c4"?Ec:Pe.pr||Pe.se))}function sw(i){let e=Jp[In.m],t=14;if(!tr){let h=new bt;h.setAttribute("position",new Bt(new Float32Array(t*6),3)),h.setAttribute("color",new Bt(new Float32Array(t*8),4));let u=[];for(let f=0;f<t-1;f++)u.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);h.setIndex(u),tr=new Qe(h,new Vt({vertexColors:!0,transparent:!0,depthWrite:!1,side:2})),tr.frustumCulled=!1,Ai.add(tr)}let n=i>e.a&&i<e.b+.09;if(tr.visible=n&&At.visible,!n)return;let s=tr.geometry.attributes.position,r=tr.geometry.attributes.color,o=new Ue,a=new it,l=new Rn,c=Lt(0,0,0);for(let h=0;h<t;h++){let u=Yt(i-h*.0065,e.a,e.b),f=e.f(u);o.compose(c.set(f[0],f[1],f[2]),a.setFromEuler(l.set(f[3],f[4],f[5])),Lt(1,1,1));let d=c.set(0,.19,0).applyMatrix4(o);s.setXYZ(h*2,d.x,d.y,d.z);let p=Lt(0,In.m=="dam"?.15:.07,0).applyMatrix4(o);s.setXYZ(h*2+1,p.x,p.y,p.z);let y=(1-h/t)**1.6*.34*Yt((e.b+.09-i)/.09,0,1);r.setXYZW(h*2,.95,.97,1,y),r.setXYZW(h*2+1,.8,.86,.95,0)}s.needsUpdate=r.needsUpdate=!0}var Sa=0,rw=(i,e)=>{let t=Yt((i-Rr)/e,0,1);return t*t*(3-2*t)},Af=0;function L_(i,e){if(tr&&!In&&(tr.visible=!1),!At)return;if(At.visible=Y.alive&&!Pn&&!Gn?.x,po&&(po.visible=At.visible),!Y.alive){In=Kn=null;return}let t=At.g,n=t.info,s=Xt[Ye],r=C=>1-Math.exp(-i*C),o=Math.atan2(Math.sin(Y.yaw-Im),Math.cos(Y.yaw-Im))/Math.max(i,.004),a=(Y.pitch-d_)/Math.max(i,.004);Im=Y.yaw,d_=Y.pitch,Wm=Xm=0,Rm+=(Yt(o,-9,9)-Rm)*r(16),Cm+=(Yt(a,-9,9)-Cm)*r(16),xc+=(Yt(Rm*.0095,-.05,.05)-xc)*r(11),Em+=(Yt(-Cm*.0095,-.04,.04)-Em)*r(11);let l=qm.go(i),c=Yt((e-Cf)/.42,0,1),h=(1-c)**3,u=e-Rr<.22;ba+=((u?1:0)-ba)*r(u?22:6),wm+=((u&&e-Rr<.09||rr&&s?.mag?1:0)-wm)*r(30),Am+=(Yt(Y.vel.y,-8,6)-Am)*r(14),GE=ba;let f=wf*(1-ba*.75)*(Y.cr>.5?.35:1),d=Math.sin(e*1.55)*.0011*(1-ba),p=Math.sin(e*.93+1)*9e-4*(1-ba),y=x1(n),g={};if(In){let C=Jp[In.m],L=e-In.t;y=C.f(L),!In.hit&&L>=C.hit&&(In.hit=!0,nw(In.m=="dam")),Pf+=(In.m=="dam"?0:In.m=="A"?.05:-.05)*i*(L<C.b?1:0),sw(L),L>=C.d&&(In=null)}if(Kn){if(iw(e),!Kn)return L_(0,e);let C=e-Kn.t,L=Tr.the(n.id,Kn.st,C,Kn.manh?0:1,e-(Kn.g0||e));y=L.B,g=L.O,Kn.da&&(t.vo=!0)}if(t.visible=!t.vo,si||Af){if(g=Ju(n,s,Af||Yt(1-(si-e)/s.rl,0,1),C_),si&&e>=si){let C=mo(Ye),L=Math.min(s.mag-C[0],C[1]);C[0]+=L,C[1]-=L,si=0,wi()}}else if(n.pump&&e-Rr<.6)g=Yx(n,e-Rr);else if(n.bolt&&e-Mc<1.2&&Mc>Cf){let C=Math.min(1.2,60/s.rpm-.04);e-Mc<C&&(g=Kp(n,(e-Mc)/C*1.2))}else s?.mag&&n.oq&&(g.cyl=(rw(e,.09)+(s.mag-mo(Ye)[0]-1))*Math.PI/3);if(!si&&!Af&&!n.bolt&&!n.quay&&!n.oq&&!n.pump&&!n.nap){let C=e-Rr,L=n.pistol?.032:.045;g.bz=Math.max(g.bz||0,C<.024?C/.024*L:C<.075?(1-(C-.024)/.051)*L:0),n.pistol&&mo(Ye)[0]<=0&&s.mag&&(g.bz=Math.max(g.bz,C<.024?0:.03))}g.co=wm,Gn?Sa+=(1-Sa)*r(9):Sa+=-Sa*r(9);let x=In||Kn?.35:1,S=y[0]+l.x+(xc+Math.cos(wc)*.0085*f)*x+p,E=y[1]+l.y+(Em-Math.sin(wc)**2*.0095*f)*x+d-h*.26-Am*.0032-Y.cr*.008-Sa*.1,_=y[2]+l.z,b=y[3]+l.rx-h*.75-f*.03-Sa*.5+d*1.5,v=y[4]+l.ry+xc*1.1*x,m=y[5]+l.rz+xc*1.4*x+h*.25+Math.sin(wc)*.012*f,M=n.ax&&[t.bolt.rotation.z,t.bolt.position.x,t.bolt.position.y];Zx(At,[S,E,_,b,v,m],g),M&&(t.bolt.rotation.z=M[0],t.bolt.position.x=M[1],t.bolt.position.y=M[2]),po&&(At.updateMatrixWorld(!0),n.knife||n.nade?M1(At,po,At.h):po.update(At,At.h)),window.DBG?.giu||(Om-=i),Om<=0&&(Yi.visible=!1),Nm.intensity*=Math.exp(-i*40),Nm.position.set(.1,0,-.8);let w=Tt.sun.dir,T=Tt.solid.ray(ze.position.x,ze.position.y,ze.position.z,w.x,w.y,w.z,60)<59.9;vc.intensity+=((T?.55:Tt.def.th.si*.95)-vc.intensity)*Math.min(1,i*6),zE.intensity=Tt.def.th.hi*(T?.75:.85),HE.intensity=T?.6:.95,vc.position.copy(w).applyQuaternion(ze.quaternion.clone().invert()).multiplyScalar(1.6).add(vc.target.position)}function bc(i){requestAnimationFrame(bc);let e=Yt((i-u_)/1e3,0,.05),t=i/1e3;if(u_=i,R_=t,!Tt||Tc)return;if(Y.alive){for(let s=e;s>0;s-=.012)$E(Math.min(s,.012));rr&&!ri&&!Zi&&Vm(t,!1),bm+=e,bm>.032&&(bm=0,ln({t:"st",q:Y.seq,p:Y.pos.toArray().map(s=>+s.toFixed(3)),y:+Y.yaw.toFixed(4),x:+Yt(Y.pitch+Y.punch,-1.5,1.5).toFixed(4),f:(Y.cr>.5?1:0)|(Y.gr?0:2)|(si?4:0),w:Ye||"knife"}))}QE(e),jE(e,t);for(let s of yc.values())s.position.lerp(s.to,Math.min(1,e*22)),s.rotation.x+=e*9;Ft.st=="planted"&&t>f_&&(f_=t+Yt((Ft.at-t)/28,.11,1.1),i_(Lt(...Ft.p))),ew(e),L_(e,t),Nt.update(e,ze.position),ze.updateMatrixWorld();let n=ze.getWorldDirection(Lt());if(q1(ze.position,n),Tt.sky.m.uniforms.t.value=t,Tt.sun.target.position.set(Math.round(ze.position.x+n.x*14),0,Math.round(ze.position.z+n.z*14)),Tt.sun.position.copy(Tt.sun.target.position).addScaledVector(Tt.sun.dir,90),Tt.sun.target.updateMatrixWorld(),ir?ir.render():(wn.clear(),wn.render(Jn,ze),Y.alive&&(wn.clearDepth(),wn.render(Ai,Ic))),cw(e,t),Sm++,ZE+=e,i-(bc.t||0)>1e3){let s=Sm*1e3/(i-(bc.t||i-1e3));bc.t=i,Sm=0,z("net").textContent=`${Math.round(s)} FPS \xB7 ${km} ms`,document.hasFocus()&&s<38&&Dm>.6&&!window.NODYN?++Tm>3&&(Dm-=.1,Tm=0,Bm()):Tm=0}}var ow=z("radar").getContext("2d"),N_,Ms=3;function aw(i){let e=N_=document.createElement("canvas"),[t,n]=i.size;e.width=t*2*Ms,e.height=n*2*Ms;let s=e.getContext("2d");s.fillStyle="rgba(190,196,180,.32)",s.fillRect(0,0,e.width,e.height);for(let r of i.boxes)r[1]>1.5||r[4]<.2||r[6]=="none"&&r[4]>6&&r[3]-r[0]>50||(s.fillStyle=r[4]>2?"rgba(22,28,30,.92)":"rgba(70,78,76,.8)",s.fillRect((r[0]+t)*Ms,(r[2]+n)*Ms,(r[3]-r[0])*Ms,(r[5]-r[2])*Ms))}var Ta=Lt(0,0,0),lw=z("tags"),Sf=new Map;function cw(i,e){Rc=Math.max(0,Rc-i),z("blind").style.opacity=Yt(Rc/1.3,0,1),Ac=Math.max(0,Ac-i*1.3),z("dmg").style.opacity=Math.max(Ac*.85,Y.alive&&Pe.hp<30?.3+Math.sin(e*5)*.1:0);let t=Xt[Ye],n=Pn&&t?.zoom;z("scope").hidden=!n;let s=z("cross");if(s.hidden=!Y.alive||!!n||t?.g=="bt",!s.hidden){let x=4+((t?.sp||.005)+Ff*.022+Y.heat*.014+(Y.gr?0:.05))*innerHeight*.55;s.style.setProperty("--g",Math.min(80,x)+"px")}z("spec").hidden=Y.alive||!An||ri||e-zm<2.6&&Cr||!Ts;let r=Math.max(0,$t.until-e);$t.st=="over"&&(z("endN").textContent=`Tr\u1EADn m\u1EDBi sau ${Math.ceil(r)} gi\xE2y`),z("time").textContent=Ft.st=="planted"&&ft.mode=="bomb"&&$t.st=="live"?"C4":`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,z("time").className=Ft.st=="planted"?"b":$t.st=="freeze"?"f":"";let o=z("resp");if(o.hidden=Y.alive||!An||!Pe.tm||ft.mode=="bomb"||$t.st=="over",o.hidden||(o.textContent=Cr&&Cr!=tn?`B\u1ECB ${Aa(Cr)} h\u1EA1 \xB7 h\u1ED3i sinh sau ${Math.max(0,(Pe.reAt||0)-e).toFixed(1)}s`:`V\xE0o tr\u1EADn sau ${Math.max(0,(Pe.reAt||0)-e).toFixed(1)}s`),z("use").hidden=!Gn,Gn){let x=Yt((e-Gn.t)/Gn.d,0,1);z("useB").style.width=x*100+"%",z("useT").textContent=Gn.k=="plant"?"\u0110ang \u0111\u1EB7t C4\u2026":"\u0110ang g\u1EE1 C4\u2026"}let a="";if(Y.alive&&!Gn&&ft.mode=="bomb"){let x=Tt.def.sites.find(S=>Math.hypot(S.x-Y.pos.x,S.z-Y.pos.z)<S.r);if(Pe.bomb&&x)a=`Khu ${x.n} \u2013 gi\u1EEF E \u0111\u1EC3 \u0111\u1EB7t C4`;else if(Ft.st=="planted"&&Pe.tm==2&&Math.hypot(Ft.p[0]-Y.pos.x,Ft.p[2]-Y.pos.z)<1.9)a="Gi\u1EEF E \u0111\u1EC3 g\u1EE1 C4";else{let S=Lm.find(E=>Math.hypot(E[2][0]-Y.pos.x,E[2][2]-Y.pos.z)<1.6&&Math.abs(E[2][1]-Y.pos.y)<1);S&&(a="E \u2013 nh\u1EB7t "+Xt[S[1]].n)}}z("act").textContent=a;let l=new Set;if(An&&!ri){let x=ze.position,S=ze.getWorldDirection(Lt()),E=Y.alive?Gm(x,S,60):{},_=(b,v,m,M,w,T)=>{if(Ta.set(v,m,M).project(ze),Ta.z>1||Math.abs(Ta.x)>1.05||Math.abs(Ta.y)>1.05)return;l.add(b);let C=Sf.get(b);C||(C=Ce("div"),lw.append(C),Sf.set(b,C)),C.textContent!=w&&(C.textContent=w),C.className!=T&&(C.className=T),C.style.transform=`translate(${(Ta.x*.5+.5)*innerWidth}px,${(-Ta.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`};for(let[b,v]of Wt){if(v.dead||!v.vis)continue;let m=Qn.get(b);m&&(Pc(b)?E.hit?.[0]==b&&_(b,v.pos.x,v.pos.y+2.02,v.pos.z,`${m.n} ${v.hp}`,"t"+m.tm+" e"):_(b,v.pos.x,v.pos.y+2.02-(v.fl&1)*.5,v.pos.z,m.n,"t"+m.tm))}if(ft.mode=="bomb"){for(let b of Tt.def.sites)_("s"+b.n,b.x,b.y+3,b.z,b.n,"site");(Ft.st=="planted"||Ft.st=="dropped"&&Pe.tm==1)&&_("b",Ft.p[0],Ft.p[1]+.7,Ft.p[2],"C4","c4")}}for(let[x,S]of Sf)l.has(x)||(S.remove(),Sf.delete(x));let c=190,h=ow,u=1.75,f=Y.alive?Y.yaw:ze.rotation.y,d=Y.alive?Y.pos.x:ze.position.x,p=Y.alive?Y.pos.z:ze.position.z;h.clearRect(0,0,c,c),h.save(),h.beginPath(),h.arc(c/2,c/2,c/2-2,0,7),h.clip(),h.fillStyle="rgba(10,14,16,.55)",h.fillRect(0,0,c,c),h.translate(c/2,c/2),h.rotate(f),h.save(),h.scale(u/Ms*1.35,u/Ms*1.35),h.drawImage(N_,-(d+Tt.def.size[0])*Ms,-(p+Tt.def.size[1])*Ms),h.restore();let y=u*1.35,g=(x,S,E,_,b,v)=>{let m=(x-d)*y,M=(S-p)*y,w=Math.hypot(m,M),T=c/2-9;if(w>T){if(!b)return;m*=T/w,M*=T/w}h.save(),h.translate(m,M),h.rotate(-f),h.fillStyle=E,b?(h.font="800 15px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(b,0,0)):(h.beginPath(),h.arc(0,0,_,0,7),h.fill(),v!==void 0&&(h.rotate(f-v),h.beginPath(),h.moveTo(-_,-_*.6),h.lineTo(0,-_*2.3),h.lineTo(_,-_*.6),h.fill())),h.restore()};if(ft.mode=="bomb"){for(let x of Tt.def.sites)g(x.x,x.z,"#ffd76a",0,x.n);Ft.p&&(Ft.st=="planted"||Ft.st=="dropped"&&Pe.tm==1)&&g(Ft.p[0],Ft.p[2],"#ff4a36",0,"\u2739")}for(let[x,S]of Wt)S.dead||!S.vis||(Pc(x)?performance.now()-(E_.get(x)||-9e9)<1200&&g(S.pos.x,S.pos.z,"#ff3322",4.5):g(S.pos.x,S.pos.z,Pe.tm==1?"#ff9a80":"#7cc4ff",4,0,S.yaw));h.restore(),Y.alive&&(h.fillStyle="#fff",h.beginPath(),h.moveTo(c/2,c/2-8),h.lineTo(c/2+5,c/2+6),h.lineTo(c/2-5,c/2+6),h.fill())}var Lf=i=>i?`icon/${i}.png`:"";function hw(){let i={},e=new Xl({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=new yi,n=new Bi;t.environment=new Ws(e).fromScene(new cf,.03).texture,t.add(new Bs(16777215,8947848,1.5));let s=new vi(16777215,3);s.position.set(3,4,1),t.add(s),e.setClearColor(0,0);for(let r of[...Object.keys(Xt),"he","flash","smoke","c4"]){let o=$s(r);t.add(o);let a=new dn().setFromObject(o),l=a.getSize(Lt()),c=a.getCenter(Lt()),h=l.z+.02,u=l.y+.02;e.setSize(Math.max(40,Math.round(h/u*90)),90),n.left=-h/2,n.right=h/2,n.top=u/2,n.bottom=-u/2,n.near=0,n.far=10,n.position.set(5,c.y,c.z),n.lookAt(0,c.y,c.z),n.updateProjectionMatrix(),e.render(t,n),i[r]=e.domElement.toDataURL(),t.remove(o)}return e.dispose(),e.forceContextLoss(),i}var p_="",m_="";function wi(){if(!Xt)return;z("hud").hidden=!An;let i=Xt[Ye],e=i?mo(Ye):null;z("hp").textContent=Pe.hp||0,z("hpb").style.width=(Pe.hp||0)+"%",z("hpb").className=Pe.hp<30?"low":"",z("ar").textContent=Pe.ar||0,z("arb").style.width=(Pe.ar||0)+"%",z("am").textContent=i?.mag?e[0]:Dc(Ye)?Pe[{he:"he",flash:"fl",smoke:"sm"}[Ye]]:"\u2013",z("ar2").textContent=i?.mag?"/ "+e[1]:"",z("wn").textContent=i?.n??{he:"L\u1EF1u \u0111\u1EA1n n\u1ED5",flash:"L\u1EF1u \u0111\u1EA1n cho\xE1ng",smoke:"L\u1EF1u \u0111\u1EA1n kh\xF3i",c4:"Bom C4"}[Ye]??"",p_!=Ye&&(p_=Ye,Ye&&(z("wi").src=Lf(Ye))),z("wi").hidden=!Ye,z("vit").hidden=z("wep").hidden=!Y.alive,z("mon").hidden=ft.mode!="bomb",z("mon").textContent="$"+(Pe.mo??0);let t=ft.mode=="ffa",n=[...Qn.values()];z("sR").textContent=t?Qn.get(tn)?.k??0:$t.s[0],z("sB").textContent=t?Math.max(0,...n.filter(a=>a.id!=tn).map(a=>a.k)):$t.s[1],z("lR").textContent=t?"B\u1EA0N":"\u0110\u1ECE",z("lB").textContent=t?"CAO NH\u1EA4T":"XANH",z("goal").textContent=ft.mode=="bomb"?`Th\u1EAFng ${$t.lim} v\xF2ng`:`${$t.lim} m\u1EA1ng`;let s=a=>n.filter(l=>l.tm==a&&l.al).length;z("aR").textContent=ft.mode=="bomb"?"c\xF2n "+s(1):"",z("aB").textContent=ft.mode=="bomb"?"c\xF2n "+s(2):"";let r=[["1",Pe.pr],["2",Pe.se],["3","knife"],["4",Pe.he&&"he"],["5",Pe.fl&&"flash"],["6",Pe.sm&&"smoke"],["7",Pe.bomb&&"c4"]].filter(a=>a[1]),o=r.join()+Ye;o!=m_&&(m_=o,z("slots").replaceChildren(...r.map(([a,l])=>{let c=Ce("div",l==Ye?"on":""),h=Ce("img");return h.src=Lf(l),c.append(Ce("b","",a),h),c})))}function uw(i){let e=Ce("div",i.k==tn||i.v==tn?"me":""),t=(s,r)=>Ce("span","t"+(Qn.get(s)?.tm??0),r??Aa(s));i.k&&(e.append(t(i.k)),i.a&&e.append(Ce("small","","+ "+Aa(i.a))));let n=Ce("img");if(n.src=Lf((i.w=="he"||i.w=="c4",i.w)),e.append(n),i.h){let s=Ce("img","hsi");s.src=sf(1),e.append(s)}for(e.append(t(i.v)),z("feed").append(e);z("feed").children.length>6;)z("feed").firstChild.remove();setTimeout(()=>e.remove(),6e3)}var g_,Pm=[];function D_(i){let e={h:!!i.h,w:i.w,n:i.s||1},t=z("medal"),n=Ce("div","bg");e.n<2&&(Pm=[]),Pm.push(e.h);for(let[o,a]of pa(e)){let l=Ce("img",o);l.src=a,n.append(l)}n.append(Ce("i","chop")),e.n>1&&n.append(Ce("b","so",e.n));for(let o=0;o<(e.h?12:7);o++){let a=Ce("i","tan"),l=Math.random()*6.283,c=70+Math.random()*90;a.style.setProperty("--x",Math.cos(l)*c+"px"),a.style.setProperty("--y",Math.sin(l)*c+"px"),a.style.animationDelay=.08+Math.random()*.06+"s",n.append(a)}let s=Ce("div","dem");if(e.n>1)for(let o of Pm.slice(-6)){let a=Ce("img","");a.src=sf(o?1:0),s.append(a)}let r=Ce("span","");r.append("H\u1EA1 ",Ce("u","",Aa(i.v)),e.h&&e.n>1?" \xB7 Headshot":""),t.replaceChildren(n,Ce("b","ten",f1(e)),s,r),t.className="",t.offsetWidth,t.className="on"+(e.h?" hs":"")+(e.n>1?" mu n"+Math.min(e.n,6):""),ym(e.n,e.h),clearTimeout(g_),g_=setTimeout(()=>t.className="tat",2300)}var Tf=[];function fw(i){Tf.forEach(clearTimeout),Tf=[];let e=z("end"),t=z("hoB");e.className=i.length?i.length>6?"ho nhieu":"ho":"";let n=(o,a)=>{let l=d1(o.k,o.v),c=Ce("div","hv hv-"+o.k+(o.id==tn?" me":"")),h=Ce("div","bg");c.style.setProperty("--t",.25+a*.32+"s");for(let[u,f]of l.l){let d=Ce("img",u);d.src=f,h.append(d)}return c.append(h,Ce("b","ten",l.t),Ce("div","ng t"+(ft.mode=="ffa"?0:o.tm),o.n),Ce("small","",o.k=="mvp"?`${o.s[0]} h\u1EA1 \xB7 ${o.s[1]} ch\u1EBFt \xB7 ${o.s[2]} h\u1ED7 tr\u1EE3 \xB7 ${o.s[3]} headshot`:l.d)),Tf.push(setTimeout(()=>vs(o.k=="mvp"?700:1100+a*90,.25),250+a*320)),c},s=i.slice(1),r=Ce("div","hoR");s.forEach((o,a)=>r.append(n(o,a+2))),t.replaceChildren(...i[0]?[n(i[0],0)]:[],r),Tf.push(setTimeout(()=>{e.className="",Df()},1e4))}var Sc=null,Nf=0,wa="all",dw=["","T\xEAn","C\u1EA5p b\u1EADc","\u0110i\u1EC3m","H\u1EA1","Ch\u1EBFt","K/D","Headshot","Dao","Tr\u1EADn","Th\u1EAFng","MVP"];function Ss(i,e){Nf=i,z("rank").hidden=!i,z("rank").classList.toggle("xem",!ri),e&&(wa=e),i&&(ln({t:"top"}),U_())}function U_(){if(z("rkA").className=wa=="all"?"on":"",z("rkM").className=wa=="mon"?"on":"",!Sc)return;z("rkM").textContent="Th\xE1ng "+Sc.mn;let i=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[đĐ]/g,"d").toLowerCase().trim(),e=i(Qn.get(tn)?.n||""),t=Ce("tr"),n=Sc[wa];for(let r of dw)t.append(Ce("th","",r));let s=n.map((r,o)=>{let a=Ce("tr",i(r.n)==e?"me":""),l=r.s,c=Ce("td"),h=Ce("td"),u=Ce("td"),f=Ce("img");if(c.append(Ce("i","hg h"+(o+1),o+1)),h.append(Ce("b","",r.n)),r.on){let d=Ce("i","on");d.title="\u0110ang trong ph\xF2ng",h.append(d)}return f.src=em(r.l),u.append(f,Sc.lv[r.l]),a.append(c,h,u,...[(l.p||0).toLocaleString("vi"),l.k,l.d,(l.k/Math.max(1,l.d)).toFixed(2).replace(".",","),l.k?Math.round(l.h/l.k*100)+"%":"\u2013",l.n,l.m,l.w,l.v].map(d=>Ce("td","",d))),a});z("rkB").replaceChildren(t,...s),z("rkE").hidden=!!n.length,z("rkE").textContent=wa=="mon"?"Th\xE1ng n\xE0y ch\u01B0a ai c\xF3 \u0111i\u1EC3m.":"Ch\u01B0a c\xF3 ai. Ch\u1ECDn \u0111\u1ED9i v\xE0o ch\u01A1i, h\u1EA1 \u0111\u01B0\u1EE3c m\u1ED9t m\u1EA1ng l\xE0 c\xF3 t\xEAn \u1EDF \u0111\xE2y."}var x_;function Cc(i,e,t){let n=z("banner");n.textContent=i,n.style.color=e,n.className="on",clearTimeout(x_),x_=setTimeout(()=>n.className="",t)}var __;function y_(i){z("hint").textContent=i,clearTimeout(__),__=setTimeout(()=>z("hint").textContent="",3500)}function v_(i,e,t,n){let s=Ce("div");for(i&&s.append(Ce("b","t"+t,(n?"[\u0110\u1ED9i] ":"")+i+": ")),s.append(document.createTextNode(e)),i||(s.className="sys"),z("log").append(s);z("log").children.length>8;)z("log").firstChild.remove();setTimeout(()=>s.classList.add("old"),9e3)}function Df(){let i=(t,n)=>{let s=[...Qn.values()].filter(a=>ft.mode=="ffa"?a.tm:a.tm==t).sort((a,l)=>l.k-a.k||a.d-l.d),r=Ce("div","tb t"+t),o=Ce("div","r h");for(let a of[n,"H\u1EA1","Ch\u1EBFt","H\u1ED7 tr\u1EE3","Ping"])o.append(Ce("span","",a));r.append(o);for(let a of s){let l=Ce("div","r"+(a.id==tn?" me":"")+(a.al?"":" dd"));for(let c of[a.n+(a.id==ft.host?" \u2605":""),a.k,a.d,a.a,a.b?"BOT":a.pg])l.append(Ce("span","",c));if(ft.host==tn&&!a.b&&a.id!=tn){let c=Ce("button","","M\u1EDDi ra");c.onclick=()=>ln({t:"kick",n:a.id}),l.firstChild.append(c)}r.append(l)}return r},e=ft.mode=="ffa"?[i(1,"\u0110\u1EA5u t\u1EF1 do")]:[i(1,`\u0110\u1ED9i \u0110\u1ECF \xB7 ${$t.s[0]}`),i(2,`\u0110\u1ED9i Xanh \xB7 ${$t.s[1]}`)];z("boardB").replaceChildren(...e),z("endB").replaceChildren(...e.map(t=>t.cloneNode(!0)))}var pw=[["armor","Gi\xE1p + m\u0169",1e3],["he","L\u1EF1u \u0111\u1EA1n n\u1ED5",300],["flash","L\u1EF1u cho\xE1ng",200],["smoke","L\u1EF1u kh\xF3i",300],["kit","K\xECm g\u1EE1 bom",400]],mw=[["sl","S\xFAng l\u1EE5c"],["tl","Ti\u1EC3u li\xEAn"],["sg","Shotgun"],["tr","S\xFAng tr\u01B0\u1EDDng"],["sm","S\xFAng m\xE1y"],["bt","B\u1EAFn t\u1EC9a"]],bs=0;function Nc(){let i=ft.mode=="bomb",e=s=>i?Pe.pr==s||Pe.se==s:Pe.want?.includes(s),t=(s,r,o,a,l)=>{let c=Ce("button",a?"own":""),h=Ce("img");return h.src=s=="armor"||s=="kit"?"":Lf(s),c.append(Ce("i","",l)),h.src&&c.append(h),c.append(Ce("span","",r),Ce("b","",i?"$"+o:a?"\u0110ang ch\u1ECDn":"")),c.disabled=i&&Pe.mo<o,c.onclick=()=>{ln({t:"buy",s}),vs(1300,.3),bs=0,setTimeout(()=>z("buy").hidden||Nc(),120)},c},n=mw.map(([s,r])=>[r,Object.entries(Xt).filter(([,o])=>o.g==s).map(([o,a],l)=>t(o,a.n,a.p,e(o),l+1))]);i&&n.push(["Trang b\u1ECB",pw.filter(s=>s[0]!="kit"||Pe.tm==2).map((s,r)=>t(s[0],s[1],s[2],s[0]=="armor"?Pe.ar>=100:s[0]=="kit"?Pe.kit:Pe[{he:"he",flash:"fl",smoke:"sm"}[s[0]]],r+1))]),z("buyT").textContent=i?`C\u1EEDa h\xE0ng \xB7 $${Pe.mo}`:"Ch\u1ECDn s\xFAng (\u0111\u1ED5i ngay trong 10 gi\xE2y \u0111\u1EA7u, sau \u0111\xF3 \xE1p d\u1EE5ng khi h\u1ED3i sinh)",z("buyH").textContent=bs?`\u0110ang m\u1EDF nh\xF3m ${bs} \xB7 b\u1EA5m s\u1ED1 c\u1EE7a kh\u1EA9u mu\u1ED1n l\u1EA5y`:"B\u1EA5m s\u1ED1 c\u1EE7a nh\xF3m, r\u1ED3i s\u1ED1 c\u1EE7a kh\u1EA9u. V\xED d\u1EE5 AK-47: 4 r\u1ED3i 1. B\u1EA5m chu\u1ED9t c\u0169ng \u0111\u01B0\u1EE3c.",z("buyG").style.setProperty("--c",n.length),z("buyG").replaceChildren(...n.map(([s,r],o)=>{let a=Ce("div","nh"+(bs==o+1?" on":bs?" mo":"")),l=Ce("h3");return l.append(Ce("kbd","",o+1),s),a.append(l,...r),a}))}function gw(i){let e=z("buyG").children;if(!bs){e[i-1]&&(bs=i,vs(1700,.15),Nc());return}let t=e[bs-1]?.querySelectorAll("button")[i-1];t&&!t.disabled?t.click():(bs=0,Nc())}function Uf(i=z("buy").hidden){z("buy").hidden=!i,bs=0,i?(Nc(),document.exitPointerLock()):Uc()}function Uc(){if(window.NOLOCK)return;z("c").requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>z("c").requestPointerLock()?.catch?.(()=>{}))}function F_(){z("hostN").textContent=ft.host==tn?"B\u1EA1n l\xE0 ch\u1EE7 ph\xF2ng":"Ch\u1EE7 ph\xF2ng: "+(Qn.has(ft.host)?Aa(ft.host):"\u2026")}function xw(){let i=[...Qn.values()],e=ft.mode=="ffa"?16:Math.max(8,ft.fill||0);for(let[n,s,r,o]of[[1,"whoR","cntR","jr"],[2,"whoB","cntB","jb"]]){let a=i.filter(h=>h.tm==n&&!h.b),l=i.filter(h=>h.tm==n&&h.b).length,c=a.map(h=>Ce("li",h.id==tn?"me":"",h.n+(h.id==ft.host?" \u2605":"")+(h.id==tn?" (b\u1EA1n)":"")));a.length||c.push(Ce("li","n","Ch\u01B0a c\xF3 ng\u01B0\u1EDDi ch\u01A1i")),l&&c.push(Ce("li","n",`+ ${l} bot gi\u1EEF ch\u1ED7`)),z(s).replaceChildren(...c),z(r).textContent=`${a.length}/${e} ng\u01B0\u1EDDi`,z(o).disabled=a.length>=e&&Pe.tm!=n}let t=i.filter(n=>!n.tm&&n.id!=tn);z("whoS").hidden=!t.length,z("whoS").textContent="\u0110ang ch\u1ECDn \u0111\u1ED9i ho\u1EB7c xem: "+t.map(n=>n.n).join(", ")}function go(i){ri=i,Ss(0),z("menu").hidden=!i,document.body.classList.toggle("inm",i),rr=!1,i&&(document.exitPointerLock?.(),z("resume").hidden=!An)}function Fc(i){let e=z("name").value.trim();if(!e){z("name").focus(),z("name").classList.add("err");return}lt.name=e,Hn.set("name",e),mm(),pm(lt.vol),An=!0,ln({t:"nv",s:lt.nv}),ln({t:"join",s:e,n:i}),go(!1),Uc(),wi()}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!=z("c")&&!Zi&&z("buy").hidden&&An&&!ri&&z("end").hidden&&go(!0)});z("c").addEventListener("mousedown",i=>{if(ri||!An)return;if(!document.pointerLockElement&&!window.NOLOCK){z("buy").hidden?Uc():Uf(!1);return}let e=performance.now()/1e3;if(i.button==0){if(!Y.alive){let t=[...Wt].filter(([n,s])=>!s.dead&&(Pe.tm==0||!Pc(n))).map(n=>n[0]);Ts=t[(t.indexOf(Ts)+1)%t.length]||0;return}rr=!0,Vm(e,!0)}i.button==2&&Y.alive&&(Ym=!0,Ye=="knife"?e>=$i&&!Gn&&($t.st=="live"||$t.st=="wait")&&I_(e,"dam"):Dc(Ye)?($t.st=="live"||$t.st=="wait")&&P_(e,0):Xt[Ye]?.zoom&&!si&&(Pn=(Pn+1)%(Xt[Ye].zoom.length+1),vs(2400,.12)))});addEventListener("mouseup",i=>{i.button==2&&(Ym=!1),i.button==0&&(rr=!1,Gn?.k=="plant"&&!an.KeyE&&ln({t:"use",n:0}))});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("mousemove",i=>{if(!document.pointerLockElement&&!window.NOLOCK||Math.abs(i.movementX)>600)return;let e=.0021*lt.sens*(Pn?ze.fov/lt.fov:1);Y.yaw-=i.movementX*e,Y.pitch=Yt(Y.pitch-i.movementY*e,-1.52,1.52),Wm+=i.movementX,Xm+=i.movementY});addEventListener("wheel",i=>{if(ri||!Y.alive||!z("buy").hidden)return;let e=Lc().filter(n=>!Dc(n)&&n!="c4"),t=e.indexOf(Ye);sr(e[(t+(i.deltaY>0?1:-1)+e.length)%e.length])},{passive:!0});addEventListener("keydown",i=>{if(Zi){if(i.key=="Enter"){let t=z("ci").value.trim();t&&ln({t:"chat",s:t,n:Zi-1}),M_()}else i.key=="Escape"&&M_();return}if(ri){if(Nf){(i.key=="Escape"||i.key=="Enter")&&Ss(0);return}i.key=="Enter"&&!An&&Fc(0);return}if((i.code=="Tab"||i.ctrlKey&&!["KeyC"].includes(i.code)||i.code=="Space"||i.code.startsWith("F")&&i.code!="F11"&&i.code!="F12")&&i.preventDefault(),i.repeat)return;an[i.code]=!0;let e=!z("buy").hidden;switch(i.code){case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":case"Digit6":case"Digit7":case"Digit8":{let t=+i.code[5];if(e){gw(t);break}sr([,Pe.pr,Pe.se,"knife",Pe.he&&"he",Pe.fl&&"flash",Pe.sm&&"smoke",Pe.bomb&&"c4"][t]);break}case"KeyQ":sr(Ec);break;case"KeyR":Fm();break;case"KeyL":Nf?wa=="all"?Ss(1,"mon"):Ss(0):Ss(1,"all");break;case"KeyB":An&&Pe.tm&&Uf();break;case"Escape":e&&Uf(!1);break;case"KeyE":case"KeyF":A_();break;case"Tab":Hm=!0,Df(),z("board").hidden=!1;break;case"Enter":case"KeyY":case"KeyU":Zi=i.code=="KeyU"?2:1,z("ci").hidden=!1,z("ci").placeholder=Zi==2?"Nh\u1EAFn \u0111\u1ED9i\u2026":"Nh\u1EAFn m\u1ECDi ng\u01B0\u1EDDi\u2026",setTimeout(()=>z("ci").focus());for(let t in an)an[t]=!1;break}});function M_(){Zi=0,z("ci").value="",z("ci").hidden=!0,z("ci").blur()}addEventListener("keyup",i=>{an[i.code]=!1,i.code=="Tab"&&(Hm=!1,z("board").hidden=!0),(i.code=="KeyE"||i.code=="KeyF")&&Gn&&ln({t:"use",n:0})});addEventListener("blur",()=>{for(let i in an)an[i]=!1;rr=!1});addEventListener("beforeunload",i=>{An&&(Y.alive||xs?.P.size)&&i.preventDefault()});z("name").value=lt.name;{let i=e=>{lt.nv=e,Hn.set("nv",e),z("nvI").src=`nv/${e}.webp`,z("nvN").textContent=mf.find(t=>t[0]==e)[1],z("saNi").src=z("nvI").src,z("saNn").textContent=z("nvN").textContent;for(let t of z("nvL").children)t.classList.toggle("on",t.dataset.id==e);ln({t:"nv",s:e})};for(let[e,t]of mf){let n=Ce("button"),s=Ce("img");n.dataset.id=e,s.src=`nv/${e}.webp`,s.alt="",n.append(s,Ce("span","",t)),n.onclick=()=>{i(e),z("nvP").hidden=!0},z("nvL").append(n)}mf.some(e=>e[0]==lt.nv)||(lt.nv="bodoi"),i(lt.nv),z("nvO").onclick=z("saN").onclick=()=>{z("nvP").hidden=!1},z("nvX").onclick=()=>{z("nvP").hidden=!0},z("nvP").onclick=e=>{e.target==z("nvP")&&(z("nvP").hidden=!0)}}z("name").oninput=()=>z("name").classList.remove("err");z("name").onchange=()=>ln({t:"nm",s:z("name").value});z("jr").onclick=()=>Fc(1);z("jb").onclick=()=>Fc(2);z("ja").onclick=()=>Fc(0);z("js").onclick=()=>{mm(),An=!0,ln({t:"spec"}),go(!1),Uc(),wi()};z("resume").onclick=()=>{go(!1),Uc()};z("buyX").onclick=()=>Uf(!1);z("rkO").onclick=()=>Ss(1,"all");z("rkX").onclick=()=>Ss(0);z("rkA").onclick=()=>Ss(1,"all");z("rkM").onclick=()=>Ss(1,"mon");var $m=(i,e,t)=>{let n=z(i);n.value=lt[e];let s=z(i+"V"),r=()=>{s&&(s.textContent=n.value)};r(),n.oninput=()=>{lt[e]=+n.value,Hn.set(e,lt[e]),r(),t?.()}};$m("sens","sens");$m("vol","vol",()=>pm(lt.vol));$m("fov","fov");z("q").value=lt.q;z("saQ").value=lt.q;z("saQ").onchange=()=>{Hn.set("dh",+z("saQ").value),location.reload()};z("q").onchange=()=>{if(Hn.set("dh",+z("q").value),Ir)return Cc("\u0110\u1ED3 ho\u1EA1 m\u1EDBi c\xF3 hi\u1EC7u l\u1EF1c khi v\xE0o ph\xF2ng l\u1EA7n sau","#ffd76a",3500);An=!1,location.reload()};z("voice").checked=lt.voice;z("voice").onchange=()=>{lt.voice=z("voice").checked,Hn.set("voice",lt.voice)};var _w={tdm:50,ffa:30,bomb:7};function yw(){let i=ft.host==tn;z("host").classList.toggle("ro",!i),F_();for(let e of z("host").querySelectorAll("select,input,button"))e.disabled=!i;z("mode").value=ft.mode,z("map").value=ft.map,z("fill").value=ft.fill,z("diff").value=ft.diff,z("lim").value=ft.limit;for(let e of z("maps").children)e.classList.toggle("on",e.dataset.m==ft.map)}z("mode").onchange=()=>z("lim").value=_w[z("mode").value];var O_=()=>ln({t:"set",mode:z("mode").value,map:z("map").value,fill:+z("fill").value,diff:+z("diff").value,lim:+z("lim").value,...Ir&&(Hn.set("dat",{mode:z("mode").value,map:z("map").value,fill:+z("fill").value,diff:+z("diff").value,lim:Math.max(1,+z("lim").value||50)}),{})});z("apply").onclick=O_;(async()=>{[Xt,Ea]=await Promise.all(["weapons.json","maps.json"].map(o=>fetch(o).then(a=>a.json())));for(let o of Ea){let a=Ce("option","",o.name);a.value=o.id,z("map").append(a);let l=Ce("button","mp",o.name);l.dataset.m=o.id,l.style.backgroundImage=`url(thumb/${o.id}.jpg)`,l.onclick=()=>{z("map").value=o.id,O_()},z("maps").append(l)}let i;if(Ir){z("roi").hidden=!1,z("roi").onclick=()=>uc(""),z("moiT").textContent="G\u1EEDi link n\xE0y cho b\u1EA1n b\xE8, m\u1EDF b\u1EB1ng Chrome ho\u1EB7c Edge tr\xEAn m\xE1y t\xEDnh:",z("saT").value=lt.name;let o=Hn.get("dat",null);W1({san:new Promise(a=>i=a),map:a=>Ea.find(l=>l.id==a)?.name,ten:a=>{lt.name=a,Hn.set("name",a),z("name").value=a},dat:()=>({map:Ea[Math.random()*Ea.length|0].id,mode:"tdm",fill:5,diff:1,lim:50,...o}),vao(a,l){b_=l,Um(a)}})}await Promise.all([C1(),t1(lt.q==0),new qs().loadAsync("gun/arms.glb").then(o=>{po=v1(o,Ai,lt.q>0),po.visible=!1})]);let e=new Set,t=()=>{for(let o of jx)e.has(o)||(e.add(o),wn.initTexture(o))},n=()=>{for(let o in Xt)if(!s.has(o)){let a=$s(o);if(a.info.id!=o)continue;s.add(o),Ai.add(a),wn.compile(Ai,Ic),Ai.remove(a)}},s=new Set;t(),u1(),Ir?i():Um(),window.BQCHAY=1,requestAnimationFrame(bc),n();let r=1;n1(lt.q==0,o=>{t(),n();for(let a of Wt.values())a.wid==o&&(a.wid="");Ye==o&&At&&w_(o)}).then(()=>r=0),window.DBG&&Object.defineProperties(window.DBG,Object.getOwnPropertyDescriptors({P:Y,cam:ze,scene:Jn,chars:Wt,key:an,equip:sr,shoot:Vm,join:Fc,me:Pe,ren:wn,get world(){return Tt},get loading(){return Tc||r},get roster(){return Qn},get rnd(){return $t},set fire(o){rr=o},set menu(o){go(o)},fx:Nt,send:ln,medal:D_,H:S_,tay(){return{p:At.position.toArray(),r:At.rotation.toArray().slice(0,3),l:[...At.h.left?.pos||[0,0,0]],b:At.g.bolt.position.z}},chuot(o,a){Wm+=o,Xm+=a},makeIcons:hw,pose(o){Af=o},get spec(){return Ts}}))})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
