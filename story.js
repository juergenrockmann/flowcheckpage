(()=>{var Wc=0,sl=1,Xc=2;var mi=1,qc=2,Qi=3,ei=0,Ge=1,Tn=2,gi=0,ts=1,rl=2,al=3,ol=4,Yc=5;var _i=100,Zc=101,Jc=102,$c=103,Kc=104,jc=200,Qc=201,th=202,eh=203,ll=204,cl=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,Fr=0,Or=1,Br=2,zi=3,zr=4,Gr=5,kr=6,Vr=7,hl=0,uh=1,dh=2,An=0,ul=1,dl=2,fl=3,pl=4,ml=5,gl=6,_l=7;var xl=300,Gn=301,ni=302,Ws=303,Xs=304,Hr=1e3,_n=1001,Wr=1002,_e=1003,ya=1004;var vl=1005;var ze=1006,fh=1007;var xi=1008;var Ve=1009,yl=1010,Ml=1011,es=1012,Ma=1013,hn=1014,Qe=1015,un=1016,Sa=1017,ba=1018,vi=1020,Sl=35902,bl=35899,Tl=1021,Al=1022,dn=1023,yn=1026,En=1027,El=1028,Ta=1029,ii=1030,Aa=1031;var Ea=1033,qs=33776,Ys=33777,Zs=33778,Js=33779,wa=35840,Ra=35841,Ca=35842,Ia=35843,Pa=36196,La=37492,Da=37496,Na=37488,Ua=37489,$s=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,Ga=37811,ka=37812,Va=37813,Ha=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,Ja=37820,$a=37821,Ka=36492,ja=36494,Qa=36495,to=36283,eo=36284,Ks=36285,no=36286;var gs=2300,Xr=2301,Dr=2302,Yo=2303,Zo=2400,Jo=2401,$o=2402;var ph=3200;var io=0,mh=1,kn="",Re="srgb",_s="srgb-linear",xs="linear",ae="srgb";var Nr=7680;var gh=519,_h=512,xh=513,vh=514,wl=515,yh=516,Mh=517,Rl=518,Cl=519,Sh=35044;var Il="300 es",Ke=2e3,Gi=2001;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qu.Float16Array=Float16Array);function Yu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=ki("canvas");return i.style.display="block",i}var uc={},Vi=null;function Pl(...i){let t="THREE."+i.shift();Vi?Vi("log",t,...i):console.log(t,...i)}function Th(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Th(i);let t="THREE."+i.shift();if(Vi)Vi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Th(i);let t="THREE."+i.shift();if(Vi)Vi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xn(...i){let t=i.join(" ");t in uc||(uc[t]=!0,Bt(...i))}function Ah(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eh={[Fr]:Fr,[Br]:kr,[zr]:zr,[zi]:Gr,[Or]:Or,[kr]:Br,[Vr]:Vr,[Gr]:zi},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yo=Math.PI/180,qr=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function Mo(i,t,e){return(1-e)*i+e*t}function so(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $u(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+d*y;m<0&&(u=-u,f=-f,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){let A=Math.acos(m),E=Math.sin(A);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+y*o;let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new U,dc=new Sn,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],y=s[0],m=s[3],g=s[6],A=s[1],E=s[4],b=s[7],R=s[2],T=s[5],p=s[8];return r[0]=a*y+o*A+l*R,r[3]=a*m+o*E+l*T,r[6]=a*g+o*b+l*p,r[1]=c*y+h*A+d*R,r[4]=c*m+h*E+d*T,r[7]=c*g+h*b+d*p,r[2]=u*y+f*A+_*R,r[5]=u*m+f*E+_*T,r[8]=u*g+f*b+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new kt,fc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:xs,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var ee=Ku();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ti,Yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ti===void 0&&(Ti=ki("canvas")),Ti.width=t.width,Ti.height=t.height;let s=Ti.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ti}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,Hi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Qu=0,Ao=new U,Ue=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=ze,a=xi,o=dn,l=Ve,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ns(),this.name="",this.source=new Hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=xl;Ue.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(f+1)/2,R=(g+1)/2,T=(h+u)/4,p=(d+y)/4,M=(_+m)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=p/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=M/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(d-y)/A,this.z=(u-h)/A,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vs=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Wn.crossVectors(n,We),Wn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Wn.crossVectors(n,We)),Wn.normalize(),ar.crossVectors(We,Wn),s[0]=Wn.x,s[4]=ar.x,s[8]=We.x,s[1]=Wn.y,s[5]=ar.y,s[9]=We.y,s[2]=Wn.z,s[6]=ar.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],y=n[6],m=n[10],g=n[14],A=n[3],E=n[7],b=n[11],R=n[15],T=s[0],p=s[4],M=s[8],F=s[12],C=s[1],N=s[5],H=s[9],I=s[13],D=s[2],z=s[6],X=s[10],G=s[14],j=s[3],W=s[7],K=s[11],rt=s[15];return r[0]=a*T+o*C+l*D+c*j,r[4]=a*p+o*N+l*z+c*W,r[8]=a*M+o*H+l*X+c*K,r[12]=a*F+o*I+l*G+c*rt,r[1]=h*T+d*C+u*D+f*j,r[5]=h*p+d*N+u*z+f*W,r[9]=h*M+d*H+u*X+f*K,r[13]=h*F+d*I+u*G+f*rt,r[2]=_*T+y*C+m*D+g*j,r[6]=_*p+y*N+m*z+g*W,r[10]=_*M+y*H+m*X+g*K,r[14]=_*F+y*I+m*G+g*rt,r[3]=A*T+E*C+b*D+R*j,r[7]=A*p+E*N+b*z+R*W,r[11]=A*M+E*H+b*X+R*K,r[15]=A*F+E*I+b*G+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],m=t[11],g=t[15],A=l*f-c*u,E=o*f-c*d,b=o*u-l*d,R=a*f-c*h,T=a*u-l*h,p=a*d-o*h;return e*(y*A-m*E+g*b)-n*(_*A-m*R+g*T)+s*(_*E-y*R+g*p)-r*(_*b-y*T+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],m=t[14],g=t[15],A=e*o-n*a,E=e*l-s*a,b=e*c-r*a,R=n*l-s*o,T=n*c-r*o,p=s*c-r*l,M=h*y-d*_,F=h*m-u*_,C=h*g-f*_,N=d*m-u*y,H=d*g-f*y,I=u*g-f*m,D=A*I-E*H+b*N+R*C-T*F+p*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(o*I-l*H+c*N)*z,t[1]=(s*H-n*I-r*N)*z,t[2]=(y*p-m*T+g*R)*z,t[3]=(u*T-d*p-f*R)*z,t[4]=(l*C-a*I-c*F)*z,t[5]=(e*I-s*C+r*F)*z,t[6]=(m*b-_*p-g*E)*z,t[7]=(h*p-u*b+f*E)*z,t[8]=(a*H-o*C+c*M)*z,t[9]=(n*C-e*H-r*M)*z,t[10]=(_*T-y*b+g*A)*z,t[11]=(d*b-h*T-f*A)*z,t[12]=(o*F-a*N-l*M)*z,t[13]=(e*N-n*F+s*M)*z,t[14]=(y*E-_*R-m*A)*z,t[15]=(h*R-d*E+u*A)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,y=a*h,m=a*d,g=o*d,A=l*c,E=l*h,b=l*d,R=n.x,T=n.y,p=n.z;return s[0]=(1-(y+g))*R,s[1]=(f+b)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+g))*T,s[6]=(m+A)*T,s[7]=0,s[8]=(_+E)*p,s[9]=(m-A)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),l=Ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,h=1/o,d=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=d,sn.elements[9]*=d,sn.elements[10]*=d,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Ke)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Ke)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new U,sn=new pe,td=new U(0,0,0),ed=new U(1,1,1),Wn=new U,ar=new U,We=new U,mc=new pe,gc=new Sn,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,_c=new U,Ei=new Sn,In=new pe,or=new U,cs=new U,id=new U,sd=new Sn,xc=new U(1,0,0),vc=new U(0,1,0),yc=new U(0,0,1),Mc={type:"added"},rd={type:"removed"},wi={type:"childadded",child:null},Eo={type:"childremoved",child:null},wo=!0,Ro=!0,ke=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Fn,n=new Sn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new kt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=Ro,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(cs,or,this.up):In.lookAt(or,cs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(In),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ro=t}};ke.DEFAULT_UP=new U(0,1,0);var je=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},oi={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Zu(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ee.workingToColorSpace(Ne.copy(this),t),Math.round(Kt(Ne.r*255,0,255))*65536+Math.round(Kt(Ne.g*255,0,255))*256+Math.round(Kt(Ne.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Re){ee.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(oi),rn.s===0&&(rn.h=oi.h),oi.s===0&&(oi.h=rn.h);let n=Mo(rn.h,oi.h,e),s=Mo(rn.s,oi.s,e),r=Mo(rn.l,oi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new jt;jt.NAMES=wh;var Ms=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new U,Pn=new U,Io=new U,Ln=new U,Ri=new U,Ci=new U,Sc=new U,Po=new U,Lo=new U,Do=new U,No=new he,Uo=new he,Fo=new he,Ss=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Pn.subVectors(n,e),Io.subVectors(t,e);let a=an.dot(an),o=an.dot(Pn),l=an.dot(Io),c=Pn.dot(Pn),h=Pn.dot(Io),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Pn.subVectors(t,e),an.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),an.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ri.subVectors(s,n),Ci.subVectors(r,n),Po.subVectors(t,n);let l=Ri.dot(Po),c=Ci.dot(Po);if(l<=0&&c<=0)return e.copy(n);Lo.subVectors(t,s);let h=Ri.dot(Lo),d=Ci.dot(Lo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ri,a);Do.subVectors(t,r);let f=Ri.dot(Do),_=Ci.dot(Do);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ci,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Sc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Sc,o);let g=1/(m+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(Ri,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hs),cr.subVectors(this.max,hs),Ii.subVectors(t.a,hs),Pi.subVectors(t.b,hs),Li.subVectors(t.c,hs),!Oo(od,Ii,Pi,Li,cr)))return!1;Xn.subVectors(Pi,Ii),qn.subVectors(Li,Pi),li.subVectors(Ii,Li);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-li.z,li.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,li.z,0,-li.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-li.y,li.x,0];return Oo(e,Ii,Pi,Li,cr)?(hr.crossVectors(Xn,qn),e=[hr.x,hr.y,hr.z],Oo(e,Ii,Pi,Li,cr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new U,new U,new U,new U,new U,new U,new U,new U],on=new U,lr=new Zn,Ii=new U,Pi=new U,Li=new U,Xn=new U,qn=new U,li=new U,hs=new U,cr=new U,hr=new U,ci=new U,od=[1,0,0,0,1,0,0,0,1];function Oo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var be=new U,ur=new mt,ld=0,vn=class extends Mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}};var bs=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},cd=new Zn,us=new U,Bo=new U,Xi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);let e=us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Bo)),this.expandByPoint(us.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hd=0,$e=new pe,zo=new ke,Di=new U,Xe=new Zn,ds=new Zn,mn=new U,dr=new U,fr=new U,cn=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?Ts:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(dr.addVectors(this.boundingBox.min,Xe.min),fr.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(dr),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(dr.addVectors(Xe.min,ds.min),fr.addVectors(Xe.max,ds.max),Xe.expandByPoint(dr),Xe.expandByPoint(fr)):(Xe.expandByPoint(ds.min),Xe.expandByPoint(ds.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(t,c),mn.add(Di)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;let h=new U,d=new U,u=new U,f=new mt,_=new mt,y=new mt,m=new U,g=new U;function A(F,C,N){c[F]=c[C]=c[N]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,F),_.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let H=1/(_.x*y.y-y.x*_.y);isFinite(H)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(H),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(H),o[F].add(m),o[C].add(m),o[N].add(m),l[F].add(g),l[C].add(g),l[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,C=E.length;F<C;++F){let N=E[F],H=N.start,I=N.count;for(let D=H,z=Math.min(t.count,H+I);D<z;D+=3)A(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new U,R=new U,T=new U,p=new U;function M(F){T.fromBufferAttribute(s,F),p.copy(T);let C=o[F];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),R.crossVectors(p,C);let H=R.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,H)}for(let F=0,C=n.count;F<C;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Go=new U,ud=new U,dd=new kt,ln=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Go.subVectors(n,e).cross(ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Go),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dd.getNormalMatrix(t),s=this.coplanarPoint(Go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fd=0,Jn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ts,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Nn=new U,ko=new U,pr=new U,mr=new U,$r=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),mr.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=mr.dot(this.direction),l=-mr.dot(pr),c=mr.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ko).addScaledVector(pr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=n.x-a.x,A=n.y-a.y,E=n.z-a.z,b=Math.abs(l),R=Math.abs(c),T=Math.abs(h),p,M,F,C,N,H,I,D,z,X,G,j;if(b>=R&&b>=T?(F=l,H=d,z=_,j=g,l>=0?(p=c,M=h,C=u,N=f,I=y,D=m,X=A,G=E):(p=h,M=c,C=f,N=u,I=m,D=y,X=E,G=A)):R>=T?(F=c,H=u,z=y,j=A,c>=0?(p=h,M=l,C=f,N=d,I=m,D=_,X=E,G=g):(p=l,M=h,C=d,N=f,I=_,D=m,X=g,G=E)):(F=h,H=f,z=m,j=E,h>=0?(p=l,M=c,C=d,N=u,I=_,D=y,X=g,G=A):(p=c,M=l,C=u,N=d,I=y,D=_,X=A,G=g)),F===0)return null;let W=p/F,K=M/F,rt=1/F,Mt=C-W*H,Vt=N-K*H,Y=I-W*z,gt=D-K*z,Tt=X-W*j,Lt=G-K*j,_t=Tt*gt-Lt*Y,Dt=Mt*Lt-Vt*Tt,ue=Y*Vt-gt*Mt;if(s){if(_t<0||Dt<0||ue<0)return null}else if((_t<0||Dt<0||ue<0)&&(_t>0||Dt>0||ue>0))return null;let Nt=_t+Dt+ue;if(Nt===0)return null;let Yt=rt*(_t*H+Dt*z+ue*j);return(Nt>0?Yt<0:Yt>0)?null:this.at(Yt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bc=new pe,hi=new $r,gr=new Xi,Tc=new U,_r=new U,xr=new U,vr=new U,Ac=new U,Ec=new U,wc=new U,yr=new mt,Mr=new mt,Sr=new mt,Vo=new he,br=new he,Rc=new U,Tr=new U,Ie=class extends ke{constructor(t=new cn,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){br.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Vo.fromBufferAttribute(a[c],e),o?br.addScaledVector(Vo,d):br.addScaledVector(Vo.sub(n),d))}n.add(br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(gr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(gr,Tc)===null||hi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(bc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],A=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=A,R=E;b<R;b+=3){let T=o.getX(b),p=o.getX(b+1),M=o.getX(b+2);s=Ar(this,g,t,n,c,h,d,T,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,g=y;m<g;m+=3){let A=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=Ar(this,a,t,n,c,h,d,A,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],A=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=A,R=E;b<R;b+=3){let T=b,p=b+1,M=b+2;s=Ar(this,g,t,n,c,h,d,T,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=_,g=y;m<g;m+=3){let A=m,E=m+1,b=m+2;s=Ar(this,a,t,n,c,h,d,A,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pd(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,_r),i.getVertexAttribute("position",l,xr),i.getVertexAttribute("position",c,vr);let h=pd(i,t,e,n,_r,xr,vr,Rc);if(h){let d=new U;Ss.getBarycoord(Rc,_r,xr,vr,d),s&&(i.getVertexAttribute("uv",o,yr),i.getVertexAttribute("uv",l,Mr),i.getVertexAttribute("uv",c,Sr),h.uv=new mt().addScaledVector(yr,d.x).addScaledVector(Mr,d.y).addScaledVector(Sr,d.z)),r&&(i.getVertexAttribute("uv1",o,yr),i.getVertexAttribute("uv1",l,Mr),i.getVertexAttribute("uv1",c,Sr),h.uv1=new mt().addScaledVector(yr,d.x).addScaledVector(Mr,d.y).addScaledVector(Sr,d.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",l,Ec),i.getVertexAttribute("normal",c,wc),h.normal=new U().addScaledVector(Ac,d.x).addScaledVector(Ec,d.y).addScaledVector(wc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ss.getNormal(_r,xr,vr,u.normal),h.face=u,h.barycoord=d}return h}var Kr=class extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=new Xi,md=new mt(.5,.5),Er=new U,Kn=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],m=r[10],g=r[11],A=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-_,R-A).normalize(),s[1].setComponents(c+a,f+h,g+_,R+A).normalize(),s[2].setComponents(c+o,f+d,g+y,R+E).normalize(),s[3].setComponents(c-o,f-d,g-y,R-E).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,f-u,g-m,R-b).normalize();else if(s[4].setComponents(c-l,f-u,g-m,R-b).normalize(),e===Ke)s[5].setComponents(c+l,f+u,g+m,R+b).normalize();else if(e===Gi)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);let e=md.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new pe,jr=class i{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kn),n[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var As=class extends Ue{constructor(t=[],e=Gn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends Ue{constructor(t,e,n=hn,s,r,a,o=_e,l=_e,c,h=yn,d=1){if(h!==yn&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Es=class extends On{constructor(t,e=hn,n=Gn,s,r,a=_e,o=_e,l,c=yn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ws=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function _(y,m,g,A,E,b,R,T,p,M,F){let C=b/p,N=R/M,H=b/2,I=R/2,D=T/2,z=p+1,X=M+1,G=0,j=0,W=new U;for(let K=0;K<X;K++){let rt=K*N-I;for(let Mt=0;Mt<z;Mt++){let Vt=Mt*C-H;W[y]=Vt*A,W[m]=rt*E,W[g]=D,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(Mt/p),d.push(1-K/M),G+=1}}for(let K=0;K<M;K++)for(let rt=0;rt<p;rt++){let Mt=u+rt+z*K,Vt=u+rt+z*(K+1),Y=u+(rt+1)+z*(K+1),gt=u+(rt+1)+z*K;l.push(Mt,Vt,gt),l.push(Vt,Y,gt),j+=6}o.addGroup(f,j,F),f+=j,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ye=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new pe;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yi=class extends Ye{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qr=class extends Yi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ic=new U,Pc=new U,Ho=new Dl,Wo=new Dl,Xo=new Dl,ta=class extends Ye{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pc.subVectors(s[0],s[1]).add(s[0]),c=Pc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Ho.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,y,m),Wo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,y,m),Xo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Xo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ho.calc(l),Wo.calc(l),Xo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function gd(i,t){let e=1-i;return e*e*t}function _d(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function ps(i,t,e,n){return gd(i,t)+_d(i,e)+xd(i,n)}function vd(i,t){let e=1-i;return e*e*e*t}function yd(i,t){let e=1-i;return 3*e*e*i*t}function Md(i,t){return 3*(1-i)*i*i*t}function Sd(i,t){return i*i*i*t}function ms(i,t,e,n,s){return vd(i,t)+yd(i,e)+Md(i,n)+Sd(i,s)}var Rs=class extends Ye{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ms(t,s.x,r.x,a.x,o.x),ms(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Ye{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ms(t,s.x,r.x,a.x,o.x),ms(t,s.y,r.y,a.y,o.y),ms(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cs=class extends Ye{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Ye{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends Ye{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ps(t,s.x,r.x,a.x),ps(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Ye{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ps(t,s.x,r.x,a.x),ps(t,s.y,r.y,a.y),ps(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends Ye{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Lc(o,l.x,c.x,h.x,d.x),Lc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:Qr,CatmullRomCurve3:ta,CubicBezierCurve:Rs,CubicBezierCurve3:ea,EllipseCurve:Yi,LineCurve:Cs,LineCurve3:na,QuadraticBezierCurve:Is,QuadraticBezierCurve3:ia,SplineCurve:Ps}),sa=class extends Ye{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends sa{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cs(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Is(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Rs(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ps(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Yi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends Ls{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ds(r,a,e,o,l,c,0),a}function Rh(i,t,e,n,s){let r;if(s===zd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Dc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Dc(a/n|0,i[a],i[a+1],r);return r&&Ji(r,r.next)&&(Us(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ji(e,e.next)||ge(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Dd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ad(i,n,s,r):Td(i)){t.push(l.i,i.i,c.i),Us(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ed(pi(i),t),Ds(i,t,e,n,s,r,2)):a===2&&wd(i,t,e,n,s,r):Ds(pi(i),t,e,n,s,r,1);break}}}function Td(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&fs(s,o,r,l,a,c,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ad(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),g=jo(f,_,t,e,n),A=jo(y,m,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=g&&b&&b.z<=A;){if(E.x>=f&&E.x<=y&&E.y>=_&&E.y<=m&&E!==s&&E!==a&&fs(o,h,l,d,c,u,E.x,E.y)&&ge(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=f&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&fs(o,h,l,d,c,u,b.x,b.y)&&ge(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=y&&E.y>=_&&E.y<=m&&E!==s&&E!==a&&fs(o,h,l,d,c,u,E.x,E.y)&&ge(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=A;){if(b.x>=f&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&fs(o,h,l,d,c,u,b.x,b.y)&&ge(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ed(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ji(n,s)&&Ih(n,e,e.next,s)&&Ns(n,s)&&Ns(s,n)&&(t.push(n.i,e.i,s.i),Us(e),Us(e.next),e=i=s),e=e.next}while(e!==i);return pi(e)}function wd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fd(a,o)){let l=Ph(a,o);a=pi(a,a.next),l=pi(l,l.next),Ds(a,t,e,n,s,r,0),Ds(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ud(c))}s.sort(Cd);for(let r=0;r<s.length;r++)e=Id(s[r],e);return e}function Cd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Id(i,t){let e=Pd(i,t);if(!e)return t;let n=Ph(e,i);return pi(n,n.next),pi(e,e.next)}function Pd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ji(i,e))return e;do{if(Ji(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ch(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ns(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Ld(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Ld(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function Dd(i,t,e,n){let s=i;do s.z===0&&(s.z=jo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ud(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ch(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ch(i,t,e,n,s,r,a,o)}function Fd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Od(i,t)&&(Ns(i,t)&&Ns(t,i)&&Bd(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Ji(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ji(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){let s=Rr(ge(i,t,e)),r=Rr(ge(i,t,n)),a=Rr(ge(e,n,i)),o=Rr(ge(e,n,t));return!!(s!==r&&a!==o||s===0&&wr(i,e,t)||r===0&&wr(i,n,t)||a===0&&wr(e,i,n)||o===0&&wr(e,t,n))}function wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rr(i){return i>0?1:i<0?-1:0}function Od(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ns(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function Bd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ph(i,t){let e=Qo(i.i,i.x,i.y),n=Qo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dc(i,t,e,n){let s=Qo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tl=class{static triangulate(t,e,n=2){return bd(t,e,n)}},di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nc(t),Uc(n,t);let a=t.length;e.forEach(Nc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uc(n,e[l]);let o=tl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fs=class i extends cn{constructor(t=new Zi([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Gd,E,b=!1,R,T,p,M;if(g){E=g.getSpacedPoints(h),b=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,Q),T=new U,p=new U,M=new U}u||(m=0,f=0,_=0,y=0);let F=o.extractPoints(c),C=F.shape,N=F.holes;!di.isClockWise(C)&&(C=C.reverse());for(let Q=0,lt=N.length;Q<lt;Q++){let st=N[Q];di.isClockWise(st)&&(N[Q]=st.reverse())}function I(Q){let st=10000000000000001e-36,bt=Q[0];for(let ft=1;ft<=Q.length;ft++){let Ht=ft%Q.length,It=Q[Ht],Zt=It.x-bt.x,Qt=It.y-bt.y,se=Zt*Zt+Qt*Qt,L=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(bt.x),Math.abs(bt.y)),Me=st*L*L;if(se<=Me){Q.splice(Ht,1),ft--;continue}bt=It}}I(C),N.forEach(I);let D=N.length,z=C;for(let Q=0;Q<D;Q++){let lt=N[Q];C=C.concat(lt)}function X(Q,lt,st){return lt||Ft("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(lt,st)}let G=C.length;function j(Q,lt,st){let bt,ft,Ht,It=Q.x-lt.x,Zt=Q.y-lt.y,Qt=st.x-Q.x,se=st.y-Q.y,L=It*It+Zt*Zt,Me=It*se-Zt*Qt;if(Math.abs(Me)>Number.EPSILON){let Jt=Math.sqrt(L),oe=Math.sqrt(Qt*Qt+se*se),at=lt.x-Zt/Jt,ve=lt.y+It/Jt,Ut=st.x-se/oe,Gt=st.y+Qt/oe,S=((Ut-at)*se-(Gt-ve)*Qt)/(It*se-Zt*Qt);bt=at+It*S-Q.x,ft=ve+Zt*S-Q.y;let x=bt*bt+ft*ft;if(x<=2)return new mt(bt,ft);Ht=Math.sqrt(x/2)}else{let Jt=!1;It>Number.EPSILON?Qt>Number.EPSILON&&(Jt=!0):It<-Number.EPSILON?Qt<-Number.EPSILON&&(Jt=!0):Math.sign(Zt)===Math.sign(se)&&(Jt=!0),Jt?(bt=-Zt,ft=It,Ht=Math.sqrt(L)):(bt=It,ft=Zt,Ht=Math.sqrt(L/2))}return new mt(bt/Ht,ft/Ht)}let W=[];for(let Q=0,lt=z.length,st=lt-1,bt=Q+1;Q<lt;Q++,st++,bt++)st===lt&&(st=0),bt===lt&&(bt=0),W[Q]=j(z[Q],z[st],z[bt]);let K=[],rt,Mt=W.concat();for(let Q=0,lt=D;Q<lt;Q++){let st=N[Q];rt=[];for(let bt=0,ft=st.length,Ht=ft-1,It=bt+1;bt<ft;bt++,Ht++,It++)Ht===ft&&(Ht=0),It===ft&&(It=0),rt[bt]=j(st[bt],st[Ht],st[It]);K.push(rt),Mt=Mt.concat(rt)}let Vt;if(m===0)Vt=di.triangulateShape(z,N);else{let Q=[],lt=[];for(let st=0;st<m;st++){let bt=st/m,ft=f*Math.cos(bt*Math.PI/2),Ht=_*Math.sin(bt*Math.PI/2)+y;for(let It=0,Zt=z.length;It<Zt;It++){let Qt=X(z[It],W[It],Ht);Dt(Qt.x,Qt.y,-ft),bt===0&&Q.push(Qt)}for(let It=0,Zt=D;It<Zt;It++){let Qt=N[It];rt=K[It];let se=[];for(let L=0,Me=Qt.length;L<Me;L++){let Jt=X(Qt[L],rt[L],Ht);Dt(Jt.x,Jt.y,-ft),bt===0&&se.push(Jt)}bt===0&&lt.push(se)}}Vt=di.triangulateShape(Q,lt)}let Y=Vt.length,gt=_+y;for(let Q=0;Q<G;Q++){let lt=u?X(C[Q],Mt[Q],gt):C[Q];b?(p.copy(R.normals[0]).multiplyScalar(lt.x),T.copy(R.binormals[0]).multiplyScalar(lt.y),M.copy(E[0]).add(p).add(T),Dt(M.x,M.y,M.z)):Dt(lt.x,lt.y,0)}for(let Q=1;Q<=h;Q++)for(let lt=0;lt<G;lt++){let st=u?X(C[lt],Mt[lt],gt):C[lt];b?(p.copy(R.normals[Q]).multiplyScalar(st.x),T.copy(R.binormals[Q]).multiplyScalar(st.y),M.copy(E[Q]).add(p).add(T),Dt(M.x,M.y,M.z)):Dt(st.x,st.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){let lt=Q/m,st=f*Math.cos(lt*Math.PI/2),bt=_*Math.sin(lt*Math.PI/2)+y;for(let ft=0,Ht=z.length;ft<Ht;ft++){let It=X(z[ft],W[ft],bt);Dt(It.x,It.y,d+st)}for(let ft=0,Ht=N.length;ft<Ht;ft++){let It=N[ft];rt=K[ft];for(let Zt=0,Qt=It.length;Zt<Qt;Zt++){let se=X(It[Zt],rt[Zt],bt);b?Dt(se.x,se.y+E[h-1].y,E[h-1].x+st):Dt(se.x,se.y,d+st)}}}Tt(),Lt();function Tt(){let Q=s.length/3;if(u){let lt=0,st=G*lt;for(let bt=0;bt<Y;bt++){let ft=Vt[bt];ue(ft[2]+st,ft[1]+st,ft[0]+st)}lt=h+m*2,st=G*lt;for(let bt=0;bt<Y;bt++){let ft=Vt[bt];ue(ft[0]+st,ft[1]+st,ft[2]+st)}}else{for(let lt=0;lt<Y;lt++){let st=Vt[lt];ue(st[2],st[1],st[0])}for(let lt=0;lt<Y;lt++){let st=Vt[lt];ue(st[0]+G*h,st[1]+G*h,st[2]+G*h)}}n.addGroup(Q,s.length/3-Q,0)}function Lt(){let Q=s.length/3,lt=0;_t(z,lt),lt+=z.length;for(let st=0,bt=N.length;st<bt;st++){let ft=N[st];_t(ft,lt),lt+=ft.length}n.addGroup(Q,s.length/3-Q,1)}function _t(Q,lt){let st=Q.length;for(;--st>=0;){let bt=st,ft=st-1;ft<0&&(ft=Q.length-1);for(let Ht=0,It=h+m*2;Ht<It;Ht++){let Zt=G*Ht,Qt=G*(Ht+1),se=lt+bt+Zt,L=lt+ft+Zt,Me=lt+ft+Qt,Jt=lt+bt+Qt;Nt(se,L,Me,Jt)}}}function Dt(Q,lt,st){l.push(Q),l.push(lt),l.push(st)}function ue(Q,lt,st){Yt(Q),Yt(lt),Yt(st);let bt=s.length/3,ft=A.generateTopUV(n,s,bt-3,bt-2,bt-1);ne(ft[0]),ne(ft[1]),ne(ft[2])}function Nt(Q,lt,st,bt){Yt(Q),Yt(lt),Yt(bt),Yt(lt),Yt(st),Yt(bt);let ft=s.length/3,Ht=A.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ne(Ht[0]),ne(Ht[1]),ne(Ht[3]),ne(Ht[1]),ne(Ht[2]),ne(Ht[3])}function Yt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ne(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ko[s.type]().fromJSON(s)),new i(n,t.options)}},Gd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-d),new mt(u,1-_),new mt(y,1-g)]:[new mt(o,1-l),new mt(h,1-d),new mt(f,1-_),new mt(m,1-g)]}};function kd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bn=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],y=[],m=[];for(let g=0;g<h;g++){let A=g*u-a;for(let E=0;E<c;E++){let b=E*d-r;_.push(b,-A,0),y.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<o;A++){let E=A+c*g,b=A+c*(g+1),R=A+1+c*(g+1),T=A+1+c*g;f.push(E,b,T),f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new Ce(_,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Lh={clone:yi,merge:Fe},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ra=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var aa=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ni(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jo:r=t,o=2*e-n;break;case $o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jo:a=t,l=2*n-e;break;case $o:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,g=-u*m+2*u*y-u*_,A=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,E=(-1-f)*m+(1.5+f)*y+.5*_,b=f*m-f*y;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+A*a[c+R]+E*a[l+R]+b*a[d+R];return r}},ca=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ha=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ua=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],g=f*u+_*2,A=d[g],E=d[g+1],b=t*u+_*2,R=h[b],T=h[b+1],p=qd(n,e,A,R,s);r[_]=Dh(p,y,E,T,m)}return r}};function Dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ni(e,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ni(t.times,Array),values:Ni(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cr(t.settings)&&(n.settings={inTangents:Ni(t.settings.inTangents,Array),outTangents:Ni(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Dr:e=this.InterpolantFactoryMethodSmooth;break;case Yo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Dr;case this.InterpolantFactoryMethodBezier:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cr(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cr(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Xr;var Qn=class extends Ze{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=gs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Os=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends Ze{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=gs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="vector";var Ur={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new ga,$i=class{constructor(t){this.manager=t!==void 0?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui=new WeakMap,_a=class extends $i{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ur.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ui.get(a);d===void 0&&(d=[],Ui.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=ki("img");function l(){h(),e&&e(this);let d=Ui.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ui.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Ur.remove(`image:${t}`);let u=Ui.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Ui.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ur.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Bs=class extends $i{constructor(t){super(t)}load(t,e,n,s){let r=new Ue,a=new _a(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ki=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zs=class extends Ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qo=new pe,Gc=new U,kc=new U,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Ve,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ir=new U,Pr=new Sn,gn=new U,Gs=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ir,Pr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Pr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ir,Pr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Pr,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yn=new U,Vc=new mt,Hc=new mt,Be=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},el=class extends xa{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new el}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Hs=class extends Ki{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Fi=-90,Oi=1,ji=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Fi,Oi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Fi,Oi,t,e);r.layers=this.layers,this.add(r);let a=new Be(Fi,Oi,t,e);a.layers=this.layers,this.add(a);let o=new Be(Fi,Oi,t,e);o.layers=this.layers,this.add(o);let l=new Be(Fi,Oi,t,e);l.layers=this.layers,this.add(l);let c=new Be(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},va=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ul="\\[\\]\\.:\\/",Yd=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",Zd="[^"+Ul.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Fl),$d=/(WCOD+)?/.source.replace("WCOD",Zd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),Qd=new RegExp("^"+Jd+$d+Kd+jd+"$"),tf=["material","materials","bones","map"],Lr=["__proto__","constructor","prototype"],nl=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let e=Qd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lr.includes(n)||Lr.includes(e.objectIndex)||Lr.includes(s)||Lr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=nl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var il=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ol(i,t,e,n){let s=ef(n);switch(e){case Tl:return i*t;case El:return i*t/s.components*s.byteLength;case Ta:return i*t/s.components*s.byteLength;case ii:return i*t*2/s.components*s.byteLength;case Aa:return i*t*2/s.components*s.byteLength;case Al:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Ea:return i*t*4/s.components*s.byteLength;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case $s:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ka:case ja:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ks:case no:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ef(i){switch(i){case Ve:case yl:return{byteLength:1,components:1};case es:case Ml:case un:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case hn:case Ma:case Qe:return{byteLength:4,components:1};case Sl:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],m=u[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let m=u[_];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ff=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ANISOTROPY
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`uniform sampler2D dfgLUT;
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,vp=`#ifdef USE_MORPHNORMALS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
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
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:rf,alphahash_pars_fragment:af,alphamap_fragment:of,alphamap_pars_fragment:lf,alphatest_fragment:cf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:df,batching_pars_vertex:ff,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:_f,iridescence_fragment:xf,bumpmap_pars_fragment:vf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:bf,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Ef,color_vertex:wf,common:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:If,displacementmap_vertex:Pf,emissivemap_fragment:Lf,emissivemap_pars_fragment:Df,colorspace_fragment:Nf,colorspace_pars_fragment:Uf,envmap_fragment:Ff,envmap_common_pars_fragment:Of,envmap_pars_fragment:Bf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:$f,envmap_vertex:Gf,fog_vertex:kf,fog_pars_vertex:Vf,fog_fragment:Hf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:qf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:Kf,lights_toon_pars_fragment:jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,lightprobes_pars_fragment:ap,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:dp,map_particle_fragment:fp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:bp,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Ep,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Np,project_vertex:Up,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:kp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Hp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Kp,transmission_fragment:jp,transmission_pars_fragment:Qp,uv_pars_fragment:tm,uv_pars_vertex:em,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distance_vert:dm,distance_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:bm,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:Em,meshphong_frag:wm,meshphysical_vert:Rm,meshphysical_frag:Cm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Lm,points_frag:Dm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Om},tr=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:gi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=ze),new ji(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ji(1,10,null),this._boxMesh=new Ie(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gn||t.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lo(i,t,e){return new tr(i,{minFilter:xi,generateMipmaps:t,type:un,colorSpace:_s,depthBuffer:e})}function ss(i,t,e){return new bn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ge,blending:gi,depthTest:!1,depthWrite:!1})}function Uh(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fh(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bm=256,Oh=256,zm=512,Gl=class{constructor(t){this._cubeMapGenerator=new oo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(so(6/r),16),Bm),o=Math.min(2*a,Oh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lo(a,!1,!1),n.texture.minFilter=ze);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gn||t.mapping===ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(so(s),Oh),zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gm(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Rn={basic:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Fe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Fe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Fe([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Fe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Fe([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Fe([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Fe([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Fe([yt.lights,yt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Rn.physical={uniforms:Fe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ro={r:0,b:0,g:0},km=new pe,iu=new kt;iu.set(-1,0,0,0,1,0,0,0,1);function Vm(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===Gn||p===ni||p===Ws||p===Xs)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=t.get(T)}return T}function m(R){let T=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let M=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==M){let F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;_===null&&(_=new Gl(i)),p.renderTarget=_.fromTexture(T,M,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function g(R){let T=!1,p=y(R);p===null?E(a,o):p&&p.isColor&&(E(p,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(R,T){let p=y(T);p&&p.isCubeTexture?(c===void 0&&(c=new Ie(new qi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:yi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iu),c.material.toneMapped=ee.getTransfer(p.colorSpace)!==ae,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ie(new Bn(2,2),new bn({name:"BackgroundMaterial",uniforms:yi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ee.getTransfer(p.colorSpace)!==ae,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,T){R.getRGB(ro,Nl(i)),e.buffers.color.setClear(ro.r,ro.g,ro.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:g,addToRenderList:A,dispose:b}}function Hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,H,I,D,z){let X=!1,G=d(N,D,I,H);r!==G&&(r=G,c(r.object)),X=f(N,D,I,z),X&&_(N,D,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(N,H,I,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,H,I,D){let z=D.wireframe===!0,X=n[H.id];X===void 0&&(X={},n[H.id]=X);let G=N.isInstancedMesh===!0?N.id:0,j=X[G];j===void 0&&(j={},X[G]=j);let W=j[I.id];W===void 0&&(W={},j[I.id]=W);let K=W[z];return K===void 0&&(K=u(l()),W[z]=K),K}function u(N){let H=[],I=[],D=[];for(let z=0;z<e;z++)H[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:I,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,H,I,D){let z=r.attributes,X=H.attributes,G=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let rt=z[W],Mt=X[W];if(Mt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),rt===void 0||rt.attribute!==Mt||Mt&&rt.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function _(N,H,I,D){let z={},X=H.attributes,G=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let rt=X[W];rt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor));let Mt={};Mt.attribute=rt,rt&&rt.data&&(Mt.data=rt.data),z[W]=Mt,G++}r.attributes=z,r.attributesNum=G,r.index=D}function y(){let N=r.newAttributes;for(let H=0,I=N.length;H<I;H++)N[H]=0}function m(N){g(N,0)}function g(N,H){let I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),z[N]!==H&&(i.vertexAttribDivisor(N,H),z[N]=H)}function A(){let N=r.newAttributes,H=r.enabledAttributes;for(let I=0,D=H.length;I<D;I++)H[I]!==N[I]&&(i.disableVertexAttribArray(I),H[I]=0)}function E(N,H,I,D,z,X,G){G===!0?i.vertexAttribIPointer(N,H,I,z,X):i.vertexAttribPointer(N,H,I,D,z,X)}function b(N,H,I,D){y();let z=D.attributes,X=I.getAttributes(),G=H.defaultAttributeValues;for(let j in X){let W=X[j];if(W.location>=0){let K=z[j];if(K===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let rt=K.normalized,Mt=K.itemSize,Vt=t.get(K);if(Vt===void 0)continue;let Y=Vt.buffer,gt=Vt.type,Tt=Vt.bytesPerElement,Lt=gt===i.INT||gt===i.UNSIGNED_INT||K.gpuType===Ma;if(K.isInterleavedBufferAttribute){let _t=K.data,Dt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ue=K.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)g(W.location+Nt,_t.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Nt=0;Nt<W.locationSize;Nt++)E(W.location+Nt,Mt/W.locationSize,gt,rt,Dt*Tt,(ue+Mt/W.locationSize*Nt)*Tt,Lt)}else{if(K.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t,K.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)E(W.location+_t,Mt/W.locationSize,gt,rt,Mt*Tt,Mt/W.locationSize*_t*Tt,Lt)}}else if(G!==void 0){let rt=G[j];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(W.location,rt);break;case 3:i.vertexAttrib3fv(W.location,rt);break;case 4:i.vertexAttrib4fv(W.location,rt);break;default:i.vertexAttrib1fv(W.location,rt)}}}}A()}function R(){F();for(let N in n){let H=n[N];for(let I in H){let D=H[I];for(let z in D){let X=D[z];for(let G in X)h(X[G].object),delete X[G];delete D[z]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let H=n[N.id];for(let I in H){let D=H[I];for(let z in D){let X=D[z];for(let G in X)h(X[G].object),delete X[G];delete D[z]}}delete n[N.id]}function p(N){for(let H in n){let I=n[H];for(let D in I){let z=I[D];if(z[N.id]===void 0)continue;let X=z[N.id];for(let G in X)h(X[G].object),delete X[G];delete z[N.id]}}}function M(N){for(let H in n){let I=n[H],D=N.isInstancedMesh===!0?N.id:0,z=I[D];if(z!==void 0){for(let X in z){let G=z[X];for(let j in G)h(G[j].object),delete G[j];delete z[X]}delete I[D],Object.keys(I).length===0&&delete n[H]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:A}}function Wm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==dn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Ve&&p!==Qe&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:T}}function qm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,E=A*4,b=g.clippingState||null;l.value=b,b=h(_,u,E,f);for(let R=0;R!==E;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let g=f+y*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,b=f;E!==y;++E,b+=4)a.copy(d[E]).applyMatrix4(A,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Bh=256,Ym=3,Zm=20,su=256,ru=16,Jm=3,$m=new U,Km=new jt,co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$m}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Km));let m=new ji(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bh,so(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===ni?this._setSize(t.image.length===0?Bh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lo(t,!1,!1),n=Math.log2(t)-Ym;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=Qm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jm(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${su}u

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
	`)}function Qm(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ru}},`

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
	`)}function tg(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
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
	`)}function eg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ws||f===Xs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new tr(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Ws||f===Xs,y=f===Gn||f===ni;if(_||y){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new co(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return _&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new co(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ws?u.mapping=Gn:f===Xs&&(u.mapping=ni),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ng(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let A=y!==null?y.count:m.count-1,E=m.count>=65535?Ts:bs,b=new E(Math.ceil(A/3)*6,1),R=b.array;if(y!==null){let p=y.array;g=y.version;for(let M=0,F=0;M<A;M+=3){let C=p[M+0],N=p[M+1],H=p[M+2];R[F++]=C,R[F++]=N,R[F++]=N,R[F++]=H,R[F++]=H,R[F++]=C}}else{g=m.version;for(let p=0,M=0;p<A;p+=3){let F=p+0,C=p+1,N=p+2;R[M++]=F,R[M++]=C,R[M++]=C,R[M++]=N,R[M++]=N,R[M++]=F}}b.version=g;let T=r.get(_);T&&t.remove(T),r.set(_,b)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function sg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*d),p=new vs(T,b,R,d);p.type=Qe,p.needsUpdate=!0;let M=E*4;for(let C=0;C<d;C++){let N=m[C],H=g[C],I=A[C],D=b*R*4*C;for(let z=0;z<N.count;z++){let X=z*M;f===!0&&(s.fromBufferAttribute(N,z),T[D+X+0]=s.x,T[D+X+1]=s.y,T[D+X+2]=s.z,T[D+X+3]=0),_===!0&&(s.fromBufferAttribute(H,z),T[D+X+4]=s.x,T[D+X+5]=s.y,T[D+X+6]=s.z,T[D+X+7]=0),y===!0&&(s.fromBufferAttribute(I,z),T[D+X+8]=s.x,T[D+X+9]=s.y,T[D+X+10]=s.z,T[D+X+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new mt(b,R)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function og(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var lg={[ul]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[_l]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function cg(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new ks(-1,1,1,-1,0,1),_=null,y=null,m=!1,g,A=null,E=[],b=!1,R=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),l!==null&&l.setSize(T,p);for(let M=0;M<E.length;M++){let F=E[M];F.setSize&&F.setSize(T,p)}},this.setEffects=function(T){E=T,b=E.length>0&&E[0].isRenderPass===!0;let p=a.width,M=a.height;E.length>0&&o===null&&(o=new qe(p,M,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new qe(p,M,{type:un,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new On(p,M),r===!0&&(c.format=En,c.type=vi)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(p,M),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,p){if(m||T.toneMapping===An&&E.length===0)return!1;if(A=p,p!==null){let M=p.width,F=p.height;(a.width!==M||a.height!==F)&&this.setSize(M,F)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=An,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=g,m=!0;let p=performance.now(),M=(p-R)/1e3;R=p;let F=a,C=o;for(let N=0;N<E.length;N++){let H=E[N];H.enabled!==!1&&(H.render(T,C,F,M),H.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(_!==T.outputColorSpace||y!==T.toneMapping){_=T.outputColorSpace,y=T.toneMapping,d.defines={},ee.getTransfer(_)===ae&&(d.defines.SRGB_TRANSFER="");let N=lg[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(A),T.render(u,f),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var au=new Ue,ou=new On(1,1),lu=new Es(1),cu=new vs,hu=new Jr,uu=new As,zh=[],Gh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Hh=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Ee(e,n)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Ee(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Ee(e,n)}}function _g(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function fo(i){return i.version===0&&(i.compareFunction=Cl,i.needsUpdate=!0),i}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fo(ou):r=au,e.setTexture2D(t||r,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hu,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fo(lu):r=uu,e.setTextureCube(t||r,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cu,s)}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(i,t){i.uniform1fv(this.addr,t)}function Pg(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Dg(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ug(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fg(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fo(ou):a=au;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hu,r[a])}function Yg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fo(lu):a=uu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cu,r[a])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Pg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Gg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Wh(i,t){i.seq.push(t),i.map[t.id]=t}function $g(i,t,e){let n=i.name,s=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wh(e,c===void 0?new kl(o,i,t):new Vl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Hl(o),Wh(e,d)),e=d}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$g(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kg=37297,jg=0;function Qg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qh=new kt;function t0(i){ee._getMatrix(qh,ee.workingColorSpace,i);let t=`mat3( ${qh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case xs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(t),o)}else return r}function e0(i,t){let e=t0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n0={[ul]:"Linear",[dl]:"Reinhard",[fl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[_l]:"Neutral",[ml]:"Custom"};function i0(i,t){let e=n0[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new U;function s0(){ee.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function a0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qs(i){return i!==""}function Zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(l0,c0)}function c0(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wl(e)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(h0,u0)}function u0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d0={[mi]:"SHADOWMAP_TYPE_PCF",[Qi]:"SHADOWMAP_TYPE_VSM"};function f0(i){return d0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p0={[ni]:"ENVMAP_MODE_REFRACTION"};function m0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g0={[hl]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function _0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g0[i.combine]||"ENVMAP_BLENDING_NONE"}function x0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m0(e),d=_0(e),u=r0(e),f=a0(r),_=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qs).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qs).join(`
`),m.length>0&&(m+=`
`)):(y=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),m=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?qt.tonemapping_pars_fragment:"",e.toneMapping!==An?i0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),s0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Wl(a),a=Zh(a,e),a=Jh(a,e),o=Wl(o),o=Zh(o,e),o=Jh(o,e),a=$h(a),o=$h(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=g+y+a,E=g+m+o,b=Xh(s,s.VERTEX_SHADER,A),R=Xh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(R)||"",D=N.trim(),z=H.trim(),X=I.trim(),G=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,R);else{let W=Yh(s,b,"vertex"),K=Yh(s,R,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+K)}else D!==""?Bt("WebGLProgram: Program Info Log:",D):(z===""||X==="")&&(j=!1);j&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:z,prefix:y},fragmentShader:{log:X,prefix:m}})}s.deleteShader(b),s.deleteShader(R),p=new is(s,_),M=o0(s,_)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,Kg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}var v0=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}};function y0(i){return i===ii||i===$s||i===Ks}function M0(i,t,e,n,s,r){let a=new ys,o=new Xl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,M,F,C,N,H){let I=C.fog,D=N.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||z,X),j=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Bt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=K!==void 0?K.length:0,Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let Vt,Y,gt,Tt;if(j){let vt=Rn[j];Vt=vt.vertexShader,Y=vt.fragmentShader}else{Vt=p.vertexShader,Y=p.fragmentShader;let vt=o.getVertexShaderStage(p),Xt=o.getFragmentShaderStage(p);o.update(p,vt,Xt),gt=vt.id,Tt=Xt.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Nt=!!p.map,Yt=!!p.matcap,ne=!!G,Q=ne&&G.isPMREMTexture===!0,lt=!!p.aoMap,st=!!p.lightMap,bt=!!p.bumpMap&&p.wireframe===!1,ft=!!p.normalMap,Ht=!!p.displacementMap,It=!!p.emissiveMap,Zt=!!p.metalnessMap,Qt=!!p.roughnessMap,se=p.anisotropy>0,L=p.clearcoat>0,Me=p.diffuseRoughness>0,Jt=p.dispersion>0,oe=p.retroreflectivity>0,at=p.iridescence>0,ve=p.sheen>0,Ut=p.transmission>0,Gt=se&&!!p.anisotropyMap,S=L&&!!p.clearcoatMap,x=L&&!!p.clearcoatNormalMap,O=L&&!!p.clearcoatRoughnessMap,tt=Me&&!!p.diffuseRoughnessMap,$=at&&!!p.iridescenceMap,ot=at&&!!p.iridescenceThicknessMap,ht=ve&&!!p.sheenColorMap,Z=ve&&!!p.sheenRoughnessMap,J=!!p.specularMap,ct=!!p.specularColorMap,At=!!p.specularIntensityMap,w=Ut&&!!p.transmissionMap,q=Ut&&!!p.thicknessMap,et=!!p.gradientMap,it=!!p.alphaMap,pt=p.alphaTest>0,xt=!!p.alphaHash,Ot=!!p.extensions,nt=An;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Wt=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ct={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Vt,fragmentShader:Y,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Nt,matcap:Yt,envMap:ne,envMapMode:ne&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?Wt.length-1:null,envMapSize:Q?Wt[0].width:null,aoMap:lt,lightMap:st,bumpMap:bt,normalMap:ft,displacementMap:Ht,emissiveMap:It,normalMapObjectSpace:ft&&p.normalMapType===mh,normalMapTangentSpace:ft&&p.normalMapType===io,packedNormalMap:ft&&p.normalMapType===io&&y0(p.normalMap.format),metalnessMap:Zt,roughnessMap:Qt,anisotropy:se,anisotropyMap:Gt,clearcoat:L,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:Me,diffuseRoughnessMap:tt,dispersion:Jt,retroreflection:oe,iridescence:at,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:ve,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:At,transmission:Ut,transmissionMap:w,thicknessMap:q,gradientMap:et,opaque:p.transparent===!1&&p.blending===ts&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:pt,alphaHash:xt,combine:p.combine,mapUv:Nt&&f(p.map.channel),aoMapUv:lt&&f(p.aoMap.channel),lightMapUv:st&&f(p.lightMap.channel),bumpMapUv:bt&&f(p.bumpMap.channel),normalMapUv:ft&&f(p.normalMap.channel),displacementMapUv:Ht&&f(p.displacementMap.channel),emissiveMapUv:It&&f(p.emissiveMap.channel),metalnessMapUv:Zt&&f(p.metalnessMap.channel),roughnessMapUv:Qt&&f(p.roughnessMap.channel),anisotropyMapUv:Gt&&f(p.anisotropyMap.channel),clearcoatMapUv:S&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ct&&f(p.specularColorMap.channel),specularIntensityMapUv:At&&f(p.specularIntensityMap.channel),transmissionMapUv:w&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:it&&f(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ft||se),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Nt||it),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&ft===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Nt&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===ae,decodeVideoTextureEmissive:It&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===ae,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===Ge,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ot&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&p.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)M.push(F),M.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(m(M,p),g(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function g(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let M=u[p.type],F;if(M){let C=Rn[M];F=Lh.clone(C.uniforms)}else F=p.uniforms;return F}function E(p,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new x0(i,M,p,s),c.push(F),h.set(M,F)),F}function b(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:A,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:T}}function S0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,m,g){let A=i[t];return A===void 0?(A={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},i[t]=A):(A.id=u.id,A.object=u,A.geometry=f,A.material=_,A.materialVariant=a(u),A.groupOrder=y,A.renderOrder=u.renderOrder,A.z=m,A.group=g),t++,A}function l(u,f,_,y,m,g,A){A.reversedDepth===!0&&(m=-m);let E=o(u,f,_,y,m,g);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,f,_,y,m,g){let A=o(u,f,_,y,m,g);_.transmission>0?n.unshift(A):_.transparent===!0?s.unshift(A):e.unshift(A)}function h(u,f){e.length>1&&e.sort(u||b0),n.length>1&&n.sort(f||jh),s.length>1&&s.sort(f||jh)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function T0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qh,i.set(n,[a])):s>=r.length?(a=new Qh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function A0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new jt};break;case"SpotLight":e={position:new U,direction:new U,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function E0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w0=0;function R0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C0(i){let t=new A0,e=E0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new pe,a=new pe;function o(c){let h=0,d=0,u=0,f=0,_=0,y=0,m=0,g=0,A=0,E=0,b=0,R=0,T=0,p=0,M=0,F=0;c.sort(R0);for(let N=0,H=c.length;N<H;N++){let I=c[N],D=I.color,z=I.intensity,X=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ii?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*z,d+=D.g*z,u+=D.b*z;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=G;let rt=W.getViewportCount();for(let Mt=0;Mt<rt;Mt++)n.sunShadowMatrix[y+Mt]=W.getMatrix(Mt),n.sunShadowCascade[y+Mt]=W._cascadeData[Mt];y+=rt,_++}n.sun[f]=j,f++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(D).multiplyScalar(z),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[A]=j;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[A]=W.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[A]=K,n.spotShadowMap[A]=G,p++}A++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(D).multiplyScalar(z),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=j,E++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(z),j.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[b]=j,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==A||C.rectAreaLength!==E||C.hemiLength!==b||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==p||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=A,n.rectArea.length=E,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=A,C.rectAreaLength=E,C.hemiLength=b,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=p,C.numSpotMaps=M,n.version=w0++)}function l(c,h){let d=0,u=0,f=0,_=0,y=0,m=0,g=h.matrixWorldInverse;for(let A=0,E=c.length;A<E;A++){let b=c[A];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(b.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),_++}else if(b.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function tu(i){let t=new C0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tu(i),t.set(s,[o])):r>=a.length?(o=new tu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`,D0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],N0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],eu=new pe,js=new U,zl=new U;function U0(i,t,e){let n=new Kn,s=new mt,r=new mt,a=new he,o=new aa,l=new oa,c={},h=e.maxTextureSize,d={[ei]:Ge,[Ge]:ei,[Tn]:Tn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:P0,fragmentShader:L0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new cn;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ie(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mi;let g=this.type;this.render=function(T,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===qc&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mi);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(gi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=T.length;D<z;D++){let X=T[D],G=X.shadow;if(G===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qi){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qe(s.x,s.y,{format:ii,type:un,minFilter:ze,magFilter:ze,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new On(s.x,s.y,Qe),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=yn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_e,G.map.depthTexture.magFilter=_e}else X.isPointLight?(G.map=new tr(s.x),G.map.depthTexture=new Es(s.x,hn)):(G.map=new qe(s.x,s.y),G.map.depthTexture=new On(s.x,s.y,hn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=yn,this.type===mi?(G.map.depthTexture.compareFunction=W?Rl:wl,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_e,G.map.depthTexture.magFilter=_e);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,M);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Mt=0;Mt<K;Mt++){let Vt=G.getCamera(Mt);if(X.isPointLight){let Y=G.camera,gt=G.matrix,Tt=X.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),js.setFromMatrixPosition(X.matrixWorld),Y.position.copy(js),zl.copy(Y.position),zl.add(D0[Mt]),Y.up.copy(N0[Mt]),Y.lookAt(zl),Y.updateMatrixWorld(),gt.makeTranslation(-js.x,-js.y,-js.z),eu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(eu,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(Mt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),H.viewport(a)}n=G.getFrustum(Mt),b(p,M,Vt,X,rt,this.type)}G.isPointLightShadow!==!0&&this.type===Qi&&A(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,N)};function A(T,p){let M=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new qe(s.x,s.y,{format:ii,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,M,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,M,f,y,null)}function E(T,p,M,F){let C=null,N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=C.uuid,I=p.uuid,D=c[H];D===void 0&&(D={},c[H]=D);let z=D[I];z===void 0&&(z=C.clone(),D[I]=z,p.addEventListener("dispose",R)),C=z}if(C.visible=p.visible,C.wireframe=p.wireframe,F===Qi?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=M}return C}function b(T,p,M,F,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Qi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let D=t.update(T),z=T.material;if(Array.isArray(z)){let X=D.groups;for(let G=0,j=X.length;G<j;G++){let W=X[G],K=z[W.materialIndex];if(K&&K.visible){let rt=E(T,K,F,N);T.onBeforeShadow(i,T,p,M,D,rt,W),i.renderBufferDirect(M,null,D,rt,T,W),T.onAfterShadow(i,T,p,M,D,rt,W)}}}else if(z.visible){let X=E(T,z,F,N);T.onBeforeShadow(i,T,p,M,D,X,null),i.renderBufferDirect(M,null,D,X,T,null),T.onAfterShadow(i,T,p,M,D,X,null)}}let I=T.children;for(let D=0,z=I.length;D<z;D++)b(I[D],p,M,F,C,N)}function R(T){T.target.removeEventListener("dispose",R);for(let M in c){let F=c[M],C=T.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function F0(i,t){function e(){let w=!1,q=new he,et=null,it=new he(0,0,0,0);return{setMask:function(pt){et!==pt&&!w&&(i.colorMask(pt,pt,pt,pt),et=pt)},setLocked:function(pt){w=pt},setClear:function(pt,xt,Ot,nt,Wt){Wt===!0&&(pt*=nt,xt*=nt,Ot*=nt),q.set(pt,xt,Ot,nt),it.equals(q)===!1&&(i.clearColor(pt,xt,Ot,nt),it.copy(q))},reset:function(){w=!1,et=null,it.set(-1,0,0,0)}}}function n(){let w=!1,q=!1,et=null,it=null,pt=null;return{setReversed:function(xt){if(q!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),q=xt;let nt=pt;pt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(xt){xt?_t(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(xt){et!==xt&&!w&&(i.depthMask(xt),et=xt)},setFunc:function(xt){if(q&&(xt=Eh[xt]),it!==xt){switch(xt){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=xt}},setLocked:function(xt){w=xt},setClear:function(xt){pt!==xt&&(pt=xt,q&&(xt=1-xt),i.clearDepth(xt))},reset:function(){w=!1,et=null,it=null,pt=null,q=!1}}}function s(){let w=!1,q=null,et=null,it=null,pt=null,xt=null,Ot=null,nt=null,Wt=null;return{setTest:function(Ct){w||(Ct?_t(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Ct){q!==Ct&&!w&&(i.stencilMask(Ct),q=Ct)},setFunc:function(Ct,vt,Xt){(et!==Ct||it!==vt||pt!==Xt)&&(i.stencilFunc(Ct,vt,Xt),et=Ct,it=vt,pt=Xt)},setOp:function(Ct,vt,Xt){(xt!==Ct||Ot!==vt||nt!==Xt)&&(i.stencilOp(Ct,vt,Xt),xt=Ct,Ot=vt,nt=Xt)},setLocked:function(Ct){w=Ct},setClear:function(Ct){Wt!==Ct&&(i.clearStencil(Ct),Wt=Ct)},reset:function(){w=!1,q=null,et=null,it=null,pt=null,xt=null,Ot=null,nt=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,m=!1,g=null,A=null,E=null,b=null,R=null,T=null,p=null,M=new jt(0,0,0),F=0,C=!1,N=null,H=null,I=null,D=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let K=null,rt={},Mt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Y=new he().fromArray(Mt),gt=new he().fromArray(Vt);function Tt(w,q,et,it){let pt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(w,xt),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<et;Ot++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(q+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return xt}let Lt={};Lt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(zi),ft(!1),Ht(sl),_t(i.CULL_FACE),st(gi);function _t(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Dt(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ue(w,q){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[w]===q?!1:(i.bindFramebuffer(w,q),u[w]=q,!0)}function Nt(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Yt(w,q){let et=_,it=!1;if(w){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let pt=w.textures;if(et.length!==pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ot=pt.length;xt<Ot;xt++)et[xt]=i.COLOR_ATTACHMENT0+xt;et.length=pt.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function ne(w){return y!==w?(i.useProgram(w),y=w,!0):!1}let Q={[_i]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Jc]:i.FUNC_REVERSE_SUBTRACT};Q[$c]=i.MIN,Q[Kc]=i.MAX;let lt={[jc]:i.ZERO,[Qc]:i.ONE,[th]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(w,q,et,it,pt,xt,Ot,nt,Wt,Ct){if(w===gi){m===!0&&(Dt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),w!==Yc){if(w!==g||Ct!==C){if((A!==_i||R!==_i)&&(i.blendEquation(i.FUNC_ADD),A=_i,R=_i),Ct)switch(w){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",w);break}else switch(w){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",w);break}E=null,b=null,T=null,p=null,M.set(0,0,0),F=0,g=w,C=Ct}return}pt=pt||q,xt=xt||et,Ot=Ot||it,(q!==A||pt!==R)&&(i.blendEquationSeparate(Q[q],Q[pt]),A=q,R=pt),(et!==E||it!==b||xt!==T||Ot!==p)&&(i.blendFuncSeparate(lt[et],lt[it],lt[xt],lt[Ot]),E=et,b=it,T=xt,p=Ot),(nt.equals(M)===!1||Wt!==F)&&(i.blendColor(nt.r,nt.g,nt.b,Wt),M.copy(nt),F=Wt),g=w,C=!1}function bt(w,q){w.side===Tn?Dt(i.CULL_FACE):_t(i.CULL_FACE);let et=w.side===Ge;q&&(et=!et),ft(et),w.blending===ts&&w.transparent===!1?st(gi):st(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let it=w.stencilWrite;o.setTest(it),it&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Zt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function Ht(w){w!==Wc?(_t(i.CULL_FACE),w!==H&&(w===sl?i.cullFace(i.BACK):w===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),H=w}function It(w){w!==I&&(G&&i.lineWidth(w),I=w)}function Zt(w,q,et){w?(_t(i.POLYGON_OFFSET_FILL),(D!==q||z!==et)&&(D=q,z=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Dt(i.POLYGON_OFFSET_FILL)}function Qt(w){w?_t(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function se(w){w===void 0&&(w=i.TEXTURE0+X-1),K!==w&&(i.activeTexture(w),K=w)}function L(w,q,et){et===void 0&&(K===null?et=i.TEXTURE0+X-1:et=K);let it=rt[et];it===void 0&&(it={type:void 0,texture:void 0},rt[et]=it),(it.type!==w||it.texture!==q)&&(K!==et&&(i.activeTexture(et),K=et),i.bindTexture(w,q||Lt[w]),it.type=w,it.texture=q)}function Me(){let w=rt[K];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function at(){try{i.texSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function ve(){try{i.texSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function S(){try{i.texStorage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function O(){try{i.texImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function tt(){try{i.texImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function $(w){return d[w]!==void 0?d[w]:i.getParameter(w)}function ot(w,q){d[w]!==q&&(i.pixelStorei(w,q),d[w]=q)}function ht(w){Y.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Y.copy(w))}function Z(w){gt.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),gt.copy(w))}function J(w,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(w);it===void 0&&(it=i.getUniformBlockIndex(q,w.name),i.uniformBlockBinding(q,it,it),et.set(w,it))}function ct(w,q,et){let pt=c.get(q).get(w);l[pt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,et),l[pt]=et)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,rt={},u={},l={},f=new WeakMap,_=[],y=null,m=!1,g=null,A=null,E=null,b=null,R=null,T=null,p=null,M=new jt(0,0,0),F=0,C=!1,N=null,H=null,I=null,D=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Dt,bindFramebuffer:ue,getBoundFramebuffer:Nt,drawBuffers:Yt,useProgram:ne,setBlending:st,setMaterial:bt,setFlipSided:ft,setCullFace:Ht,setLineWidth:It,setPolygonOffset:Zt,setScissorTest:Qt,activeTexture:se,bindTexture:L,unbindTexture:Me,compressedTexImage2D:Jt,compressedTexImage3D:oe,texImage2D:O,texImage3D:tt,pixelStorei:ot,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:S,texStorage3D:x,texSubImage2D:at,texSubImage3D:ve,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:ht,viewport:Z,reset:At}}function O0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(S=>_.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return m?new OffscreenCanvas(S,x):ki("canvas")}function A(S,x,O){let tt=1,$=Gt(S);if(($.width>O||$.height>O)&&(tt=O/Math.max($.width,$.height)),tt<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ot=Math.floor(tt*$.width),ht=Math.floor(tt*$.height);u===void 0&&(u=g(ot,ht));let Z=x?g(ot,ht):u;return Z.width=ot,Z.height=ht,Z.getContext("2d").drawImage(S,0,0,ot,ht),Bt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+ht+")."),Z}else return"data"in S&&Bt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),S;return S}function E(S){return S.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function b(S){i.generateMipmap(S)}function R(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,x,O,tt,$,ot=!1){if(S!==null){if(i[S]!==void 0)return i[S];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ht;tt&&(ht=t.get("EXT_texture_norm16"),ht||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),O===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),O===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),O===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let J=ot?xs:ee.getTransfer($);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=J===ae?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),O===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(S,x){let O;return S?x===null||x===hn||x===vi?O=i.DEPTH24_STENCIL8:x===Qe?O=i.DEPTH32F_STENCIL8:x===es&&(O=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hn||x===vi?O=i.DEPTH_COMPONENT24:x===Qe?O=i.DEPTH_COMPONENT32F:x===es&&(O=i.DEPTH_COMPONENT16),O}function M(S,x){return E(S)===!0||S.isFramebufferTexture&&S.minFilter!==_e&&S.minFilter!==ze?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function F(S){let x=new WeakRef(S);n.get(S).__ref=x,_.add(x),y.register(S,x,x)}function C(S){let x=n.get(S).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(S){I(S.target)}function H(S){D(S.target)}function I(S){S.removeEventListener("dispose",N),C(S),X(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function D(S){S.removeEventListener("dispose",H),C(S),j(S)}function z(){for(let S of _){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):I(x))}_.clear(),d.clear()}function X(S){let x=n.get(S);if(x.__webglInit===void 0)return;let O=S.source,tt=f.get(O);if(tt){let $=tt[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(S),Object.keys(tt).length===0&&f.delete(O)}n.remove(S)}function G(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let O=S.source,tt=f.get(O);delete tt[x.__cacheKey],a.memory.textures--}function j(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=S.depthTexture;if(O&&O.renderTarget===S&&I(O),S.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ot=0;ot<x.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=S.textures;for(let $=0,ot=tt.length;$<ot;$++){let ht=n.get(tt[$]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(tt[$])}n.remove(S)}let W=0;function K(){W=0}function rt(){return W}function Mt(S){W=S}function Vt(){let S=W;return S>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,S}function Y(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function gt(S,x){let O=n.get(S);if(S.isVideoTexture&&ve(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&O.__version!==S.version){let tt=S.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(O,S,x);return}}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function Tt(S,x){let O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){st(O,S,x);return}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Lt(S,x){let O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){st(O,S,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function _t(S,x){let O=n.get(S);if(S.version>0&&O.__version!==S.version){bt(O,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Dt={[Hr]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},ue={[_e]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[vl]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Nt={[_h]:i.NEVER,[Cl]:i.ALWAYS,[xh]:i.LESS,[wl]:i.LEQUAL,[vh]:i.EQUAL,[Rl]:i.GEQUAL,[yh]:i.GREATER,[Mh]:i.NOTEQUAL};function Yt(S,x){let O=x.magFilter,tt=x.minFilter;if(x.type===Qe&&x.format!==yn&&x.format!==En&&t.has("OES_texture_float_linear")===!1&&((O!==_e||tt!==_e&&tt!==ya)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=_e,tt=tt!==_e&&tt!==ze&&x.mipmaps.length>0?ya:_e),i.texParameteri(S,i.TEXTURE_WRAP_S,Dt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Dt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Dt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ue[O]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ue[tt]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_e||x.minFilter!==vl&&x.minFilter!==xi||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(S,x){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",N),F(x));let tt=x.source,$=f.get(tt);$===void 0&&($={},f.set(tt,$));let ot=Y(x);if(ot!==S.__cacheKey){$[ot]===void 0&&($[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[ot].usedTimes++;let ht=$[S.__cacheKey];ht!==void 0&&($[S.__cacheKey].usedTimes--,ht.usedTimes===0&&G(x)),S.__cacheKey=ot,S.__webglTexture=$[ot].texture}return O}function Q(S,x,O){return Math.floor(Math.floor(S/O)/x)}function lt(S,x,O,tt){let ot=S.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,tt,x.data);else{ot.sort((At,w)=>At.start-w.start);let ht=0;for(let At=1;At<ot.length;At++){let w=ot[ht],q=ot[At],et=w.start+w.count,it=Q(q.start,x.width,4),pt=Q(w.start,x.width,4);q.start<=et+1&&it===pt&&Q(q.start+q.count-1,x.width,4)===it?w.count=Math.max(w.count,q.start+q.count-w.start):(++ht,ot[ht]=q)}ot.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let At=0,w=ot.length;At<w;At++){let q=ot[At],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),pt=et%x.width,xt=Math.floor(et/x.width),Ot=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,pt,xt,Ot,nt,O,tt,x.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function st(S,x,O){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let $=ne(S,x),ot=x.source;e.bindTexture(tt,S.__webglTexture,i.TEXTURE0+O);let ht=n.get(ot);if(ot.version!==ht.__version||$===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),Wt=x.colorSpace===kn?null:ee.getPrimaries(x.colorSpace),Ct=x.colorSpace===kn||nt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=A(x.image,!1,s.maxTextureSize);J=Ut(x,J);let ct=r.convert(x.format,x.colorSpace),At=r.convert(x.type),w=T(x.internalFormat,ct,At,x.normalized,x.colorSpace,x.isVideoTexture);Yt(tt,x);let q,et=x.mipmaps,it=x.isVideoTexture!==!0,pt=ht.__version===void 0||$===!0,xt=ot.dataReady,Ot=M(x,J);if(x.isDepthTexture)w=p(x.format===En,x.type),pt&&(it?e.texStorage2D(i.TEXTURE_2D,1,w,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,w,J.width,J.height,0,ct,At,null));else if(x.isDataTexture)if(et.length>0){it&&pt&&e.texStorage2D(i.TEXTURE_2D,Ot,w,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)q=et[nt],it?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,At,q.data):e.texImage2D(i.TEXTURE_2D,nt,w,q.width,q.height,0,ct,At,q.data);x.generateMipmaps=!1}else it?(pt&&e.texStorage2D(i.TEXTURE_2D,Ot,w,J.width,J.height),xt&&lt(x,J,ct,At)):e.texImage2D(i.TEXTURE_2D,0,w,J.width,J.height,0,ct,At,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){it&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,w,et[0].width,et[0].height,J.depth);for(let nt=0,Wt=et.length;nt<Wt;nt++)if(q=et[nt],x.format!==dn)if(ct!==null)if(it){if(xt)if(x.layerUpdates.size>0){let Ct=Ol(q.width,q.height,x.format,x.type);for(let vt of x.layerUpdates){let Xt=q.data.subarray(vt*Ct/q.data.BYTES_PER_ELEMENT,(vt+1)*Ct/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,vt,q.width,q.height,1,ct,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,ct,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,w,q.width,q.height,J.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,ct,At,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,w,q.width,q.height,J.depth,0,ct,At,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{it&&pt&&e.texStorage2D(i.TEXTURE_2D,Ot,w,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)q=et[nt],x.format!==dn?ct!==null?it?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,w,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,At,q.data):e.texImage2D(i.TEXTURE_2D,nt,w,q.width,q.height,0,ct,At,q.data)}else if(x.isDataArrayTexture)if(it){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,w,J.width,J.height,J.depth),xt)if(x.layerUpdates.size>0){let nt=Ol(J.width,J.height,x.format,x.type);for(let Wt of x.layerUpdates){let Ct=J.data.subarray(Wt*nt/J.data.BYTES_PER_ELEMENT,(Wt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,ct,At,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,At,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,J.width,J.height,J.depth,0,ct,At,J.data);else if(x.isData3DTexture)it?(pt&&e.texStorage3D(i.TEXTURE_3D,Ot,w,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,At,J.data)):e.texImage3D(i.TEXTURE_3D,0,w,J.width,J.height,J.depth,0,ct,At,J.data);else if(x.isFramebufferTexture){if(pt)if(it)e.texStorage2D(i.TEXTURE_2D,Ot,w,J.width,J.height);else{let nt=J.width,Wt=J.height;for(let Ct=0;Ct<Ot;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,w,nt,Wt,0,ct,At,null),nt>>=1,Wt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),d.add(x),nt.onpaint=Xt=>{let Se=Xt.changedElements;for(let en of d)Se.includes(en.image)&&(en.needsUpdate=!0)},nt.requestPaint();return}let Wt;try{Wt=nt.getElementImageDefaultSize(J)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Ct=Math.ceil(Wt.width),vt=Math.ceil(Wt.height);if(Ct===0||vt===0)return;(pt||S.__width!==Ct||S.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Ct,S.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ct,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&pt){let nt=Gt(et[0]);e.texStorage2D(i.TEXTURE_2D,Ot,w,nt.width,nt.height)}for(let nt=0,Wt=et.length;nt<Wt;nt++)q=et[nt],it?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,At,q):e.texImage2D(i.TEXTURE_2D,nt,w,ct,At,q);x.generateMipmaps=!1}else if(it){if(pt){let nt=Gt(J);e.texStorage2D(i.TEXTURE_2D,Ot,w,nt.width,nt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,At,J)}else e.texImage2D(i.TEXTURE_2D,0,w,ct,At,J);E(x)&&x.mipmapsAutoUpdate===!0&&b(tt),ht.__version=ot.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function bt(S,x,O){if(x.image.length!==6)return;let tt=ne(S,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+O);let ot=n.get($);if($.version!==ot.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let ht=ee.getPrimaries(ee.workingColorSpace),Z=x.colorSpace===kn?null:ee.getPrimaries(x.colorSpace),J=x.colorSpace===kn||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=x.isCompressedTexture||x.image[0].isCompressedTexture,At=x.image[0]&&x.image[0].isDataTexture,w=[];for(let vt=0;vt<6;vt++)!ct&&!At?w[vt]=A(x.image[vt],!0,s.maxCubemapSize):w[vt]=At?x.image[vt].image:x.image[vt],w[vt]=Ut(x,w[vt]);let q=w[0],et=r.convert(x.format,x.colorSpace),it=r.convert(x.type),pt=T(x.internalFormat,et,it,x.normalized,x.colorSpace),xt=x.isVideoTexture!==!0,Ot=ot.__version===void 0||tt===!0,nt=$.dataReady,Wt=M(x,q);Yt(i.TEXTURE_CUBE_MAP,x);let Ct;if(x.isDepthTexture){if(pt=p(x.format===En,x.type),Ot)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,q.width,q.height,0,et,it,null)}else if(ct){xt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,pt,q.width,q.height);for(let vt=0;vt<6;vt++){Ct=w[vt].mipmaps;for(let Xt=0;Xt<Ct.length;Xt++){let Se=Ct[Xt];x.format!==dn?et!==null?xt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,Se.width,Se.height,et,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,pt,Se.width,Se.height,0,Se.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,Se.width,Se.height,et,it,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,pt,Se.width,Se.height,0,et,it,Se.data)}}}else{if(Ct=x.mipmaps,xt&&Ot){Ct.length>0&&Wt++;let vt=Gt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,w[vt].width,w[vt].height,et,it,w[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,w[vt].width,w[vt].height,0,et,it,w[vt].data);for(let Xt=0;Xt<Ct.length;Xt++){let en=Ct[Xt].image[vt].image;xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,en.width,en.height,et,it,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,pt,en.width,en.height,0,et,it,en.data)}}else{xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,it,w[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,et,it,w[vt]);for(let Xt=0;Xt<Ct.length;Xt++){let Se=Ct[Xt];xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,et,it,Se.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,pt,et,it,Se.image[vt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=$.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ft(S,x,O,tt,$,ot){let ht=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=T(O.internalFormat,ht,Z,O.normalized,O.colorSpace),ct=n.get(x),At=n.get(O);if(At.__renderTarget=x,!ct.__hasExternalTextures){let w=Math.max(1,x.width>>ot),q=Math.max(1,x.height>>ot);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ot,J,w,q,x.depth,0,ht,Z,null):e.texImage2D($,ot,J,w,q,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,$,At.__webglTexture,0,oe(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,$,At.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(S,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let tt=x.depthTexture,$=tt&&tt.isDepthTexture?tt.type:null,ot=p(x.stencilBuffer,$),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),ot,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,S)}else{let tt=x.textures;for(let $=0;$<tt.length;$++){let ot=tt[$],ht=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=T(ot.internalFormat,ht,Z,ot.normalized,ot.colorSpace);at(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),J,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(S,x,O){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ot=tt?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),tt?_t(x.depthTexture,0):gt(x.depthTexture,0);let ht=$.__webglTexture,Z=oe(x),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=x.depthTexture.format===En?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===yn)at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ht,0);else if(x.depthTexture.format===En)at(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(S){let x=n.get(S),O=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let tt=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",$)};tt.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=tt}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)It(x.__webglFramebuffer[tt],S,tt);else S.texture.mipmaps.length>0?It(x.__webglFramebuffer[0],S,0):It(x.__webglFramebuffer,S,0);else if(O){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ht(x.__webglDepthbuffer[tt],S,!1);else{let $=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ht(x.__webglDepthbuffer,S,!1);else{let $=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(S,x,O){let tt=n.get(S);x!==void 0&&ft(tt.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Zt(S)}function se(S){let x=S.texture,O=n.get(S),tt=n.get(x);S.addEventListener("dispose",H),F(S);let $=S.textures,ot=S.isWebGLCubeRenderTarget===!0,ht=$.length>1;if(ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,J=$.length;Z<J;Z++){let ct=n.get($[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&at(S)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let J=$[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),At=r.convert(J.type),w=T(J.internalFormat,ct,At,J.normalized,J.colorSpace,S.isXRRenderTarget===!0),q=oe(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,w,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(O.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ft(O.__webglFramebuffer[Z][J],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ft(O.__webglFramebuffer[Z],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=$.length;Z<J;Z++){let ct=$[Z],At=n.get(ct),w=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(w=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,At.__webglTexture),Yt(w,ct),ft(O.__webglFramebuffer,S,ct,i.COLOR_ATTACHMENT0+Z,w,0),E(ct)&&b(w)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Z=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),Yt(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ft(O.__webglFramebuffer[J],S,x,i.COLOR_ATTACHMENT0,Z,J);else ft(O.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,Z,0);E(x)?b(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Zt(S)}function L(S){let x=S.textures;for(let O=0,tt=x.length;O<tt;O++){let $=x[O];if(E($)&&$.mipmapsAutoUpdate===!0){let ot=R(S),ht=n.get($).__webglTexture;e.bindTexture(ot,ht),b(ot),e.unbindTexture()}}}let Me=[];function Jt(S){if(S.samples>0){if(at(S)===!1){let x=S.textures,O=S.width,tt=S.height,$=i.COLOR_BUFFER_BIT,ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(S),Z=x.length>1;if(Z)for(let ct=0;ct<x.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(S.resolveDepthBuffer&&(S.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let At=n.get(x[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,$,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+ct),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Me.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<x.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let At=n.get(x[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function oe(S){return Math.min(s.maxSamples,S.samples)}function at(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ve(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Ut(S,x){let O=S.colorSpace,tt=S.format,$=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==_s&&O!==kn&&(ee.getTransfer(O)===ae?(tt!==dn||$!==Ve)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),x}function Gt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=K,this.getTextureUnits=rt,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=Qt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=at,this.dispose=z}function B0(i,t){function e(n,s=kn){let r,a=ee.getTransfer(s);if(n===Ve)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===dn)return i.RGBA;if(n===yn)return i.DEPTH_COMPONENT;if(n===En)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===qs||n===Ys||n===Zs||n===Js)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ra||n===Ca||n===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da||n===Na||n===Ua||n===$s||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$s)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===ja||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===to||n===eo||n===Ks||n===no)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===to)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:z0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",m=new Yl,g={},A=e.getContextAttributes(),E=null,b=null,R=[],T=[],p=new mt,M=null,F=null,C=new Be;C.viewport=new he;let N=new Be;N.viewport=new he;let H=[C,N],I=new va,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=R[Y];return gt===void 0&&(gt=new Wi,R[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=R[Y];return gt===void 0&&(gt=new Wi,R[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=R[Y];return gt===void 0&&(gt=new Wi,R[Y]=gt),gt.getHandSpace()};function X(Y){let gt=T.indexOf(Y.inputSource);if(gt===-1)return;let Tt=R[gt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<R.length;Y++){let gt=T[Y];gt!==null&&(T[Y]=null,R[Y].disconnect(gt))}D=null,z=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,b=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),F!==null){let Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),A.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,_t=null;A.depth&&(_t=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=A.stencil?En:yn,Lt=A.stencil?vi:hn);let Dt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new qe(u.textureWidth,u.textureHeight,{format:dn,type:Ve,depthTexture:new On(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new qe(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Ve,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let gt=0;gt<Y.removed.length;gt++){let Tt=Y.removed[gt],Lt=T.indexOf(Tt);Lt>=0&&(T[Lt]=null,R[Lt].disconnect(Tt))}for(let gt=0;gt<Y.added.length;gt++){let Tt=Y.added[gt],Lt=T.indexOf(Tt);if(Lt===-1){for(let Dt=0;Dt<R.length;Dt++)if(Dt>=T.length){T.push(Tt),Lt=Dt;break}else if(T[Dt]===null){T[Dt]=Tt,Lt=Dt;break}if(Lt===-1)break}let _t=R[Lt];_t&&_t.connect(Tt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,Tt=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),I.near=N.near=C.near=gt,I.far=N.far=C.far=Tt,(D!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,z=I.far),I.layers.mask=Y.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Lt=Y.parent,_t=I.cameras;W(I,Lt);for(let Dt=0;Dt<_t.length;Dt++)W(_t[Dt],Lt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,I,Lt)};function K(Y,gt,Tt){Tt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let rt=null;function Mt(Y,gt){if(h=gt.getViewerPose(c||a),_=gt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Lt=!1;Tt.length!==I.cameras.length&&(I.cameras.length=0,Lt=!0);for(let Nt=0;Nt<Tt.length;Nt++){let Yt=Tt[Nt],ne=null;if(f!==null)ne=f.getViewport(Yt);else{let lt=d.getViewSubImage(u,Yt);ne=lt.viewport,Nt===0&&(t.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(b))}let Q=H[Nt];Q===void 0&&(Q=new Be,Q.layers.enable(Nt),Q.viewport=new he,H[Nt]=Q),Q.matrix.fromArray(Yt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Yt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ne.x,ne.y,ne.width,ne.height),Nt===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Lt===!0&&I.cameras.push(Q)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Nt=d.getDepthInformation(Tt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Tt.length;Nt++){let Yt=Tt[Nt].camera;if(Yt){let ne=g[Yt];ne||(ne=new ws,g[Yt]=ne);let Q=d.getCameraImage(Yt);ne.sourceTexture=Q}}}}for(let Tt=0;Tt<R.length;Tt++){let Lt=T[Tt],_t=R[Tt];Lt!==null&&_t!==void 0&&_t.update(Lt,gt,c||a)}rt&&rt(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let Vt=new nu;Vt.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},k0=new pe,du=new kt;du.set(-1,0,0,0,1,0,0,0,1);function V0(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nl(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,A,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),E=A.envMap,b=A.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(du),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,A,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,A){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H0(i,t,e,n){let s={},r={};function a(A,E){let b=E.program;n.uniformBlockBinding(A,b,s[A.id])}function o(A,E){let b=s[A.id];b===void 0&&(_(A),b=l(A),s[A.id]=b,A.addEventListener("dispose",m));let R=E.program;n.updateUBOMapping(A,R);let T=t.render.frame;r[A.id]!==T&&(c(A),r[A.id]=T)}function l(A){let E=i.createBuffer(),b=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(A){let E=s[A.id],b=A.uniforms,R=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,p=b.length;T<p;T++){let M=b[T];if(Array.isArray(M))for(let F=0,C=M.length;F<C;F++)h(M[F],T,F,R);else h(M,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,E,b,R){if(u(A,E,b,R)===!0){let T=A.__offset,p=A.value;if(Array.isArray(p)){let M=0;for(let F=0;F<p.length;F++){let C=p[F],N=y(C,!0);d(C,A.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function d(A,E,b){typeof A=="number"||typeof A=="boolean"?E[b]=A:A.isMatrix3?(E[b]=A.elements[0],E[b+1]=A.elements[1],E[b+2]=A.elements[2],E[b+3]=0,E[b+4]=A.elements[3],E[b+5]=A.elements[4],E[b+6]=A.elements[5],E[b+7]=0,E[b+8]=A.elements[6],E[b+9]=A.elements[7],E[b+10]=A.elements[8],E[b+11]=0):ArrayBuffer.isView(A)?E.set(A.subarray(0,E.length-b),b):A.toArray(E,b)}function u(A,E,b,R){let T=A.value,p=E+"_"+b;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let M=R[p],F=!1;for(let C=0;C<T.length;C++)f(T[C],M,C)===!0&&(F=!0);return F}return f(T,R,p)}function f(A,E,b){if(E[b]===void 0)return typeof A=="number"||typeof A=="boolean"?E[b]=A:ArrayBuffer.isView(A)?E[b]=A.slice():E[b]=A.clone(),!0;{let R=E[b];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[b]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(R.equals(A)===!1)return R.copy(A),!0}}return!1}function _(A){let E=A.uniforms,b=0,R=16;for(let p=0,M=E.length;p<M;p++){let F=Array.isArray(E[p])?E[p]:[E[p]];for(let C=0,N=F.length;C<N;C++){let H=F[C],I=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(E[p])||Array.isArray(H.value),z=b;for(let G=0,j=I.length;G<j;G++){let W=I[G],K=y(W,D),rt=b%R,Mt=rt%K.boundary,Vt=rt+Mt;b+=Mt,Vt!==0&&R-Vt<K.storage&&(b+=R-Vt),G===0&&(z=b),b+=K.storage}let X=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new X((b-z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=z}}let T=b%R;return T>0&&(b+=R-T),A.__size=b,A.__cache={},this}function y(A,E){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=16,b.storage=48):A.isMatrix4?(b.boundary=16,b.storage=64):A.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(b.boundary=16,b.storage=A.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",A),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(A){let E=A.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:g}}var W0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function X0(){return wn===null&&(wn=new Kr(W0,16,16,ii,un),wn.name="DFG_LUT",wn.minFilter=ze,wn.magFilter=ze,wn.wrapS=_n,wn.wrapT=_n,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var ho=class{constructor(t={}){let{canvas:e=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ve}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,m=new Set([Ea,Aa,Ta]),g=new Set([Ve,hn,es,vi,Sa,ba]),A=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,H=null,I=null,D=null,z=null;this._outputColorSpace=Re;let X=0,G=0,j=null,W=-1,K=null,rt=new he,Mt=new he,Vt=null,Y=new jt(0),gt=0,Tt=e.width,Lt=e.height,_t=1,Dt=null,ue=null,Nt=new he(0,0,Tt,Lt),Yt=new he(0,0,Tt,Lt),ne=!1,Q=new Kn,lt=new jr,st=!1,bt=!1,ft=new pe,Ht=new U,It=new he,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function se(){return j===null?_t:1}let L=n;function Me(v,P){return e.getContext(v,P)}let Jt,oe,at,ve,Ut,Gt,S,x,O,tt,$,ot,ht,Z,J,ct,At,w,q,et,it,pt,xt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){let P="webgl2";if(L=Me(P,v),L===null)throw Me(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(v){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+v.message),v}function Ot(){Jt=new ng(L),Jt.init(),it=new B0(L,Jt),oe=new Xm(L,Jt,t,it),at=new F0(L,Jt),oe.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),I=L.createFramebuffer(),D=L.createFramebuffer(),z=L.createFramebuffer(),ve=new rg(L),Ut=new S0,Gt=new O0(L,Jt,at,Ut,oe,it,ve),S=new eg(C),x=new sf(L),pt=new Hm(L,x),O=new ig(L,x,ve,pt),tt=new og(L,O,x,pt,ve),w=new ag(L,oe,Gt),J=new qm(Ut),$=new M0(C,S,Jt,oe,pt,J),ot=new V0(C,Ut),ht=new T0,Z=new I0(Jt),At=new Vm(C,S,at,tt,_,l),ct=new U0(C,tt,oe),xt=new H0(L,ve,oe,at),q=new Wm(L,Jt,ve),et=new sg(L,Jt,ve),ve.programs=$.programs,C.capabilities=oe,C.extensions=Jt,C.properties=Ut,C.renderLists=ht,C.shadowMap=ct,C.state=at,C.info=ve}y!==Ve&&(F=new cg(y,e.width,e.height,o,s,r));let nt=new Zl(C,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(v){v===void 0||v===_t||(_t=v,this.setSize(Tt,Lt,!1))},this.getSize=function(v){return v.set(Tt,Lt)},this.setSize=function(v,P,V=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=v,Lt=P,e.width=Math.floor(v*_t),e.height=Math.floor(P*_t),V===!0&&(e.style.width=v+"px",e.style.height=P+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Tt*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(v,P,V){Tt=v,Lt=P,_t=V,e.width=Math.floor(v*V),e.height=Math.floor(P*V),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Ve){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(rt)},this.getViewport=function(v){return v.copy(Nt)},this.setViewport=function(v,P,V,B){v.isVector4?Nt.set(v.x,v.y,v.z,v.w):Nt.set(v,P,V,B),at.viewport(rt.copy(Nt).multiplyScalar(se()).round())},this.getScissor=function(v){return v.copy(Yt)},this.setScissor=function(v,P,V,B){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,P,V,B),at.scissor(Mt.copy(Yt).multiplyScalar(se()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){at.setScissorTest(ne=v)},this.setOpaqueSort=function(v){Dt=v},this.setTransparentSort=function(v){ue=v},this.getClearColor=function(v){return v.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let B=0;if(v){let k=!1;if(j!==null){let ut=j.texture.format;k=m.has(ut)}if(k){let ut=j.texture.type,Et=g.has(ut),dt=At.getClearColor(),St=At.getClearAlpha(),Pt=dt.r,zt=dt.g,te=dt.b;Et?(A[0]=Pt,A[1]=zt,A[2]=te,A[3]=St,L.clearBufferuiv(L.COLOR,0,A)):(E[0]=Pt,E[1]=zt,E[2]=te,E[3]=St,L.clearBufferiv(L.COLOR,0,E))}else B|=L.COLOR_BUFFER_BIT}P&&(B|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F!==null&&F.dispose(),At.dispose(),ht.dispose(),Z.dispose(),Gt.dispose(),Ut.dispose(),S.dispose(),tt.dispose(),O.dispose(),pt.dispose(),xt.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ec),nt.removeEventListener("sessionend",nc),si.stop()};function Wt(v){v.preventDefault(),Pl("WebGLRenderer: Context Lost."),N=!0}function Ct(){Pl("WebGLRenderer: Context Restored."),N=!1;let v=ve.autoReset,P=ct.enabled,V=ct.autoUpdate,B=ct.needsUpdate,k=ct.type;Ot(),ve.autoReset=v,ct.enabled=P,ct.autoUpdate=V,ct.needsUpdate=B,ct.type=k}function vt(v){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Xt(v){let P=v.target;P.removeEventListener("dispose",Xt),Se(P)}function Se(v){en(v),Ut.remove(v)}function en(v){let P=Ut.get(v).programs;P!==void 0&&(P.forEach(function(V){$.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,B,k,ut){P===null&&(P=Zt);let Et=k.isMesh&&k.matrixWorld.determinantAffine()<0,dt=Vu(v,P,V,B,k);at.setMaterial(B,Et);let St=V.index,Pt=1;if(B.wireframe===!0){if(St=O.getWireframeAttribute(V),St===void 0)return;Pt=2}let zt=V.drawRange,te=V.attributes.position,Rt=zt.start*Pt,$t=(zt.start+zt.count)*Pt;ut!==null&&(Rt=Math.max(Rt,ut.start*Pt),$t=Math.min($t,(ut.start+ut.count)*Pt)),St!==null?(Rt=Math.max(Rt,0),$t=Math.min($t,St.count)):te!=null&&(Rt=Math.max(Rt,0),$t=Math.min($t,te.count));let ye=$t-Rt;if(ye<0||ye===1/0)return;pt.setup(k,B,dt,V,St);let ce,le=q;if(St!==null&&(ce=x.get(St),le=et,le.setIndex(ce)),k.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*se()),le.setMode(L.LINES)):le.setMode(L.TRIANGLES);else if(k.isLine){let Pe=B.linewidth;Pe===void 0&&(Pe=1),at.setLineWidth(Pe*se()),k.isLineSegments?le.setMode(L.LINES):k.isLineLoop?le.setMode(L.LINE_LOOP):le.setMode(L.LINE_STRIP)}else k.isPoints?le.setMode(L.POINTS):k.isSprite&&le.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))le.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Pe=k._multiDrawStarts,wt=k._multiDrawCounts,Oe=k._multiDrawCount,re=St?x.get(St).bytesPerElement:1,ri=Ut.get(B).currentProgram.getUniforms();for(let Le=0;Le<Oe;Le++)ri.setValue(L,"_gl_DrawID",Le),le.render(Pe[Le]/re,wt[Le])}else if(k.isInstancedMesh)le.renderInstances(Rt,ye,k.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,Pe);le.renderInstances(Rt,ye,wt)}else le.render(Rt,ye)};function tc(v,P,V,B){H!==null&&v.isNodeMaterial&&H.setObject(B,v),st===!0&&J.setState(v,V,!1),v.transparent===!0&&v.side===Tn&&v.forceSinglePass===!1?(v.side=Ge,v.needsUpdate=!0,ls(v,P,B),v.side=ei,v.needsUpdate=!0,ls(v,P,B),v.side=Tn):ls(v,P,B)}this.compile=function(v,P,V=null){V===null&&(V=v),H!==null&&H.renderStart(v,P,V),T=Z.get(V),T.init(P),M.push(T),V.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),v!==V&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),bt=this.localClippingEnabled,st=J.init(this.clippingPlanes,bt),st===!0&&J.setGlobalState(this.clippingPlanes,P),H!==null&&ct.render(T.state.shadowsArray,V,P);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let Et=0;Et<ut.length;Et++){let dt=ut[Et];tc(dt,V,P,k),B.add(dt)}else tc(ut,V,P,k),B.add(ut)}),T=M.pop(),H!==null&&H.renderEnd(),B},this.compileAsync=function(v,P,V=null){let B=this.compile(v,P,V);return new Promise(k=>{function ut(){if(B.forEach(function(Et){let St=Ut.get(Et).currentProgram;(St===void 0||St.isReady())&&B.delete(Et)}),B.size===0){k(v);return}setTimeout(ut,10)}Jt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let xo=null;function Gu(v){xo&&xo(v)}function ec(){si.stop()}function nc(){si.start()}let si=new nu;si.setAnimationLoop(Gu),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(v){xo=v,nt.setAnimationLoop(v),v===null?si.stop():si.start()},nt.addEventListener("sessionstart",ec),nt.addEventListener("sessionend",nc),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(v,P);let V=nt.enabled===!0&&nt.isPresenting===!0,B=F!==null&&(j===null||V)&&F.begin(C,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,j),T=Z.get(v,M.length),T.init(P),T.state.textureUnits=Gt.getTextureUnits(),M.push(T),ft.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?lt.setFromArrayCamera(P):Q.setFromProjectionMatrix(ft,Ke,P.reversedDepth),bt=this.localClippingEnabled,st=J.init(this.clippingPlanes,bt),R=ht.get(v,p.length),R.init(),p.push(R),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&vo(Et,P,-1/0,C.sortObjects)}vo(v,P,0,C.sortObjects),R.finish(),H!==null&&H.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Dt,ue),Qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Qt&&At.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),st===!0&&J.beginShadows();let k=T.state.shadowsArray;if(ct.render(k,v,P),st===!0&&J.endShadows(),(B&&F.hasRenderPass())===!1){let Et=R.opaque,dt=R.transmissive;if(T.setupLights(),P.isArrayCamera){let St=P.cameras;if(dt.length>0)for(let Pt=0,zt=St.length;Pt<zt;Pt++){let te=St[Pt];sc(Et,dt,v,te)}Qt&&At.render(v);for(let Pt=0,zt=St.length;Pt<zt;Pt++){let te=St[Pt];ic(R,v,te,te.viewport)}}else dt.length>0&&sc(Et,dt,v,P),Qt&&At.render(v),ic(R,v,P)}j!==null&&G===0&&(Gt.updateMultisampleRenderTarget(j),Gt.updateRenderTargetMipmap(j)),B&&F.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),pt.resetDefaultState(),W=-1,K=null,M.pop(),M.length>0?(T=M[M.length-1],Gt.setTextureUnits(T.state.textureUnits),st===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,H!==null&&H.renderEnd()};function vo(v,P,V,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Et=P.isArrayCamera?lt:Q;if(!v.frustumCulled||v.intersectsFrustum(Et)){B&&It.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ft);let dt=tt.update(v),St=v.material;St.visible&&R.push(v,dt,St,V,It.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Et=P.isArrayCamera?lt:Q;if(!v.frustumCulled||v.intersectsFrustum(Et)){let dt=tt.update(v),St=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),It.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(v.matrixWorld).applyMatrix4(ft)),Array.isArray(St)){let Pt=dt.groups;for(let zt=0,te=Pt.length;zt<te;zt++){let Rt=Pt[zt],$t=St[Rt.materialIndex];$t&&$t.visible&&R.push(v,dt,$t,V,It.z,Rt,P)}}else St.visible&&R.push(v,dt,St,V,It.z,null,P)}}}let ut=v.children;for(let Et=0,dt=ut.length;Et<dt;Et++)vo(ut[Et],P,V,B)}function ic(v,P,V,B){let{opaque:k,transmissive:ut,transparent:Et}=v;T.setupLightsView(V),st===!0&&J.setGlobalState(C.clippingPlanes,V),B&&at.viewport(rt.copy(B)),k.length>0&&sr(k,P,V),ut.length>0&&sr(ut,P,V),Et.length>0&&sr(Et,P,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function sc(v,P,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Rt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new qe(1,1,{generateMipmaps:!0,type:Rt?un:Ve,minFilter:xi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ut=T.state.transmissionRenderTarget[B.id],Et=B.viewport||rt;ut.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),St=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(ut),C.getClearColor(Y),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Qt&&At.render(V);let zt=C.toneMapping;C.toneMapping=An;let te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),st===!0&&J.setGlobalState(C.clippingPlanes,B),sr(v,V,B),Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let $t=0,ye=P.length;$t<ye;$t++){let ce=P[$t],{object:le,geometry:Pe,material:wt,group:Oe}=ce;if(wt.side===Tn&&le.layers.test(B.layers)){let re=wt.side;wt.side=Ge,wt.needsUpdate=!0,rc(le,V,B,Pe,wt,Oe),wt.side=re,wt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut))}C.setRenderTarget(dt,St,Pt),C.setClearColor(Y,gt),te!==void 0&&(B.viewport=te),C.toneMapping=zt}function sr(v,P,V){let B=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ut=v.length;k<ut;k++){let Et=v[k],{object:dt,geometry:St,group:Pt}=Et,zt=Et.material;zt.allowOverride===!0&&B!==null&&(zt=B),dt.layers.test(V.layers)&&rc(dt,P,V,St,zt,Pt)}}function rc(v,P,V,B,k,ut){H!==null&&k.isNodeMaterial&&H.setObject(v,k),v.onBeforeRender(C,P,V,B,k,ut),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(C,P,V,B,v,ut),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=Ge,k.needsUpdate=!0,C.renderBufferDirect(V,P,B,k,v,ut),k.side=ei,k.needsUpdate=!0,C.renderBufferDirect(V,P,B,k,v,ut),k.side=Tn):C.renderBufferDirect(V,P,B,k,v,ut),v.onAfterRender(C,P,V,B,k,ut)}function ac(v){let P=0;for(let V of v)V.texture!==null&&P++;return P}function ls(v,P,V){P.isScene!==!0&&(P=Zt);let B=Ut.get(v),k=T.state.lights,ut=T.state.shadowsArray,Et=k.state.version,dt=$.getParameters(v,k.state,ut,P,V,T.state.lightProbeGridArray),St=$.getProgramCacheKey(dt),Pt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=S.get(v.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Pt===void 0&&(v.addEventListener("dispose",Xt),Pt=new Map,B.programs=Pt,B.programVariants=new Map);let te=Pt.get(St);if(te!==void 0){if(B.currentProgram===te&&B.lightsStateVersion===Et)return lc(v,dt),te}else dt.uniforms=$.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,V,dt),v.onBeforeCompile(dt,C),te=$.acquireProgram(dt,St),Pt.set(St,te),B.uniforms=dt.uniforms;let Rt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Rt.clippingPlanes=J.uniform),lc(v,dt),B.needsLights=Wu(v),B.lightsStateVersion=Et,B.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.sunLights.value=k.state.sun,Rt.sunLightShadows.value=k.state.sunShadow,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.sunShadowMatrix.value=k.state.sunShadowMatrix,Rt.sunShadowCascade.value=k.state.sunShadowCascade,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=ac(T.state.lightProbeGridArray),B.currentProgram=te,B.uniformsList=null,te}function ku(v,P,V,B,k){let ut=Ut.get(v),Et=ut.currentProgram.id+","+B+","+k,dt=ut.programVariants.get(Et);return dt===void 0?(dt=ls(v,P,V),ut.programVariants.set(Et,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=B,ut.toneMapping=k),dt}function oc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=is.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function lc(v,P){let V=Ut.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Vu(v,P,V,B,k){P.isScene!==!0&&(P=Zt),Gt.resetTextureUnits();let ut=P.fog,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,dt=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ee.workingColorSpace,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pt=S.get(B.envMap||Et,St),zt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Rt=!!V.morphAttributes.position,$t=!!V.morphAttributes.normal,ye=!!V.morphAttributes.color,ce=An;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ce=C.toneMapping);let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Pe=le!==void 0?le.length:0,wt=Ut.get(B),Oe=T.state.lights;if(st===!0&&(bt===!0||v!==K)){let de=v===K&&B.id===W;J.setState(B,v,de)}let re=!1,ri=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Oe.state.version||k.isBatchedMesh&&wt.batching===!1||!k.isBatchedMesh&&wt.batching===!0||k.isBatchedMesh&&wt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&wt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&wt.instancing===!1||!k.isInstancedMesh&&wt.instancing===!0||k.isSkinnedMesh&&wt.skinning===!1||!k.isSkinnedMesh&&wt.skinning===!0||k.isInstancedMesh&&wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&wt.instancingMorph===!1&&k.morphTexture!==null||wt.envMap!==Pt||B.fog===!0&&wt.fog!==ut||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==te||wt.morphTargets!==Rt||wt.morphNormals!==$t||wt.morphColors!==ye||wt.morphTargetsCount!==Pe||wt.numLightProbeGrids!==ac(T.state.lightProbeGridArray)?re=!0:(wt.outputColorSpace!==dt||wt.toneMapping!==ce)&&(ri=!0):(re=!0,wt.__version=B.version);let Le=wt.currentProgram;(re===!0||ri===!0)&&(Le=ri===!0?ku(B,P,k,dt,ce):ls(B,P,k),H&&B.isNodeMaterial&&H.onUpdateProgram(B,Le,wt));let rr=!1,Hn=!1,ai=!1,ie=Le.getUniforms(),we=wt.uniforms;if(at.useProgram(Le.program)&&(rr=!0,Hn=!0,ai=!0),B.id!==W&&(W=B.id,Hn=!0),rr||K!==v){at.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ie.setValue(L,"projectionMatrix",v.projectionMatrix),ie.setValue(L,"viewMatrix",v.matrixWorldInverse);let Te=ie.map.cameraPosition;Te!==void 0&&Te.setValue(L,Ht.setFromMatrixPosition(v.matrixWorld)),oe.logarithmicDepthBuffer&&ie.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,Hn=!0,ai=!0)}if(wt.needsLights&&(Oe.state.sunShadowMap.length>0&&ie.setValue(L,"sunShadowMap",Oe.state.sunShadowMap,Gt),Oe.state.directionalShadowMap.length>0&&ie.setValue(L,"directionalShadowMap",Oe.state.directionalShadowMap,Gt),Oe.state.spotShadowMap.length>0&&ie.setValue(L,"spotShadowMap",Oe.state.spotShadowMap,Gt),Oe.state.pointShadowMap.length>0&&ie.setValue(L,"pointShadowMap",Oe.state.pointShadowMap,Gt)),k.isSkinnedMesh){ie.setOptional(L,k,"bindMatrix"),ie.setOptional(L,k,"bindMatrixInverse");let de=k.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),ie.setValue(L,"boneTexture",de.boneTexture,Gt))}k.isBatchedMesh&&(ie.setOptional(L,k,"batchingTexture"),ie.setValue(L,"batchingTexture",k._matricesTexture,Gt),ie.setOptional(L,k,"batchingIdTexture"),ie.setValue(L,"batchingIdTexture",k._indirectTexture,Gt),ie.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&ie.setValue(L,"batchingColorTexture",k._colorsTexture,Gt));let nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&w.update(k,V,Le),(Hn||wt.receiveShadow!==k.receiveShadow)&&(wt.receiveShadow=k.receiveShadow,ie.setValue(L,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(we.envMapIntensity.value=P.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=X0()),Hn){if(ie.setValue(L,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Hu(we,ai),ut&&B.fog===!0&&ot.refreshFogUniforms(we,ut),ot.refreshMaterialUniforms(we,B,_t,Lt,T.state.transmissionRenderTarget[v.id]),wt.needsLights&&wt.numLightProbeGrids>0){let de=b,Te=0;for(let pn of T.state.lightProbeGridArray)pn.texture!==null&&(de.textures[Te]=pn.texture,de.min[Te]=pn.boundingBox.min,de.max[Te]=pn.boundingBox.max,de.resolution[Te]=pn.resolution,de.intensity[Te]=pn.intensity,Te++);for(let pn in de)de[pn].length=Te;we.probesSH.value=de.textures,we.probesMin.value=de.min,we.probesMax.value=de.max,we.probesResolution.value=de.resolution,we.probesIntensity.value=de.intensity}is.upload(L,oc(wt),we,Gt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(is.upload(L,oc(wt),we,Gt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(L,"center",k.center),ie.setValue(L,"modelViewMatrix",k.modelViewMatrix),ie.setValue(L,"normalMatrix",k.normalMatrix),ie.setValue(L,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let de=B.uniformsGroups;for(let Te=0,pn=de.length;Te<pn;Te++){let hc=de[Te];xt.update(hc,Le),xt.bind(hc,Le)}}return Le}function Hu(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Wu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,V){let B=Ut.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(v.texture).__webglTexture=P,Ut.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let V=Ut.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){j=v,X=P,G=V;let B=null,k=!1,ut=!1;if(v){let dt=Ut.get(v);if(dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),rt.copy(v.viewport),Mt.copy(v.scissor),Vt=v.scissorTest,at.viewport(rt),at.scissor(Mt),at.setScissorTest(Vt),W=-1;return}else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(v);else if(dt.__hasExternalTextures)Gt.rebindTextures(v,Ut.get(v.texture).__webglTexture,Ut.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let zt=v.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ut=!0);let Pt=Ut.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pt[P])?B=Pt[P][V]:B=Pt[P],k=!0):v.samples>0&&Gt.useMultisampledRTT(v)===!1?B=Ut.get(v).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[V]:B=Pt,rt.copy(v.viewport),Mt.copy(v.scissor),Vt=v.scissorTest}else rt.copy(Nt).multiplyScalar(_t).round(),Mt.copy(Yt).multiplyScalar(_t).round(),Vt=ne;if(V!==0&&(B=I),at.bindFramebuffer(L.FRAMEBUFFER,B)&&at.drawBuffers(v,B),at.viewport(rt),at.scissor(Mt),at.setScissorTest(Vt),k){let dt=Ut.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,V)}else if(ut){let dt=P;for(let St=0;St<v.textures.length;St++){let Pt=Ut.get(v.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Pt.__webglTexture,V,dt)}}else if(v!==null&&V!==0){let dt=Ut.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,V)}W=-1};function cc(v){let P=Ut.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=oe.textureFormatReadable(v.format),P.__typeReadable=oe.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,V,B,k,ut,Et,dt=0){if(!(v&&v.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let Pt=at.getBoundFramebuffer(L.READ_FRAMEBUFFER);at.bindFramebuffer(L.READ_FRAMEBUFFER,St);try{let zt=v.textures[dt],te=zt.format,Rt=zt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let $t=cc(zt);if($t.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&V>=0&&V<=v.height-k&&L.readPixels(P,V,B,k,it.convert(te),it.convert(Rt),ut)}finally{at.bindFramebuffer(L.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,B,k,ut,Et,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(P>=0&&P<=v.width-B&&V>=0&&V<=v.height-k){let Pt=at.getBoundFramebuffer(L.READ_FRAMEBUFFER);at.bindFramebuffer(L.READ_FRAMEBUFFER,St);let zt=v.textures[dt],te=zt.format,Rt=zt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let $t=cc(zt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ye),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(P,V,B,k,it.convert(te),it.convert(Rt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(L.READ_FRAMEBUFFER,Pt);let ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ah(L,ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ye),L.deleteSync(ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){let B=Math.pow(2,-V),k=Math.floor(v.image.width*B),ut=Math.floor(v.image.height*B),Et=P!==null?P.x:0,dt=P!==null?P.y:0;Gt.setTexture2D(v,0),at.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Et,dt,k,ut),at.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,B=null,k=0,ut=0){let Et,dt,St,Pt,zt,te,Rt,$t,ye,ce=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(V!==null)Et=V.max.x-V.min.x,dt=V.max.y-V.min.y,St=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,zt=V.min.y,te=V.isBox3?V.min.z:0;else{let ie=Math.pow(2,-k);Et=Math.floor(v.width*ie),dt=Math.floor(v.height*ie),v.isDataArrayTexture?St=ce.depth:v.isData3DTexture?St=Math.floor(ce.depth*ie):St=1,Pt=0,zt=0,te=0}B!==null?(Rt=B.x,$t=B.y,ye=B.z):(Rt=0,$t=0,ye=0);let le=it.convert(P.format),Pe=it.convert(P.type),wt;P.isData3DTexture?(Gt.setTexture3D(P,0),wt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Gt.setTexture2DArray(P,0),wt=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(P,0),wt=L.TEXTURE_2D),at.activeTexture(L.TEXTURE0),at.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),at.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),at.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Oe=at.getParameter(L.UNPACK_ROW_LENGTH),re=at.getParameter(L.UNPACK_IMAGE_HEIGHT),ri=at.getParameter(L.UNPACK_SKIP_PIXELS),Le=at.getParameter(L.UNPACK_SKIP_ROWS),rr=at.getParameter(L.UNPACK_SKIP_IMAGES);at.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),at.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),at.pixelStorei(L.UNPACK_SKIP_ROWS,zt),at.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Hn=v.isDataArrayTexture||v.isData3DTexture,ai=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let ie=Ut.get(v),we=Ut.get(P),nn=Ut.get(ie.__renderTarget),de=Ut.get(we.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Te=0;Te<St;Te++)Hn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(v).__webglTexture,k,te+Te),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(P).__webglTexture,ut,ye+Te)),L.blitFramebuffer(Pt,zt,Pt+Et,zt+dt,Rt,$t,Rt+Et,$t+dt,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ut.has(v)){let ie=Ut.get(v),we=Ut.get(P);at.bindFramebuffer(L.READ_FRAMEBUFFER,D),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let nn=0;nn<St;nn++)Hn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.__webglTexture,k,te+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ie.__webglTexture,k),ai?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.__webglTexture,ut,ye+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,ut),k!==0?L.blitFramebuffer(Pt,zt,Pt+Et,zt+dt,Rt,$t,Rt+Et,$t+dt,L.COLOR_BUFFER_BIT,L.NEAREST):ai?L.copyTexSubImage3D(wt,ut,Rt,$t,ye+nn,Pt,zt,Et,dt):L.copyTexSubImage2D(wt,ut,Rt,$t,Pt,zt,Et,dt);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ai?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(wt,ut,Rt,$t,ye,Et,dt,St,le,Pe,ce.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,ut,Rt,$t,ye,ce.width,ce.height,St,le,ce.data):L.texSubImage3D(wt,ut,Rt,$t,ye,Et,dt,St,le,Pe,ce):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,Rt,$t,Et,dt,le,Pe,ce.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,Rt,$t,ce.width,ce.height,le,ce.data):L.texSubImage2D(L.TEXTURE_2D,ut,Rt,$t,Et,dt,le,Pe,ce);at.pixelStorei(L.UNPACK_ROW_LENGTH,Oe),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re),at.pixelStorei(L.UNPACK_SKIP_PIXELS,ri),at.pixelStorei(L.UNPACK_SKIP_ROWS,Le),at.pixelStorei(L.UNPACK_SKIP_IMAGES,rr),ut===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(v){Ut.get(v).__webglFramebuffer===void 0&&Gt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Gt.setTextureCube(v,0):v.isData3DTexture?Gt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Gt.setTexture2DArray(v,0):Gt.setTexture2D(v,0),at.unbindTexture()},this.resetState=function(){X=0,G=0,j=null,at.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var fu=1,pu=.72,mo={width:512,height:712},Mi=56,po=40,q0={harbour:{color:"#c93f2b",name:"Harbour",kind:"Blend, 250 g",art:'<path fill="#fbe9dd" d="M0 0h120v84H0z"/><circle cx="94" cy="22" r="10" fill="#f2b441"/><path d="M44 62 48 24h14l4 38z" fill="#fff"/><path d="M47.3 31h15.5l.9 9H46.4zM45.5 48h19l.9 9H44.6z" fill="#c93f2b"/><path d="M47 24h16v-3H47zM50 21v-8h10v8zM48 13l7-6 7 6z" fill="#2b2f38"/><path d="M0 62h120v22H0z" fill="#2f6f86"/><path d="M30 62c4-7 13-9 25-9s22 2 27 9z" fill="#2b2f38"/>'},fjord:{color:"#1b5480",name:"Fjord",kind:"Espresso, 250 g",art:'<path fill="#dcebf2" d="M0 0h120v84H0z"/><circle cx="60" cy="26" r="11" fill="#f0764a"/><path d="M0 58V26l17-14 24 46z" fill="#24648d"/><path d="M120 58V20l-19-10-27 48z" fill="#154468"/><path d="m17 12 9 17-8-4-7 5-5-9zM101 10l13 7-6 7-7-5-8 6z" fill="#fff"/><path d="M0 56h120v28H0z" fill="#0f3350"/><path d="M50 62h20M44 69h32M52 76h16" stroke="#f0764a" stroke-width="2.5" stroke-linecap="round"/>'},test:{color:"#1d2533",name:"FlowCheck",kind:"Test order",art:'<path fill="#3f5fd6" d="M0 0h120v84H0z"/><path d="M12 44h24l14-28 18 54 14-26h26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'},dune:{color:"#b47714",name:"Dune",kind:"Filter, 250 g",art:'<path fill="#fdf0cf" d="M0 0h120v84H0z"/><circle cx="34" cy="26" r="13" fill="#e2572f"/><path d="M0 50c22-14 42-14 62-3s38 8 58-7v44H0z" fill="#f0bb45"/><path d="M0 66c26-14 48-10 70 0s34 6 50-4v22H0z" fill="#b87708"/>'}},Y0=({color:i,name:t,kind:e,art:n})=>`<svg xmlns="http://www.w3.org/2000/svg" width="${mo.width}" height="${mo.height}" viewBox="0 0 144 200">
    <path fill="${i}" d="M0 0h144v200H0z"/>
    <path fill="#000" opacity=".16" d="M0 0h144v27H0z"/>
    <path d="M0 14h144" stroke="#fff" stroke-width="1" opacity=".35"/>
    <circle cx="72" cy="40" r="3.5" fill="#000" opacity=".35"/>
    <path fill="#fff" d="M18 56h108v116H18z"/>
    <svg x="18" y="56" width="108" height="75.6" viewBox="0 0 120 84">${n}</svg>
    <g font-family="Avenir Next, Segoe UI, sans-serif" fill="#14222e">
      <text x="26" y="150" font-size="14" font-weight="700">${t}</text>
      <text x="26" y="163" font-size="9.5">${e}</text>
    </g>
  </svg>`;async function Z0(i){let t=new Image;t.src=`data:image/svg+xml,${encodeURIComponent(Y0(i))}`,await t.decode();let e=document.createElement("canvas");e.width=mo.width,e.height=mo.height,e.getContext("2d").drawImage(t,0,0);let n=new fi(e);return n.colorSpace=Re,n.anisotropy=8,n}function J0(i){let t=.21*(1-.1*i),e=$0((i-.55)/.31);return t*(1-e)+.022*e}var $0=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},K0=(i,t)=>.008*Math.sin(t*17+Math.sin(i*2)*3)*Math.abs(Math.cos(i))+.005*Math.sin(i*5+t*9);function j0(i,t){let e=Math.cos(i),n=Math.sin(i),s=.42,r=Math.min(1,.9+t*3),a=Math.sign(e)*Math.abs(e)**s*(pu/2)*r*(1-.05*t),o=Math.sign(n)*Math.abs(n)**s*J0(t)*r,l=t<.86?K0(i,t):0;return[a+l*e,t*fu,o+l*n]}function Q0(){let i=[],t=[],e=[];for(let r=0;r<=po;r++){let a=r/po;for(let o=0;o<=Mi;o++){let[l,c,h]=j0(o/Mi*Math.PI*2,a);i.push(l,c,h),t.push(h>=0?l/pu+.5:.03,a)}}for(let r=0;r<po;r++)for(let a=0;a<Mi;a++){let o=r*(Mi+1)+a,l=o+Mi+1;e.push(o,l,o+1,l,l+1,o+1)}let n=i.length/3;i.push(0,fu,0),t.push(.03,1);for(let r=0;r<Mi;r++){let a=po*(Mi+1)+r;e.push(a,n,a+1)}let s=new cn;return s.setAttribute("position",new Ce(i,3)),s.setAttribute("uv",new Ce(t,2)),s.setIndex(e),s.computeVertexNormals(),s}async function mu(){let i=Q0(),t=Object.fromEntries(await Promise.all(Object.entries(q0).map(async([e,n])=>[e,new zn({map:await Z0(n),roughness:.62})])));return e=>{let n=new Ie(i,t[e]);n.castShadow=!0;let s=new je;return s.add(n),s}}var fn={stepBack:5.35,start:5.75,end:6.6},Vn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),He=(i,t,e)=>i+(t-i)*e,me=(i,t,e)=>{let n=Vn((i-t)/(e-t));return n*n*(3-2*n)};function gu(i,t){let e=i.findIndex(([o])=>o>=t);if(e===0)return i[0][1];if(e===-1)return i.at(-1)[1];let[n,s]=i[e-1],[r,a]=i[e];return He(s,a,(t-n)/(r-n))}var xe=(i,t)=>i*60+t,er=24,t_=[[.3,xe(17,56)],[.7,xe(17,58)],[1.3,xe(17,58)],[1.7,xe(18,2)],[2.3,xe(18,2)],[2.7,xe(18,10)],[3.3,xe(18,10)],[3.7,xe(er+8,30)],[4.3,xe(er+8,30)],[4.7,xe(er+8,41)],[fn.stepBack,xe(er+8,41)],[5.78,xe(er+8,30)],[6.05,xe(18,10)],[6.33,xe(18,2)],[fn.end,xe(17,58)],[7.3,xe(17,58)],[7.45,xe(18,2)],[7.65,xe(18,2)],[7.7,xe(18,3)],[8.6,xe(18,3)],[8.7,xe(18,4)],[9.25,xe(18,4)],[9.7,xe(18,10)]],e_=[[1,0],[2,1/3],[3,2/3],[4,1],[5.78,1],[6.05,2/3],[6.33,1/3],[fn.end,0],[7.2,0],[7.45,1/3],[8,2/3],[9.25,.74],[10,1]];function _u(i){let t=Math.round(gu(t_,i)),e=n=>String(n).padStart(2,"0");return`${e(Math.floor(t/60)%24)}:${e(t%60)}`}var xu=i=>gu(e_,i),vu=i=>i>fn.stepBack&&i<fn.end,yu=i=>i>=fn.end,nr=i=>me(i,3.35,3.55)*(1-me(i,3.62,3.82));var Je={firstOrder:.4,emil:-1.55,test:-.6,edge:5.28,delivered:9.25,thanks:8},Mu=4.1,n_=.8,i_=-4.3,Su=7,Si=(i,t,e)=>({from:i,to:t,share:e}),bu=(i,t,e)=>Math.max(0,(i-t)/(e-t));function Tu(i,t){let e=3.3+t*.045;return{...Si(i_,Je.edge-(t+1)*n_,me(i,e,e+.32)),size:me(i,e,e+.05)}}function s_(i){return i>=3.25?0:Math.max(0,Math.sin((i-3)*Math.PI*8))*me(i,2.98,3.02)}function Au(i){return{firstOrder:Si(Je.firstOrder,Je.delivered,me(i,.55,1.55)),emil:{...Si(Je.emil,Je.edge,me(i,2.38,2.98)),attempts:s_(i),greeting:1-me(i,.1,.6)},test:{...Si(Je.test,Je.edge,0),size:0},queue:t=>Tu(i,t),deployment:me(i,1.72,2.08),buttonFall:bu(i,2.36,2.66)}}function r_(i){let t=Au(1),e=i>9.3;return{firstOrder:{...t.firstOrder,share:He(t.firstOrder.share,1,me(i,Su,7.4))},emil:{...Si(Je.emil,Je.thanks,me(i,9.5,9.98)),attempts:0,greeting:0},test:{...e?Si(Je.edge,Je.thanks,me(i,9.36,9.56)):Si(Je.test,Je.edge,me(i,7.62,8)),size:me(i,7.52,7.6)*(1-me(i,9.56,9.64))},queue:n=>Tu(1,n),deployment:me(i,7.38,7.56)-me(i,9.1,9.28),buttonFall:e?0:Vn(bu(i,7.54,7.64),0,1.5)*(1-me(i,9.2,9.3))}}function a_(i){return i<=fn.start?Math.min(i,Mu):He(Mu,1,Vn((i-fn.start)/(fn.end-fn.start)))}var Eu=i=>i>Su?r_(i):Au(a_(i));var wu="data:image/webp;base64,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";var Ru="data:image/webp;base64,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MOuHpjH17rP6+f5tV20Qeh/0v5JmLlMncnikBd7eZi5SM/y6kQg+TlBQSUmwYT9RYdw8rle9C2mPCSmkASHUwxi0lMFBJTBQSUwUElMFBJTBQR7N8AIKEcUgLvbzMXKZO5PFIC728zFymTuNQ5L0MggkL4lyOtd/j9Lkda7/H6XI613997rLwScMpj5/AnLwj2YiLgdN2Uq+LXfnLwfKkpp8riafK4mnyuJp8riafK41pR7YuBfflGmQsXvyjTIWJ57+Q7z7RFarjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNIAAP7/xEQAAAP2srwDdkCZgMrcefCIymxIcz8iFfhw4Nw3oah6pIIb9a390tbHENuSJVtZVMahAoYEuCa59wuwSr4BfaQxHD3283Sdu/LOJnHHfgllfnkBSRmErcWmguMM6el4GX9jA1XDpgwre/VzIL+/uzMxv3Qoccsn3t52pyiTUmQWuvFLqiWYctBkcZWSR+kVowVcEexyh8Dto8kv8ThiYZht3Is4HMlNUxF3e6NePwI7/ia5243Vg/aTD6CtLvklZGAOckMU0Wkn7VLAaIFYfPl+q4KW4b20zlGX9uKbt3DqeVFp7DntqDwyWIie7SgYa/uD2adpGvMOYj3UJaH/QruLIbxM8EcDNV9JWzNLNndwYMuMRBDfnhI1FLD3NDZ8Gg5qaEbUz8J1Hj2QyKqOl+l2EL8F8nHTM6NDplvfriiWgJ1AHXAH/iRJlmZ79LIzGKb8SS+yaByjFLBnMZIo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";var Cu="data:image/webp;base64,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";var Iu="data:image/webp;base64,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";var u_=1.75,os=.75,tn={shop:0,cart:4.2,order:8.4},d_=.06,f_=["dune","harbour","fjord","harbour","dune","fjord","harbour","dune","fjord","harbour","dune"],as=[{at:-1,look:[3.1,.5,.2],distance:15.5,side:-.42,height:.3},{at:0,look:[-1.55,.5,os],distance:3.5,side:-.42,height:.1},{at:.55,look:[.1,.8,.2],distance:7.6,side:-.32,height:.28},{at:1,look:[4.9,.75,.2],distance:9,side:.3,height:.3},{at:1.45,look:[8,.8,.2],distance:7.4,side:.38,height:.24},{at:1.9,look:[5.2,.85,0],distance:7.8,side:-.3,height:.26},{at:2.5,look:[5.7,.7,.3],distance:7.8,side:-.4,height:.32},{at:3.05,look:[6.2,.7,.4],distance:7,side:-.46,height:.28},{at:3.35,look:[6,.7,.4],distance:7.6,side:-.42,height:.3},{at:4,look:[4,.4,.4],distance:15.5,side:.44,height:.42},{at:4.4,look:[4.1,.4,.4],distance:15,side:.4,height:.4},{at:5,look:[5.9,.75,.2],distance:8,side:.24,height:.26},{at:5.35,look:[5.9,.75,.2],distance:8,side:.24,height:.26},{at:5.75,look:[4.3,.5,.2],distance:16.5,side:.16,height:.34},{at:6.55,look:[4.3,.5,.2],distance:16.5,side:.16,height:.34},{at:7,look:[4.9,.75,.2],distance:9,side:.3,height:.3},{at:7.45,look:[4.6,.75,.1],distance:10.5,side:.05,height:.28},{at:8,look:[4.6,.7,.2],distance:10.5,side:-.16,height:.3},{at:8.5,look:[4.8,.7,.2],distance:10,side:-.18,height:.3},{at:9,look:[5.9,.75,.3],distance:7.6,side:-.32,height:.28},{at:9.45,look:[6.2,.75,.2],distance:9.5,side:0,height:.28},{at:10,look:[8.3,.95,.2],distance:7.2,side:.26,height:.2}],bi=2.42,p_=[{id:"version",place:[tn.cart,bi,-.5],from:1.78,to:2.72},{id:"version",place:[tn.cart,bi,-.5],from:7.44,to:7.98},{id:"server",place:[tn.cart,bi,-.5],from:2.82,to:5.35},{id:"missing",place:[6.3,-.5,os],from:2.8,to:5.35},{id:"orders",place:[tn.order,bi,-.5],from:3.85,to:4.65},{id:"step-cart",place:[2.1,-.5,os],from:7.88,to:8.5},{id:"step-order",place:[6.3,-.5,os],from:8,to:9.2},{id:"stop",place:[tn.cart,bi,-.5],from:8.62,to:9.12},{id:"go",place:[tn.cart,bi,-.5],from:9.52,to:9.85},{id:"thanks",place:[tn.order,bi,-.5],from:9.96,to:10}];function Lu(i,t,e,n,s){let r=new Zi,[a,o]=[i/2,t/2];r.moveTo(-a+n,-o),r.lineTo(a-n,-o).quadraticCurveTo(a,-o,a,-o+n),r.lineTo(a,o-n).quadraticCurveTo(a,o,a-n,o),r.lineTo(-a+n,o).quadraticCurveTo(-a,o,-a,o-n),r.lineTo(-a,-o+n).quadraticCurveTo(-a,-o,-a+n,-o);let l=.03,c=new Fs(r,{depth:e-2*l,bevelSize:l,bevelThickness:l,bevelSegments:3,curveSegments:10});c.translate(0,0,-e/2+l);let h=new Ie(c,s);return h.castShadow=!0,h.receiveShadow=!0,h}function _o(i,t,e,n,s){let r=Lu(i,t,e,n,s);return r.rotation.x=-Math.PI/2,r.position.y=-e/2,r}async function m_(){let i=new Bs,[t,e,n,s]=await Promise.all([wu,Ru,Cu,Iu].map(async r=>{let a=await i.loadAsync(r);return a.colorSpace=Re,a.anisotropy=8,a}));return{shop:t,cart:e,brokenCart:n,order:s}}function Jl(i,t){let s=Lu(2.64,1.9000000000000001,.12,.09,new zn({color:"#232b3a",roughness:.5})),r=new Ie(new Bn(2.5,1.6),new $n({map:i}));r.position.set(0,-.08,.066);let a=new je;return a.add(s,r),["#e2572f","#f2b441","#4aa873"].forEach((o,l)=>{let c=new Ie(new Bn(.06,.06),new $n({color:o}));c.position.set(-2.5/2+.06+l*.11,1.6/2+.03,.066),a.add(c)}),a.position.set(t,1.14,-.55),a.userData.page=r.material,a}function Pu(i,t){let e=new je;e.add(_o(1.14,.86,.16,.12,new zn({color:"#3f5fd6",roughness:.5})));let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.font='700 78px "Avenir Next", "Segoe UI", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText(i,256,66);let r=new fi(n);r.colorSpace=Re,r.anisotropy=8;let a=new Ie(new Bn(1.04,.26),new $n({map:r,transparent:!0,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.set(0,.006,.26),e.add(a),e.position.set(t,0,os),e}function go(i,{from:t,to:e,share:n},s=0){let r=me(n,0,.12)*(1-me(n,.88,1));i.position.set(He(t,e,n),r*d_,os),i.rotation.set(0,s+r*.22,r*-.05),i.scale.setScalar(1)}function g_(i){let t=Math.max(1,as.findIndex(a=>a.at>=i)),e=i>=as.at(-1).at,[n,s]=e?[as.at(-1),as.at(-1)]:[as[t-1],as[t]],r=e?1:me(i,n.at,s.at);return{look:n.look.map((a,o)=>He(a,s.look[o],r)),distance:He(n.distance,s.distance,r),side:He(n.side,s.side,r),height:He(n.height,s.height,r)}}async function Du(i){let t=new ho({canvas:i,alpha:!0,antialias:!0});t.shadowMap.enabled=!0,t.shadowMap.type=mi;let[e,n]=await Promise.all([mu(),m_()]),s=new Ms,r=new Be(30,1,.1,60),a=new zs("#ffffff","#c9d2ea",1.9),o=new Hs("#8fa6e8",0),l=new Vs("#fff3e0",2.3);l.castShadow=!0,l.shadow.mapSize.set(2048,1024),l.shadow.radius=4,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-9,right:9,top:4,bottom:-4,near:1,far:20}),l.position.set(0,7,6),l.target.position.set(2.6,0,0),s.add(a,o,l,l.target);let c=new zn({color:"#ffffff",roughness:.9}),h=_o(6.2,2.6,.34,.22,c);h.position.x=-1.6;let d=_o(3,2.6,.34,.22,c);d.position.x=tn.cart;let u=_o(3,2.6,.34,.22,c);u.position.x=tn.order;let f={shop:Jl(n.shop,tn.shop),cart:Jl(n.cart,tn.cart),order:Jl(n.order,tn.order)},_=Pu("Add to cart",2.1),y=Pu("Place order",6.3);s.add(h,d,u,...Object.values(f),_,y);let m=e("harbour"),g=e("fjord"),A=e("test"),E=f_.map(I=>e(I));s.add(m,g,A,...E);let b={width:1,height:1};function R(I,D,z=Math.min(devicePixelRatio,u_)){Object.assign(b,{width:I,height:D}),t.setPixelRatio(z),t.setSize(I,D,!1),r.aspect=I/D;let X=I>900;r.setViewOffset(I,D,X?-I*.22:0,X?0:-D*.2,I,D)}function T(I,D){I.visible=D>0,I.scale.setScalar(Math.max(D,.001))}function p(I,D){go(m,I.firstOrder),go(g,I.emil),g.position.x+=I.emil.attempts*.06,g.rotation.z-=I.emil.attempts*.06,g.rotation.y+=I.emil.greeting*(D.x*.9-.5),go(A,I.test),T(A,I.test.size),E.forEach((z,X)=>{let G=I.queue(X);go(z,G,Math.sin(X*2.4)*.22),T(z,G.size)})}function M({deployment:I,buttonFall:D}){f.cart.rotation.y=I*Math.PI*2,f.cart.userData.page.map=I<.5?n.cart:n.brokenCart,y.visible=D<1.4,y.position.y=-5*D*D,y.rotation.set(D*.5,0,D*-.9)}function F(I){let D=nr(I);a.intensity=He(1.9,.35,D),l.intensity=He(2.3,.15,D),o.intensity=D*.7,l.position.x=He(-2,6,me(I,0,5))}function C(I,D){let{look:z,distance:X,side:G,height:j}=g_(I),W=Math.max(1,1.25/r.aspect),K=X*He(1,W,.82),rt=G+D.x*.12,Mt=j-D.y*.05;r.position.set(z[0]+Math.sin(rt)*Math.cos(Mt)*K,z[1]+Math.sin(Mt)*K,z[2]+Math.cos(rt)*Math.cos(Mt)*K),r.lookAt(...z)}function N(I,D){let z=Eu(I);p(z,D),M(z),F(I),C(I,D),t.render(s,r)}function H(I){return p_.filter(({from:D,to:z})=>I>=D&&I<=z).map(({id:D,place:z})=>{let X=new U(...z).project(r);return{id:D,x:(X.x+1)/2*b.width,y:(1-X.y)/2*b.height,inView:Math.abs(X.x)<1.1}})}return{render:N,notes:H,resize:R}}var $l=matchMedia("(min-width: 1100px)");function Nu(){let i=document.querySelector(".tour video"),t=document.querySelector(".tour details"),e=[...t.querySelectorAll("button")].map(r=>({button:r,start:Number(r.dataset.at)})),n=()=>t.open=$l.matches;$l.addEventListener("change",n),n();function s(r){let a=()=>{i.currentTime=r,i.play()};if(i.readyState>0)return a();i.addEventListener("loadedmetadata",a,{once:!0}),i.load()}e.forEach(({button:r,start:a})=>r.addEventListener("click",()=>{s(a),$l.matches||i.scrollIntoView({block:"center"})})),i.addEventListener("timeupdate",()=>{let r=e.findLast(({start:a})=>a<=i.currentTime+.1);e.forEach(a=>a.button.setAttribute("aria-current",String(a===r)))})}var x_=7,v_=12,y_=112,Uu={before:-.3,after:.36},M_={before:-.6,after:.64},S_=64,b_=-1,T_=4e-4,A_=34,Kl=40,E_=["#e8edfb","#e8edfb","#fbeac4","#f9d9db","#eceae6","#f9d9db","#e1e4ec","#e8edfb","#f9d9db","#fbeac4","#d9f0e2"],w_=[22,28,48],Cn=document.documentElement,zu=document.querySelector(".story"),ir=document.querySelector(".world"),Fu=[...document.querySelectorAll(".beat")],R_=document.querySelectorAll(".clock"),jl=Object.fromEntries([...document.querySelectorAll(".note")].map(i=>[i.dataset.note,i])),C_=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Ql=E_.map(C_),Ou=(i,t,e)=>i.map((n,s)=>Math.round(n+(t[s]-n)*e));function I_(i){let t=Vn(Math.floor(i),0,Ql.length-2),e=Vn((i-t-.45)/.4);return Ou(Ou(Ql[t],Ql[t+1],e),w_,nr(i)*.92)}function Bu(){let{top:i,height:t}=zu.getBoundingClientRect();return i>0?Math.max(-i/innerHeight,b_):Vn(-i/(t-innerHeight))*10}function P_(i){Fu.forEach((e,n)=>{let s=e.classList.contains("rewind")?M_:Uu,r=i-n;e.classList.toggle("on",r>s.before&&r<s.after),e.classList.toggle("past",r>=s.after)});let t=i<Uu.before;Cn.classList.toggle("introducing",t),Cn.classList.toggle("reading",t||Fu.some(e=>e.classList.contains("on"))),R_.forEach(e=>e.textContent=_u(i)),Cn.classList.toggle("rewinding",vu(i)),Cn.classList.toggle("second",yu(i)),Cn.classList.toggle("night",nr(i)>.5),Cn.classList.toggle("timed",i>.6),Cn.style.setProperty("--progress",xu(i).toFixed(4)),Cn.style.setProperty("--ground",`rgb(${I_(i).join(" ")})`)}function L_(){Cn.classList.toggle("after",zu.getBoundingClientRect().bottom<S_)}function D_(i){let t=new Set(i.filter(({inView:e})=>e).map(({id:e})=>e));Object.entries(jl).forEach(([e,n])=>n.classList.toggle("on",t.has(e))),i.forEach(({id:e,x:n,y:s})=>{let r=jl[e].offsetWidth/2+v_,a=Vn(n,r,innerWidth-r),o=Math.max(s,y_);jl[e].style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -100%)`})}function N_(i){let t=Bu(),e=!1,n=0,s=0,r=0,a={x:0,y:0},o={x:0,y:0};function l(){i.resize(ir.clientWidth,ir.clientHeight),c()}function c(){e||(e=!0,requestAnimationFrame(d))}function h(u){r>=Kl||u>250||(r++,u>A_&&s++,r===Kl&&s>Kl/2&&i.resize(ir.clientWidth,ir.clientHeight,1))}function d(u){e=!1;let f=n>0,_=f?u-n:16;f&&h(_);let y=1-Math.exp(-x_*Math.min(_,60)/1e3),m=Bu();t+=(m-t)*y,a.x+=(o.x-a.x)*y,a.y+=(o.y-a.y)*y;let g=Math.abs(m-t)<T_&&Math.abs(o.x-a.x)+Math.abs(o.y-a.y)<.002;g&&(t=m),i.render(t,a),P_(t),L_(),D_(i.notes(t)),n=g?0:u,g||c()}addEventListener("scroll",c,{passive:!0}),addEventListener("resize",l),addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(o.x=u.clientX/innerWidth*2-1,o.y=u.clientY/innerHeight*2-1,c())}),l()}async function U_(){if(!matchMedia("(prefers-reduced-motion: reduce)").matches)try{let i=await Du(ir);N_(i)}catch(i){Cn.classList.remove("live"),console.warn("The 3D scene is not available. The pictures are shown instead.",i)}}Nu();U_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
