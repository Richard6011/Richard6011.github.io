(()=>{var RA=0,zl=1,IA=2;var Ol=1,Ys=2,Vn=3,oi=0,Le=1,Ke=2,hi=0,Yi=1,oo=2,kl=3,Hl=4,UA=5,Ti=100,LA=101,FA=102,QA=103,NA=104,zA=200,OA=201,kA=202,HA=203,ta=204,ea=205,VA=206,GA=207,WA=208,XA=209,YA=210,qA=211,jA=212,KA=213,JA=214,Ua=0,La=1,Fa=2,qi=3,Qa=4,Na=5,za=6,Oa=7,Vl=0,ZA=1,$A=2,Ai=0,tf=1,ef=2,nf=3,sf=4,rf=5,of=6,af=7;var Gl=300,is=301,ss=302,ka=303,Ha=304,ao=306,Ls=1e3,Ei=1001,na=1002,qe=1003,cf=1004;var co=1005;var En=1006,Va=1007;var Ii=1008;var In=1009,Wl=1010,Xl=1011,qs=1012,Ga=1013,Ui=1014,Un=1015,js=1016,Wa=1017,Xa=1018,Ks=1020,Yl=35902,ql=35899,jl=1021,Kl=1022,vn=1023,Fs=1026,Js=1027,Ya=1028,qa=1029,Jl=1030,ja=1031;var Ka=1033,lo=33776,ho=33777,Ao=33778,fo=33779,Ja=35840,Za=35841,$a=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,Ac=37815,fc=37816,uc=37817,dc=37818,pc=37819,mc=37820,gc=37821,Bc=36492,xc=36494,vc=36495,_c=36283,yc=36284,Cc=36285,Mc=36286;var Sr=2300,ia=2301,$o=2302,bl=2400,Sl=2401,El=2402;var lf=3200,hf=3201;var Zl=0,Af=1,fi="",Me="srgb",ji="srgb-linear",Er="linear",oe="srgb";var Wi=7680;var Tl=519,ff=512,uf=513,df=514,$l=515,pf=516,mf=517,gf=518,Bf=519,sa=35044;var th="300 es",Sn=2e3,Tr=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Cr=Math.PI/180,Qs=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function eh(i,t){return(i%t+t)%t}function cd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ld(i,t,e){return i!==t?(e-i)/(t-i):0}function Mr(i,t,e){return(1-e)*i+e*t}function hd(i,t,e,n){return Mr(i,t,1-Math.exp(-e*n))}function Ad(i,t=1){return t-Math.abs(eh(i,t*2)-t)}function fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pd(i,t){return i+Math.random()*(t-i)}function md(i){return i*(.5-Math.random())}function gd(i){i!==void 0&&(Kh=i);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bd(i){return i*Cr}function xd(i){return i*Qs}function vd(i){return(i&i-1)===0&&i!==0}function _d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),A=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*A,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*A,a*l);break;case"ZXZ":i.set(c*A,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re={DEG2RAD:Cr,RAD2DEG:Qs,generateUUID:zn,clamp:jt,euclideanModulo:eh,mapLinear:cd,inverseLerp:ld,lerp:Mr,damp:hd,pingpong:Ad,smoothstep:fd,smootherstep:ud,randInt:dd,randFloat:pd,randFloatSpread:md,seededRandom:gd,degToRad:Bd,radToDeg:xd,isPowerOfTwo:vd,ceilPowerOfTwo:_d,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Cd,normalize:re,denormalize:bn},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],A=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=A;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=g;return}if(A!==g||c!==f||l!==u||h!==m){let p=1-a,d=c*f+l*u+h*m+A*g,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,d*v);p=Math.sin(p*w)/b,a=Math.sin(a*w)/b}let B=a*v;if(c=c*p+f*B,l=l*p+u*B,h=h*p+m*B,A=A*p+g*B,p===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+A*A);c*=b,l*=b,h*=b,A*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=A}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],A=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*A+c*u-l*f,t[e+1]=c*m+h*f+l*A-a*u,t[e+2]=l*m+h*u+a*f-c*A,t[e+3]=h*m-a*A-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),A=a(r/2),f=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*A+l*u*m,this._y=l*u*A-f*h*m,this._z=l*h*m+f*u*A,this._w=l*h*A-f*u*m;break;case"YXZ":this._x=f*h*A+l*u*m,this._y=l*u*A-f*h*m,this._z=l*h*m-f*u*A,this._w=l*h*A+f*u*m;break;case"ZXY":this._x=f*h*A-l*u*m,this._y=l*u*A+f*h*m,this._z=l*h*m+f*u*A,this._w=l*h*A-f*u*m;break;case"ZYX":this._x=f*h*A-l*u*m,this._y=l*u*A+f*h*m,this._z=l*h*m-f*u*A,this._w=l*h*A+f*u*m;break;case"YZX":this._x=f*h*A+l*u*m,this._y=l*u*A+f*h*m,this._z=l*h*m-f*u*A,this._w=l*h*A-f*u*m;break;case"XZY":this._x=f*h*A-l*u*m,this._y=l*u*A-f*h*m,this._z=l*h*m+f*u*A,this._w=l*h*A+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],A=e[10],f=n+a+A;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>A){let u=2*Math.sqrt(1+n-a-A);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>A){let u=2*Math.sqrt(1+a-n-A);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+A-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),A=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*A+this._w*f,this._x=n*A+this._x*f,this._y=s*A+this._y*f,this._z=r*A+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),A=2*(r*n-o*e);return this.x=e+c*l+o*A-a*h,this.y=n+c*h+a*l-r*A,this.z=s+c*A+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new P,Jh=new He,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],A=n[7],f=n[2],u=n[5],m=n[8],g=s[0],p=s[3],d=s[6],v=s[1],x=s[4],B=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*g+a*v+c*b,r[3]=o*p+a*x+c*w,r[6]=o*d+a*B+c*E,r[1]=l*g+h*v+A*b,r[4]=l*p+h*x+A*w,r[7]=l*d+h*B+A*E,r[2]=f*g+u*v+m*b,r[5]=f*p+u*x+m*w,r[8]=f*d+u*B+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],A=h*o-a*l,f=a*c-h*r,u=l*r-o*c,m=e*A+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=A*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Wt;function nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Dr("canvas");return i.style.display="block",i}var Zh={};function Ns(i){i in Zh||(Zh[i]=!0,console.warn(i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $h=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tA=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:$h,fromXYZ:tA,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:$h,fromXYZ:tA,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var te=Md();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Dr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wd=0,zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,nl=new P,Ve=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=En,o=Ii,a=vn,c=In,l=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=zn(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Gl;Ve.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],A=c[8],f=c[1],u=c[5],m=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(A-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(A+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,B=(u+1)/2,b=(d+1)/2,w=(h+f)/4,E=(A+g)/4,R=(m+p)/4;return x>B&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=E/n):B>b?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=w/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(A-g)*(A-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(A-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),wo.subVectors(this.max,fr),Bs.subVectors(t.a,fr),xs.subVectors(t.b,fr),vs.subVectors(t.c,fr),yi.subVectors(xs,Bs),Ci.subVectors(vs,xs),ki.subVectors(Bs,vs);let e=[0,-yi.z,yi.y,0,-Ci.z,Ci.y,0,-ki.z,ki.y,yi.z,0,-yi.x,Ci.z,0,-Ci.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-Ci.y,Ci.x,0,-ki.y,ki.x,0];return!il(e,Bs,xs,vs,wo)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Bs,xs,vs,wo))?!1:(bo.crossVectors(yi,Ci),e=[bo.x,bo.y,bo.z],il(e,Bs,xs,vs,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,Mo=new je,Bs=new P,xs=new P,vs=new P,yi=new P,Ci=new P,ki=new P,fr=new P,wo=new P,bo=new P,Hi=new P;function il(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sd=new je,ur=new P,sl=new P,kn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(sl)),this.expandByPoint(ur.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new P,rl=new P,So=new P,Mi=new P,ol=new P,Eo=new P,al=new P,Ki=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rl.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=Mi.dot(this.direction),c=-Mi.dot(So),l=Mi.lengthSq(),h=Math.abs(1-o*o),A,f,u,m;if(h>0)if(A=o*c-a,f=o*a-c,m=r*h,A>=0)if(f>=-m)if(f<=m){let g=1/h;A*=g,f*=g,u=A*(A+o*f+2*a)+f*(o*A+f+2*c)+l}else f=r,A=Math.max(0,-(o*f+a)),u=-A*A+f*(f+2*c)+l;else f=-r,A=Math.max(0,-(o*f+a)),u=-A*A+f*(f+2*c)+l;else f<=-m?(A=Math.max(0,-(-o*r+a)),f=A>0?-r:Math.min(Math.max(-r,-c),r),u=-A*A+f*(f+2*c)+l):f<=m?(A=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(A=Math.max(0,-(o*r+a)),f=A>0?r:Math.min(Math.max(-r,-c),r),u=-A*A+f*(f+2*c)+l);else f=o>0?-r:r,A=Math.max(0,-(o*f+a)),u=-A*A+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(rl).addScaledVector(So,f),u}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(t.min.z-f.z)*A,c=(t.max.z-f.z)*A):(a=(t.max.z-f.z)*A,c=(t.min.z-f.z)*A),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){ol.subVectors(e,t),Eo.subVectors(n,t),al.crossVectors(ol,Eo);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let c=a*this.direction.dot(Eo.crossVectors(Mi,Eo));if(c<0)return null;let l=a*this.direction.dot(ol.cross(Mi));if(l<0||c+l>o)return null;let h=-a*Mi.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,A,f,u,m,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,A,f,u,m,g,p)}set(t,e,n,s,r,o,a,c,l,h,A,f,u,m,g,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=A,d[14]=f,d[3]=u,d[7]=m,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*A,m=a*h,g=a*A;e[0]=c*h,e[4]=-c*A,e[8]=l,e[1]=u+m*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,u=c*A,m=l*h,g=l*A;e[0]=f+g*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*A,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,u=c*A,m=l*h,g=l*A;e[0]=f-g*a,e[4]=-o*A,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,u=o*A,m=a*h,g=a*A;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+g,e[1]=c*A,e[5]=g*l+f,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,u=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=g-f*A,e[8]=m*A+u,e[1]=A,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*A+m,e[10]=f-g*A}else if(t.order==="XZY"){let f=o*c,u=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=-A,e[8]=l*h,e[1]=f*A+g,e[5]=o*h,e[9]=u*A-m,e[2]=m*A-u,e[6]=a*h,e[10]=g*A+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),wi.crossVectors(n,en),wi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),wi.crossVectors(n,en)),wi.normalize(),To.crossVectors(en,wi),s[0]=wi.x,s[4]=To.x,s[8]=en.x,s[1]=wi.y,s[5]=To.y,s[9]=en.y,s[2]=wi.z,s[6]=To.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],A=n[5],f=n[9],u=n[13],m=n[2],g=n[6],p=n[10],d=n[14],v=n[3],x=n[7],B=n[11],b=n[15],w=s[0],E=s[4],R=s[8],y=s[12],_=s[1],T=s[5],U=s[9],H=s[13],z=s[2],F=s[6],k=s[10],N=s[14],D=s[3],G=s[7],rt=s[11],pt=s[15];return r[0]=o*w+a*_+c*z+l*D,r[4]=o*E+a*T+c*F+l*G,r[8]=o*R+a*U+c*k+l*rt,r[12]=o*y+a*H+c*N+l*pt,r[1]=h*w+A*_+f*z+u*D,r[5]=h*E+A*T+f*F+u*G,r[9]=h*R+A*U+f*k+u*rt,r[13]=h*y+A*H+f*N+u*pt,r[2]=m*w+g*_+p*z+d*D,r[6]=m*E+g*T+p*F+d*G,r[10]=m*R+g*U+p*k+d*rt,r[14]=m*y+g*H+p*N+d*pt,r[3]=v*w+x*_+B*z+b*D,r[7]=v*E+x*T+B*F+b*G,r[11]=v*R+x*U+B*k+b*rt,r[15]=v*y+x*H+B*N+b*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],A=t[6],f=t[10],u=t[14],m=t[3],g=t[7],p=t[11],d=t[15];return m*(+r*c*A-s*l*A-r*a*f+n*l*f+s*a*u-n*c*u)+g*(+e*c*u-e*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+p*(+e*l*A-e*a*u-r*o*A+n*o*u+r*a*h-n*l*h)+d*(-s*a*h-e*c*A+e*a*f+s*o*A-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],A=t[9],f=t[10],u=t[11],m=t[12],g=t[13],p=t[14],d=t[15],v=A*p*l-g*f*l+g*c*u-a*p*u-A*c*d+a*f*d,x=m*f*l-h*p*l-m*c*u+o*p*u+h*c*d-o*f*d,B=h*g*l-m*A*l+m*a*u-o*g*u-h*a*d+o*A*d,b=m*A*c-h*g*c-m*a*f+o*g*f+h*a*p-o*A*p,w=e*v+n*x+s*B+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(g*f*r-A*p*r-g*s*u+n*p*u+A*s*d-n*f*d)*E,t[2]=(a*p*r-g*c*r+g*s*l-n*p*l-a*s*d+n*c*d)*E,t[3]=(A*c*r-a*f*r-A*s*l+n*f*l+a*s*u-n*c*u)*E,t[4]=x*E,t[5]=(h*p*r-m*f*r+m*s*u-e*p*u-h*s*d+e*f*d)*E,t[6]=(m*c*r-o*p*r-m*s*l+e*p*l+o*s*d-e*c*d)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*u+e*c*u)*E,t[8]=B*E,t[9]=(m*A*r-h*g*r-m*n*u+e*g*u+h*n*d-e*A*d)*E,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*A*r-h*n*l+e*A*l+o*n*u-e*a*u)*E,t[12]=b*E,t[13]=(h*g*s-m*A*s+m*n*f-e*g*f-h*n*p+e*A*p)*E,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*p-e*a*p)*E,t[15]=(o*A*s-h*a*s+h*n*c-e*A*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,A=a+a,f=r*l,u=r*h,m=r*A,g=o*h,p=o*A,d=a*A,v=c*l,x=c*h,B=c*A,b=n.x,w=n.y,E=n.z;return s[0]=(1-(g+d))*b,s[1]=(u+B)*b,s[2]=(m-x)*b,s[3]=0,s[4]=(u-B)*w,s[5]=(1-(f+d))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(m+x)*E,s[9]=(p-v)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let l=1/r,h=1/o,A=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=A,Mn.elements[9]*=A,Mn.elements[10]*=A,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(e-t),A=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Sn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Tr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=A,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2/(e-t),A=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Sn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Tr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=A,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new P,Mn=new ie,Ed=new P(0,0,0),Td=new P(1,1,1),wi=new P,To=new P,en=new P,eA=new ie,nA=new He,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],A=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-A,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eA,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nA.setFromEuler(this),this.setFromQuaternion(nA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,iA=new P,ys=new He,ei=new ie,Do=new P,dr=new P,Pd=new P,Rd=new He,sA=new P(1,0,0),rA=new P(0,1,0),oA=new P(0,0,1),aA={type:"added"},Id={type:"removed"},Cs={type:"childadded",child:null},cl={type:"childremoved",child:null},we=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new rn,n=new He,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Wt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(sA,t)}rotateY(t){return this.rotateOnAxis(rA,t)}rotateZ(t){return this.rotateOnAxis(oA,t)}translateOnAxis(t,e){return iA.copy(t).applyQuaternion(this.quaternion),this.position.add(iA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sA,t)}translateY(t){return this.translateOnAxis(rA,t)}translateZ(t){return this.translateOnAxis(oA,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(dr,Do,this.up):ei.lookAt(Do,dr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ei),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(aA),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(aA),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let A=c[l];r(t.shapes,A)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),A=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),A.length>0&&(n.shapes=A),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new P(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new P,ni=new P,ll=new P,ii=new P,Ms=new P,ws=new P,cA=new P,hl=new P,Al=new P,fl=new P,ul=new Be,dl=new Be,pl=new Be,si=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),ni.subVectors(n,e),ll.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(ni),c=wn.dot(ll),l=ni.dot(ni),h=ni.dot(ll),A=o*l-a*a;if(A===0)return r.set(0,0,0),null;let f=1/A,u=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ul.setScalar(0),dl.setScalar(0),pl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),ni.subVectors(t,e),wn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),wn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,n),ws.subVectors(r,n),hl.subVectors(t,n);let c=Ms.dot(hl),l=ws.dot(hl);if(c<=0&&l<=0)return e.copy(n);Al.subVectors(t,s);let h=Ms.dot(Al),A=ws.dot(Al);if(h>=0&&A<=h)return e.copy(s);let f=c*A-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ms,o);fl.subVectors(t,r);let u=Ms.dot(fl),m=ws.dot(fl);if(m>=0&&u<=m)return e.copy(r);let g=u*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ws,a);let p=h*m-u*A;if(p<=0&&A-h>=0&&u-m>=0)return cA.subVectors(r,s),a=(A-h)/(A-h+(u-m)),e.copy(s).addScaledVector(cA,a);let d=1/(p+g+f);return o=g*d,a=f*d,e.copy(n).addScaledVector(Ms,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=eh(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return te.workingToColorSpace(Qe.copy(this),t),Math.round(jt(Qe.r*255,0,255))*65536+Math.round(jt(Qe.g*255,0,255))*256+Math.round(jt(Qe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let A=o-a;switch(l=h<=.5?A/(o+a):A/(2-o-a),o){case n:c=(s-r)/A+(s<r?6:0);break;case s:c=(r-n)/A+2;break;case r:c=(n-s)/A+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Me){te.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Po);let n=Mr(bi.h,Po.h,e),s=Mr(bi.s,Po.s,e),r=Mr(bi.l,Po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ot;Ot.NAMES=_f;var Ud=0,Tn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Yi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},le=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new P,Ro=new ft,Ld=0,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sa&&(t.usage=this.usage),t}};var Rr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fd=0,mn=new ie,gl=new we,bs=new P,nn=new je,pr=new je,Pe=new P,$t=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?Ir:Rr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(nn.min,pr.min),nn.expandByPoint(Pe),Pe.addVectors(nn.max,pr.max),nn.expandByPoint(Pe)):(nn.expandByPoint(pr.min),nn.expandByPoint(pr.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(t,l),Pe.add(bs)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;let l=new P,h=new P,A=new P,f=new ft,u=new ft,m=new ft,g=new P,p=new P;function d(R,y,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),A.fromBufferAttribute(n,_),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,_),h.sub(l),A.sub(l),u.sub(f),m.sub(f);let T=1/(u.x*m.y-m.x*u.y);isFinite(T)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(A,-u.y).multiplyScalar(T),p.copy(A).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(T),a[R].add(g),a[y].add(g),a[_].add(g),c[R].add(p),c[y].add(p),c[_].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){let _=v[R],T=_.start,U=_.count;for(let H=T,z=T+U;H<z;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let x=new P,B=new P,b=new P,w=new P;function E(R){b.fromBufferAttribute(s,R),w.copy(b);let y=a[R];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),B.crossVectors(w,y);let T=B.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,y=v.length;R<y;++R){let _=v[R],T=_.start,U=_.count;for(let H=T,z=T+U;H<z;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,A=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,A=a.normalized,f=new l.constructor(c.length*h),u=0,m=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let d=0;d<h;d++)f[m++]=l[u++]}return new ge(f,h,A)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,A=l.length;h<A;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let A=0,f=l.length;A<f;A++){let u=l[A];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],A=r[l];for(let f=0,u=A.length;f<u;f++)h.push(A[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let A=o[l];this.addGroup(A.start,A.count,A.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lA=new ie,Vi=new Ki,Io=new kn,hA=new P,Uo=new P,Lo=new P,Fo=new P,Bl=new P,Qo=new P,AA=new P,No=new P,kt=class extends we{constructor(t=new $t,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],A=r[c];h!==0&&(Bl.fromBufferAttribute(A,t),o?Qo.addScaledVector(Bl,h):Qo.addScaledVector(Bl.sub(e),h))}e.add(Qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Io.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Io,hA)===null||Vi.origin.distanceToSquared(hA)>(t.far-t.near)**2))&&(lA.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(lA),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let p=f[m],d=o[p.materialIndex],v=Math.max(p.start,u.start),x=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let B=v,b=x;B<b;B+=3){let w=a.getX(B),E=a.getX(B+1),R=a.getX(B+2);s=zo(this,d,t,n,l,h,A,w,E,R),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=m,d=g;p<d;p+=3){let v=a.getX(p),x=a.getX(p+1),B=a.getX(p+2);s=zo(this,o,t,n,l,h,A,v,x,B),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let p=f[m],d=o[p.materialIndex],v=Math.max(p.start,u.start),x=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let B=v,b=x;B<b;B+=3){let w=B,E=B+1,R=B+2;s=zo(this,d,t,n,l,h,A,w,E,R),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=m,d=g;p<d;p+=3){let v=p,x=p+1,B=p+2;s=zo(this,o,t,n,l,h,A,v,x,B),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,o,a){let c;if(t.side===Le?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Fo);let h=Qd(i,t,e,n,Uo,Lo,Fo,AA);if(h){let A=new P;si.getBarycoord(AA,Uo,Lo,Fo,A),s&&(h.uv=si.getInterpolatedAttribute(s,a,c,l,A,new ft)),r&&(h.uv1=si.getInterpolatedAttribute(r,a,c,l,A,new ft)),o&&(h.normal=si.getInterpolatedAttribute(o,a,c,l,A,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};si.getNormal(Uo,Lo,Fo,f.normal),h.face=f,h.barycoord=A}return h}var Ue=class i extends $t{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],A=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(A,2));function m(g,p,d,v,x,B,b,w,E,R,y){let _=B/E,T=b/R,U=B/2,H=b/2,z=w/2,F=E+1,k=R+1,N=0,D=0,G=new P;for(let rt=0;rt<k;rt++){let pt=rt*T-H;for(let K=0;K<F;K++){let ot=K*_-U;G[g]=ot*v,G[p]=pt*x,G[d]=z,l.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[d]=w>0?1:-1,h.push(G.x,G.y,G.z),A.push(K/E),A.push(1-rt/R),N+=1}}for(let rt=0;rt<R;rt++)for(let pt=0;pt<E;pt++){let K=f+pt+F*rt,ot=f+pt+F*(rt+1),nt=f+(pt+1)+F*(rt+1),wt=f+(pt+1)+F*rt;c.push(K,ot,wt),c.push(ot,nt,wt),D+=6}a.addGroup(u,D,y),u+=D,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var yf={clone:rs,merge:Ne},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ur=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new P,fA=new ft,uA=new ft,ye=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,fA,uA),e.subVectors(uA,fA)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,Es=1,ca=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Ss,Es,t,e);s.layers=this.layers,this.add(s);let r=new ye(Ss,Es,t,e);r.layers=this.layers,this.add(r);let o=new ye(Ss,Es,t,e);o.layers=this.layers,this.add(o);let a=new ye(Ss,Es,t,e);a.layers=this.layers,this.add(a);let c=new ye(Ss,Es,t,e);c.layers=this.layers,this.add(c);let l=new ye(Ss,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,A=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(A,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lr=class extends Ve{constructor(t=[],e=is,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:hi});r.uniforms.tEquirect.value=e;let o=new kt(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=En),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sn=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],A=l.joints["thumb-tip"],f=h.position.distanceTo(A.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ji=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ci=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sa,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ke=new P,Fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hs=class extends Tn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ts,mr=new P,Ds=new P,Ps=new P,Rs=new ft,gr=new ft,Cf=new ie,Oo=new P,Br=new P,ko=new P,dA=new ft,xl=new ft,pA=new ft,Qr=class extends we{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Fr(n,3,0,!1)),Ts.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ho(Oo.set(-.5,-.5,0),Ps,o,Ds,s,r),Ho(Br.set(.5,-.5,0),Ps,o,Ds,s,r),Ho(ko.set(.5,.5,0),Ps,o,Ds,s,r),dA.set(0,0),xl.set(1,0),pA.set(1,1);let a=t.ray.intersectTriangle(Oo,Br,ko,!1,mr);if(a===null&&(Ho(Br.set(-.5,.5,0),Ps,o,Ds,s,r),xl.set(0,1),a=t.ray.intersectTriangle(Oo,ko,Br,!1,mr),a===null))return;let c=t.ray.origin.distanceTo(mr);c<t.near||c>t.far||e.push({distance:c,point:mr.clone(),uv:si.getInterpolation(mr,Oo,Br,ko,dA,xl,pA,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ho(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*Rs.x-s*Rs.y,gr.y=s*Rs.x+r*Rs.y):gr.copy(Rs),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(Cf)}var Aa=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,h=qe,A,f){super(null,o,a,c,l,h,s,r,A,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ie,mA=new ie,Vo=[],gA=new je,Hd=new ie,xr=new kt,vr=new kn,zr=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),gA.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(gA)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),vr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),mA.multiplyMatrices(n,Is),xr.matrixWorld=mA,xr.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let c=Vo[o];c.instanceId=r,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,Ya,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vl=new P,Vd=new P,Gd=new Wt,gn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(Vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new kn,Wd=new ft(.5,.5),Go=new P,Vs=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],A=r[5],f=r[6],u=r[7],m=r[8],g=r[9],p=r[10],d=r[11],v=r[12],x=r[13],B=r[14],b=r[15];if(s[0].setComponents(l-o,u-h,d-m,b-v).normalize(),s[1].setComponents(l+o,u+h,d+m,b+v).normalize(),s[2].setComponents(l+a,u+A,d+g,b+x).normalize(),s[3].setComponents(l-a,u-A,d-g,b-x).normalize(),n)s[4].setComponents(c,f,p,B).normalize(),s[5].setComponents(l-c,u-f,d-p,b-B).normalize();else if(s[4].setComponents(l-c,u-f,d-p,b-B).normalize(),e===Sn)s[5].setComponents(l+c,u+f,d+p,b+B).normalize();else if(e===Tr)s[5].setComponents(c,f,p,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Wd.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bn=class extends Tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fa=new P,ua=new P,BA=new ie,_r=new Ki,Wo=new kn,_l=new P,xA=new P,Dn=class extends we{constructor(t=new $t,e=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fa.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fa.distanceTo(ua);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;BA.copy(s).invert(),_r.copy(t.ray).applyMatrix4(BA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=u,p=m-1;g<p;g+=l){let d=h.getX(g),v=h.getX(g+1),x=Xo(this,t,_r,c,d,v,g);x&&e.push(x)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(u),d=Xo(this,t,_r,c,g,p,m-1);d&&e.push(d)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,p=m-1;g<p;g+=l){let d=Xo(this,t,_r,c,g,g+1,g);d&&e.push(d)}if(this.isLineLoop){let g=Xo(this,t,_r,c,m-1,u,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(fa.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(fa,ua,_l,xA)>n)return;_l.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_l);if(!(l<t.near||l>t.far))return{distance:l,point:xA.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vA=new P,_A=new P,da=class extends Dn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vA.fromBufferAttribute(e,s),_A.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vA.distanceTo(_A);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Di=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yA=new ie,Dl=new Ki,Yo=new kn,qo=new P,Zi=class extends we{constructor(t=new $t,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;yA.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(yA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,A=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=f,g=u;m<g;m++){let p=l.getX(m);qo.fromBufferAttribute(A,p),CA(qo,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(A.count,o.start+o.count);for(let m=f,g=u;m<g;m++)qo.fromBufferAttribute(A,m),CA(qo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function CA(i,t,e,n,s,r,o){let a=Dl.distanceSqToPoint(i);if(a<e){let c=new P;Dl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends Ve{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Or=class extends Ve{constructor(t,e,n=Ui,s,r,o,a=qe,c=qe,l,h=Fs,A=1){if(h!==Fs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:A};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var $i=class i extends $t{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let A=0,f=3;A<=e;A++,f+=3){let u=n+A/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let A=1;A<=e;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class i extends $t{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],f=[],u=[],m=0,g=[],p=n/2,d=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(A,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function v(){let B=new P,b=new P,w=0,E=(e-t)/n;for(let R=0;R<=r;R++){let y=[],_=R/r,T=_*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,z=H*c+a,F=Math.sin(z),k=Math.cos(z);b.x=T*F,b.y=-_*n+p,b.z=T*k,A.push(b.x,b.y,b.z),B.set(F,E,k).normalize(),f.push(B.x,B.y,B.z),u.push(H,1-_),y.push(m++)}g.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let _=g[y][R],T=g[y+1][R],U=g[y+1][R+1],H=g[y][R+1];(t>0||y!==0)&&(h.push(_,T,H),w+=3),(e>0||y!==r-1)&&(h.push(T,U,H),w+=3)}l.addGroup(d,w,0),d+=w}function x(B){let b=m,w=new ft,E=new P,R=0,y=B===!0?t:e,_=B===!0?1:-1;for(let U=1;U<=s;U++)A.push(0,p*_,0),f.push(0,_,0),u.push(.5,.5),m++;let T=m;for(let U=0;U<=s;U++){let z=U/s*c+a,F=Math.cos(z),k=Math.sin(z);E.x=y*k,E.y=p*_,E.z=y*F,A.push(E.x,E.y,E.z),f.push(0,_,0),w.x=F*.5+.5,w.y=k*.5*_+.5,u.push(w.x,w.y),m++}for(let U=0;U<s;U++){let H=b+U,z=T+U;B===!0?h.push(z,z+1,H):h.push(z+1,z,H),R+=3}l.addGroup(d,R,B===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class i extends $t{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new P,B=new P,b=new P;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],B),u(e[w+2],b),c(x,B,b,v)}function c(v,x,B,b){let w=b+1,E=[];for(let R=0;R<=w;R++){E[R]=[];let y=v.clone().lerp(B,R/w),_=x.clone().lerp(B,R/w),T=w-R;for(let U=0;U<=T;U++)U===0&&R===w?E[R][U]=y:E[R][U]=y.clone().lerp(_,U/T)}for(let R=0;R<w;R++)for(let y=0;y<2*(w-R)-1;y++){let _=Math.floor(y/2);y%2===0?(f(E[R][_+1]),f(E[R+1][_]),f(E[R][_])):(f(E[R][_+1]),f(E[R+1][_+1]),f(E[R+1][_]))}}function l(v){let x=new P;for(let B=0;B<r.length;B+=3)x.x=r[B+0],x.y=r[B+1],x.z=r[B+2],x.normalize().multiplyScalar(v),r[B+0]=x.x,r[B+1]=x.y,r[B+2]=x.z}function h(){let v=new P;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let B=p(v)/2/Math.PI+.5,b=d(v)/Math.PI+.5;o.push(B,1-b)}m(),A()}function A(){for(let v=0;v<o.length;v+=6){let x=o[v+0],B=o[v+2],b=o[v+4],w=Math.max(x,B,b),E=Math.min(x,B,b);w>.9&&E<.1&&(x<.2&&(o[v+0]+=1),B<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,x){let B=v*3;x.x=t[B+0],x.y=t[B+1],x.z=t[B+2]}function m(){let v=new P,x=new P,B=new P,b=new P,w=new ft,E=new ft,R=new ft;for(let y=0,_=0;y<r.length;y+=9,_+=6){v.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),B.set(r[y+6],r[y+7],r[y+8]),w.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),b.copy(v).add(x).add(B).divideScalar(3);let T=p(b);g(w,_+0,v,T),g(E,_+2,x,T),g(R,_+4,B,T)}}function g(v,x,B,b){b<0&&v.x===1&&(o[x]=v.x-1),B.x===0&&B.z===0&&(o[x]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Vr=class i extends pa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ie;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),A=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),A<=l&&(l=A,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(jt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gs=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),A=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*A+this.aX,l=f*A+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ma=class extends Gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,A){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+A)+(c-a)/A;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new P,yl=new sh,Cl=new sh,Ml=new sh,ga=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),l=jo);let A=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(A),u),g=Math.pow(A.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),yl.initNonuniformCatmullRom(l.x,A.x,f.x,h.x,m,g,p),Cl.initNonuniformCatmullRom(l.y,A.y,f.y,h.y,m,g,p),Ml.initNonuniformCatmullRom(l.z,A.z,f.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,A.x,f.x,h.x,this.tension),Cl.initCatmullRom(l.y,A.y,f.y,h.y,this.tension),Ml.initCatmullRom(l.z,A.z,f.z,h.z,this.tension));return n.set(yl.calc(c),Cl.calc(c),Ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function MA(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Xd(i,t){let e=1-i;return e*e*t}function Yd(i,t){return 2*(1-i)*i*t}function qd(i,t){return i*i*t}function wr(i,t,e,n){return Xd(i,t)+Yd(i,e)+qd(i,n)}function jd(i,t){let e=1-i;return e*e*e*t}function Kd(i,t){let e=1-i;return 3*e*e*i*t}function Jd(i,t){return 3*(1-i)*i*i*t}function Zd(i,t){return i*i*i*t}function br(i,t,e,n,s){return jd(i,t)+Kd(i,e)+Jd(i,n)+Zd(i,s)}var Gr=class extends an{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends an{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends an{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends an{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends an{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends an{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],A=s[o>s.length-3?s.length-1:o+2];return n.set(MA(a,c.x,l.x,h.x,A.x),MA(a,c.y,l.y,h.y,A.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:ga,CubicBezierCurve:Gr,CubicBezierCurve3:Ba,EllipseCurve:Gs,LineCurve:Wr,LineCurve3:xa,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:va,SplineCurve:Yr}),_a=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}},qr=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Gs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let A=l.getPoint(0);A.equals(this.currentPoint)||this.lineTo(A.x,A.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ws=class extends qr{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qr().fromJSON(s))}return this}};function $d(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=sp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,A=-1/0;for(let f=e;f<s;f+=e){let u=i[f],m=i[f+1];u<a&&(a=u),m<c&&(c=m),u>h&&(h=u),m>A&&(A=m)}l=Math.max(h-a,A-c),l=l!==0?32767/l:0}return jr(r,o,e,a,c,l,0),o}function Mf(i,t,e,n,s){let r;if(s===pp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wA(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wA(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Jr(r),r=r.next),r}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||me(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&lp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ep(i,n,s,r):tp(i)){t.push(c.i,i.i,l.i),Jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=np(ts(i),t),jr(i,t,e,n,s,r,2)):o===2&&ip(i,t,e,n,s,r):jr(ts(i),t,e,n,s,r,1);break}}}function tp(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),A=Math.min(a,c,l),f=Math.max(s,r,o),u=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=A&&m.y<=u&&yr(s,a,r,c,o,l,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ep(i,t,e,n){let s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,A=r.y,f=o.y,u=Math.min(a,c,l),m=Math.min(h,A,f),g=Math.max(a,c,l),p=Math.max(h,A,f),d=Rl(u,m,t,e,n),v=Rl(g,p,t,e,n),x=i.prevZ,B=i.nextZ;for(;x&&x.z>=d&&B&&B.z<=v;){if(x.x>=u&&x.x<=g&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&yr(a,h,c,A,l,f,x.x,x.y)&&me(x.prev,x,x.next)>=0||(x=x.prevZ,B.x>=u&&B.x<=g&&B.y>=m&&B.y<=p&&B!==s&&B!==o&&yr(a,h,c,A,l,f,B.x,B.y)&&me(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;x&&x.z>=d;){if(x.x>=u&&x.x<=g&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&yr(a,h,c,A,l,f,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;B&&B.z<=v;){if(B.x>=u&&B.x<=g&&B.y>=m&&B.y<=p&&B!==s&&B!==o&&yr(a,h,c,A,l,f,B.x,B.y)&&me(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xs(n,s)&&bf(n,e,e.next,s)&&Kr(n,s)&&Kr(s,n)&&(t.push(n.i,e.i,s.i),Jr(e),Jr(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function ip(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fp(o,a)){let c=Sf(o,a);o=ts(o,o.next),c=ts(c,c.next),jr(o,t,e,n,s,r,0),jr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Mf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ap(l))}s.sort(rp);for(let r=0;r<s.length;r++)e=op(s[r],e);return e}function rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function op(i,t){let e=ap(i,t);if(!e)return t;let n=Sf(e,i);return ts(n,n.next),ts(e,e.next)}function ap(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let A=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(A<=n&&A>r&&(r=A,o=e.x<e.next.x?e:e.next,A===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&wf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let A=Math.abs(s-e.y)/(n-e.x);Kr(e,i)&&(A<h||A===h&&(e.x>o.x||e.x===o.x&&cp(o,e)))&&(o=e,h=A)}e=e.next}while(e!==a);return o}function cp(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function lp(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&wf(i,t,e,n,s,r,o,a)}function fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!up(i,t)&&(Kr(i,t)&&Kr(t,i)&&dp(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Xs(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function bf(i,t,e,n){let s=Jo(me(i,t,e)),r=Jo(me(i,t,n)),o=Jo(me(e,n,i)),a=Jo(me(e,n,t));return!!(s!==r&&o!==a||s===0&&Ko(i,e,t)||r===0&&Ko(i,n,t)||o===0&&Ko(e,i,n)||a===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function up(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function dp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sf(i,t){let e=Il(i.i,i.x,i.y),n=Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wA(i,t,e,n){let s=Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ul=class{static triangulate(t,e,n=2){return $d(t,e,n)}},Xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bA(t),SA(n,t);let o=t.length;e.forEach(bA);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,SA(n,e[c]);let a=Ul.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bA(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function SA(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zr=class i extends $t{constructor(t=new Ws([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,A=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:mp,x,B=!1,b,w,E,R;d&&(x=d.getSpacedPoints(h),B=!0,f=!1,b=d.computeFrenetFrames(h,!1),w=new P,E=new P,R=new P),f||(p=0,u=0,m=0,g=0);let y=a.extractPoints(l),_=y.shape,T=y.holes;if(!Xi.isClockWise(_)){_=_.reverse();for(let it=0,tt=T.length;it<tt;it++){let Z=T[it];Xi.isClockWise(Z)&&(T[it]=Z.reverse())}}function H(it){let Z=10000000000000001e-36,$=it[0];for(let gt=1;gt<=it.length;gt++){let at=gt%it.length,Bt=it[at],Vt=Bt.x-$.x,Ht=Bt.y-$.y,S=Vt*Vt+Ht*Ht,C=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs($.x),Math.abs($.y)),V=Z*C*C;if(S<=V){it.splice(at,1),gt--;continue}$=Bt}}H(_),T.forEach(H);let z=T.length,F=_;for(let it=0;it<z;it++){let tt=T[it];_=_.concat(tt)}function k(it,tt,Z){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(tt,Z)}let N=_.length;function D(it,tt,Z){let $,gt,at,Bt=it.x-tt.x,Vt=it.y-tt.y,Ht=Z.x-it.x,S=Z.y-it.y,C=Bt*Bt+Vt*Vt,V=Bt*S-Vt*Ht;if(Math.abs(V)>Number.EPSILON){let q=Math.sqrt(C),st=Math.sqrt(Ht*Ht+S*S),j=tt.x-Vt/q,It=tt.y+Bt/q,dt=Z.x-S/st,Tt=Z.y+Ht/st,Dt=((dt-j)*S-(Tt-It)*Ht)/(Bt*S-Vt*Ht);$=j+Bt*Dt-it.x,gt=It+Vt*Dt-it.y;let ct=$*$+gt*gt;if(ct<=2)return new ft($,gt);at=Math.sqrt(ct/2)}else{let q=!1;Bt>Number.EPSILON?Ht>Number.EPSILON&&(q=!0):Bt<-Number.EPSILON?Ht<-Number.EPSILON&&(q=!0):Math.sign(Vt)===Math.sign(S)&&(q=!0),q?($=-Vt,gt=Bt,at=Math.sqrt(C)):($=Bt,gt=Vt,at=Math.sqrt(C/2))}return new ft($/at,gt/at)}let G=[];for(let it=0,tt=F.length,Z=tt-1,$=it+1;it<tt;it++,Z++,$++)Z===tt&&(Z=0),$===tt&&($=0),G[it]=D(F[it],F[Z],F[$]);let rt=[],pt,K=G.concat();for(let it=0,tt=z;it<tt;it++){let Z=T[it];pt=[];for(let $=0,gt=Z.length,at=gt-1,Bt=$+1;$<gt;$++,at++,Bt++)at===gt&&(at=0),Bt===gt&&(Bt=0),pt[$]=D(Z[$],Z[at],Z[Bt]);rt.push(pt),K=K.concat(pt)}let ot;if(p===0)ot=Xi.triangulateShape(F,T);else{let it=[],tt=[];for(let Z=0;Z<p;Z++){let $=Z/p,gt=u*Math.cos($*Math.PI/2),at=m*Math.sin($*Math.PI/2)+g;for(let Bt=0,Vt=F.length;Bt<Vt;Bt++){let Ht=k(F[Bt],G[Bt],at);mt(Ht.x,Ht.y,-gt),$===0&&it.push(Ht)}for(let Bt=0,Vt=z;Bt<Vt;Bt++){let Ht=T[Bt];pt=rt[Bt];let S=[];for(let C=0,V=Ht.length;C<V;C++){let q=k(Ht[C],pt[C],at);mt(q.x,q.y,-gt),$===0&&S.push(q)}$===0&&tt.push(S)}}ot=Xi.triangulateShape(it,tt)}let nt=ot.length,wt=m+g;for(let it=0;it<N;it++){let tt=f?k(_[it],K[it],wt):_[it];B?(E.copy(b.normals[0]).multiplyScalar(tt.x),w.copy(b.binormals[0]).multiplyScalar(tt.y),R.copy(x[0]).add(E).add(w),mt(R.x,R.y,R.z)):mt(tt.x,tt.y,0)}for(let it=1;it<=h;it++)for(let tt=0;tt<N;tt++){let Z=f?k(_[tt],K[tt],wt):_[tt];B?(E.copy(b.normals[it]).multiplyScalar(Z.x),w.copy(b.binormals[it]).multiplyScalar(Z.y),R.copy(x[it]).add(E).add(w),mt(R.x,R.y,R.z)):mt(Z.x,Z.y,A/h*it)}for(let it=p-1;it>=0;it--){let tt=it/p,Z=u*Math.cos(tt*Math.PI/2),$=m*Math.sin(tt*Math.PI/2)+g;for(let gt=0,at=F.length;gt<at;gt++){let Bt=k(F[gt],G[gt],$);mt(Bt.x,Bt.y,A+Z)}for(let gt=0,at=T.length;gt<at;gt++){let Bt=T[gt];pt=rt[gt];for(let Vt=0,Ht=Bt.length;Vt<Ht;Vt++){let S=k(Bt[Vt],pt[Vt],$);B?mt(S.x,S.y+x[h-1].y,x[h-1].x+Z):mt(S.x,S.y,A+Z)}}}Y(),J();function Y(){let it=s.length/3;if(f){let tt=0,Z=N*tt;for(let $=0;$<nt;$++){let gt=ot[$];vt(gt[2]+Z,gt[1]+Z,gt[0]+Z)}tt=h+p*2,Z=N*tt;for(let $=0;$<nt;$++){let gt=ot[$];vt(gt[0]+Z,gt[1]+Z,gt[2]+Z)}}else{for(let tt=0;tt<nt;tt++){let Z=ot[tt];vt(Z[2],Z[1],Z[0])}for(let tt=0;tt<nt;tt++){let Z=ot[tt];vt(Z[0]+N*h,Z[1]+N*h,Z[2]+N*h)}}n.addGroup(it,s.length/3-it,0)}function J(){let it=s.length/3,tt=0;ut(F,tt),tt+=F.length;for(let Z=0,$=T.length;Z<$;Z++){let gt=T[Z];ut(gt,tt),tt+=gt.length}n.addGroup(it,s.length/3-it,1)}function ut(it,tt){let Z=it.length;for(;--Z>=0;){let $=Z,gt=Z-1;gt<0&&(gt=it.length-1);for(let at=0,Bt=h+p*2;at<Bt;at++){let Vt=N*at,Ht=N*(at+1),S=tt+$+Vt,C=tt+gt+Vt,V=tt+gt+Ht,q=tt+$+Ht;Xt(S,C,V,q)}}}function mt(it,tt,Z){c.push(it),c.push(tt),c.push(Z)}function vt(it,tt,Z){ee(it),ee(tt),ee(Z);let $=s.length/3,gt=v.generateTopUV(n,s,$-3,$-2,$-1);I(gt[0]),I(gt[1]),I(gt[2])}function Xt(it,tt,Z,$){ee(it),ee(tt),ee($),ee(tt),ee(Z),ee($);let gt=s.length/3,at=v.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);I(at[0]),I(at[1]),I(at[3]),I(at[1]),I(at[2]),I(at[3])}function ee(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function I(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,t.options)}},mp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],A=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-A),new ft(f,1-m),new ft(g,1-d)]:[new ft(a,1-c),new ft(h,1-A),new ft(u,1-m),new ft(p,1-d)]}};function gp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xn=class i extends $t{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,A=t/a,f=e/c,u=[],m=[],g=[],p=[];for(let d=0;d<h;d++){let v=d*f-o;for(let x=0;x<l;x++){let B=x*A-r;m.push(B,-v,0),g.push(0,0,1),p.push(x/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let x=v+l*d,B=v+l*(d+1),b=v+1+l*(d+1),w=v+1+l*d;u.push(x,B,w),u.push(B,b,w)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$r=class i extends $t{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],A=t,f=(e-t)/s,u=new P,m=new ft;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let d=r+p/n*o;u.x=A*Math.cos(d),u.y=A*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}A+=f}for(let g=0;g<s;g++){let p=g*(n+1);for(let d=0;d<n;d++){let v=d+p,x=v,B=v+n+1,b=v+n+2,w=v+1;a.push(x,B,w),a.push(B,b,w)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ge=class i extends $t{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],A=new P,f=new P,u=[],m=[],g=[],p=[];for(let d=0;d<=n;d++){let v=[],x=d/n,B=0;d===0&&o===0?B=.5/e:d===n&&c===Math.PI&&(B=-.5/e);for(let b=0;b<=e;b++){let w=b/e;A.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),A.y=t*Math.cos(o+x*a),A.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),m.push(A.x,A.y,A.z),f.copy(A).normalize(),g.push(f.x,f.y,f.z),p.push(w+B,1-x),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let x=h[d][v+1],B=h[d][v],b=h[d+1][v],w=h[d+1][v+1];(d!==0||o>0)&&u.push(x,B,w),(d!==n-1||c<Math.PI)&&u.push(B,b,w)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class i extends $t{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,A=new P,f=new P;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let g=m/s*r,p=u/n*Math.PI*2;A.x=(t+e*Math.cos(p))*Math.cos(g),A.y=(t+e*Math.cos(p))*Math.sin(g),A.z=e*Math.sin(p),a.push(A.x,A.y,A.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(A,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let g=(s+1)*u+m-1,p=(s+1)*(u-1)+m-1,d=(s+1)*(u-1)+m,v=(s+1)*u+m;o.push(g,p,v),o.push(p,d,v)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var be=class extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ya=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var eo=class extends Bn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Zo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,a=2*e-n;break;case El:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case El:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,A=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),g=m*m,p=g*m,d=-f*p+2*f*g-f*m,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,x=(-1-u)*p+(1.5+u)*g+.5*m,B=u*p-u*g;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+v*o[l+b]+x*o[c+b]+B*o[A+b];return r}},wa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),A=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*A+o[c+f]*h;return r}},ba=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let A=a*n,f=A-n,u=A+n;for(let m=0;m!==n;++m){let g=e[A+m];if(g!==e[f+m]||g!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let A=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[A+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=ia;var Pi=class extends cn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Sr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var Ea=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Ta=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)He.slerpFlat(r,0,o,l-a,o,l,c);return r}},no=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends cn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Sr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";var Pa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,A){return l.push(h,A),this},this.removeHandler=function(h){let A=l.indexOf(h);return A!==-1&&l.splice(A,2),this},this.getHandler=function(h){for(let A=0,f=l.length;A<f;A+=2){let u=l[A],m=l[A+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ef=new Pa,Ra=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},li=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wl=new ie,EA=new P,TA=new P,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;EA.setFromMatrixPosition(t.matrixWorld),e.position.copy(EA),TA.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(TA),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var so=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fl=class extends Ll{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ia=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rh="\\[\\]\\.:\\/",xp=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",vp="[^"+rh.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",oh),yp=/(WCOD+)?/.source.replace("WCOD",vp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),wp=new RegExp("^"+_p+yp+Cp+Mp+"$"),bp=["material","materials","bones","map"],Ql=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ql;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var DA=new ie,ns=class{constructor(t,e,n=0,s=1/0){this.ray=new Ki(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return DA.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(DA),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(PA),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(PA),n}};function PA(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nl(r[o],t,e,!0)}}var ro=class extends da{constructor(t=10,e=10,n=4473924,s=8947848){n=new Ot(n),s=new Ot(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,u=0,m=-a;f<=e;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let g=f===r?n:s;g.toArray(l,u),u+=3,g.toArray(l,u),u+=3,g.toArray(l,u),u+=3,g.toArray(l,u),u+=3}let h=new $t;h.setAttribute("position",new Kt(c,3)),h.setAttribute("color",new Kt(l,3));let A=new Bn({vertexColors:!0,toneMapped:!1});super(h,A),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function ah(i,t,e,n){let s=Sp(n);switch(e){case jl:return i*t;case Ya:return i*t/s.components*s.byteLength;case qa:return i*t/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case $a:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(i){switch(i){case In:case Wl:return{byteLength:1,components:1};case qs:case Xl:case js:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Ui:case Ga:case Un:return{byteLength:4,components:1};case Yl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,A=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:A}}function n(a,c,l){let h=c.array,A=c.updateRanges;if(i.bindBuffer(l,a),A.length===0)i.bufferSubData(l,0,h);else{A.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<A.length;u++){let m=A[f],g=A[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,A[f]=g)}A.length=f+1;for(let u=0,m=A.length;u<m;u++){let g=A[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$p=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,em=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,d0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Y0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,K0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J0=`#define PHONG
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
}`,Z0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$0=`#define STANDARD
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
}`,tg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ag=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Dp,alphahash_pars_fragment:Pp,alphamap_fragment:Rp,alphamap_pars_fragment:Ip,alphatest_fragment:Up,alphatest_pars_fragment:Lp,aomap_fragment:Fp,aomap_pars_fragment:Qp,batching_pars_vertex:Np,batching_vertex:zp,begin_vertex:Op,beginnormal_vertex:kp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:qp,color_fragment:jp,color_pars_fragment:Kp,color_pars_vertex:Jp,color_vertex:Zp,common:$p,cube_uv_reflection_fragment:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:hm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:ym,envmap_vertex:fm,fog_vertex:um,fog_pars_vertex:dm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:Bm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:vm,lights_pars_begin:_m,lights_toon_fragment:Cm,lights_toon_pars_fragment:Mm,lights_phong_fragment:wm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:Dm,lights_fragment_end:Pm,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Lm,map_fragment:Fm,map_pars_fragment:Qm,map_particle_fragment:Nm,map_particle_pars_fragment:zm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:km,morphinstance_vertex:Hm,morphcolor_vertex:Vm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:Ym,normal_fragment_maps:qm,normal_pars_fragment:jm,normal_pars_vertex:Km,normal_vertex:Jm,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:f0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:B0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:_0,tonemapping_pars_fragment:y0,transmission_fragment:C0,transmission_pars_fragment:M0,uv_pars_fragment:w0,uv_pars_vertex:b0,uv_vertex:S0,worldpos_vertex:E0,background_vert:T0,background_frag:D0,backgroundCube_vert:P0,backgroundCube_frag:R0,cube_vert:I0,cube_frag:U0,depth_vert:L0,depth_frag:F0,distanceRGBA_vert:Q0,distanceRGBA_frag:N0,equirect_vert:z0,equirect_frag:O0,linedashed_vert:k0,linedashed_frag:H0,meshbasic_vert:V0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:q0,meshnormal_vert:j0,meshnormal_frag:K0,meshphong_vert:J0,meshphong_frag:Z0,meshphysical_vert:$0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:og,sprite_vert:ag,sprite_frag:cg},_t={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Gn={basic:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([_t.lights,_t.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Gn.physical={uniforms:Ne([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var wc={r:0,b:0,g:0},os=new rn,lg=new ie;function hg(i,t,e,n,s,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,A=null,f=0,u=null;function m(x){let B=x.isScene===!0?x.background:null;return B&&B.isTexture&&(B=(x.backgroundBlurriness>0?e:t).get(B)),B}function g(x){let B=!1,b=m(x);b===null?d(a,c):b&&b.isColor&&(d(b,1),B=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||B)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,B){let b=m(B);b&&(b.isCubeTexture||b.mapping===ao)?(h===void 0&&(h=new kt(new Ue(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:rs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(B.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(os)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==oe,(A!==b||f!==b.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,A=b,f=b.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new kt(new xn(2,2),new on({name:"BackgroundMaterial",uniforms:rs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.toneMapped=te.getTransfer(b.colorSpace)!==oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(A!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,B){x.getRGB(wc,ih(i)),n.buffers.color.setClear(wc.r,wc.g,wc.b,B,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,B=1){a.set(x),c=B,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:g,addToRenderList:p,dispose:v}}function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,T,U,H,z){let F=!1,k=A(H,U,T);r!==k&&(r=k,l(r.object)),F=u(_,H,U,z),F&&m(_,H,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,B(_,T,U,H),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function A(_,T,U){let H=U.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let F=z[T.id];F===void 0&&(F={},z[T.id]=F);let k=F[H];return k===void 0&&(k=f(c()),F[H]=k),k}function f(_){let T=[],U=[],H=[];for(let z=0;z<e;z++)T[z]=0,U[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:H,object:_,attributes:{},index:null}}function u(_,T,U,H){let z=r.attributes,F=T.attributes,k=0,N=U.getAttributes();for(let D in N)if(N[D].location>=0){let rt=z[D],pt=F[D];if(pt===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),rt===void 0||rt.attribute!==pt||pt&&rt.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function m(_,T,U,H){let z={},F=T.attributes,k=0,N=U.getAttributes();for(let D in N)if(N[D].location>=0){let rt=F[D];rt===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));let pt={};pt.attribute=rt,rt&&rt.data&&(pt.data=rt.data),z[D]=pt,k++}r.attributes=z,r.attributesNum=k,r.index=H}function g(){let _=r.newAttributes;for(let T=0,U=_.length;T<U;T++)_[T]=0}function p(_){d(_,0)}function d(_,T){let U=r.newAttributes,H=r.enabledAttributes,z=r.attributeDivisors;U[_]=1,H[_]===0&&(i.enableVertexAttribArray(_),H[_]=1),z[_]!==T&&(i.vertexAttribDivisor(_,T),z[_]=T)}function v(){let _=r.newAttributes,T=r.enabledAttributes;for(let U=0,H=T.length;U<H;U++)T[U]!==_[U]&&(i.disableVertexAttribArray(U),T[U]=0)}function x(_,T,U,H,z,F,k){k===!0?i.vertexAttribIPointer(_,T,U,z,F):i.vertexAttribPointer(_,T,U,H,z,F)}function B(_,T,U,H){g();let z=H.attributes,F=U.getAttributes(),k=T.defaultAttributeValues;for(let N in F){let D=F[N];if(D.location>=0){let G=z[N];if(G===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){let rt=G.normalized,pt=G.itemSize,K=t.get(G);if(K===void 0)continue;let ot=K.buffer,nt=K.type,wt=K.bytesPerElement,Y=nt===i.INT||nt===i.UNSIGNED_INT||G.gpuType===Ga;if(G.isInterleavedBufferAttribute){let J=G.data,ut=J.stride,mt=G.offset;if(J.isInstancedInterleavedBuffer){for(let vt=0;vt<D.locationSize;vt++)d(D.location+vt,J.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let vt=0;vt<D.locationSize;vt++)p(D.location+vt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let vt=0;vt<D.locationSize;vt++)x(D.location+vt,pt/D.locationSize,nt,rt,ut*wt,(mt+pt/D.locationSize*vt)*wt,Y)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)d(D.location+J,G.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<D.locationSize;J++)p(D.location+J);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let J=0;J<D.locationSize;J++)x(D.location+J,pt/D.locationSize,nt,rt,pt*wt,pt/D.locationSize*J*wt,Y)}}else if(k!==void 0){let rt=k[N];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(D.location,rt);break;case 3:i.vertexAttrib3fv(D.location,rt);break;case 4:i.vertexAttrib4fv(D.location,rt);break;default:i.vertexAttrib1fv(D.location,rt)}}}}v()}function b(){R();for(let _ in n){let T=n[_];for(let U in T){let H=T[U];for(let z in H)h(H[z].object),delete H[z];delete T[U]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let U in T){let H=T[U];for(let z in H)h(H[z].object),delete H[z];delete T[U]}delete n[_.id]}function E(_){for(let T in n){let U=n[T];if(U[_.id]===void 0)continue;let H=U[_.id];for(let z in H)h(H[z].object),delete H[z];delete U[_.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function fg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,A){A!==0&&(i.drawArraysInstanced(n,l,h,A),e.update(h,n,A))}function a(l,h,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,A);let u=0;for(let m=0;m<A;m++)u+=h[m];e.update(u,n,1)}function c(l,h,A,f){if(A===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,A);let m=0;for(let g=0;g<A;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==In&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Un&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let A=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:A,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:B,vertexTextures:b,maxSamples:w}}function dg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(A,f){let u=A.length!==0||f||n!==0||s;return s=f,n=A.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,f){e=h(A,f,0)},this.setState=function(A,f,u){let m=A.clippingPlanes,g=A.clipIntersection,p=A.clipShadows,d=i.get(A);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,x=v*4,B=d.clippingState||null;c.value=B,B=h(m,f,x,u);for(let b=0;b!==x;++b)B[b]=e[b];d.clippingState=B,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(A,f,u,m){let g=A!==null?A.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let d=u+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,B=u;x!==g;++x,B+=4)o.copy(A[x]).applyMatrix4(v,a),o.normal.toArray(p,B),p[B+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function pg(i){let t=new WeakMap;function e(o,a){return a===ka?o.mapping=is:a===Ha&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ka||a===Ha)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new la(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=4,Tf=[.125,.215,.35,.446,.526,.582],ls=20,ch=new so,Df=new Ot,lh=null,hh=0,Ah=0,fh=!1,cs=(1+Math.sqrt(5))/2,Zs=1/cs,Pf=[new P(-cs,Zs,0),new P(cs,Zs,0),new P(-Zs,0,cs),new P(Zs,0,cs),new P(0,cs,-Zs),new P(0,cs,Zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],mg=new P,Ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mg}=r;lh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lh,hh,Ah),this._renderer.xr.enabled=fh,t.scissorTest=!1,bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:js,format:vn,colorSpace:ji,depthBuffer:!1},s=Rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){let e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,ch)}_sceneToCubeUV(t,e,n,s,r){let c=new ye(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],A=this._renderer,f=A.autoClear,u=A.toneMapping;A.getClearColor(Df),A.toneMapping=Ai,A.autoClear=!1,A.state.buffers.depth.getReversed()&&(A.setRenderTarget(s),A.clearDepth(),A.setRenderTarget(null));let g=new le({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),p=new kt(new Ue,g),d=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,d=!0):(g.color.copy(Df),d=!0);for(let x=0;x<6;x++){let B=x%3;B===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):B===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let b=this._cubeSize;bc(s,B*b,x>2?b:0,b,b),A.setRenderTarget(s),d&&A.render(p,c),A.render(t,c)}p.geometry.dispose(),p.material.dispose(),A.toneMapping=u,A.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,A=new kt(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ls-1),g=r/m,p=isFinite(r)?1+Math.floor(h*g):ls;p>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ls}`);let d=[],v=0;for(let E=0;E<ls;++E){let R=E/g,y=Math.exp(-R*R/2);d.push(y),E===0?v+=y:E<p&&(v+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let B=this._sizeLods[s],b=3*B*(s>x-$s?s-x+$s:0),w=4*(this._cubeSize-B);bc(e,b,w,3*B,2*B),c.setRenderTarget(e),c.render(A,ch)}};function gg(i){let t=[],e=[],n=[],s=i,r=i-$s+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-$s?c=Tf[o-i+$s-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,A=1+l,f=[h,h,A,h,A,A,h,h,A,A,h,A],u=6,m=6,g=3,p=2,d=1,v=new Float32Array(g*m*u),x=new Float32Array(p*m*u),B=new Float32Array(d*m*u);for(let w=0;w<u;w++){let E=w%3*2/3-1,R=w>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(y,g*m*w),x.set(f,p*m*w);let _=[w,w,w,w,w,w];B.set(_,d*m*w)}let b=new $t;b.setAttribute("position",new ge(v,g)),b.setAttribute("uv",new ge(x,p)),b.setAttribute("faceIndex",new ge(B,d)),t.push(b),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rf(i,t,e){let n=new On(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){let n=new Float32Array(ls),s=new P(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function If(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Uf(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ka||c===Ha,h=c===is||c===ss;if(l||h){let A=t.get(a),f=A!==void 0?A.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ec(i)),A=l?e.fromEquirectangular(a,A):e.fromCubemap(a,A),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),A.texture;if(A!==void 0)return A.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ec(i)),A=l?e.fromEquirectangular(a):e.fromCubemap(a),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),a.addEventListener("dispose",r),A.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,t,e,n){let s={},r=new WeakMap;function o(A){let f=A.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(A,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(A){let f=A.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(A){let f=[],u=A.index,m=A.attributes.position,g=0;if(u!==null){let v=u.array;g=u.version;for(let x=0,B=v.length;x<B;x+=3){let b=v[x+0],w=v[x+1],E=v[x+2];f.push(b,w,w,E,E,b)}}else if(m!==void 0){let v=m.array;g=m.version;for(let x=0,B=v.length/3-1;x<B;x+=3){let b=x+0,w=x+1,E=x+2;f.push(b,w,w,E,E,b)}}else return;let p=new(nh(f)?Ir:Rr)(f,1);p.version=g;let d=r.get(A);d&&t.remove(d),r.set(A,p)}function h(A){let f=r.get(A);if(f){let u=A.index;u!==null&&f.version<u.version&&l(A)}else l(A);return r.get(A)}return{get:a,update:c,getWireframeAttribute:h}}function yg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let p=0;for(let d=0;d<m;d++)p+=u[d];e.update(p,n,1)}function A(f,u,m,g){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,u[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,g,0,m);let d=0;for(let v=0;v<m;v++)d+=u[v]*g[v];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=A}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==A){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),g===!0&&(x=3);let B=a.attributes.position.count*x,b=1;B>t.maxTextureSize&&(b=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);let w=new Float32Array(B*b*4*A),E=new Pr(w,B,b,A);E.type=Un,E.needsUpdate=!0;let R=x*4;for(let _=0;_<A;_++){let T=p[_],U=d[_],H=v[_],z=B*b*4*_;for(let F=0;F<T.count;F++){let k=F*R;u===!0&&(s.fromBufferAttribute(T,F),w[z+k+0]=s.x,w[z+k+1]=s.y,w[z+k+2]=s.z,w[z+k+3]=0),m===!0&&(s.fromBufferAttribute(U,F),w[z+k+4]=s.x,w[z+k+5]=s.y,w[z+k+6]=s.z,w[z+k+7]=0),g===!0&&(s.fromBufferAttribute(H,F),w[z+k+8]=s.x,w[z+k+9]=s.y,w[z+k+10]=s.z,w[z+k+11]=H.itemSize===4?s.w:1)}}f={count:A,texture:E,size:new ft(B,b)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,A=t.get(c,h);if(s.get(A)!==l&&(t.update(A),s.set(A,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return A}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $f=new Ve,Lf=new Or(1,1),tu=new Pr,eu=new aa,nu=new Lr,Ff=[],Qf=[],Nf=new Float32Array(16),zf=new Float32Array(9),Of=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Ee(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),Ee(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Ee(e,n)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lf.compareFunction=$l,r=Lf):r=$f,e.setTexture2D(t||r,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nu,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function Wg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return Eg;case 35666:return Tg;case 35674:return Dg;case 35675:return Pg;case 35676:return Rg;case 5124:case 35670:return Ig;case 35667:case 35671:return Ug;case 35668:case 35672:return Lg;case 35669:case 35673:return Fg;case 5125:return Qg;case 36294:return Ng;case 36295:return zg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Xg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function qg(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function Kg(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jg(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zg(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function tB(i,t){i.uniform2iv(this.addr,t)}function eB(i,t){i.uniform3iv(this.addr,t)}function nB(i,t){i.uniform4iv(this.addr,t)}function iB(i,t){i.uniform1uiv(this.addr,t)}function sB(i,t){i.uniform2uiv(this.addr,t)}function rB(i,t){i.uniform3uiv(this.addr,t)}function oB(i,t){i.uniform4uiv(this.addr,t)}function aB(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$f,r[o])}function cB(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eu,r[o])}function lB(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nu,r[o])}function hB(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tu,r[o])}function AB(i){switch(i){case 5126:return Xg;case 35664:return Yg;case 35665:return qg;case 35666:return jg;case 35674:return Kg;case 35675:return Jg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return tB;case 35668:case 35672:return eB;case 35669:case 35673:return nB;case 5125:return iB;case 36294:return sB;case 36295:return rB;case 36296:return oB;case 35678:case 36198:case 36298:case 36306:case 35682:return aB;case 35679:case 36299:case 36307:return cB;case 35680:case 36300:case 36308:case 36293:return lB;case 36289:case 36303:case 36311:case 36292:return hB}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AB(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function fB(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kf(e,l===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let A=e.map[a];A===void 0&&(A=new mh(a),kf(e,A)),e=A}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);fB(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uB=37297,dB=0;function pB(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new Wt;function mB(i){te._getMatrix(Vf,te.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pB(i.getShaderSource(t),a)}else return r}function gB(i,t){let e=mB(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function BB(i,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case sf:e="ACESFilmic";break;case of:e="AgX";break;case af:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new P;function xB(){te.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vB(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function _B(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yB(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CB=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(CB,wB)}var MB=new Map;function wB(i,t){let e=qt[t];if(e===void 0){let n=MB.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gh(e)}var bB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(bB,SB)}function SB(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function EB(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ys?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function TB(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function DB(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function PB(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case ZA:t="ENVMAP_BLENDING_MIX";break;case $A:t="ENVMAP_BLENDING_ADD";break}return t}function RB(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function IB(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=EB(e),l=TB(e),h=DB(e),A=PB(e),f=RB(e),u=vB(e),m=_B(r),g=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),d.length>0&&(d+=`
`)):(p=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),d=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+A:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?BB("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,gB("linearToOutputTexel",e.outputColorSpace),xB(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=gh(o),o=Wf(o,e),o=Xf(o,e),a=gh(a),a=Wf(a,e),a=Xf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=v+p+o,B=v+d+a,b=Hf(s,s.VERTEX_SHADER,x),w=Hf(s,s.FRAGMENT_SHADER,B);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(b)||"",z=s.getShaderInfoLog(w)||"",F=U.trim(),k=H.trim(),N=z.trim(),D=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{let rt=Gf(s,b,"vertex"),pt=Gf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+rt+`
`+pt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||N==="")&&(G=!1);G&&(T.diagnostics={runnable:D,programLog:F,vertexShader:{log:k,prefix:p},fragmentShader:{log:N,prefix:d}})}s.deleteShader(b),s.deleteShader(w),R=new tr(s,g),y=yB(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,uB)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dB++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var UB=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=UB++,this.code=t,this.usedTimes=0}};function LB(i,t,e,n,s,r,o){let a=new Os,c=new Bh,l=new Set,h=[],A=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,_,T,U,H){let z=U.fog,F=H.geometry,k=y.isMeshStandardMaterial?U.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),D=N&&N.mapping===ao?N.image.height:null,G=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=rt!==void 0?rt.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let ot,nt,wt,Y;if(G){let se=Gn[G];ot=se.vertexShader,nt=se.fragmentShader}else ot=y.vertexShader,nt=y.fragmentShader,c.update(y),wt=c.getVertexShaderID(y),Y=c.getFragmentShaderID(y);let J=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),mt=H.isInstancedMesh===!0,vt=H.isBatchedMesh===!0,Xt=!!y.map,ee=!!y.matcap,I=!!N,it=!!y.aoMap,tt=!!y.lightMap,Z=!!y.bumpMap,$=!!y.normalMap,gt=!!y.displacementMap,at=!!y.emissiveMap,Bt=!!y.metalnessMap,Vt=!!y.roughnessMap,Ht=y.anisotropy>0,S=y.clearcoat>0,C=y.dispersion>0,V=y.iridescence>0,q=y.sheen>0,st=y.transmission>0,j=Ht&&!!y.anisotropyMap,It=S&&!!y.clearcoatMap,dt=S&&!!y.clearcoatNormalMap,Tt=S&&!!y.clearcoatRoughnessMap,Dt=V&&!!y.iridescenceMap,ct=V&&!!y.iridescenceThicknessMap,Mt=q&&!!y.sheenColorMap,Nt=q&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,yt=!!y.specularColorMap,Yt=!!y.specularIntensityMap,L=st&&!!y.transmissionMap,At=st&&!!y.thicknessMap,xt=!!y.gradientMap,St=!!y.alphaMap,lt=y.alphaTest>0,et=!!y.alphaHash,Pt=!!y.extensions,Gt=Ai;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let he={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:nt,defines:y.defines,customVertexShaderID:wt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:vt,batchingColor:vt&&H._colorsTexture!==null,instancing:mt,instancingColor:mt&&H.instanceColor!==null,instancingMorph:mt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:ee,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:D,aoMap:it,lightMap:tt,bumpMap:Z,normalMap:$,displacementMap:f&&gt,emissiveMap:at,normalMapObjectSpace:$&&y.normalMapType===Af,normalMapTangentSpace:$&&y.normalMapType===Zl,metalnessMap:Bt,roughnessMap:Vt,anisotropy:Ht,anisotropyMap:j,clearcoat:S,clearcoatMap:It,clearcoatNormalMap:dt,clearcoatRoughnessMap:Tt,dispersion:C,iridescence:V,iridescenceMap:Dt,iridescenceThicknessMap:ct,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Nt,specularMap:Ut,specularColorMap:yt,specularIntensityMap:Yt,transmission:st,transmissionMap:L,thicknessMap:At,gradientMap:xt,opaque:y.transparent===!1&&y.blending===Yi&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:lt,alphaHash:et,combine:y.combine,mapUv:Xt&&g(y.map.channel),aoMapUv:it&&g(y.aoMap.channel),lightMapUv:tt&&g(y.lightMap.channel),bumpMapUv:Z&&g(y.bumpMap.channel),normalMapUv:$&&g(y.normalMap.channel),displacementMapUv:gt&&g(y.displacementMap.channel),emissiveMapUv:at&&g(y.emissiveMap.channel),metalnessMapUv:Bt&&g(y.metalnessMap.channel),roughnessMapUv:Vt&&g(y.roughnessMap.channel),anisotropyMapUv:j&&g(y.anisotropyMap.channel),clearcoatMapUv:It&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(y.sheenRoughnessMap.channel),specularMapUv:Ut&&g(y.specularMap.channel),specularColorMapUv:yt&&g(y.specularColorMap.channel),specularIntensityMapUv:Yt&&g(y.specularIntensityMap.channel),transmissionMapUv:L&&g(y.transmissionMap.channel),thicknessMapUv:At&&g(y.thicknessMap.channel),alphaMapUv:St&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&(Xt||St),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:ut,skinning:H.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:K,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===Le,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function d(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)_.push(T),_.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(v(_,y),x(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function v(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function x(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function B(y){let _=m[y.type],T;if(_){let U=Gn[_];T=yf.clone(U.uniforms)}else T=y.uniforms;return T}function b(y,_){let T;for(let U=0,H=h.length;U<H;U++){let z=h[U];if(z.cacheKey===_){T=z,++T.usedTimes;break}}return T===void 0&&(T=new IB(i,_,y,r),h.push(T)),T}function w(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:B,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function FB(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function QB(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(A,f,u,m,g,p){let d=i[t];return d===void 0?(d={id:A.id,object:A,geometry:f,material:u,groupOrder:m,renderOrder:A.renderOrder,z:g,group:p},i[t]=d):(d.id=A.id,d.object=A,d.geometry=f,d.material=u,d.groupOrder=m,d.renderOrder=A.renderOrder,d.z=g,d.group=p),t++,d}function a(A,f,u,m,g,p){let d=o(A,f,u,m,g,p);u.transmission>0?n.push(d):u.transparent===!0?s.push(d):e.push(d)}function c(A,f,u,m,g,p){let d=o(A,f,u,m,g,p);u.transmission>0?n.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function l(A,f){e.length>1&&e.sort(A||QB),n.length>1&&n.sort(f||jf),s.length>1&&s.sort(f||jf)}function h(){for(let A=t,f=i.length;A<f;A++){let u=i[A];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function NB(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zB(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function OB(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kB=0;function HB(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function VB(i){let t=new zB,e=OB(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ie,o=new ie;function a(l){let h=0,A=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,m=0,g=0,p=0,d=0,v=0,x=0,B=0,b=0,w=0,E=0;l.sort(HB);for(let y=0,_=l.length;y<_;y++){let T=l[y],U=T.color,H=T.intensity,z=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=U.r*H,A+=U.g*H,f+=U.b*H;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],H);E++}else if(T.isDirectionalLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let N=T.shadow,D=e.get(T);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.directionalShadow[u]=D,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=T.shadow.matrix,v++}n.directional[u]=k,u++}else if(T.isSpotLight){let k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(U).multiplyScalar(H),k.distance=z,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[g]=k;let N=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,N.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[g]=N.matrix,T.castShadow){let D=e.get(T);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=F,B++}g++}else if(T.isRectAreaLight){let k=t.get(T);k.color.copy(U).multiplyScalar(H),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=k,p++}else if(T.isPointLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){let N=T.shadow,D=e.get(T);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=T.shadow.matrix,x++}n.point[m]=k,m++}else if(T.isHemisphereLight){let k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(H),k.groundColor.copy(T.groundColor).multiplyScalar(H),n.hemi[d]=k,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=A,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==u||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==x||R.numSpotShadows!==B||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=B,n.spotShadowMap.length=B,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=B+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=u,R.pointLength=m,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=x,R.numSpotShadows=B,R.numSpotMaps=b,R.numLightProbes=E,n.version=kB++)}function c(l,h){let A=0,f=0,u=0,m=0,g=0,p=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let x=l[d];if(x.isDirectionalLight){let B=n.directional[A];B.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(p),A++}else if(x.isSpotLight){let B=n.spot[u];B.position.setFromMatrixPosition(x.matrixWorld),B.position.applyMatrix4(p),B.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(p),u++}else if(x.isRectAreaLight){let B=n.rectArea[m];B.position.setFromMatrixPosition(x.matrixWorld),B.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),B.halfWidth.set(x.width*.5,0,0),B.halfHeight.set(0,x.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let B=n.point[f];B.position.setFromMatrixPosition(x.matrixWorld),B.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let B=n.hemi[g];B.direction.setFromMatrixPosition(x.matrixWorld),B.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Jf(i){let t=new VB(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function GB(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jf(i),t.set(s,[a])):r>=o.length?(a=new Jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var WB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XB=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function YB(i,t,e){let n=new Vs,s=new ft,r=new ft,o=new Be,a=new ya({depthPacking:hf}),c=new Ca,l={},h=e.maxTextureSize,A={[oi]:Le,[Le]:oi,[Ke]:Ke},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:WB,fragmentShader:XB}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new kt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let d=this.type;this.render=function(w,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=d!==Vn&&this.type===Vn,z=d===Vn&&this.type!==Vn;for(let F=0,k=w.length;F<k;F++){let N=w[F],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let G=D.getFrameExtents();if(s.multiply(G),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,D.mapSize.y=r.y)),D.map===null||H===!0||z===!0){let pt=this.type!==Vn?{minFilter:qe,magFilter:qe}:{};D.map!==null&&D.map.dispose(),D.map=new On(s.x,s.y,pt),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let rt=D.getViewportCount();for(let pt=0;pt<rt;pt++){let K=D.getViewport(pt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o),D.updateMatrices(N,pt),n=D.getFrustum(),B(E,R,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&v(D,R),D.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,_,T)};function v(w,E){let R=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new On(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,g,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,u,g,null)}function x(w,E,R,y){let _=null,T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)_=T;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=_.uuid,H=E.uuid,z=l[U];z===void 0&&(z={},l[U]=z);let F=z[H];F===void 0&&(F=_.clone(),z[H]=F,E.addEventListener("dispose",b)),_=F}if(_.visible=E.visible,_.wireframe=E.wireframe,y===Vn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:A[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=i.properties.get(_);U.light=R}return _}function B(w,E,R,y,_){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let H=t.update(w),z=w.material;if(Array.isArray(z)){let F=H.groups;for(let k=0,N=F.length;k<N;k++){let D=F[k],G=z[D.materialIndex];if(G&&G.visible){let rt=x(w,G,y,_);w.onBeforeShadow(i,w,E,R,H,rt,D),i.renderBufferDirect(R,null,H,rt,w,D),w.onAfterShadow(i,w,E,R,H,rt,D)}}}else if(z.visible){let F=x(w,z,y,_);w.onBeforeShadow(i,w,E,R,H,F,null),i.renderBufferDirect(R,null,H,F,w,null),w.onAfterShadow(i,w,E,R,H,F,null)}}let U=w.children;for(let H=0,z=U.length;H<z;H++)B(U[H],E,R,y,_)}function b(w){w.target.removeEventListener("dispose",b);for(let R in l){let y=l[R],_=w.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var qB={[Ua]:La,[Fa]:za,[Qa]:Oa,[qi]:Na,[La]:Ua,[za]:Fa,[Oa]:Qa,[Na]:qi};function jB(i,t){function e(){let L=!1,At=new Be,xt=null,St=new Be(0,0,0,0);return{setMask:function(lt){xt!==lt&&!L&&(i.colorMask(lt,lt,lt,lt),xt=lt)},setLocked:function(lt){L=lt},setClear:function(lt,et,Pt,Gt,he){he===!0&&(lt*=Gt,et*=Gt,Pt*=Gt),At.set(lt,et,Pt,Gt),St.equals(At)===!1&&(i.clearColor(lt,et,Pt,Gt),St.copy(At))},reset:function(){L=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let L=!1,At=!1,xt=null,St=null,lt=null;return{setReversed:function(et){if(At!==et){let Pt=t.get("EXT_clip_control");et?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),At=et;let Gt=lt;lt=null,this.setClear(Gt)}},getReversed:function(){return At},setTest:function(et){et?J(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(et){xt!==et&&!L&&(i.depthMask(et),xt=et)},setFunc:function(et){if(At&&(et=qB[et]),St!==et){switch(et){case Ua:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=et}},setLocked:function(et){L=et},setClear:function(et){lt!==et&&(At&&(et=1-et),i.clearDepth(et),lt=et)},reset:function(){L=!1,xt=null,St=null,lt=null,At=!1}}}function s(){let L=!1,At=null,xt=null,St=null,lt=null,et=null,Pt=null,Gt=null,he=null;return{setTest:function(se){L||(se?J(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(se){At!==se&&!L&&(i.stencilMask(se),At=se)},setFunc:function(se,Zn,Nn){(xt!==se||St!==Zn||lt!==Nn)&&(i.stencilFunc(se,Zn,Nn),xt=se,St=Zn,lt=Nn)},setOp:function(se,Zn,Nn){(et!==se||Pt!==Zn||Gt!==Nn)&&(i.stencilOp(se,Zn,Nn),et=se,Pt=Zn,Gt=Nn)},setLocked:function(se){L=se},setClear:function(se){he!==se&&(i.clearStencil(se),he=se)},reset:function(){L=!1,At=null,xt=null,St=null,lt=null,et=null,Pt=null,Gt=null,he=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},A={},f=new WeakMap,u=[],m=null,g=!1,p=null,d=null,v=null,x=null,B=null,b=null,w=null,E=new Ot(0,0,0),R=0,y=!1,_=null,T=null,U=null,H=null,z=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=N>=2);let G=null,rt={},pt=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ot=new Be().fromArray(pt),nt=new Be().fromArray(K);function wt(L,At,xt,St){let lt=new Uint8Array(4),et=i.createTexture();i.bindTexture(L,et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<xt;Pt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(At+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return et}let Y={};Y[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(qi),Z(!1),$(zl),J(i.CULL_FACE),it(hi);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ut(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function mt(L,At){return A[L]!==At?(i.bindFramebuffer(L,At),A[L]=At,L===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=At),L===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=At),!0):!1}function vt(L,At){let xt=u,St=!1;if(L){xt=f.get(At),xt===void 0&&(xt=[],f.set(At,xt));let lt=L.textures;if(xt.length!==lt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Pt=lt.length;et<Pt;et++)xt[et]=i.COLOR_ATTACHMENT0+et;xt.length=lt.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function Xt(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let ee={[Ti]:i.FUNC_ADD,[LA]:i.FUNC_SUBTRACT,[FA]:i.FUNC_REVERSE_SUBTRACT};ee[QA]=i.MIN,ee[NA]=i.MAX;let I={[zA]:i.ZERO,[OA]:i.ONE,[kA]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[YA]:i.SRC_ALPHA_SATURATE,[WA]:i.DST_COLOR,[VA]:i.DST_ALPHA,[HA]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[XA]:i.ONE_MINUS_DST_COLOR,[GA]:i.ONE_MINUS_DST_ALPHA,[qA]:i.CONSTANT_COLOR,[jA]:i.ONE_MINUS_CONSTANT_COLOR,[KA]:i.CONSTANT_ALPHA,[JA]:i.ONE_MINUS_CONSTANT_ALPHA};function it(L,At,xt,St,lt,et,Pt,Gt,he,se){if(L===hi){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),L!==UA){if(L!==p||se!==y){if((d!==Ti||B!==Ti)&&(i.blendEquation(i.FUNC_ADD),d=Ti,B=Ti),se)switch(L){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oo:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,x=null,b=null,w=null,E.set(0,0,0),R=0,p=L,y=se}return}lt=lt||At,et=et||xt,Pt=Pt||St,(At!==d||lt!==B)&&(i.blendEquationSeparate(ee[At],ee[lt]),d=At,B=lt),(xt!==v||St!==x||et!==b||Pt!==w)&&(i.blendFuncSeparate(I[xt],I[St],I[et],I[Pt]),v=xt,x=St,b=et,w=Pt),(Gt.equals(E)===!1||he!==R)&&(i.blendColor(Gt.r,Gt.g,Gt.b,he),E.copy(Gt),R=he),p=L,y=!1}function tt(L,At){L.side===Ke?ut(i.CULL_FACE):J(i.CULL_FACE);let xt=L.side===Le;At&&(xt=!xt),Z(xt),L.blending===Yi&&L.transparent===!1?it(hi):it(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let St=L.stencilWrite;a.setTest(St),St&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),at(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function $(L){L!==RA?(J(i.CULL_FACE),L!==T&&(L===zl?i.cullFace(i.BACK):L===IA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),T=L}function gt(L){L!==U&&(k&&i.lineWidth(L),U=L)}function at(L,At,xt){L?(J(i.POLYGON_OFFSET_FILL),(H!==At||z!==xt)&&(i.polygonOffset(At,xt),H=At,z=xt)):ut(i.POLYGON_OFFSET_FILL)}function Bt(L){L?J(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Vt(L){L===void 0&&(L=i.TEXTURE0+F-1),G!==L&&(i.activeTexture(L),G=L)}function Ht(L,At,xt){xt===void 0&&(G===null?xt=i.TEXTURE0+F-1:xt=G);let St=rt[xt];St===void 0&&(St={type:void 0,texture:void 0},rt[xt]=St),(St.type!==L||St.texture!==At)&&(G!==xt&&(i.activeTexture(xt),G=xt),i.bindTexture(L,At||Y[L]),St.type=L,St.texture=At)}function S(){let L=rt[G];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(L){ot.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ot.copy(L))}function Nt(L){nt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),nt.copy(L))}function Ut(L,At){let xt=l.get(At);xt===void 0&&(xt=new WeakMap,l.set(At,xt));let St=xt.get(L);St===void 0&&(St=i.getUniformBlockIndex(At,L.name),xt.set(L,St))}function yt(L,At){let St=l.get(At).get(L);c.get(At)!==St&&(i.uniformBlockBinding(At,St,L.__bindingPointIndex),c.set(At,St))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,rt={},A={},f=new WeakMap,u=[],m=null,g=!1,p=null,d=null,v=null,x=null,B=null,b=null,w=null,E=new Ot(0,0,0),R=0,y=!1,_=null,T=null,U=null,H=null,z=null,ot.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ut,bindFramebuffer:mt,drawBuffers:vt,useProgram:Xt,setBlending:it,setMaterial:tt,setFlipSided:Z,setCullFace:$,setLineWidth:gt,setPolygonOffset:at,setScissorTest:Bt,activeTexture:Vt,bindTexture:Ht,unbindTexture:S,compressedTexImage2D:C,compressedTexImage3D:V,texImage2D:Dt,texImage3D:ct,updateUBOMapping:Ut,uniformBlockBinding:yt,texStorage2D:dt,texStorage3D:Tt,texSubImage2D:q,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:It,scissor:Mt,viewport:Nt,reset:Yt}}function KB(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,A,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,C){return u?new OffscreenCanvas(S,C):Dr("canvas")}function g(S,C,V){let q=1,st=Ht(S);if((st.width>V||st.height>V)&&(q=V/Math.max(st.width,st.height)),q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let j=Math.floor(q*st.width),It=Math.floor(q*st.height);A===void 0&&(A=m(j,It));let dt=C?m(j,It):A;return dt.width=j,dt.height=It,dt.getContext("2d").drawImage(S,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+It+")."),dt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),S;return S}function p(S){return S.generateMipmaps}function d(S){i.generateMipmap(S)}function v(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(S,C,V,q,st=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let j=C;if(C===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),C===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),C===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),C===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let It=st?Er:te.getTransfer(q);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=It===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function B(S,C){let V;return S?C===null||C===Ui||C===Ks?V=i.DEPTH24_STENCIL8:C===Un?V=i.DEPTH32F_STENCIL8:C===qs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ui||C===Ks?V=i.DEPTH_COMPONENT24:C===Un?V=i.DEPTH_COMPONENT32F:C===qs&&(V=i.DEPTH_COMPONENT16),V}function b(S,C){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==qe&&S.minFilter!==En?Math.log2(Math.max(C.width,C.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?C.mipmaps.length:1}function w(S){let C=S.target;C.removeEventListener("dispose",w),R(C),C.isVideoTexture&&h.delete(C)}function E(S){let C=S.target;C.removeEventListener("dispose",E),_(C)}function R(S){let C=n.get(S);if(C.__webglInit===void 0)return;let V=S.source,q=f.get(V);if(q){let st=q[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(S),Object.keys(q).length===0&&f.delete(V)}n.remove(S)}function y(S){let C=n.get(S);i.deleteTexture(C.__webglTexture);let V=S.source,q=f.get(V);delete q[C.__cacheKey],o.memory.textures--}function _(S){let C=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(C.__webglFramebuffer[q]))for(let st=0;st<C.__webglFramebuffer[q].length;st++)i.deleteFramebuffer(C.__webglFramebuffer[q][st]);else i.deleteFramebuffer(C.__webglFramebuffer[q]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[q])}else{if(Array.isArray(C.__webglFramebuffer))for(let q=0;q<C.__webglFramebuffer.length;q++)i.deleteFramebuffer(C.__webglFramebuffer[q]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let q=0;q<C.__webglColorRenderbuffer.length;q++)C.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[q]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let V=S.textures;for(let q=0,st=V.length;q<st;q++){let j=n.get(V[q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(S)}let T=0;function U(){T=0}function H(){let S=T;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),T+=1,S}function z(S){let C=[];return C.push(S.wrapS),C.push(S.wrapT),C.push(S.wrapR||0),C.push(S.magFilter),C.push(S.minFilter),C.push(S.anisotropy),C.push(S.internalFormat),C.push(S.format),C.push(S.type),C.push(S.generateMipmaps),C.push(S.premultiplyAlpha),C.push(S.flipY),C.push(S.unpackAlignment),C.push(S.colorSpace),C.join()}function F(S,C){let V=n.get(S);if(S.isVideoTexture&&Bt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&V.__version!==S.version){let q=S.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,S,C);return}}else S.isExternalTexture&&(V.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+C)}function k(S,C){let V=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){Y(V,S,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+C)}function N(S,C){let V=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){Y(V,S,C);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+C)}function D(S,C){let V=n.get(S);if(S.version>0&&V.__version!==S.version){J(V,S,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+C)}let G={[Ls]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},rt={[qe]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},pt={[ff]:i.NEVER,[Bf]:i.ALWAYS,[uf]:i.LESS,[$l]:i.LEQUAL,[df]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function K(S,C){if(C.type===Un&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===En||C.magFilter===Va||C.magFilter===co||C.magFilter===Ii||C.minFilter===En||C.minFilter===Va||C.minFilter===co||C.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,G[C.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,G[C.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,G[C.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,rt[C.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,rt[C.minFilter]),C.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,pt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qe||C.minFilter!==co&&C.minFilter!==Ii||C.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ot(S,C){let V=!1;S.__webglInit===void 0&&(S.__webglInit=!0,C.addEventListener("dispose",w));let q=C.source,st=f.get(q);st===void 0&&(st={},f.set(q,st));let j=z(C);if(j!==S.__cacheKey){st[j]===void 0&&(st[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[j].usedTimes++;let It=st[S.__cacheKey];It!==void 0&&(st[S.__cacheKey].usedTimes--,It.usedTimes===0&&y(C)),S.__cacheKey=j,S.__webglTexture=st[j].texture}return V}function nt(S,C,V){return Math.floor(Math.floor(S/V)/C)}function wt(S,C,V,q){let j=S.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,V,q,C.data);else{j.sort((ct,Mt)=>ct.start-Mt.start);let It=0;for(let ct=1;ct<j.length;ct++){let Mt=j[It],Nt=j[ct],Ut=Mt.start+Mt.count,yt=nt(Nt.start,C.width,4),Yt=nt(Mt.start,C.width,4);Nt.start<=Ut+1&&yt===Yt&&nt(Nt.start+Nt.count-1,C.width,4)===yt?Mt.count=Math.max(Mt.count,Nt.start+Nt.count-Mt.start):(++It,j[It]=Nt)}j.length=It+1;let dt=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ct=0,Mt=j.length;ct<Mt;ct++){let Nt=j[ct],Ut=Math.floor(Nt.start/4),yt=Math.ceil(Nt.count/4),Yt=Ut%C.width,L=Math.floor(Ut/C.width),At=yt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Yt,L,At,xt,V,q,C.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Y(S,C,V){let q=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(q=i.TEXTURE_3D);let st=ot(S,C),j=C.source;e.bindTexture(q,S.__webglTexture,i.TEXTURE0+V);let It=n.get(j);if(j.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let dt=te.getPrimaries(te.workingColorSpace),Tt=C.colorSpace===fi?null:te.getPrimaries(C.colorSpace),Dt=C.colorSpace===fi||dt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ct=g(C.image,!1,s.maxTextureSize);ct=Vt(C,ct);let Mt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),Ut=x(C.internalFormat,Mt,Nt,C.colorSpace,C.isVideoTexture);K(q,C);let yt,Yt=C.mipmaps,L=C.isVideoTexture!==!0,At=It.__version===void 0||st===!0,xt=j.dataReady,St=b(C,ct);if(C.isDepthTexture)Ut=B(C.format===Js,C.type),At&&(L?e.texStorage2D(i.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,Mt,Nt,null));else if(C.isDataTexture)if(Yt.length>0){L&&At&&e.texStorage2D(i.TEXTURE_2D,St,Ut,Yt[0].width,Yt[0].height);for(let lt=0,et=Yt.length;lt<et;lt++)yt=Yt[lt],L?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,Mt,Nt,yt.data);C.generateMipmaps=!1}else L?(At&&e.texStorage2D(i.TEXTURE_2D,St,Ut,ct.width,ct.height),xt&&wt(C,ct,Mt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,Mt,Nt,ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){L&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Ut,Yt[0].width,Yt[0].height,ct.depth);for(let lt=0,et=Yt.length;lt<et;lt++)if(yt=Yt[lt],C.format!==vn)if(Mt!==null)if(L){if(xt)if(C.layerUpdates.size>0){let Pt=ah(yt.width,yt.height,C.format,C.type);for(let Gt of C.layerUpdates){let he=yt.data.subarray(Gt*Pt/yt.data.BYTES_PER_ELEMENT,(Gt+1)*Pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Gt,yt.width,yt.height,1,Mt,he)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,ct.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,yt.width,yt.height,ct.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,ct.depth,Mt,Nt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,yt.width,yt.height,ct.depth,0,Mt,Nt,yt.data)}else{L&&At&&e.texStorage2D(i.TEXTURE_2D,St,Ut,Yt[0].width,Yt[0].height);for(let lt=0,et=Yt.length;lt<et;lt++)yt=Yt[lt],C.format!==vn?Mt!==null?L?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,Mt,Nt,yt.data)}else if(C.isDataArrayTexture)if(L){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Ut,ct.width,ct.height,ct.depth),xt)if(C.layerUpdates.size>0){let lt=ah(ct.width,ct.height,C.format,C.type);for(let et of C.layerUpdates){let Pt=ct.data.subarray(et*lt/ct.data.BYTES_PER_ELEMENT,(et+1)*lt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Mt,Nt,Pt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,Mt,Nt,ct.data);else if(C.isData3DTexture)L?(At&&e.texStorage3D(i.TEXTURE_3D,St,Ut,ct.width,ct.height,ct.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,Mt,Nt,ct.data);else if(C.isFramebufferTexture){if(At)if(L)e.texStorage2D(i.TEXTURE_2D,St,Ut,ct.width,ct.height);else{let lt=ct.width,et=ct.height;for(let Pt=0;Pt<St;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Ut,lt,et,0,Mt,Nt,null),lt>>=1,et>>=1}}else if(Yt.length>0){if(L&&At){let lt=Ht(Yt[0]);e.texStorage2D(i.TEXTURE_2D,St,Ut,lt.width,lt.height)}for(let lt=0,et=Yt.length;lt<et;lt++)yt=Yt[lt],L?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Mt,Nt,yt):e.texImage2D(i.TEXTURE_2D,lt,Ut,Mt,Nt,yt);C.generateMipmaps=!1}else if(L){if(At){let lt=Ht(ct);e.texStorage2D(i.TEXTURE_2D,St,Ut,lt.width,lt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Mt,Nt,ct);p(C)&&d(q),It.__version=j.version,C.onUpdate&&C.onUpdate(C)}S.__version=C.version}function J(S,C,V){if(C.image.length!==6)return;let q=ot(S,C),st=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+V);let j=n.get(st);if(st.version!==j.__version||q===!0){e.activeTexture(i.TEXTURE0+V);let It=te.getPrimaries(te.workingColorSpace),dt=C.colorSpace===fi?null:te.getPrimaries(C.colorSpace),Tt=C.colorSpace===fi||It===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!Dt&&!ct?Mt[et]=g(C.image[et],!0,s.maxCubemapSize):Mt[et]=ct?C.image[et].image:C.image[et],Mt[et]=Vt(C,Mt[et]);let Nt=Mt[0],Ut=r.convert(C.format,C.colorSpace),yt=r.convert(C.type),Yt=x(C.internalFormat,Ut,yt,C.colorSpace),L=C.isVideoTexture!==!0,At=j.__version===void 0||q===!0,xt=st.dataReady,St=b(C,Nt);K(i.TEXTURE_CUBE_MAP,C);let lt;if(Dt){L&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,Nt.width,Nt.height);for(let et=0;et<6;et++){lt=Mt[et].mipmaps;for(let Pt=0;Pt<lt.length;Pt++){let Gt=lt[Pt];C.format!==vn?Ut!==null?L?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,0,0,Gt.width,Gt.height,Ut,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,Yt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,0,0,Gt.width,Gt.height,Ut,yt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,Yt,Gt.width,Gt.height,0,Ut,yt,Gt.data)}}}else{if(lt=C.mipmaps,L&&At){lt.length>0&&St++;let et=Ht(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,et.width,et.height)}for(let et=0;et<6;et++)if(ct){L?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Ut,yt,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Yt,Mt[et].width,Mt[et].height,0,Ut,yt,Mt[et].data);for(let Pt=0;Pt<lt.length;Pt++){let he=lt[Pt].image[et].image;L?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,0,0,he.width,he.height,Ut,yt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,Yt,he.width,he.height,0,Ut,yt,he.data)}}else{L?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,yt,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Yt,Ut,yt,Mt[et]);for(let Pt=0;Pt<lt.length;Pt++){let Gt=lt[Pt];L?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,0,0,Ut,yt,Gt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,Yt,Ut,yt,Gt.image[et])}}}p(C)&&d(i.TEXTURE_CUBE_MAP),j.__version=st.version,C.onUpdate&&C.onUpdate(C)}S.__version=C.version}function ut(S,C,V,q,st,j){let It=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Tt=x(V.internalFormat,It,dt,V.colorSpace),Dt=n.get(C),ct=n.get(V);if(ct.__renderTarget=C,!Dt.__hasExternalTextures){let Mt=Math.max(1,C.width>>j),Nt=Math.max(1,C.height>>j);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Tt,Mt,Nt,C.depth,0,It,dt,null):e.texImage2D(st,j,Tt,Mt,Nt,0,It,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,st,ct.__webglTexture,0,gt(C)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,st,ct.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(S,C,V){if(i.bindRenderbuffer(i.RENDERBUFFER,S),C.depthBuffer){let q=C.depthTexture,st=q&&q.isDepthTexture?q.type:null,j=B(C.stencilBuffer,st),It=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=gt(C);at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,j,C.width,C.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,S)}else{let q=C.textures;for(let st=0;st<q.length;st++){let j=q[st],It=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),Tt=x(j.internalFormat,It,dt,j.colorSpace),Dt=gt(C);V&&at(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Tt,C.width,C.height):at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(S,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(C.depthTexture);q.__renderTarget=C,(!q.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let st=q.__webglTexture,j=gt(C);if(C.depthTexture.format===Fs)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(C.depthTexture.format===Js)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Xt(S){let C=n.get(S),V=S.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),q){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,q.removeEventListener("dispose",st)};q.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=q}if(S.depthTexture&&!C.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=S.texture.mipmaps;q&&q.length>0?vt(C.__webglFramebuffer[0],S):vt(C.__webglFramebuffer,S)}else if(V){C.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[q]),C.__webglDepthbuffer[q]===void 0)C.__webglDepthbuffer[q]=i.createRenderbuffer(),mt(C.__webglDepthbuffer[q],S,!1);else{let st=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}else{let q=S.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),mt(C.__webglDepthbuffer,S,!1);else{let st=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(S,C,V){let q=n.get(S);C!==void 0&&ut(q.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Xt(S)}function I(S){let C=S.texture,V=n.get(S),q=n.get(C);S.addEventListener("dispose",E);let st=S.textures,j=S.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=C.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Tt=0;Tt<C.mipmaps.length;Tt++)V.__webglFramebuffer[dt][Tt]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<C.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(It)for(let dt=0,Tt=st.length;dt<Tt;dt++){let Dt=n.get(st[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&at(S)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){let Tt=st[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let Dt=r.convert(Tt.format,Tt.colorSpace),ct=r.convert(Tt.type),Mt=x(Tt.internalFormat,Dt,ct,Tt.colorSpace,S.isXRRenderTarget===!0),Nt=gt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(V.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),K(i.TEXTURE_CUBE_MAP,C);for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Tt=0;Tt<C.mipmaps.length;Tt++)ut(V.__webglFramebuffer[dt][Tt],S,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Tt);else ut(V.__webglFramebuffer[dt],S,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(C)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let dt=0,Tt=st.length;dt<Tt;dt++){let Dt=st[dt],ct=n.get(Dt),Mt=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Mt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ct.__webglTexture),K(Mt,Dt),ut(V.__webglFramebuffer,S,Dt,i.COLOR_ATTACHMENT0+dt,Mt,0),p(Dt)&&d(Mt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(dt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),K(dt,C),C.mipmaps&&C.mipmaps.length>0)for(let Tt=0;Tt<C.mipmaps.length;Tt++)ut(V.__webglFramebuffer[Tt],S,C,i.COLOR_ATTACHMENT0,dt,Tt);else ut(V.__webglFramebuffer,S,C,i.COLOR_ATTACHMENT0,dt,0);p(C)&&d(dt),e.unbindTexture()}S.depthBuffer&&Xt(S)}function it(S){let C=S.textures;for(let V=0,q=C.length;V<q;V++){let st=C[V];if(p(st)){let j=v(S),It=n.get(st).__webglTexture;e.bindTexture(j,It),d(j),e.unbindTexture()}}}let tt=[],Z=[];function $(S){if(S.samples>0){if(at(S)===!1){let C=S.textures,V=S.width,q=S.height,st=i.COLOR_BUFFER_BIT,j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(S),dt=C.length>1;if(dt)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Tt=S.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let ct=n.get(C[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,st,i.NEAREST),c===!0&&(tt.length=0,Z.length=0,tt.push(i.COLOR_ATTACHMENT0+Dt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(tt.push(j),Z.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let ct=n.get(C[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let C=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function gt(S){return Math.min(s.maxSamples,S.samples)}function at(S){let C=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Bt(S){let C=o.render.frame;h.get(S)!==C&&(h.set(S,C),S.update())}function Vt(S,C){let V=S.colorSpace,q=S.format,st=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||V!==ji&&V!==fi&&(te.getTransfer(V)===oe?(q!==vn||st!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),C}function Ht(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=ee,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=at}function JB(i,t){function e(n,s=fi){let r,o=te.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===vn)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===lo||n===ho||n===Ao||n===fo)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Za||n===$a||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===Ac||n===fc||n===uc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===xc||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===Cc||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ZB=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$B=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:ZB,fragmentShader:$B,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,A=null,f=null,u=null,m=null,g=typeof XRWebGLBinding<"u",p=new vh,d={},v=e.getContextAttributes(),x=null,B=null,b=[],w=[],E=new ft,R=null,y=new ye;y.viewport=new Be;let _=new ye;_.viewport=new Be;let T=[y,_],U=new Ia,H=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=b[Y];return J===void 0&&(J=new ks,b[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=b[Y];return J===void 0&&(J=new ks,b[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=b[Y];return J===void 0&&(J=new ks,b[Y]=J),J.getHandSpace()};function F(Y){let J=w.indexOf(Y.inputSource);if(J===-1)return;let ut=b[J];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,l||o),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<b.length;Y++){let J=w[Y];J!==null&&(w[Y]=null,b[Y].disconnect(J))}H=null,z=null,p.reset();for(let Y in d)delete d[Y];t.setRenderTarget(x),u=null,f=null,A=null,s=null,B=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return A===null&&g&&(A=new XRWebGLBinding(s,e)),A},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,mt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?Js:Fs,mt=v.stencil?Ks:Ui);let Xt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};A=this.getBinding(),f=A.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),B=new On(f.textureWidth,f.textureHeight,{format:vn,type:In,depthTexture:new Or(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),B=new On(u.framebufferWidth,u.framebufferHeight,{format:vn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Y){for(let J=0;J<Y.removed.length;J++){let ut=Y.removed[J],mt=w.indexOf(ut);mt>=0&&(w[mt]=null,b[mt].disconnect(ut))}for(let J=0;J<Y.added.length;J++){let ut=Y.added[J],mt=w.indexOf(ut);if(mt===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=w.length){w.push(ut),mt=Xt;break}else if(w[Xt]===null){w[Xt]=ut,mt=Xt;break}if(mt===-1)break}let vt=b[mt];vt&&vt.connect(ut)}}let D=new P,G=new P;function rt(Y,J,ut){D.setFromMatrixPosition(J.matrixWorld),G.setFromMatrixPosition(ut.matrixWorld);let mt=D.distanceTo(G),vt=J.projectionMatrix.elements,Xt=ut.projectionMatrix.elements,ee=vt[14]/(vt[10]-1),I=vt[14]/(vt[10]+1),it=(vt[9]+1)/vt[5],tt=(vt[9]-1)/vt[5],Z=(vt[8]-1)/vt[0],$=(Xt[8]+1)/Xt[0],gt=ee*Z,at=ee*$,Bt=mt/(-Z+$),Vt=Bt*-Z;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Vt),Y.translateZ(Bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ht=ee+Bt,S=I+Bt,C=gt-Vt,V=at+(mt-Vt),q=it*I/S*Ht,st=tt*I/S*Ht;Y.projectionMatrix.makePerspective(C,V,q,st,Ht,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pt(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ut=Y.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),U.near=_.near=y.near=J,U.far=_.far=y.far=ut,(H!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,y.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;let mt=Y.parent,vt=U.cameras;pt(U,mt);for(let Xt=0;Xt<vt.length;Xt++)pt(vt[Xt],mt);vt.length===2?rt(U,y,_):U.projectionMatrix.copy(y.projectionMatrix),K(Y,U,mt)};function K(Y,J,ut){ut===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Y){return d[Y]};let ot=null;function nt(Y,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(B,u.framebuffer),t.setRenderTarget(B));let mt=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,mt=!0);for(let I=0;I<ut.length;I++){let it=ut[I],tt=null;if(u!==null)tt=u.getViewport(it);else{let $=A.getViewSubImage(f,it);tt=$.viewport,I===0&&(t.setRenderTargetTextures(B,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(B))}let Z=T[I];Z===void 0&&(Z=new ye,Z.layers.enable(I),Z.viewport=new Be,T[I]=Z),Z.matrix.fromArray(it.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(it.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(tt.x,tt.y,tt.width,tt.height),I===0&&(U.matrix.copy(Z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),mt===!0&&U.cameras.push(Z)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){A=n.getBinding();let I=A.getDepthInformation(ut[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),A=n.getBinding();for(let I=0;I<ut.length;I++){let it=ut[I].camera;if(it){let tt=d[it];tt||(tt=new kr,d[it]=tt);let Z=A.getCameraImage(it);tt.sourceTexture=Z}}}}for(let ut=0;ut<b.length;ut++){let mt=w[ut],vt=b[ut];mt!==null&&vt!==void 0&&vt.update(mt,J,l||o)}ot&&ot(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let wt=new Zf;wt.setAnimationLoop(nt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},as=new rn,tx=new ie;function ex(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ih(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,x,B){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),A(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&u(p,d,B)):d.isMeshMatcapMaterial?(r(p,d),m(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),g(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,x):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Le&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Le&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),x=v.envMap,B=v.envMapRotation;x&&(p.envMap.value=x,as.copy(B),as.x*=-1,as.y*=-1,as.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),p.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(as)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=x*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function A(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let B=x.program;n.uniformBlockBinding(v,B)}function l(v,x){let B=s[v.id];B===void 0&&(m(v),B=h(v),s[v.id]=B,v.addEventListener("dispose",p));let b=x.program;n.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let x=A();v.__bindingPointIndex=x;let B=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,B),B}function A(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=s[v.id],B=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,E=B.length;w<E;w++){let R=Array.isArray(B[w])?B[w]:[B[w]];for(let y=0,_=R.length;y<_;y++){let T=R[y];if(u(T,w,y,b)===!0){let U=T.__offset,H=Array.isArray(T.value)?T.value:[T.value],z=0;for(let F=0;F<H.length;F++){let k=H[F],N=g(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+z,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,z),z+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,x,B,b){let w=v.value,E=x+"_"+B;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let R=b[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(v){let x=v.uniforms,B=0,b=16;for(let E=0,R=x.length;E<R;E++){let y=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,T=y.length;_<T;_++){let U=y[_],H=Array.isArray(U.value)?U.value:[U.value];for(let z=0,F=H.length;z<F;z++){let k=H[z],N=g(k),D=B%b,G=D%N.boundary,rt=D+G;B+=G,rt!==0&&b-rt<N.storage&&(B+=b-rt),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=B,B+=N.storage}}}let w=B%b;return w>0&&(B+=b-w),v.__size=B,v.__cache={},this}function g(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let B=o.indexOf(x.__bindingPointIndex);o.splice(B,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Tc=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1;this._outputColorSpace=Me;let w=0,E=0,R=null,y=-1,_=null,T=new Be,U=new Be,H=null,z=new Ot(0),F=0,k=e.width,N=e.height,D=1,G=null,rt=null,pt=new Be(0,0,k,N),K=new Be(0,0,k,N),ot=!1,nt=new Vs,wt=!1,Y=!1,J=new ie,ut=new P,mt=new Be,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ee(){return R===null?D:1}let I=n;function it(M,Q){return e.getContext(M,Q)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",lt,!1),I===null){let Q="webgl2";if(I=it(Q,M),I===null)throw it(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let tt,Z,$,gt,at,Bt,Vt,Ht,S,C,V,q,st,j,It,dt,Tt,Dt,ct,Mt,Nt,Ut,yt,Yt;function L(){tt=new vg(I),tt.init(),Ut=new JB(I,tt),Z=new ug(I,tt,t,Ut),$=new jB(I,tt),Z.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),gt=new Cg(I),at=new FB,Bt=new KB(I,tt,$,at,Z,Ut,gt),Vt=new pg(B),Ht=new xg(B),S=new Tp(I),yt=new Ag(I,S),C=new _g(I,S,gt,yt),V=new wg(I,C,S,gt),ct=new Mg(I,Z,Bt),dt=new dg(at),q=new LB(B,Vt,Ht,tt,Z,yt,dt),st=new ex(B,at),j=new NB,It=new GB(tt),Dt=new hg(B,Vt,Ht,$,V,u,c),Tt=new YB(B,V,Z),Yt=new nx(I,gt,Z,$),Mt=new fg(I,tt,gt),Nt=new yg(I,tt,gt),gt.programs=q.programs,B.capabilities=Z,B.extensions=tt,B.properties=at,B.renderLists=j,B.shadowMap=Tt,B.state=$,B.info=gt}L();let At=new _h(B,I);this.xr=At,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(M){M!==void 0&&(D=M,this.setSize(k,N,!1))},this.getSize=function(M){return M.set(k,N)},this.setSize=function(M,Q,W=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,N=Q,e.width=Math.floor(M*D),e.height=Math.floor(Q*D),W===!0&&(e.style.width=M+"px",e.style.height=Q+"px"),this.setViewport(0,0,M,Q)},this.getDrawingBufferSize=function(M){return M.set(k*D,N*D).floor()},this.setDrawingBufferSize=function(M,Q,W){k=M,N=Q,D=W,e.width=Math.floor(M*W),e.height=Math.floor(Q*W),this.setViewport(0,0,M,Q)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(pt)},this.setViewport=function(M,Q,W,X){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,Q,W,X),$.viewport(T.copy(pt).multiplyScalar(D).round())},this.getScissor=function(M){return M.copy(K)},this.setScissor=function(M,Q,W,X){M.isVector4?K.set(M.x,M.y,M.z,M.w):K.set(M,Q,W,X),$.scissor(U.copy(K).multiplyScalar(D).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){$.setScissorTest(ot=M)},this.setOpaqueSort=function(M){G=M},this.setTransparentSort=function(M){rt=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(M=!0,Q=!0,W=!0){let X=0;if(M){let O=!1;if(R!==null){let ht=R.texture.format;O=ht===Ka||ht===ja||ht===qa}if(O){let ht=R.texture.type,Ct=ht===In||ht===Ui||ht===qs||ht===Ks||ht===Wa||ht===Xa,Et=Dt.getClearColor(),bt=Dt.getClearAlpha(),Qt=Et.r,zt=Et.g,Lt=Et.b;Ct?(m[0]=Qt,m[1]=zt,m[2]=Lt,m[3]=bt,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=Qt,g[1]=zt,g[2]=Lt,g[3]=bt,I.clearBufferiv(I.COLOR,0,g))}else X|=I.COLOR_BUFFER_BIT}Q&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Dt.dispose(),j.dispose(),It.dispose(),at.dispose(),Vt.dispose(),Ht.dispose(),V.dispose(),yt.dispose(),Yt.dispose(),q.dispose(),At.dispose(),At.removeEventListener("sessionstart",Nn),At.removeEventListener("sessionend",Gh),zi.stop()};function xt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let M=gt.autoReset,Q=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,O=Tt.type;L(),gt.autoReset=M,Tt.enabled=Q,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=O}function lt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function et(M){let Q=M.target;Q.removeEventListener("dispose",et),Pt(Q)}function Pt(M){Gt(M),at.remove(M)}function Gt(M){let Q=at.get(M).programs;Q!==void 0&&(Q.forEach(function(W){q.releaseProgram(W)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,Q,W,X,O,ht){Q===null&&(Q=vt);let Ct=O.isMesh&&O.matrixWorld.determinant()<0,Et=nd(M,Q,W,X,O);$.setMaterial(X,Ct);let bt=W.index,Qt=1;if(X.wireframe===!0){if(bt=C.getWireframeAttribute(W),bt===void 0)return;Qt=2}let zt=W.drawRange,Lt=W.attributes.position,Zt=zt.start*Qt,ae=(zt.start+zt.count)*Qt;ht!==null&&(Zt=Math.max(Zt,ht.start*Qt),ae=Math.min(ae,(ht.start+ht.count)*Qt)),bt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,bt.count)):Lt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,Lt.count));let xe=ae-Zt;if(xe<0||xe===1/0)return;yt.setup(O,X,Et,W,bt);let Ae,ce=Mt;if(bt!==null&&(Ae=S.get(bt),ce=Nt,ce.setIndex(Ae)),O.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*ee()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(O.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),$.setLineWidth(Ft*ee()),O.isLineSegments?ce.setMode(I.LINES):O.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else O.isPoints?ce.setMode(I.POINTS):O.isSprite&&ce.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ft=O._multiDrawStarts,de=O._multiDrawCounts,ne=O._multiDrawCount,$e=bt?S.get(bt).bytesPerElement:1,ms=at.get(X).currentProgram.getUniforms();for(let tn=0;tn<ne;tn++)ms.setValue(I,"_gl_DrawID",tn),ce.render(Ft[tn]/$e,de[tn])}else if(O.isInstancedMesh)ce.renderInstances(Zt,xe,O.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,de=Math.min(W.instanceCount,Ft);ce.renderInstances(Zt,xe,de)}else ce.render(Zt,xe)};function he(M,Q,W){M.transparent===!0&&M.side===Ke&&M.forceSinglePass===!1?(M.side=Le,M.needsUpdate=!0,Co(M,Q,W),M.side=oi,M.needsUpdate=!0,Co(M,Q,W),M.side=Ke):Co(M,Q,W)}this.compile=function(M,Q,W=null){W===null&&(W=M),d=It.get(W),d.init(Q),x.push(d),W.traverseVisible(function(O){O.isLight&&O.layers.test(Q.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),M!==W&&M.traverseVisible(function(O){O.isLight&&O.layers.test(Q.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let X=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ht=O.material;if(ht)if(Array.isArray(ht))for(let Ct=0;Ct<ht.length;Ct++){let Et=ht[Ct];he(Et,W,O),X.add(Et)}else he(ht,W,O),X.add(ht)}),d=x.pop(),X},this.compileAsync=function(M,Q,W=null){let X=this.compile(M,Q,W);return new Promise(O=>{function ht(){if(X.forEach(function(Ct){at.get(Ct).currentProgram.isReady()&&X.delete(Ct)}),X.size===0){O(M);return}setTimeout(ht,10)}tt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let se=null;function Zn(M){se&&se(M)}function Nn(){zi.stop()}function Gh(){zi.start()}let zi=new Zf;zi.setAnimationLoop(Zn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(M){se=M,At.setAnimationLoop(M),M===null?zi.stop():zi.start()},At.addEventListener("sessionstart",Nn),At.addEventListener("sessionend",Gh),this.render=function(M,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(Q),Q=At.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,Q,R),d=It.get(M,x.length),d.init(Q),x.push(d),J.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nt.setFromProjectionMatrix(J,Sn,Q.reversedDepth),Y=this.localClippingEnabled,wt=dt.init(this.clippingPlanes,Y),p=j.get(M,v.length),p.init(),v.push(p),At.enabled===!0&&At.isPresenting===!0){let ht=B.xr.getDepthSensingMesh();ht!==null&&Jc(ht,Q,-1/0,B.sortObjects)}Jc(M,Q,0,B.sortObjects),p.finish(),B.sortObjects===!0&&p.sort(G,rt),Xt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Xt&&Dt.addToRenderList(p,M),this.info.render.frame++,wt===!0&&dt.beginShadows();let W=d.state.shadowsArray;Tt.render(W,M,Q),wt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=p.opaque,O=p.transmissive;if(d.setupLights(),Q.isArrayCamera){let ht=Q.cameras;if(O.length>0)for(let Ct=0,Et=ht.length;Ct<Et;Ct++){let bt=ht[Ct];Xh(X,O,M,bt)}Xt&&Dt.render(M);for(let Ct=0,Et=ht.length;Ct<Et;Ct++){let bt=ht[Ct];Wh(p,M,bt,bt.viewport)}}else O.length>0&&Xh(X,O,M,Q),Xt&&Dt.render(M),Wh(p,M,Q);R!==null&&E===0&&(Bt.updateMultisampleRenderTarget(R),Bt.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(B,M,Q),yt.resetDefaultState(),y=-1,_=null,x.pop(),x.length>0?(d=x[x.length-1],wt===!0&&dt.setGlobalState(B.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Jc(M,Q,W,X){if(M.visible===!1)return;if(M.layers.test(Q.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(Q);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||nt.intersectsSprite(M)){X&&mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(J);let Ct=V.update(M),Et=M.material;Et.visible&&p.push(M,Ct,Et,W,mt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||nt.intersectsObject(M))){let Ct=V.update(M),Et=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),mt.copy(M.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),mt.copy(Ct.boundingSphere.center)),mt.applyMatrix4(M.matrixWorld).applyMatrix4(J)),Array.isArray(Et)){let bt=Ct.groups;for(let Qt=0,zt=bt.length;Qt<zt;Qt++){let Lt=bt[Qt],Zt=Et[Lt.materialIndex];Zt&&Zt.visible&&p.push(M,Ct,Zt,W,mt.z,Lt)}}else Et.visible&&p.push(M,Ct,Et,W,mt.z,null)}}let ht=M.children;for(let Ct=0,Et=ht.length;Ct<Et;Ct++)Jc(ht[Ct],Q,W,X)}function Wh(M,Q,W,X){let O=M.opaque,ht=M.transmissive,Ct=M.transparent;d.setupLightsView(W),wt===!0&&dt.setGlobalState(B.clippingPlanes,W),X&&$.viewport(T.copy(X)),O.length>0&&yo(O,Q,W),ht.length>0&&yo(ht,Q,W),Ct.length>0&&yo(Ct,Q,W),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Xh(M,Q,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new On(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?js:In,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let ht=d.state.transmissionRenderTarget[X.id],Ct=X.viewport||T;ht.setSize(Ct.z*B.transmissionResolutionScale,Ct.w*B.transmissionResolutionScale);let Et=B.getRenderTarget(),bt=B.getActiveCubeFace(),Qt=B.getActiveMipmapLevel();B.setRenderTarget(ht),B.getClearColor(z),F=B.getClearAlpha(),F<1&&B.setClearColor(16777215,.5),B.clear(),Xt&&Dt.render(W);let zt=B.toneMapping;B.toneMapping=Ai;let Lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),wt===!0&&dt.setGlobalState(B.clippingPlanes,X),yo(M,W,X),Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ae=0,xe=Q.length;ae<xe;ae++){let Ae=Q[ae],ce=Ae.object,Ft=Ae.geometry,de=Ae.material,ne=Ae.group;if(de.side===Ke&&ce.layers.test(X.layers)){let $e=de.side;de.side=Le,de.needsUpdate=!0,Yh(ce,W,X,Ft,de,ne),de.side=$e,de.needsUpdate=!0,Zt=!0}}Zt===!0&&(Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht))}B.setRenderTarget(Et,bt,Qt),B.setClearColor(z,F),Lt!==void 0&&(X.viewport=Lt),B.toneMapping=zt}function yo(M,Q,W){let X=Q.isScene===!0?Q.overrideMaterial:null;for(let O=0,ht=M.length;O<ht;O++){let Ct=M[O],Et=Ct.object,bt=Ct.geometry,Qt=Ct.group,zt=Ct.material;zt.allowOverride===!0&&X!==null&&(zt=X),Et.layers.test(W.layers)&&Yh(Et,Q,W,bt,zt,Qt)}}function Yh(M,Q,W,X,O,ht){M.onBeforeRender(B,Q,W,X,O,ht),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(B,Q,W,X,M,ht),O.transparent===!0&&O.side===Ke&&O.forceSinglePass===!1?(O.side=Le,O.needsUpdate=!0,B.renderBufferDirect(W,Q,X,O,M,ht),O.side=oi,O.needsUpdate=!0,B.renderBufferDirect(W,Q,X,O,M,ht),O.side=Ke):B.renderBufferDirect(W,Q,X,O,M,ht),M.onAfterRender(B,Q,W,X,O,ht)}function Co(M,Q,W){Q.isScene!==!0&&(Q=vt);let X=at.get(M),O=d.state.lights,ht=d.state.shadowsArray,Ct=O.state.version,Et=q.getParameters(M,O.state,ht,Q,W),bt=q.getProgramCacheKey(Et),Qt=X.programs;X.environment=M.isMeshStandardMaterial?Q.environment:null,X.fog=Q.fog,X.envMap=(M.isMeshStandardMaterial?Ht:Vt).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?Q.environmentRotation:M.envMapRotation,Qt===void 0&&(M.addEventListener("dispose",et),Qt=new Map,X.programs=Qt);let zt=Qt.get(bt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===Ct)return jh(M,Et),zt}else Et.uniforms=q.getUniforms(M),M.onBeforeCompile(Et,B),zt=q.acquireProgram(Et,bt),Qt.set(bt,zt),X.uniforms=Et.uniforms;let Lt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=dt.uniform),jh(M,Et),X.needsLights=sd(M),X.lightsStateVersion=Ct,X.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function qh(M){if(M.uniformsList===null){let Q=M.currentProgram.getUniforms();M.uniformsList=tr.seqWithValue(Q.seq,M.uniforms)}return M.uniformsList}function jh(M,Q){let W=at.get(M);W.outputColorSpace=Q.outputColorSpace,W.batching=Q.batching,W.batchingColor=Q.batchingColor,W.instancing=Q.instancing,W.instancingColor=Q.instancingColor,W.instancingMorph=Q.instancingMorph,W.skinning=Q.skinning,W.morphTargets=Q.morphTargets,W.morphNormals=Q.morphNormals,W.morphColors=Q.morphColors,W.morphTargetsCount=Q.morphTargetsCount,W.numClippingPlanes=Q.numClippingPlanes,W.numIntersection=Q.numClipIntersection,W.vertexAlphas=Q.vertexAlphas,W.vertexTangents=Q.vertexTangents,W.toneMapping=Q.toneMapping}function nd(M,Q,W,X,O){Q.isScene!==!0&&(Q=vt),Bt.resetTextureUnits();let ht=Q.fog,Ct=X.isMeshStandardMaterial?Q.environment:null,Et=R===null?B.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ji,bt=(X.isMeshStandardMaterial?Ht:Vt).get(X.envMap||Ct),Qt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,ae=!!W.morphAttributes.color,xe=Ai;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xe=B.toneMapping);let Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=Ae!==void 0?Ae.length:0,Ft=at.get(X),de=d.state.lights;if(wt===!0&&(Y===!0||M!==_)){let Oe=M===_&&X.id===y;dt.setState(X,M,Oe)}let ne=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==de.state.version||Ft.outputColorSpace!==Et||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==bt||X.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==dt.numPlanes||Ft.numIntersection!==dt.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==zt||Ft.morphTargets!==Lt||Ft.morphNormals!==Zt||Ft.morphColors!==ae||Ft.toneMapping!==xe||Ft.morphTargetsCount!==ce)&&(ne=!0):(ne=!0,Ft.__version=X.version);let $e=Ft.currentProgram;ne===!0&&($e=Co(X,Q,O));let ms=!1,tn=!1,Ar=!1,pe=$e.getUniforms(),dn=Ft.uniforms;if($.useProgram($e.program)&&(ms=!0,tn=!0,Ar=!0),X.id!==y&&(y=X.id,tn=!0),ms||_!==M){$.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pe.setValue(I,"projectionMatrix",M.projectionMatrix),pe.setValue(I,"viewMatrix",M.matrixWorldInverse);let Ye=pe.map.cameraPosition;Ye!==void 0&&Ye.setValue(I,ut.setFromMatrixPosition(M.matrixWorld)),Z.logarithmicDepthBuffer&&pe.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,tn=!0,Ar=!0)}if(O.isSkinnedMesh){pe.setOptional(I,O,"bindMatrix"),pe.setOptional(I,O,"bindMatrixInverse");let Oe=O.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),pe.setValue(I,"boneTexture",Oe.boneTexture,Bt))}O.isBatchedMesh&&(pe.setOptional(I,O,"batchingTexture"),pe.setValue(I,"batchingTexture",O._matricesTexture,Bt),pe.setOptional(I,O,"batchingIdTexture"),pe.setValue(I,"batchingIdTexture",O._indirectTexture,Bt),pe.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&pe.setValue(I,"batchingColorTexture",O._colorsTexture,Bt));let pn=W.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ct.update(O,W,$e),(tn||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,pe.setValue(I,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=bt,dn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&Q.environment!==null&&(dn.envMapIntensity.value=Q.environmentIntensity),tn&&(pe.setValue(I,"toneMappingExposure",B.toneMappingExposure),Ft.needsLights&&id(dn,Ar),ht&&X.fog===!0&&st.refreshFogUniforms(dn,ht),st.refreshMaterialUniforms(dn,X,D,N,d.state.transmissionRenderTarget[M.id]),tr.upload(I,qh(Ft),dn,Bt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(tr.upload(I,qh(Ft),dn,Bt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(I,"center",O.center),pe.setValue(I,"modelViewMatrix",O.modelViewMatrix),pe.setValue(I,"normalMatrix",O.normalMatrix),pe.setValue(I,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Oe=X.uniformsGroups;for(let Ye=0,Zc=Oe.length;Ye<Zc;Ye++){let Oi=Oe[Ye];Yt.update(Oi,$e),Yt.bind(Oi,$e)}}return $e}function id(M,Q){M.ambientLightColor.needsUpdate=Q,M.lightProbe.needsUpdate=Q,M.directionalLights.needsUpdate=Q,M.directionalLightShadows.needsUpdate=Q,M.pointLights.needsUpdate=Q,M.pointLightShadows.needsUpdate=Q,M.spotLights.needsUpdate=Q,M.spotLightShadows.needsUpdate=Q,M.rectAreaLights.needsUpdate=Q,M.hemisphereLights.needsUpdate=Q}function sd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,Q,W){let X=at.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),at.get(M.texture).__webglTexture=Q,at.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,Q){let W=at.get(M);W.__webglFramebuffer=Q,W.__useDefaultFramebuffer=Q===void 0};let rd=I.createFramebuffer();this.setRenderTarget=function(M,Q=0,W=0){R=M,w=Q,E=W;let X=!0,O=null,ht=!1,Ct=!1;if(M){let bt=at.get(M);if(bt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)Bt.setupRenderTarget(M);else if(bt.__hasExternalTextures)Bt.rebindTextures(M,at.get(M.texture).__webglTexture,at.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Lt=M.depthTexture;if(bt.__boundDepthTexture!==Lt){if(Lt!==null&&at.has(Lt)&&(M.width!==Lt.image.width||M.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(M)}}let Qt=M.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ct=!0);let zt=at.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[Q])?O=zt[Q][W]:O=zt[Q],ht=!0):M.samples>0&&Bt.useMultisampledRTT(M)===!1?O=at.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[W]:O=zt,T.copy(M.viewport),U.copy(M.scissor),H=M.scissorTest}else T.copy(pt).multiplyScalar(D).floor(),U.copy(K).multiplyScalar(D).floor(),H=ot;if(W!==0&&(O=rd),$.bindFramebuffer(I.FRAMEBUFFER,O)&&X&&$.drawBuffers(M,O),$.viewport(T),$.scissor(U),$.setScissorTest(H),ht){let bt=at.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt.__webglTexture,W)}else if(Ct){let bt=Q;for(let Qt=0;Qt<M.textures.length;Qt++){let zt=at.get(M.textures[Qt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qt,zt.__webglTexture,W,bt)}}else if(M!==null&&W!==0){let bt=at.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(M,Q,W,X,O,ht,Ct,Et=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=at.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),bt){$.bindFramebuffer(I.FRAMEBUFFER,bt);try{let Qt=M.textures[Et],zt=Qt.format,Lt=Qt.type;if(!Z.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=M.width-X&&W>=0&&W<=M.height-O&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et),I.readPixels(Q,W,X,O,Ut.convert(zt),Ut.convert(Lt),ht))}finally{let Qt=R!==null?at.get(R).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(M,Q,W,X,O,ht,Ct,Et=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=at.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),bt)if(Q>=0&&Q<=M.width-X&&W>=0&&W<=M.height-O){$.bindFramebuffer(I.FRAMEBUFFER,bt);let Qt=M.textures[Et],zt=Qt.format,Lt=Qt.type;if(!Z.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et),I.readPixels(Q,W,X,O,Ut.convert(zt),Ut.convert(Lt),0);let ae=R!==null?at.get(R).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,ae);let xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await vf(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(Zt),I.deleteSync(xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,Q=null,W=0){let X=Math.pow(2,-W),O=Math.floor(M.image.width*X),ht=Math.floor(M.image.height*X),Ct=Q!==null?Q.x:0,Et=Q!==null?Q.y:0;Bt.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Ct,Et,O,ht),$.unbindTexture()};let od=I.createFramebuffer(),ad=I.createFramebuffer();this.copyTextureToTexture=function(M,Q,W=null,X=null,O=0,ht=null){ht===null&&(O!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let Ct,Et,bt,Qt,zt,Lt,Zt,ae,xe,Ae=M.isCompressedTexture?M.mipmaps[ht]:M.image;if(W!==null)Ct=W.max.x-W.min.x,Et=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Qt=W.min.x,zt=W.min.y,Lt=W.isBox3?W.min.z:0;else{let pn=Math.pow(2,-O);Ct=Math.floor(Ae.width*pn),Et=Math.floor(Ae.height*pn),M.isDataArrayTexture?bt=Ae.depth:M.isData3DTexture?bt=Math.floor(Ae.depth*pn):bt=1,Qt=0,zt=0,Lt=0}X!==null?(Zt=X.x,ae=X.y,xe=X.z):(Zt=0,ae=0,xe=0);let ce=Ut.convert(Q.format),Ft=Ut.convert(Q.type),de;Q.isData3DTexture?(Bt.setTexture3D(Q,0),de=I.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Bt.setTexture2DArray(Q,0),de=I.TEXTURE_2D_ARRAY):(Bt.setTexture2D(Q,0),de=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Q.unpackAlignment);let ne=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=I.getParameter(I.UNPACK_SKIP_PIXELS),tn=I.getParameter(I.UNPACK_SKIP_ROWS),Ar=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);let pe=M.isDataArrayTexture||M.isData3DTexture,dn=Q.isDataArrayTexture||Q.isData3DTexture;if(M.isDepthTexture){let pn=at.get(M),Oe=at.get(Q),Ye=at.get(pn.__renderTarget),Zc=at.get(Oe.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ye.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let Oi=0;Oi<bt;Oi++)pe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(M).__webglTexture,O,Lt+Oi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(Q).__webglTexture,ht,xe+Oi)),I.blitFramebuffer(Qt,zt,Ct,Et,Zt,ae,Ct,Et,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||at.has(M)){let pn=at.get(M),Oe=at.get(Q);$.bindFramebuffer(I.READ_FRAMEBUFFER,od),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,ad);for(let Ye=0;Ye<bt;Ye++)pe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,O,Lt+Ye):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,O),dn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,xe+Ye):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,ht),O!==0?I.blitFramebuffer(Qt,zt,Ct,Et,Zt,ae,Ct,Et,I.COLOR_BUFFER_BIT,I.NEAREST):dn?I.copyTexSubImage3D(de,ht,Zt,ae,xe+Ye,Qt,zt,Ct,Et):I.copyTexSubImage2D(de,ht,Zt,ae,Qt,zt,Ct,Et);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else dn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(de,ht,Zt,ae,xe,Ct,Et,bt,ce,Ft,Ae.data):Q.isCompressedArrayTexture?I.compressedTexSubImage3D(de,ht,Zt,ae,xe,Ct,Et,bt,ce,Ae.data):I.texSubImage3D(de,ht,Zt,ae,xe,Ct,Et,bt,ce,Ft,Ae):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,Zt,ae,Ct,Et,ce,Ft,Ae.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,Zt,ae,Ae.width,Ae.height,ce,Ae.data):I.texSubImage2D(I.TEXTURE_2D,ht,Zt,ae,Ct,Et,ce,Ft,Ae);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),I.pixelStorei(I.UNPACK_SKIP_ROWS,tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ar),ht===0&&Q.generateMipmaps&&I.generateMipmap(de),$.unbindTexture()},this.initRenderTarget=function(M){at.get(M).__webglFramebuffer===void 0&&Bt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Bt.setTextureCube(M,0):M.isData3DTexture?Bt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Bt.setTexture2DArray(M,0):Bt.setTexture2D(M,0),$.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,$.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var po=new P;function _n(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;po.copy(t),po[n]=0,po.normalize();let l=.5*o/(o+a),h=1-po.angleTo(i)/c;return Math.sign(po[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Pc=class i extends Ue{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),A=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=A.length/6,g=new P,p=.5/o;for(let d=0,v=0;d<A.length;d+=3,v+=2)switch(c.fromArray(A,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),A[d+0]=h.x*Math.sign(c.x)+l.x*r,A[d+1]=h.y*Math.sign(c.y)+l.y*r,A[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/m)){case 0:g.set(1,0,0),u[v+0]=_n(g,l,"z","y",r,n),u[v+1]=1-_n(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[v+0]=1-_n(g,l,"z","y",r,n),u[v+1]=1-_n(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[v+0]=1-_n(g,l,"x","z",r,t),u[v+1]=_n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[v+0]=1-_n(g,l,"x","z",r,t),u[v+1]=1-_n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[v+0]=1-_n(g,l,"x","y",r,t),u[v+1]=1-_n(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[v+0]=_n(g,l,"x","y",r,t),u[v+1]=1-_n(g,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Rt=class{constructor(t){this.node=new sn,t.add(this.node),this.parts=new Map}add(t,e,n,s,r,o=!1){let a=new ie,c=r?.isQuaternion?r:new He().setFromEuler(new rn(...r||[0,0,0]));a.compose(new P(...n),c,new P(...s));let l=t+(o?"*":"");this.parts.has(l)||this.parts.set(l,[]),this.parts.get(l).push([a,new Ot(e)])}box(t,e,n,s,r,o,a,c,l){this.add("box",t,[e,n,s],[r,o,a],c,l)}soft(t,e,n,s,r,o,a,c,l){this.add("soft",t,[e,n,s],[r,o,a],c,l)}orb(t,e,n,s,r,o,a,c,l){this.add(r<.23?"bead":r>=5?"puff":"orb",t,[e,n,s],[r,o,a],l,c)}rock(t,e,n,s,r,o,a,c,l){this.add("rock",t,[e,n,s],[r,o,a],c,l)}tube(t,e,n,s,r,o,a,c){this.add(r<.35?"rod":"tube",t,[e,n,s],[r,o,r],a,c)}cone(t,e,n,s,r,o,a,c){this.add("cone",t,[e,n,s],[r,o,r],a,c)}ring(t,e,n,s,r,o=[Math.PI/2,0,0],a=!0){this.add("ring",t,[e,n,s],[r,r,r],o,a)}beam(t,e,n,s,r=!1){let o=new P(...n).sub(new P(...e)),a=o.length(),c=new He().setFromUnitVectors(new P(0,1,0),o.normalize());this.tube(t,...e.map((l,h)=>(l+n[h])/2),s,a,c,r)}finish(t=!1){let e={box:()=>new Ue,soft:()=>new Pc(1,1,1,2,.18),bead:()=>new Ge(1,7,5),puff:()=>new Ge(1,11,7),rod:()=>new Rn(1,1,1,7),orb:()=>new Ge(1,14,10),rock:()=>new Vr(1),tube:()=>new Rn(1,1,1,20),cone:()=>new Hr(1,1,10),ring:()=>new to(1,.015,6,64)};for(let[n,s]of this.parts){let r=e[n.replace("*","")](),o=n.endsWith("*")?new le:new be({roughness:.69,metalness:.12}),a=new zr(r,o,s.length);s.forEach(([c,l],h)=>{a.setMatrixAt(h,c),a.setColorAt(h,l)}),a.castShadow=t&&!n.endsWith("*"),this.node.add(a)}return this.parts.clear(),this.node}};function hs(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Li(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.12,.74],[.38,.26],[1,0]])e.addColorStop(n,`rgba(255,255,255,${s})`);return t.fillStyle=e,t.fillRect(0,0,128,128),new Pn(i)}function Wn(i,t,e,n,s,r,o,a=.55){let c=new Qr(new Hs({map:t,color:e,opacity:a,transparent:!0,blending:oo,depthWrite:!1}));c.position.set(n,s,r),c.scale.set(o,o,1),i.add(c)}function iu(i,t){let e=new kt(new Ge(200,40,24),new on({uniforms:{time:{value:0}},side:Le,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 dir;uniform float time;
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p){
        vec2 a=floor(p),v=fract(p);v=v*v*(3.-2.*v);
        return mix(mix(hash(a),hash(a+vec2(1,0)),v.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1)),v.x),v.y);
      }
      void main(){
        vec3 d=normalize(dir);
        float h=clamp(d.y,0.,1.);
        vec3 horizon=vec3(.97,.88,.733);
        vec3 zenith=vec3(.067,.478,.817);
        vec3 sky=mix(horizon,zenith,smoothstep(.01,.46,h));
        vec2 uv=d.xz/(abs(d.y)+.15)*1.28+vec2(time*.009,0.);
        float f=.55*noise(uv)+.26*noise(uv*2.13)+.13*noise(uv*4.7)+.06*noise(uv*9.8);
        float clouds=smoothstep(.545,.69,f);
        vec3 cloud=mix(vec3(1.,.902,.81),vec3(.94,.98,1.),h);
        if(d.y<.01)cloud=mix(vec3(.58,.69,.86),vec3(1.,.88,.82),f);
        sky=mix(sky,cloud,max(clouds,1.-smoothstep(-.2,.06,d.y)));
        vec3 sun=normalize(vec3(.44,.305,-1.));
        float radius=distance(d,sun);
        sky+=vec3(1.,.67,.26)*(.53*exp(-radius*6.)+.33*exp(-radius*18.));
        sky=mix(sky,vec3(1.,.99,.88),1.-smoothstep(.054,.056,radius));
        gl_FragColor=vec4(sky,1.);
      }`}));i.add(e),e.renderOrder=-3,t.push((n,s,r)=>{e.position.copy(r.position),e.material.uniforms.time.value=n})}function ix(i,t,e,n,s,r){let o=new Rt(i);o.cone(16576725,0,4.8,0,.62,10),o.orb(16115666,0,9.5,0,.59,.58,.88);let a=o.finish();a.position.set(t,e,n),a.scale.setScalar(s);let c=new Rt(a);for(let h=0;h<3;h++){let A=h*2*Math.PI/3;c.beam(16776939,[0,0,0],[Math.sin(A)*4.45,Math.cos(A)*4.45,0],.11),c.box(16447981,Math.sin(A)*1.85,Math.cos(A)*1.85,0,.38,3.5,.115,[0,0,-A]),c.box(16743225,Math.sin(A)*4.23,Math.cos(A)*4.23,0,.23,.59,.2,[0,0,-A])}c.orb(16747087,0,0,.16,.45,.45,.42);let l=c.finish();l.position.set(0,9.5,.72),r.push(h=>l.rotation.z=.43*h+t)}function su(i,t){let e=new Rt(i),n=hs(36);for(let s=0;s<72;s++){let r=s*.087,o=112+n()*54,a=Math.cos(r)*o,c=Math.sin(r)*o;e.rock(7971262,a,-13,c,14+n()*14,16+n()*20,13,[.05,0,.17*n()]);for(let l of[28,61,87]){let h=l+n()*12,A=s%4?16775665:16771547;e.orb(A,h*Math.cos(r),-9-n()*3,h*Math.sin(r),7+n()*10,4+n()*4,8+n()*7),e.orb(16775664,(h+4)*Math.cos(r),-9+n()*1.5,(h+3)*Math.sin(r),5+n()*5,3+n()*3.45,6)}}for(let[s,r,o,a]of[[-46,-80,11,2.1],[48,-81,9,1.32],[-92,8,6,1.5],[85,24,7,1.58],[2,97,9,2.3],[-72,62,10,1.2]]){e.rock(11838343,s,o-6*a,r,8*a,7*a,7*a),e.cone(9534325,s,o-10*a,r,5.4*a,18*a,[0,0,Math.PI]),e.tube(6783580,s,o,r,6.84*a,1.5*a);for(let c=0;c<16;c++){let l=c*.3927,h=s+5.7*a*Math.cos(l),A=r+5.7*a*Math.sin(l);e.rock(c%3?5798218:14067531,h,o+.7*a,A,1.42*a,(.9+n())*a,1.25*a)}s===-46||s===2?(e.tube(16111013,s,o+2.5*a,r,2.9*a,4*a),e.tube(1985120,s,o+3.4*a,r,2.94*a,1.1*a),e.orb(13954028,s,o+4.4*a,r,2.8*a,2.9*a,2.8*a),e.tube(16755785,s,o+4.7*a,r,2.99*a,.26*a),e.tube(2310228,s+3.6*a,o+4*a,r,.1,7*a)):ix(i,s,o,r,a,t)}e.finish();for(let[s,r,o]of[[-15,12,-27],[26,19,-44],[-37,16,33],[15,18,52]]){let a=new Rt(i);a.orb(14834741,0,0,0,2.35,2.82,2.35),a.tube(16768672,0,0,0,2.39,.8),a.box(9919024,0,-3.9,0,1.1,.8,1.1);for(let l of[-1,1])a.beam(5716522,[l,-2,0],[.48*l,-3.8,0],.045);let c=a.finish();t.push(l=>c.position.set(s+Math.sin(l*.11)*1.8,r+.6*Math.cos(l*.3),o))}}var Te=[{id:"aic",short:"\u667A\u6167\u793E\u533A",title:"AIC \u667A\u6167\u793E\u533A\u673A\u5668\u4EBA",tag:"AIC",site:"\u667A\u6167\u793E\u533A",height:3.1},{id:"robo",short:"\u4FA6\u67E5\u673A\u5668\u4EBA",title:"RoboCup \u4FA6\u67E5\u673A\u5668\u4EBA",tag:"ROBOCUP",site:"\u4FA6\u67E5\u8BAD\u7EC3\u573A",tip:"\u4ECE\u524D\u89C6\u56FE\u5230\u8F6C\u5F2F\u6307\u4EE4",height:3.3},{id:"ball",short:"\u5E73\u8861\u6EDA\u7403",title:"\u8F66\u8F7D\u5E73\u8861\u6EDA\u7403",tag:"TI \xB7 H",site:"\u5E73\u8861\u8F68\u9053",tip:"\u4ECE\u4E00\u4E2A\u4EAE\u70B9\u5230\u7A33\u5B9A\u7684\u94A2\u7403",height:2.8},{id:"awards",site:"\u8363\u8A89\u957F\u5ECA",height:4.3},{id:"about",site:"\u4E91\u7AEF\u5C0F\u5C4B",height:3.5},{id:"ws63",short:"\u4EBA\u4F53\u52A8\u6355",title:"WS63 \u4EBA\u4F53\u8FD0\u52A8\u68C0\u6D4B",tag:"WS63",site:"\u52A8\u6355\u5267\u573A",tip:"\u628A\u4E5D\u8DEF\u59FF\u6001\u8FD8\u539F\u6210\u4E00\u4E2A\u4EBA",height:3.65}].map((i,t)=>{let e=t*Math.PI/3;return{...i,angle:e,x:Math.sin(e)*46,z:-Math.cos(e)*46}}),Rc=Te.filter(i=>i.short),Je={id:"hub",site:"\u661F\u8F68\u5E7F\u573A",x:0,z:0,height:6.8,angle:0},Ic=[Je,...Te];function Fi(i,t,e=1255478,n=t*1.53,s=n){i.background=new Ot(e),i.add(new li(15333375,10531532,1.74));let r=new Hn(16772558,2.07);r.position.set(t*1.4,t*2.4,t*1.2),i.add(r),r.castShadow=!0,r.shadow.mapSize.set(1536,1536),Object.assign(r.shadow.camera,{left:-t,right:t,top:t,bottom:-t,near:.01,far:t*7}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.0025*t,r.shadow.bias=-3e-4;let o=new ro(t*12,120,4223112,2442321);o.position.y=-.17*t,i.add(o);let a=new Rt(i);a.box(1124406,0,-.094*t,0,n,.11*t,s),a.box(5489872,0,-.089*t,0,n+.01,.009*t,s+.01,null,!0),a.finish()}function ve(i,t,{width:e,height:n,x:s=0,y:r=0,z:o=0,color:a="#e9feff",bg:c="",yaw:l=0,flat:h=!1,size:A=86}){let f=document.createElement("canvas");f.width=512,f.height=128;let u=f.getContext("2d");c&&(u.fillStyle=c,u.fillRect(0,0,f.width,f.height)),u.textAlign="center",u.textBaseline="middle",u.font="bold "+A+'px "Microsoft YaHei",Arial,sans-serif',u.fillStyle=a,u.fillText(t,256,68,491);let m=new Pn(f);m.colorSpace=Me,m.anisotropy=4;let g=new kt(new xn(e,n),new le({map:m,transparent:!0,depthWrite:!1}));return g.position.set(s,r,o),g.rotation.set(h?-Math.PI/2:0,l,0,"YXZ"),i.add(g),g}function nr(i,t,e,n=.002){let s=new kt(new xn(t,e),new le({map:Li(),color:132372,transparent:!0,depthWrite:!1,opacity:.95}));s.rotation.x=-Math.PI/2,s.position.y=n,i.add(s)}function Xn(i){let t=i.finish(!0);return t.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)}),t}var py=Math.PI/180;function Uc(i,t,e,n=68){return i.updateWorldMatrix(!0,!1),{eye:i.localToWorld(new P(...t)),look:i.localToWorld(new P(...e)),fov:n}}function Jt(i,t){i.textContent!==t&&(i.textContent=t)}function ln(i,t,e,n,s,r){return`<label>${i}<output data-value="${r}"></output><input type="range" data-input="${r}" aria-label="${i}" min="${t}" max="${e}" step="${n}" value="${s}"></label>`}var ui=(i,t)=>`<div class="choices">${t.map((e,n)=>`<button data-${i}="${n}">${e}</button>`).join("")}</div>`;function Yn(i,t,e){i.querySelectorAll("[data-"+t+"]").forEach((n,s)=>n.setAttribute("aria-pressed",String(s===e)))}var di={radius:67,level:7.8,gap:8.54/67,angle:i=>Math.PI+.24+i*.119},sx=[0,0,Math.PI/2],As=2570316,mo=16772805,Ch=11691576,Mh=13996599;function ru(i,t){let e=new Rt(i);e.box(As,0,.42,0,7.55,.47,2.45),e.box(mo,0,.655,0,8.32,.21,2.87);for(let s=-7;s<=7;s++)e.box(s%2?11826765:13140562,0,.769,s*.186,8.27,.025,.177);e.box(mo,0,3.064,0,8.32,.209,2.87),e.soft(As,0,3.174,0,4.91,.24,1.71),e.box(16767879,0,2.938,0,7.11,.054,.26,null,!0),e.box(As,4.25,1.62,0,.68,2.23,2.15);for(let s of[-1,1]){e.box(mo,0,1.005,s*1.411,8.31,.745,.093),e.box(16017187,0,1.012,s*1.471,8.3,.578,.062),e.box(Ch,0,1.342,s*1.371,8.32,.094,.27),e.box(Ch,0,2.823,s*1.414,8.32,.415,.109),e.box(mo,0,2.914,s*1.473,8.32,.283,.045),e.tube(Mh,0,2.555,s*.984,.029,7.63,sx);for(let r of[-3.8,-2.12,2.12,3.8])e.box(As,r,2.061,1.412*s,.146,1.51,.1),e.box(Ch,r,2.077,1.341*s,.093,1.49,.052),e.tube(Mh,r,2.075,1.185*s,.022,1.663),e.box(Mh,r,2.679,s*1.203,.073,.066,.468);for(let r=-3;r<=3;r++)r!==0&&(e.box(As,r,2.501,s*.986,.054,.156,.032),e.ring(16768162,r,2.342,s*.984,.09,[0,0,0],!1));for(let r of[-1,1])e.soft(2115675,2.875*r,1.038,s*.87,1.526,.487,.744),e.soft(1730417,2.875*r,1.476,s*1.201,1.55,.652,.119),e.soft(4887958,2.875*r,1.29,s*.87,1.597,.124,.68),e.tube(As,2.83*r,.408,s,.379,.286,[Math.PI/2,0,0]);e.box(mo,4.03*s,1.83,0,.186,2.29,2.893),e.box(As,3.918*s,1.799,0,.081,1.995,1.14),e.box(4419968,3.871*s,2.074,0,.061,.735,.875)}let n=e.finish();return ve(n,"\u4E91\u6D77\u73AF\u7EBF   \xB7   LEVI",{x:0,y:2.798,z:-1.34,width:1.482,height:.281,bg:"#172a3b",color:"#ffdc8a"}),t.push(s=>{let r=di.angle(s)-di.gap;n.rotation.y=r,n.position.set(di.radius*Math.sin(r),di.level,di.radius*Math.cos(r))}),n}function ou(i,t,e){let n=document.querySelector("#ride span:last-of-type"),s=document.querySelector("#hud"),r=document.querySelector("#location-name"),o=document.createElement("button");o.className="glass alight",s.append(o);let a=!1,c=0,l=-.215,h=null,A=Te[0];return o.hidden=!0,o.onclick=()=>document.querySelector("#ride").click(),e.addEventListener("pointerdown",f=>{a&&(e.setPointerCapture(f.pointerId),h=[f.clientX,f.clientY])}),e.addEventListener("pointermove",f=>{!a||!h||!e.hasPointerCapture(f.pointerId)||(c=Re.clamp(c-(f.clientX-h[0])*.005,-1.24,1.24),l=Re.clamp(l-(f.clientY-h[1])*.004,-.53,.56),h=[f.clientX,f.clientY])}),e.addEventListener("lostpointercapture",()=>h=null),{get station(){return A.id},show(f){a=f,o.hidden=!f,s.classList.toggle("riding",f),n.textContent=f?"\u4E0B\u8F66":"\u4E58\u8F66",c=0,l=-.215},move(){t.position.set(0,2.16,-.327).applyQuaternion(i.quaternion).add(i.position),t.rotation.set(l,i.rotation.y+c,0,"YXZ");let f=m=>Math.hypot(m.x-t.position.x,m.z-t.position.z);A=Te.reduce((m,g)=>f(g)<f(m)?g:m),r.textContent!=="\u73AF\u7EBF\u5217\u8F66"&&(r.textContent="\u73AF\u7EBF\u5217\u8F66");let u="\u5728\u300C"+A.site+"\u300D\u4E0B\u8F66";o.textContent!==u&&(o.textContent=u)}}}var De=2241350,ir=16774093,Fc=16279592,cu=729650,Lc=[0,0,Math.PI/2];function rx(i,t,e=!1){let n=new Rt(i),s=e?2147779:Fc;n.soft(De,0,.48,0,1.38,.43,1.83),n.soft(ir,0,.91,0,1.4,.81,1.73),n.soft(s,0,.73,0,1.445,.24,1.76),n.soft(cu,0,1.07,.787,1.23,.66,.26,[-.13,0,0]);for(let r of[-1,1]){n.orb(7798783,r*.24,1.09,.928,.055,.11,.032,!0),n.tube(De,r*.46,.544,.89,.15,.1,[Math.PI/2,0,0]),n.orb(16771739,r*.46,.544,.952,.115,.115,.04,!0),Wn(n.node,t,16756052,r*.46,.544,1,.79),n.soft(s,r*.71,1.16,-.26,.04,.13,1.02);for(let o=0;o<4;o++)n.box(De,r*.715,.93,-.61+o*.115,.04,.1,.06);for(let o of[-.68,0,.68]){n.tube(1515819,.757*r,.34,o,.305,.315,Lc),n.tube(5137522,.923*r,.34,o,.22,.04,Lc),n.tube(s,.95*r,.34,o,.15,.041,Lc),n.tube(De,.975*r,.34,o,.073,.05,Lc);for(let a=0;a<12;a++){let c=a*Math.PI/6;n.box(2568768,.76*r,.34+Math.cos(c)*.307,o+Math.sin(c)*.307,.32,.058,.078,[c,0,0])}}}return n.tube(De,0,1.345,-.08,.315,.125),n.tube(3797753,0,1.432,-.08,.255,.051,null,!0),n.tube(De,0,1.535,-.08,.253,.153),n.tube(s,0,1.62,-.08,.251,.037),n.beam(De,[.45,1.24,-.6],[.45,1.91,-.78],.018),n.orb(16740948,.45,1.91,-.78,.046,.046,.046,!0),n.finish()}function ox(i){let t=new Rt(i),e=9041402,n=(s,r)=>{t.beam(ir,s,r,.048),t.orb(e,...r,.082,.082,.082,!0)};n([0,.95,0],[0,1.6,0]),t.orb(De,0,1.85,0,.18,.22,.17),t.soft(e,0,1.86,.127,.28,.08,.1,null,!0);for(let s of[-1,1]){let r=[.16*s,.95,0],o=[.23*s,.51,.06],a=[.31*s,1.54,0],c=[.62*s,1.54+s*.22,.06];n([0,.95,0],r),n(r,o),n(o,[.28*s,.1,0]),n([0,1.55,0],a),n(a,c),n(c,[.82*s,1.55+s*.57,.12])}return t.ring(9760767,0,1.12,-.42,1.24,[0,0,0]),t.finish()}function ax(i,t){let e=new Rt(i);e.soft(De,0,.12,0,2.5,.23,.87),e.tube(ir,0,.59,0,.115,.95),e.tube(Fc,0,1,0,.16,.5,[Math.PI/2,0,0]),e.finish();let n=new Rt(i);n.soft(ir,0,0,0,2.9,.16,.41);for(let a=-13;a<=13;a++)n.box(De,a*.1,0,.21,.015,a%5?.067:.14,.025);let s=n.finish();s.position.y=1.04;let r=new Rt(s);r.orb(16746017,0,.25,0,.17,.17,.17);let o=r.finish();t.push(a=>{s.rotation.z=.13*Math.sin(1.45*a),o.position.x=.8*Math.sin(1.45*a)})}function lu(i,t,e){let n=new Rt(i);function s(r,o,a,c,l,h,A){let f=new kt(new xn(l,h),new le({map:t,color:724771,transparent:!0,opacity:A,depthWrite:!1}));f.position.set(o,a,c),f.rotation.x=-Math.PI/2,r.add(f)}for(let r of Rc){let{x:o,z:a}=r,c=r.id==="aic"?16763496:16773044;n.tube(De,o,.07,a,1.94,.15),n.tube(15849388,o,.16,a,1.8,.07),n.ring(c,o,.207,a,1.65),n.ring(c,o,.21,a,1.37);for(let A=0;A<36;A++){let f=A*Math.PI/18,u=A%3?.07:.14;n.box(c,o+1.51*Math.sin(f),.21,a+1.51*Math.cos(f),.025,.012,u,[0,f,0],!0)}let l=new sn;i.add(l),l.position.set(o,.2,a),l.rotation.y=-r.angle,s(i,o-.28,.025,a+.25,7.5,6.35,.91),s(l,0,.014,0,3.7,3.5,.95);let h;if(r.id==="ball")ax(l,e);else if(r.id==="ws63")h=ox(l);else{h=rx(l,t,r.id==="robo");for(let A of[-1,1])s(h,.755*A,.02,0,1.22,3,.93);h.scale.setScalar(r.id==="aic"?1.29:1.19)}r.id==="ws63"&&h.scale.setScalar(1.29),h&&e.push(A=>h.rotation.y=(r.id==="aic"?-.46:.12)+.29*Math.sin(A*.7))}n.finish()}var{radius:hn,level:pi}=di;function au(i,t,e){let n=new Rt(i),s=di.gap;for(let r=0;r<e;r++){if(t===Fc&&r===1)continue;let o=-s*r,a=Math.sin(o),c=Math.cos(o),l=(A,f)=>[A*c+(hn+f)*a,-A*a+(hn+f)*c],h=(A,f,u,m,g,p,d,v=!1,x=!1)=>{let[B,b]=l(f,m);n[x?"soft":"box"](A,B,pi+u,b,g,p,d,[0,o,0],v)};h(ir,0,1.73,0,8.3,2.81,2.91,!1,!0),h(t,0,1.03,0,8.34,.84,2.94,!1,!0),h(De,0,.42,0,7.55,.47,2.45),h(De,0,3.14,0,4.3,.23,1.56,!1,!0),r&&h(De,4.25,1.6,0,.68,2.23,2.15);for(let A of[-1,1]){h(De,0,2.07,A*1.448,7.7,1.14,.067),h(16764261,0,1.04,A*1.48,8.25,.081,.066,!0);for(let f=-3;f<=3;f++)h(f%3===1?16771749:16760672,f,2.09,A*1.49,.82,.88,.047,!0),h(11827784,f,2.39,A*1.53,.84,.041,.05);for(let f of[-2.9,-2,2,2.9]){let[u,m]=l(f,A),g=new He().setFromAxisAngle(new P(0,1,0),o);g.multiply(new He().setFromAxisAngle(new P(1,0,0),Math.PI/2)),n.tube(De,u,pi+.43,m,.4,.29,g)}r===0&&h(16776864,4.18,1.01,A*.95,.18,.32,.51,!0)}r||h(cu,4.1,2.11,0,.26,1.12,2.51,!1,!0)}return n.finish()}function hu(i,t){let e=new Rt(i),n=144,s=2*Math.PI/n;for(let a=0;a<n;a++){let c=a*s,l=Math.sin(c),h=Math.cos(c),A=(f,u,m,g,p)=>e.box(p,l*f,u,h*f,f*s+.08,g,m,[0,c,0]);A(hn,pi-.55,4.14,.83,De);for(let f of[-1,1])A(hn+2.05*f,pi-.51,.13,.11,ir),A(hn+f,pi-.06,.134,.2,10053444);if(a%6===0){e.tube(12556150,l*hn,pi-13,h*hn,.82,25),e.tube(De,l*hn,pi-5.43,h*hn,1.07,.8);for(let f of[-1,1])e.beam(De,[l*hn,pi-5.5,h*hn],[l*hn+4*f*h,pi-.66,h*hn-4*f*l],.39)}}e.finish();let r=au(i,Fc,8),o=au(i,1212309,6);return t.push(a=>{r.rotation.y=di.angle(a),o.rotation.y=.24+a*.119}),ru(i,t)}var mi={walk:4.65,run:8.4,touch:6.2,jump:9.65,gravity:20,eye:1.74,buffer:.17},An={plaza:20.5,ring:38,ringWidth:5.6,bridge:6.6,island:11.8,body:.32},wh=Te.map(i=>({x:i.x/46,z:i.z/46})),sr=Te.map(i=>({x:14.7*Math.sin(i.angle+Math.PI/6),z:-14.7*Math.cos(i.angle+Math.PI/6)})),go=sr.flatMap(({x:i,z:t})=>[0,1,2].map(e=>{let n=Math.abs(t)<1;return{x:Math.sign(i)*(n?9.41:6.65+e*2.35),z:n?(e-1)*2.35:Math.sign(t)*(8.4+e*.59),radius:.95,height:.42+e*.46}}));function fu(i,t){let e=Math.hypot(i,t),n=An.body;if(e<1.4+n)return 1/0;if(e<3.45)return .46;if(e<=An.plaza-n){if(e>12&&sr.some(s=>(i-s.x)**2+(t-s.z)**2<2.51**2))return 1/0;if(e<16){for(let s of go)if((i-s.x)**2+(t-s.z)**2<s.radius**2)return s.height}return 0}if(Math.abs(e-An.ring)<=An.ringWidth/2-n)return 0;if(e<An.ring)return wh.some(s=>i*s.x+t*s.z>0&&Math.abs(i*s.z-t*s.x)<An.bridge/2-n)?0:1/0;for(let s of Te){let r=i-s.x,o=t-s.z,a=Math.hypot(r,o);if(a>An.island-n)continue;if(a<1.86)return 1/0;let c=(r*s.x+o*s.z)/46,l=(r*s.z-o*s.x)/46;return c>4.35||Math.abs(l)>8.85?1/0:0}return 1/0}function uu(i=Je){let t=i===Je?10.2:6.55,e=i===Je?-5.3:i.x-Math.sin(i.angle)*t,n=i.z+Math.cos(i.angle)*t,s=i===Je?Te[0]:i;return{x:e,z:n,yaw:Math.atan2(e-s.x,n-s.z),y:0,vy:0,ground:!0,buffer:0,grace:0,stride:0}}function bh(i){i.buffer=mi.buffer}function Au(i,t,e){let n=fu(i.x+t,i.z+e);n>i.y+.12||(i.x+=t,i.z+=e,i.ground&&n<i.y-.12&&(i.ground=!1,i.grace=.09))}function du(i,t,e,n,s,r){let o=s/Math.max(1,Math.hypot(e,n)),a=Math.max(1,Math.ceil(t*100)),c=t/a,l=i.x,h=i.z;for(let f=0;f<a;f++){(r||i.buffer>0)&&(i.ground||i.grace>0)&&(i.vy=mi.jump,i.ground=!1,i.buffer=0,i.grace=0),i.buffer=Math.max(0,i.buffer-c),i.grace=Math.max(0,i.grace-c),Au(i,e*o*c,0),Au(i,0,n*o*c);let u=fu(i.x,i.z);i.ground||(i.y+=i.vy*c-.5*mi.gravity*c*c,i.vy-=mi.gravity*c,i.y<=u&&i.vy<=0&&(i.ground=!0,i.vy=0)),i.ground&&(i.y=u)}let A=Math.hypot(i.x-l,i.z-h);return i.stride+=A*2,A}function pu(i,t,e,n){let s=Math.max(.006944444444444444,Math.min(n,.025)),r=i*.0018*e,o=t*.00135*e,a=Math.max(1,Math.abs(r)/(8.4*s),Math.abs(o)/(3.6*s));return[r/a,o/a]}var We=13406276,ue=2573402,rr=16770476,Qc=16773036,Bo=Math.PI*2;function Sh(i,t,e,n,s,r=!1){let o=new kt(new $r(t-e/2,t+e/2,144),r?new le({color:s}):new be({color:s}));o.rotation.x=-Math.PI/2,o.position.y=n,i.add(o)}function Eh(i,t,e,n=3.35){i.tube(ue,t,n*.5,e,.076,n),i.tube(ue,t,.27,e,.185,.54),i.tube(We,t,.54,e,.205,.084),i.tube(We,t,n-.33,e,.29,.085),i.tube(Qc,t,n,e,.225,.63,null,!0),i.cone(ue,t,n+.46,e,.415,.39),i.orb(We,t,n+.7,e,.067,.1,.067);for(let s of[-1,1])i.tube(ue,t+.22*s,n,e,.025,.67)}function cx(i,t,e,n){let{x:s,z:r}=t;i.tube(ue,s,.27,r,2.24,.54),i.tube(We,s,.51,r,2.28,.1),i.tube(7574089,s,.59,r,2.2,.12),i.beam(7358514,[s,.5,r],[s+.32,3.5,r+.11],.29);let o=n%2?[16422782,16094588,16759941,15495025]:[15046462,16760649,11579212,16240471];for(let a=0;a<12;a++){let c=a*Bo/12,l=s+Math.sin(c)*1.66,h=r+Math.cos(c)*1.66;i.beam(6832953,[s+.24,2.28,r],[l,4.12,h],.081),i.rock(o[a%4],l,4+e()*1.27,h,1+e(),.89+e()*.66,1.48,[e(),e(),e()]),i.rock(o[(a+1)%4],s+Math.sin(c)*.99,5.53+e()*.73,r+Math.cos(c)*.99,1.45,1.47,1.29),i.rock(a%2?9217591:4356688,l,.87,h,.73,.53,.69);for(let A=0;A<3;A++)i.rock(A===1?16749938:16773031,l+e()-.5,1.27+e()*.3,h+e()-.5,.13,.13,.13)}}function lx(i,t,e,n){t.tube(ue,0,.22,0,3.46,.44),t.tube(rr,0,.45,0,3.5,.092),t.tube(4239300,0,.505,0,3.17,.025),t.tube(We,0,.79,0,1.4,.63),t.tube(ue,0,1.09,0,1.48,.23),t.tube(rr,0,1.23,0,1.25,.08);let s=new Rt(i);s.orb(16764757,0,0,0,1.06,1.06,1.06,!0),s.ring(16774332,0,0,0,1.36,[0,0,0]);for(let o of[-1,1])s.ring(16768384,0,0,0,2.42,[1.32,0,o*.43]),s.ring(We,0,0,0,2.75,[.2,o*.76,0],!1);for(let o=0;o<20;o++){let a=o*Bo/20;s.rock(o%3===0?16746796:16773014,2.46*Math.sin(a),.9*Math.sin(a),2.46*Math.cos(a),o%5===0?.24:.08,.14,.14,null,!0)}let r=s.finish();r.position.y=4,Wn(i,e,16763478,0,4,0,9,.78);for(let o=0;o<16;o++){let a=o*Bo/16;for(let c=0;c<17;c++){let l=c/17,h=1.19+l*1.77;t.orb(9698047,h*Math.sin(a),1.1+4.8*l*(1-l)-.6*l,h*Math.cos(a),.029,.066,.029,!0)}}n.push(o=>{r.rotation.y=o*.31,r.rotation.x=Math.sin(o*.56)*.17})}function mu(i,t,e){let n=new Rt(i),s=hs(735);n.tube(ue,0,-1.04,0,An.plaza,2.02);let r=new kt(new $i(An.plaza,144),new be({color:13810336}));r.rotation.x=-Math.PI/2,i.add(r);for(let[c,l,h]of[[4.65,.25,ue],[5,.08,We],[7.72,1.9,12427653],[8.95,.1,ue],[11.75,.14,We],[12.4,.4,ue],[17,.28,We],[18,1.2,11903370],[19,.13,ue],[20,.51,ue]])Sh(i,c,l,.012,h);Sh(i,An.ring,An.ringWidth,0,11702382);for(let c of[-1,1])Sh(i,An.ring+c*2.54,.27,.016,ue);for(let c=0;c<120;c++){let l=c*Bo/120,h=Math.sin(l),A=Math.cos(l);if(n.box(c%5?We:ue,h*5.77,.02,A*5.77,.07,.02,c%5?.33:1.04,[0,l,0]),n.box(11305040,h*17.9,.019,A*17.9,.034,.012,7.85,[0,l,0]),n.box(7296581,38*h,.012,38*A,.03,.025,5.5,[0,l,0]),n.box(ue,38*h,-.41,38*A,2.15,.77,5.65,[0,l,0]),c%20>=3&&c%20<=17){let f=l+Bo/120;for(let u of[20.29,35.32,40.65])u===40.65&&(c%20<=5||c%20>=15)||(n.tube(ue,u*h,.49,u*A,.058,1),n.beam(We,[u*h,1,u*A],[u*Math.sin(f),1,u*Math.cos(f)],.07))}c%20===10&&(Eh(n,h*40.2,A*40.2,4.3),n.tube(ue,h*38,-9,A*38,.8,17))}for(let[c,l]of wh.entries()){let h=Te[c],A=-h.angle,f=(g,p)=>[l.x*g-l.z*p,l.z*g+l.x*p],u=(g,p,d,v,x,B,b,w=!1)=>{let[E,R]=f(p,d);n.box(g,E,v,R,x,B,b,[0,A,0],w)};u(ue,27.5,0,-.53,6.7,.92,16.5);for(let g=0;g<32;g++)u(g%2?13410679:14593151,20+g*.5,0,-.041,6.58,.08,.485);let m=[15960130,2720888,15051836,10176312,3242872,4751290][c];for(let g of[-1,1]){u(m,27.5,g*2.48,.014,.31,.02,15.03);for(let x of[.4,1.02])u(ue,27.86,g*3.2,x,.11,.11,15.8);u(Qc,27.86,g*3.2,1.09,.116,.035,15.78,!0),u(We,28,g*2.78,.005,.102,.021,15.25);for(let x=0;x<9;x++)u(ue,20+x*1.93,g*3.2,.54,.12,1.09,.12);for(let x of[19.55,27.66,35.4]){let[B,b]=f(x,g*3.24);Eh(n,B,b,3.48)}let[p,d]=f(12.55,4.45*g);Eh(n,p,d,3.7),u(We,19.55,g*3.99,3.13,1.67,.076,.08),u(m,19.55,g*4.03,2.21,1.23,1.78,.066);for(let x of[19.505,19.595])u(rr,x,g*4.03,1.61,1.23,.066,.022),u(rr,x,g*4.03,2.37,.51,.51,.025),u(m,x+(x>19.55?.023:-.023),g*4.03,2.37,.29,.29,.027);let v;for(let x=0;x<=30;x++){let B=19.55+x*.528,[b,w]=f(B,g*3.24),E=4.12-.97*Math.sin(x*Math.PI/15)**2;v&&n.beam(ue,v,[b,E,w],.016),x%2===0&&n.orb(Qc,b,E-.073,w,.097,.14,.097,!0),v=[b,E,w]}}n.tube(ue,h.x,-.78,h.z,11.85,1.47),n.tube(c%2?14467479:14203281,h.x,-.05,h.z,11.8,.08),n.cone(7431261,h.x,-8.2,h.z,11.82,14,[0,0,Math.PI]),n.ring(rr,h.x,.018,h.z,8.61,void 0,!1)}sr.forEach((c,l)=>cx(n,c,s,l));for(let{x:c,z:l,radius:h,height:A}of go)n.tube(ue,c,A/2,l,h,A),n.tube(We,c,A-.076,l,h+.018,.08),n.tube(rr,c,A,l,h,.036),n.ring(We,c,A+.024,l,.69,void 0,!1);lx(i,n,t,e),n.finish(!0);let o=new Float32Array(360*3);for(let c=0;c<o.length;c+=3)o.set([s()*90-45,s()*12,s()*90-45],c);let a=new $t;a.setAttribute("position",new ge(o,3)),i.add(new Zi(a,new Di({map:t,size:.21,color:Qc,transparent:!0,depthWrite:!1}))),e.push((c,l)=>{for(let h=0;h<o.length;h+=3)o[h]+=Math.sin(h+c)*l*.41,o[h+1]-=.35*l,o[h+1]<0&&(o[h+1]+=12);a.attributes.position.needsUpdate=!0})}var hx=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space"]);function gu(i,t,e){let n=new Set,s=new ft;t.tabIndex=-1;let r=!1,o=document.querySelector("#joystick"),a=o.querySelector("i"),c=document.querySelector("#jump"),l=matchMedia("(pointer:coarse) and (hover:none)"),h=matchMedia("(prefers-reduced-motion:reduce)"),A,f=0,u=.105,m=0,g=0,p=1,d=0,v=!1,x=null,B=null,b=!1,w=!1,E=()=>document.pointerLockElement===t;try{p=Re.clamp(Number(localStorage.getItem("levi-look"))||1,.35,2.5)}catch{}function R(D){p=D;try{localStorage.setItem("levi-look",String(D))}catch{}}function y(){n.clear(),r=!1,x=null,B=null,s.set(0,0),a.style.transform="none",m=g=d=0,A.buffer=0}function _(D=0){i.position.set(A.x,mi.eye+A.y+D,A.z),i.rotation.set(u,f,0,"YXZ")}function T(D){let G=Ic.find(rt=>rt.id===D)??Je;A=uu(G),y(),f=A.yaw,u=G===Je?.075:-.02,_()}T("hub");function U(){w=!1,e.mouseMode(!1),E()&&document.exitPointerLock()}async function H(){if(!(!v||E()||b||l.matches||!t.requestPointerLock)){t.focus({preventScroll:!0}),b=!0;try{try{await t.requestPointerLock({unadjustedMovement:!0})}catch(D){if(!["NotSupportedError","TypeError"].includes(D.name))throw D;await t.requestPointerLock()}}catch(D){console.info(`\u6D4F\u89C8\u5668\u672A\u542F\u7528\u9F20\u6807\u9501\u5B9A\uFF0C\u5DF2\u5207\u6362\u4E3A\u81EA\u7531\u8F6C\u5411\uFF08${D.name} \xB7 ${D.message}\uFF09`),d=0}finally{b=!1}}}document.addEventListener("pointerlockchange",()=>{m=g=d=0,E()?v?(w=!0,e.mouseMode(!0)):U():w&&(w=!1,e.mouseMode(!1),v&&e.pause())}),window.addEventListener("blur",()=>{y(),v&&e.pause()}),window.addEventListener("keydown",D=>{if(!(!v||D.altKey||D.ctrlKey||D.metaKey)){if(D.code==="KeyE"||D.code==="Enter"){D.preventDefault(),D.repeat||e.interact();return}hx.has(D.code)&&(D.preventDefault(),n.add(D.code),r=D.shiftKey,D.code==="Space"&&!D.repeat&&bh(A))}}),window.addEventListener("keyup",D=>{n.delete(D.code),r=D.shiftKey}),document.addEventListener("mousemove",D=>{if(!(!v||x||l.matches)){if(!E()&&D.target!==t){d=0;return}Math.abs(D.movementX)<260&&(m+=D.movementX),Math.abs(D.movementY)<190&&(g+=D.movementY),d=0,E()||(D.clientX<28?d=1-D.clientX/28:D.clientX>innerWidth-28&&(d=(innerWidth-D.clientX)/28-1))}}),t.onpointerleave=()=>d=0,t.onpointerdown=D=>{if(v){if(D.pointerType==="mouse"){if(D.button!==0)return;E()?e.interact():e.pick(D.clientX,D.clientY)||H();return}x||(t.setPointerCapture(D.pointerId),x={id:D.pointerId,x:D.clientX,y:D.clientY,travel:0})}},t.onpointermove=D=>{if(x?.id!==D.pointerId)return;let G=x,rt=D.clientX-G.x,pt=D.clientY-G.y;G.x=D.clientX,G.y=D.clientY,G.travel+=Math.hypot(rt,pt),f-=rt*.005*p,u=Re.clamp(u-pt*.004*p,-1.28,1.31)},t.onpointerup=D=>{x?.id===D.pointerId&&x.travel<6&&e.pick(D.clientX,D.clientY)},t.onlostpointercapture=()=>x=null;function z(D){let G=o.getBoundingClientRect();s.set((D.clientX-G.left-G.width/2)/34,(D.clientY-G.top-G.height/2)/34).clampLength(0,1),a.style.transform=`translate(${s.x*29}px,${s.y*29}px)`}o.onpointerdown=D=>{o.setPointerCapture(D.pointerId),z(D)},o.onpointermove=D=>{o.hasPointerCapture(D.pointerId)&&z(D)},o.onlostpointercapture=()=>{s.set(0,0),a.style.transform="none"},c.onpointerdown=D=>{D.preventDefault(),c.setPointerCapture(D.pointerId),B=D.pointerId,bh(A)},c.onlostpointercapture=()=>B=null;let F=D=>Number(n.has(D));function k(D){if(!v)return;let[G,rt]=pu(m,g,p,D);m=g=0,f+=D*(1.7*(F("ArrowLeft")-F("ArrowRight"))+d*1.88)-G,u=Re.clamp(u+D*1.7*(F("ArrowUp")-F("ArrowDown"))-rt,-1.28,1.31);let pt=F("KeyD")-F("KeyA")+s.x,K=F("KeyS")-F("KeyW")+s.y,ot=Math.cos(f),nt=Math.sin(f),wt=r||F("ShiftLeft")||F("ShiftRight")?mi.run:s.lengthSq()?mi.touch:mi.walk,J=du(A,D,ot*pt+nt*K,ot*K-nt*pt,wt,F("Space")||B!==null)&&A.ground&&!h.matches?Math.sin(A.stride)*.028:0;_(J)}function N(D){v=D,y(),D&&e.mouseMode(E()),D?_():U()}return{move:k,visit:T,enable:N,lock:H,setGain:R,get gain(){return p},get position(){return A}}}function Bu(){let i=document.querySelector("#radar"),t=i.getContext("2d"),e=["#ff9855","#4adbb1","#ffd065","#ef8f94","#88e3ae","#8fbaff"],n=(r,o,a,c,l=!0)=>{t.beginPath(),t.arc(r,o,a,0,Math.PI*2),l?(t.fillStyle=c,t.fill()):(t.strokeStyle=c,t.stroke())};function s(r,o){t.setTransform(1,0,0,1,144,144),t.clearRect(-144,-144,288,288),n(0,0,139,"#071c31cc"),t.lineWidth=2,n(0,0,137,"#ffefc688",!1);let a=2.08;t.lineWidth=10,n(0,0,38*a,"#385566",!1);for(let{x:c,z:l}of Te)t.beginPath(),t.moveTo(0,0),t.lineTo(a*c,a*l),t.stroke();n(0,0,42,"#385566"),n(0,0,21,"#18344e"),Te.forEach(({x:c,z:l},h)=>{n(a*c,a*l,19,e[h]),t.fillStyle="#142635",t.textAlign="center",t.font="bold 21px Arial",t.fillText(h+1,a*c,a*l+8)}),t.fillStyle="#fff1b3",t.font="bold 16px Arial",t.fillText("N",0,-118),t.translate(r.x*a,r.z*a),t.rotate(Math.atan2(o.x,-o.z)),t.fillStyle="#c8ffed73",t.beginPath(),t.moveTo(0,0),t.arc(0,0,49,-2.14,-1),t.fill(),t.beginPath(),t.moveTo(0,-16),t.lineTo(10,10),t.lineTo(0,6),t.lineTo(-10,10),t.closePath(),t.lineWidth=4,t.strokeStyle="#143046",t.stroke(),t.fillStyle="#fff",t.fill()}return s}function xu(i,t,e,n){let s=w=>document.querySelector(w),r=s("#location-name"),o=s("#use"),a=s("#hud"),c=s("#hint"),l=c.textContent,h=s("#fly span:last-of-type"),A=new P,f=Bu(),u=null,m=!1,g=w=>e(w===Je?"map":w.id),p=Ic.map((w,E)=>{let R=document.createElement("button"),y=document.createElement("span");return y.textContent=(E?E+"\u3000":"")+w.site,R.append(y),R.onclick=()=>m?n(w.id):g(w),i.append(R),{p:w,button:R,point:new P,dist:0}});function d(){return u?(g(u),!0):!1}o.onclick=d;function v(w){m||(c.textContent=l.replace("\u9F20\u6807\u8F6C\u5411",w?"\u9F20\u6807\u8F6C\u5411 \xB7 Esc \u91CA\u653E":"\u79FB\u52A8\u9F20\u6807\u8F6C\u5411 \xB7 \u5355\u51FB\u9501\u5B9A"))}function x(w){m=w,a.classList.toggle("flying",w),h.textContent=w?"\u843D\u5730":"\u9E1F\u77B0",c.textContent=w?"\u70B9\u9009\u7AD9\u540D\u76F4\u63A5\u5230\u8FBE\u3000\xB7\u3000\u6309 F \u56DE\u5230\u539F\u5730":l,o.hidden=!0,u=null}function B(w,E){let R=new ns;R.setFromCamera({x:w/innerWidth*2-1,y:1-E/innerHeight*2},t);let y=new P;for(let{p:_,dist:T}of p){if(T>10)continue;let U=new je().setFromCenterAndSize(new P(_.x,_.height*.5,_.z),new P(3.55,_.height,3.55));if(R.ray.intersectBox(U,y))return g(_),!0}return!1}function b(w,E){t.getWorldDirection(A),A.y=0,A.normalize(),m||f(t.position,A);let R=[],y=t.position,_=w<720,T=null;for(let z of p){let{p:F,point:k}=z;z.dist=Math.hypot(F.x-y.x,F.z-y.z),k.set(F.x,m?1:F.height,F.z).project(t)}p.sort((z,F)=>z.dist-F.dist);for(let{p:z,point:F,button:k,dist:N}of p){let D=((z.x-y.x)*A.x+(z.z-y.z)*A.z)/Math.max(N,.01);!m&&!T&&N<(z===Je?6.5:9.6)&&D>.45&&(T=z);let G=w*(1+F.x)/2,rt=E*(1-F.y)/2,pt=Math.abs(F.z)<1&&G>(_?39:57)&&G<w-(_?39:57)&&rt>(m?45:_?99:128)&&rt<E-35&&(m||!R.some(ot=>Math.abs(ot.x-G)<124&&Math.abs(ot.y-rt)<58)&&N<73);if(k.hidden===pt&&(k.hidden=!pt),!pt)continue;R.push({x:G,y:rt}),k.classList.toggle("near",z===T);let K=`translate(${Math.round(G)}px,${Math.round(rt)}px) translate(-50%,${m?"-50%":"-100%"})`;k.style.transform!==K&&(k.style.transform=K)}T!==u&&(u=T,o.hidden=!T,T&&(o.textContent=(matchMedia("(pointer:coarse)").matches?"":"E\u3000")+(T===Je?"\u6253\u5F00\u5BFC\u89C8":T.short?"\u4F53\u9A8C"+T.short:"\u8FDB\u5165"+T.site)));let U=p[0],H=m?"\u4E91\u6D77\u5168\u666F":U.dist<12?U.p.site:Math.hypot(y.x,y.z)<20.6?Je.site:Math.hypot(y.x,y.z)>35?"\u73AF\u5F62\u6B65\u9053":"\u4E91\u95F4\u957F\u6865";r.textContent!==H&&(r.textContent=H)}return{update:b,interact:d,flight:x,pick:B,mouseMode:v}}var Qi=14192950,qn=16770485,Ie=2439245,Th=2249320,Nc=14245437,fn=16770428,jn=[-1,1];function Ax(i,t){for(let e of jn){let n=e*4.35,s=8+e*1.35;i.box(e<0?15372628:6534323,n,s/2,-6.86,4.6,s,3.9),i.box(qn,n,s+.15,-6.86,4.97,.41,4.33),i.box(Ie,n,s+.55,-6.86,3.4,.55,2.75),i.tube(qn,n+.89,s+1.3,-6.4,.6,1.06),i.box(Th,n,1,-4.86,1.34,2.09,.14),i.box(Nc,n,2.11,-4.66,2.12,.18,.68);for(let r=3.05;r<s-.15;r+=1.49)for(let o=-1;o<=1;o++)i.box(Th,n+o*1.31,r,-4.89,1.03,1,.13),i.box(o===e||r>6?fn:8374988,n+o*1.31,r,-4.81,.78,.8,.06,null,!0),i.box(qn,n+o*1.31,r-.56,-4.77,1.16,.12,.37);i.box(Ie,e*3,.023,-.35,2.25,.044,8.33);for(let r=0;r<9;r++)i.box(qn,e*3,.054,1.13+.28*r,1.96,.012,.15);for(let r=0;r<4;r++)i.box(fn,e*3,.053,-.14-r*1.1,.095,.012,.64);i.tube(Ie,e*1.46,1.6,-5.37,.073,3.26),i.soft(Ie,e*1.46,3.18,-5.37,.66,1.84,.58),[16728372,16758327,5701575].forEach((r,o)=>{let a=o===1-e;i.orb(a?r:1516853,e*1.46,3.73-o*.55,-5.066,.213,.213,.092,a),a&&Wn(i.node,t,r,e*1.46,3.73-o*.55,-4.89,1.24)})}i.box(qn,0,5.11,-7.17,4.18,.37,1.66);for(let e=-2;e<=2;e++)i.tube(Ie,e,5.66,-6.45,.039,.78);i.box(Ie,0,6.07,-6.45,4.2,.095,.095)}function fx(i){for(let t of jn){for(let e=0;e<2;e++){let n=-5.1-e*2.8;i.box(Ie,t*3.2,2.94,n,.68,5.89,.83);for(let s=.6;s<5.1;s+=.95)i.box(fn,t*3.2,s,n,.72,.32,.92);i.box(Ie,0,5.84,n,7.3,.8,.88),i.box(4259785,0,5.69,n+.46,5.33,.143,.059,null,!0)}for(let e=0;e<3;e++){let n=(e===1?6.68:4.98)*t,s=e>1?2.49:.84;i.box(12021816,n,s,-5.84,1.64,1.63,1.62);for(let r of jn)i.box(Qi,n+.71*r,s,-4.96,.14,1.64,.1),i.box(qn,n,s,-4.96,.1,2.07,.08,[0,0,r*.785])}i.box(Ie,t*2.47,.02,.28,.19,.033,8.47);for(let e=0;e<6;e++)i.box(Nc,t*3,.018,.2+e*.77,.4,.025,.42)}for(let t=0;t<12;t++)i.box(t%2?16512988:Ie,t*.49-2.7,6.5,-5.14,.49,.53,.32)}function ux(i,t,e){let n=o=>2.88+.073*o*o;for(let o of jn){for(let a=-7;a<8;a+=.5){let c=a-.5;i.beam(o<0?Ie:Qi,[c,n(c),-5.85+o*.46],[c+.5,n(c+.5),-5.85+o*.46],.154)}for(let a=1;a<=7;a++)i.tube(Ie,a*o,n(a)/2,-5.85,.078,n(a));i.ring(fn,0,4.5,-7.36+o*.3,4.4,[0,0,0])}let s=new Rt(i.node);s.orb(Nc,0,0,0,.83,.83,.83),s.ring(fn,0,0,0,.844,[0,0,0]);let r=s.finish();e.push(o=>{let a=Math.sin(o*.88)*6.42;r.position.set(a,n(a)+.89,-5.85),r.rotation.z=-a/.83})}function dx(i,t,e){for(let o=0;o<3;o++){let a=-5.2-o*1.55;i.ring(o===1?16755586:8060927,0,2.69,a,4.3-o*.45,[0,0,0]);for(let c of jn)i.tube(Ie,c*(4.23-o*.48),1.62,a,.25,3.3)}for(let o=-8;o<=8;o++){let a=o*.87,c=5.76+Math.cos(o*1.5)*1.6;i.box(Th,a,c/2,-5.17,.58,c,.58);for(let l=1;l<c;l+=.43)i.box(o%3?8060927:16557689,a,l,-4.85,.47,.188,.08,null,!0)}let s=new Rt(i.node);for(let o=0;o<9;o++)s.orb(8060927,3*Math.sin(o*.698),0,3*Math.cos(o*.698),.11,.11,.11,!0);let r=s.finish();e.push(o=>{r.position.y=1.65+1.13*Math.sin(o*1.5),r.rotation.y=o*.56})}function px(i,t){for(let e=-3;e<=3;e++){let n=e*2.38,s=-7.6+.044*n*n,r=7.28-Math.abs(e)*.67;i.tube(qn,n,r/2,s,.55,r);for(let o of[.4,r-.43])i.tube(Qi,n,o,s,.77,.42),i.tube(Ie,n,o+.16,s,.84,.16);i.orb(fn,n,r+.44,s,.42,.42,.42,!0)}i.tube(Ie,0,.27,0,1.71,.54),i.tube(Qi,0,.59,0,1.5,.14),i.tube(Ie,0,.87,0,.96,.46),i.tube(Qi,0,1.57,0,.26,1.23),i.cone(Qi,0,2.54,0,1.07,1.69,[0,0,Math.PI]),i.tube(fn,0,3.41,0,1.14,.19),i.ring(fn,0,2.65,-.29,2.5,[0,0,0]);for(let e of jn){i.ring(Qi,e*.98,2.93,0,.52,[0,0,0],!1);for(let n=0;n<7;n++)i.rock(fn,e*(1.91+.24*Math.sin(n*.6)),1.36+n*.31,-.1,.31,.125,.076,[0,0,e*.78])}Wn(i.node,t,fn,0,3,0,5,.36)}function mx(i,t,e){i.box(11756860,0,1.98,-6.96,7.14,3.96,4.16);for(let r=0;r<8;r++)i.box(13997404,0,4+.29*r,-6.96,7.23-r*.89,.3,4.16);for(let r of jn){i.box(2450033,r*1.95,4.96,-6.96,5.17,.37,5.29,[0,0,-.58*r]),i.box(qn,r*1.95,5.16,-6.96,5.22,.18,5.28,[0,0,-.58*r]),i.box(qn,r*2.1,2.2,-4.8,1.83,1.88,.21);for(let o of jn)for(let a of jn)i.box(fn,r*2.1+o*.4,2.2+a*.4,-4.67,.69,.69,.12,null,!0);for(let o=0;o<3;o++)i.cone(o%2?1334356:3833955,r*6,1.62+o*1.4,-5.98,1.84-o*.32,3.11)}i.box(Ie,0,1.26,-4.8,1.48,2.54,.22),i.box(Nc,-2.29,5.41,-7.48,.88,3.13,.85),i.tube(Ie,0,.25,0,1.75,.5),i.tube(Qi,0,.54,0,1.62,.11);let n=new Rt(i.node);for(let r=0;r<6;r++){let o=r*Math.PI/3,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o),0];n.beam(fn,a(0,0),a(1.26,0),.057,!0);for(let c of jn)for(let l of[.33,.75])n.beam(qn,a(l,0),a(l+.24,c*.29),.041,!0)}let s=n.finish();s.position.y=2,e.push(r=>s.rotation.z=r*.17),Wn(i.node,t,fn,0,2,0,5,.5)}var gx={aic:Ax,robo:fx,ws63:dx,ball:ux,about:mx,awards:px};function vu(i,t,e){for(let n of Te){let s=new Rt(i);s.node.position.set(n.x,0,n.z),s.node.rotation.y=-n.angle,gx[n.id](s,t,e),s.finish(!0)}}var Oc=15283741,yu=16742699,gi=16774614,Xe=2111572,Bi=729140,Cu=1328490,zc=[0,0,Math.PI/2],Dh=[Math.PI/2,0,0],Ni=76;function Bx(i,t){let e=t/Ni;i.position.set(Ni*(1-Math.cos(e)),0,Ni*Math.sin(e)),i.rotation.y=e}function _u(i,t,e,n,s,r,o,a,c,l=!1){let h=document.createElement("canvas");h.width=512,h.height=128;let A=h.getContext("2d");A.fillStyle=a,A.fillRect(0,0,512,128),A.textAlign="center",A.textBaseline="middle",A.fillStyle=c,A.font='bold 82px "Microsoft Yahei",sans-serif',A.fillText(o,256,68,495);let f=new Pn(h);f.colorSpace=Me;let u=new kt(new xn(s,r),new le({map:f}));u.position.set(t,e,n),l&&(u.rotation.y=Math.PI/2),i.add(u)}function xx(i,t){i.soft(gi,0,2.04,4.18,3.22,3.18,1.32),i.soft(Oc,0,1.42,4.49,3.25,1.47,1.17),i.soft(yu,0,1.31,4.58,3.26,.19,1.03),i.soft(gi,0,1.18,4.59,3.22,.105,1.04),i.soft(Xe,0,.78,4.42,3.19,.42,1.1),i.soft(Bi,0,.56,4.58,2.58,.34,.53),i.box(Xe,0,.74,5.03,.54,.33,.55),i.box(Bi,0,.74,5.31,.65,.28,.09),i.soft(Xe,0,2.79,4.779,3.03,1.47,.34,[-.095,0,0]);for(let e of[-1,1]){i.soft(Cu,e*.697,2.62,4.948,1.27,1.01,.082,[-.095,0,0]),i.box(3305627,e*.697,2.8,4.978,1.19,.44,.018,[-.095,0,0]),i.beam(Bi,[e*.275,2.16,5.052],[e*.95,2.48,5.025],.018),i.beam(Bi,[e*.67,2.26,5.043],[e*1.14,2.63,5.005],.023),i.beam(Xe,[e*1.45,3.12,4.31],[e*1.91,3.08,4.36],.037),i.soft(Xe,e*1.89,2.9,4.39,.16,.34,.23);for(let[n,s,r]of[[5.05,.285,Xe],[5.104,.232,gi],[5.146,.195,16772249],[5.19,.149,16776684]])i.tube(r,e*1.091,1.72,n,s,.068,Dh,n>5.13);Wn(i.node,t,16763732,e*1.091,1.72,5.255,1.73,.67),i.orb(16732208,e*1.29,3.31,4.91,.066,.063,.047,!0);for(let n=0;n<3;n++)i.box(gi,e*(.47+.058*n),1.58+n*.072,5.088,.38+.094*n,.04,.044)}i.tube(gi,0,1.68,5.117,.255,.05,Dh),i.tube(Oc,0,1.68,5.16,.196,.05,Dh),i.rock(16774071,0,1.68,5.2,.086,.149,.041,[0,0,.1],!0),_u(i.node,0,3.328,4.919,1.53,.327,"\u4E91 \u6D77 \u53F7","#091928","#ffd672"),_u(i.node,1.608,1.842,3.249,1.01,.218,"LEVI   01","#c33127","#fff5d6",!0)}function Mu(i){let t=[],e=Li();for(let n=0;n<7;n++){let s=new Rt(i);s.soft(gi,0,2.08,0,3.15,3.06,9.3),s.soft(Xe,0,.77,0,2.99,.52,9.33),s.soft(Oc,0,1.39,0,3.168,1.386,9.33),s.soft(9477284,0,3.567,0,2.84,.26,8.73),s.soft(gi,0,3.719,-.31,2.33,.31,3.49);for(let o=0;o<10;o++)s.box(Xe,0,3.882,-1.7+o*.26,1.96,.036,.106);s.box(3160651,0,2,-4.74,2.68,2.65,.48);for(let o of[-1,1]){let a=o*1.58;s.box(yu,a,1.32,0,.031,.17,8.79),s.box(gi,a,1.17,0,.036,.069,8.79),s.box(Xe,a,2.635,0,.03,1.03,8.77),s.box(Oc,a,3.414,0,.012,.08,8.44);for(let c=0;c<8;c++){let l=(c-3.5)*1.061;s.soft(c%3===0?2515851:Cu,a*1.012,2.64,l,.074,.876,.962),s.box(5213616,a*1.038,2.917,l,.012,.164,.82),s.box(16767879,a*1.038,2.29,l,.013,.047,.82,null,!0),s.box(gi,a*1.014,2.635,l-.52,.041,1.03,.073)}for(let c of[-1,1]){let l=c*3.72;s.box(Xe,a*1.007,2.08,l-.511,.052,2.55,.027),s.box(Xe,a*1.007,2.08,l+.511,.052,2.55,.027),s.box(Xe,a*1.017,1.782,l+.345,.041,.28,.049),s.box(Xe,o*1.37,.693,l,.55,.11,1.14),s.box(Bi,o,.47,c*2.92,.55,.52,2.72);for(let h of[-.704,.704]){let A=c*2.92+h;s.tube(Bi,o*1.04,.427,A,.408,.36,zc),s.tube(5464180,o*1.24,.427,A,.311,.055,zc),s.tube(Bi,o*1.29,.427,A,.175,.08,zc),s.tube(12430222,o*1.33,.427,A,.089,.085,zc)}}s.box(Bi,o*.88,.465,0,.73,.475,2.5),n%2===1&&(s.beam(Xe,[o*.61,3.74,2.19],[o*.61,4.37,3.19],.041),s.beam(Xe,[o*.61,4.37,3.19],[o*.61,4.97,2.22],.041),s.box(Bi,0,4.98,2.22,2.12,.079,.16))}n===0&&xx(s,e);let r=s.finish();Bx(r,-9.76*n),t.push(r)}return n=>t.forEach((s,r)=>{s.position.y=.019*Math.sin(n*3.2-r*.7),s.rotation.z=.007*Math.sin(n*1.6-r*.37)})}function wu(i){let t=new Rt(i);t.node.position.x=Ni;let e=480,n=2*Math.PI/e;for(let r=0;r<e;r++){let a=function(c,l,h,A,f,u){t.box(c,-Math.cos(o)*(Ni-l),h,Math.sin(o)*(Ni-l),A,f,u,[0,o,0])},o=r*n;a(3492966,0,-.54,4.51,.592,1.04),a(6390426,0,-1.26,3.9,.924,1.036),a(2440544,0,-1.691,4.27,.182,1.042),a(4405308,0,-.207,2.96,.176,.34);for(let c of[-1,1])a(11515573,c*1.069,-.062,.138,.147,1.03),a(16308648,c*2.245,-.369,.129,.167,1.042),a(1718096,c*1.971,-1.194,.106,.86,.115),r%12===0&&(a(16242603,c*2.25,-.59,.145,.415,.335),a(14332559,c*1.499,-12,.55,21,2.35));r%12===0&&(a(13081978,0,-12,3.21,21,2.56),a(16638388,0,-1.87,4.375,.55,4.09),a(15251585,0,-2.44,3.85,.78,3.37))}let s=t.finish();return r=>s.rotation.y=-(r*5.6)%(Ni*n*12)/Ni}var bu=[{name:"\u6674\u7A7A\u6D77\u5CB8",sky:["#1065b5","#33ade6","#a1efff","#fff7ce"],glow:"#fff2ac",cloud:["#fffef2","#cef3ff","#89c8ee"],sea:["#69dbeb","#168ac0","#0e5c98"],land:["#8bc8da","#50a7c5","#27799d"],fill:14085375,sun:16773593,fog:12051702},{name:"\u843D\u65E5\u822A\u7EBF",sky:["#463f88","#bf7db0","#ffac82","#ffea99"],glow:"#ffe093",cloud:["#ffeabc","#ffb496","#ac6a93"],sea:["#fdc795","#bc7696","#363868"],land:["#dc90a2","#a8688f","#5c4b79"],fill:16759740,sun:16763508,fog:16758411},{name:"\u661F\u591C\u73AF\u7EBF",sky:["#040e2f","#142a66","#265097","#59b6c4"],glow:"#c6fbff",cloud:["#7fa2de","#446da5","#1a3367"],sea:["#347595","#164376","#061936"],land:["#306795","#204375","#0f2654"],fill:7904222,sun:10009338,fog:2508410}];function vx(i){let t=[];for(let e=0;e<7;e++){let n=new sn;i.add(n);let s=[-1,1].map(r=>{let o=new $t;o.setAttribute("position",new Kt([0,0,0,.53*r,.22,-.04,.95*r,.04,.1,0,0,.24,.53*r,.22,-.04,0,0,0,.53*r,.22,-.04,.95*r,.04,.1,.49*r,.15,.18],3));let a=new kt(o,new le({color:1589860,side:Ke}));return n.add(a),a});t.push({bird:n,wings:s})}return e=>t.forEach(({bird:n,wings:s},r)=>{n.position.set(-23+r*1.64+Math.sin(.16*e)*5,6.92+r%3+.43*r+.55*Math.cos(.62*e+r),-9-1.7*r),n.scale.setScalar(.42+r%3*.18),n.rotation.y=.9,s.forEach((o,a)=>o.rotation.z=(a?1:-1)*(.15+Math.sin(4*e+r*5)*.38))})}function _x(i){let t=new Rt(i);t.rock(4680832,0,-4,0,6,4,5),t.tube(6718791,0,-.27,0,4.7,.54);for(let e=0;e<5;e++)t.tube(e%2?14696741:16773321,0,.83+e*1.57,0,1.58-.132*e,1.61);t.tube(1853019,0,7.94,0,1.35,.26),t.tube(16764769,0,8.73,0,.89,1.49,null,!0),t.cone(14170664,0,9.99,0,1.28,1.22);for(let e=0;e<12;e++){let n=e*Math.PI/6;if(t.tube(1326679,Math.cos(n)*.93,8.74,Math.sin(n)*.93,.058,1.54),e%3){let s=Math.sin(n)*3.52,r=Math.cos(n)*3.52;t.cone(2385231,s,1,r,.78,2.37),t.cone(3309148,s,1.88,r,.67,1.9)}}return t.tube(2111560,0,10.81,0,.063,1.3),t.box(16340270,.64,11,0,1.29,.58,.04),t.finish(),e=>t.node.position.set(-36+Math.sin(e*.11)*1.9,-6.4,-24+1.5*Math.sin(e*.085))}function Su(i){let t=!1,e,n=0,s=0,r=0,o=0,a=0,c=0,l=document.querySelector("#express"),h=new ci,A=new ye(43,1,.1,108),f=new li(16777215,13813713,1.8),u=new Hn(16777215,2.41);u.position.set(4,10,6),h.add(f,u);let m=[Mu(h),wu(h),_x(h),vx(h)],g=matchMedia("(prefers-reduced-motion:reduce)");h.fog=new Ji(10737655,.0125);function p(){if(!t)return;let v=innerWidth,x=innerHeight;i.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(24e5/(v*x)))),i.setSize(v,x,!1),A.aspect=v/x,A.fov=v<x?56:43,A.setViewOffset(v,x,-v*(v<x?.008:.148),x*(v<x?.195:.004),v,x)}function d(v){if(!t||(e=requestAnimationFrame(d),v-n<16))return;let x=Math.min(.15,(v-n)/1e3);n=v,g.matches||(s+=x);let B=1-Math.exp(-x*4);a+=(r-a)*B,c+=(o-c)*B;let b=A.aspect,w=b<1?Math.max(16,10.4/b):14.6/Math.min(1.18,b/1.42),E=.644+a*.205+Math.sin(s*.22)*.028;A.position.set(Math.sin(E)*w,2.18+w*(.219+c*.093)+.087*Math.sin(s*1.24),3.55+Math.cos(E)*w),A.lookAt(0,1.71,3.55);for(let R of m)R(s);i.render(h,A)}return window.addEventListener("pointermove",v=>{t&&!g.matches&&(r=v.clientX/innerWidth-.5,o=v.clientY/innerHeight-.5)}),window.addEventListener("resize",p),{active(v){v!==t&&(t=v,cancelAnimationFrame(e),v&&(l.append(i.domElement),i.shadowMap.enabled=!1,i.setClearColor(0,0),p(),n=performance.now()-20,d(performance.now())))},setSky(v){let x=bu[v];f.color.set(x.fill),u.color.set(x.sun),h.fog.color.set(x.fog),u.intensity=[2.27,2.2,1.03][v],f.intensity=[1.69,1.52,1.04][v]}}}var yx={arrow:"M3 12h17m-7-7 7 7-7 7",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",back:"M21 12H4m7-7-7 7 7 7",swap:"M3 7h17l-4-4m5 14H4l4 4",expand:"M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5",shrink:"M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5",close:"M5 5l14 14M5 19 19 5",menu:"M3 7h18M3 12h18M3 17h18",cube:"m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5M12 12v10M7.5 4.5l9 5",gamepad:"M8 5h8q4 0 5 5l1.3 6a2.8 2.8 0 0 1-4.6 2.5L15 16H9l-2.7 2.5A2.8 2.8 0 0 1 1.7 16L3 10q1-5 5-5zm-2 6h4M8 9v4m7-1h.1m2.4-2h.1",train:"M4 15V7q0-4 4-4h8q4 0 4 4v8q0 3-3 3H7q-3 0-3-3zM4 11h16M12 3v8M8 18l-3 4m11-4 3 4M8 14.5h.1m7.9 0h.1",city:"M2 21h20M4 21V9l5-3v15m0-16 7-3v19m0-11 5 2v9M12 7h1m-1 4h1m-1 4h1",map:"m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2Zm6-2v15m8-12v15",locate:"M12 2v4m0 12v4M2 12h4m12 0h4M12 5a7 7 0 1 0 .001 0M12 10a2 2 0 1 0 .001 0",pin:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0M12 7a3 3 0 1 0 .01 0",play:"M6 4v16l14-8Z",pause:"M8 4v16m8-16v16"},Ln=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${yx[i]}"/></svg>`;function kc(i,t){let e=new Rt(i),n=1385264,s=16774105,r=[0,0,Math.PI/2];e.soft(n,0,.082,0,.244,.086,.31),e.soft(s,0,.161,0,.262,.105,.306),e.soft(t,0,.142,0,.271,.051,.311),e.soft(n,0,.198,.141,.187,.059,.055);for(let o of[-1,1]){e.orb(6881260,o*.053,.201,.168,.018,.017,.009,!0),e.box(16771952,o*.093,.116,.157,.039,.016,.009,null,!0),e.box(15217699,o*.083,.137,-.158,.054,.014,.007,null,!0);for(let a of[-.107,.107]){e.tube(n,.139*o,.057,a,.057,.051,r),e.tube(t,.166*o,.057,a,.032,.008,r);for(let c=0;c<8;c++){let l=c*Math.PI/4;e.box(2635848,.14*o,.058+.054*Math.cos(l),a+.054*Math.sin(l),.053,.011,.029,[l,.22*o,0])}}}return e.tube(n,0,.233,-.032,.066,.051),e.tube(4978651,0,.26,-.032,.058,.009,null,!0),e.tube(n,0,.275,-.032,.058,.022),e.tube(t,0,.289,-.032,.051,.01),e.tube(n,.098,.271,-.12,.0041,.161),e.orb(t,.098,.352,-.12,.009,.009,.009,!0),ve(e.node,"LEVI",{x:0,y:.218,z:.073,width:.136,height:.041,flat:!0,color:"#1a2d41"}),e.finish()}function Hc(i,t){let[e,n]=[0,1,2].sort((s,r)=>i[r]-i[s]);return i[e]<30?{label:"\u672A\u77E5",reason:"\u6700\u9AD8\u4EAE\u5EA6\u4F4E\u4E8E 30%\uFF0C\u53EF\u80FD\u5DF2\u7184\u706F\u3002"}:i[e]-i[n]<23?{label:"\u672A\u77E5",reason:"\u7B2C\u4E00\u3001\u4E8C\u540D\u76F8\u5DEE\u4E0D\u5230 23 \u4E2A\u767E\u5206\u70B9\uFF0C\u65E0\u6CD5\u786E\u5B9A\u54EA\u76CF\u706F\u4EAE\u3002"}:e===2&&t<2?{label:"\u672A\u77E5",reason:"\u7EFF\u706F\u533A\u57DF\u592A\u5C0F\uFF0C\u4EAE\u70B9\u53EF\u80FD\u6765\u81EA\u767D\u8272\u53CD\u5149\u3002"}:{label:["\u7EA2\u706F","\u9EC4\u706F","\u7EFF\u706F"][e],reason:e===2?"\u7EFF\u706F\u4EAE\u5EA6\u9886\u5148\uFF0C\u7EFF\u8272\u8FDE\u901A\u57DF\u4E5F\u8FBE\u6807\u3002":"\u8BE5\u706F\u4F4D\u4EAE\u5EA6\u8FBE\u6807\uFF0C\u5E76\u4E0E\u5176\u4ED6\u706F\u4F4D\u62C9\u5F00\u4E86\u5DEE\u8DDD\u3002"}}function Eu(i,t,e){let n=i?.label===t&&e>i.ms&&e-i.ms<=1500;return{label:t,ms:e,confirmed:t!=="\u672A\u77E5"&&n}}var Fn=[{name:"\u6668\u5149\u5927\u53A6",box:[336,244,488,295]},{name:"\u9526\u7EE3\u5927\u53A6",box:[803,258,951,306]}],Ph=[[453,369,514,428],[323,443,374,498],[457,673,517,733],[852,401,903,456],[930,482,994,548],[884,640,931,696]];function or(i){let t=Fn.map(({box:[r,,o]},a)=>({i:a,d:Math.abs((r+o)/2560-i)})).sort((r,o)=>r.d-o.d),[e,n]=t;if(e.d>.2||n.d-e.d<.035)return{index:-1,hits:[]};let s=Ph.map(([r,o,a,c])=>{let l=(r+a)/2,h=(o+c)/2,A=Fn.map(({box:[f,u,m,g]})=>{let p=g-u,d=Math.max(.58*(m-f),3*p),v=Math.abs(l-(f+m)/2);return h>g&&h<=(u+g)/2+10.5*p&&v<=d?v/d:1/0});return A[e.i]<1/0&&A[n.i]-A[e.i]>=.18});return{index:e.i,hits:s}}var Rh=[[0,0,"\u8D77\u70B9"],[1.085,0,"\u5224\u65AD\u706F\u8272"],[2.822,0,"\u4EBA\u7269\u8BC6\u522B"],[3.404,0,"\u8F6C\u5F2F"],[3.404,.58,"\u4EBA\u7269\u8BC6\u522B"],[3.404,1.204,"\u8F6C\u5F2F"],[2.65,1.204,"\u53CC\u5411\u4EBA\u7269\u8BC6\u522B"],[1.807,1.204,"\u8F6C\u5F2F"],[1.807,1.828,"\u4EBA\u7269\u8BC6\u522B\u4E0E\u706F\u8272\u5224\u65AD"],[1.807,3.424,"\u8F6C\u5F2F"],[2.493,3.424,"\u4EEA\u8868\u8BFB\u6570"],[3.404,3.424,"\u8F6C\u5F2F"],[3.404,2.734,"\u70ED\u6210\u50CF\u697C\u5C42\u5B9A\u4F4D"],[3.404,1.753,"\u4EBA\u7269\u8BC6\u522B"],[3.404,3.424,"\u8FD4\u56DE\u8F6C\u89D2"],[.633,3.424,"\u8F66\u724C\u8BC6\u522B"],[.633,2.73,"\u8F66\u724C\u548C\u5783\u573E\u6876\u8BC6\u522B"],[.633,2.161,"\u697C\u5B87\u4E0E\u8F66\u724C\u8BC6\u522B"],[.633,1.606,"\u697C\u5B87\u8BC6\u522B\uFF0C\u5F00\u59CB\u5F55\u50CF"],[.633,0,"\u7ED3\u675F\u5F55\u5236\uFF0C\u7EDF\u8BA1\u7535\u52A8\u8F66"],[0,0,"\u56DE\u5230\u8F66\u4F4D"]];var fs=Array.from({length:7},(i,t)=>({x:1.684,z:-.201-t*.157,down:t===1||t===4})),Ih=.36/20,Tu=.23,Cx=6;function Du(i,t,e){let n=Math.max(0,Math.floor((i-t)/Ih)),s=fs.map((a,c)=>{let l=Math.max(0,Math.ceil((i-a.z-Tu)/Ih)),h=Math.floor((i-a.z+Tu)/Ih),A=Math.max(0,Math.min(n,h)-l+1);return{...a,down:e[c],id:c+1,hits:A,visible:l<=n&&n<=h,confirmed:A>=Cx}}),r=s.filter(a=>a.confirmed).length,o=s.filter(a=>a.confirmed&&a.down).length;return{frame:n,tracks:s,total:r,fallen:o,upright:r-o}}var ze=1517625,Ze=15856356,Vc=16758068,Iu=3463373,Mx=3634108,Kn=Math.PI/2,xi=[Kn,0,0],Jn=[{name:Fn[0].name,z:.486,color:5286037,count:3},{name:Fn[1].name,z:.019,color:12874818,count:3},{name:"\u4E91\u6D77\u5927\u53A6",z:-.468,color:7444138,count:2}];function wx(i,t){t.box(2241866,0,-.068,0,4.24,.127,4.24),t.box(3029318,0,-.006,0,4.04,.012,4.04);for(let n of[-1,1]){for(let s of[0,1]){let r=s?0:2.054*n,o=s?2.054*n:0;t.box(ze,r,.06,o,s?4.19:.072,.15,s?.072:4.19),t.box(7654874,r,.137,o,s?4.19:.072,.009,s?.072:4.19)}for(let s=0;s<21;s++)t.box(Ze,n*2.054,.144,s*.195-1.95,.05,.006,s%5?.008:.023)}function e(n,s,r,o){t.box(4083808,n,.006,s,r,.012,o);for(let a of[-1,1])t.box(Ze,n+a*r/2,.014,s,.018,.014,o+.014),t.box(Ze,n,.014,s+a*o/2,r,.014,.018)}e(-.316,-1.104,2.16,.604),e(-.9,.306,.988,2.2),e(.487,.304,.56,2.19);for(let n=0;n<3;n++)e(1.685,1.702-n*.62,.606,.598);e(1.685,-.764,.606,1.29);for(let n of[-1.99,-1.419])t.box(Vc,1.683,.004,n,.63,.006,.018);t.box(Vc,1.374,.004,-1.704,.016,.006,.583);for(let n=0;n<2;n++)for(let s=0;s<8;s++){let r=s*.072;t.box(Ze,n?-.107:.393-r,.006,n?.511+r:-1.71,n?.531:.039,.01,n?.039:.531)}t.box(Ze,.445,.006,-1.71,.02,.01,.59),t.box(Ze,-.107,.006,.31,.59,.01,.02);for(let[n,s,r,o,a]of[[-.272,-1.15,"A \u533A","#83e8d8",.44],[-.88,.42,"B \u533A","#83e8d8",.43],[1.695,-1.938,"START","#ffc054",.34],[1.69,-1.296,"P  /  E-BIKE","#ffcf68",.51],[0,2.044,"AIC    /    \u667A\u6167\u793E\u533A     \xB7     2026","#102a40",1.05]])ve(i,r,{x:n,z:s,y:s>2?.145:.026,width:a,height:s>2?.07:.1,flat:!0,color:o});for(let[n,s,r]of[[-1.17,-1.71,-Kn],[-1.72,-.747,Math.PI],[-.849,1.7,Kn],[1.067,-.19,0]])for(let o of[-1,1])t.box(6982804,n+o*.045*Math.cos(r),.004,s-o*.045*Math.sin(r),.022,.005,.132,[0,r-.74*o,0])}function Pu(i,t,e,n,s,r,o,a=!1){let c=new Rt(i.node);c.node.position.set(t,.017,e),c.node.rotation.y=s,c.box(Ze,0,.314,0,.354,.628,.228),c.box(r,0,.014,0,.382,.028,.26),c.box(r,0,.637,0,.38,.026,.249),c.box(Ze,.066,.675,-.02,.14,.053,.125);for(let h=0;h<6;h++){let A=.079+h*.084;c.box(r,0,A,.116,.317,.055,.006);for(let f=-3;f<=3;f++)c.box((f+h)%3?2442072:5345702,f*.044,A,.12,.036,.035,.007);for(let f of[-1,1]){c.box(Ze,f*.17,.31,.123,.014,.579,.019);for(let u=-1;u<2;u++)c.box(4683143,f*.178,A,u*.051,.004,.033,.032)}}ve(c.node,n,{width:.308,height:.074,y:.566,z:.123,bg:"#ffffed",color:"#16263c"});let l=[];for(let h=0;h<o;h++){let A=h%2?-.077:.063,f=.075+(h*2+1)%6*.084;c.orb(16735008,A,f,.134,.022,.03,.009,!0),c.cone(16730393,A,f+.019,.134,.018,.036,[0,0,-.29],!0),c.orb(16772442,A,f-.007,.142,.012,.015,.005,!0)}if(a){let h=new kt(new Ue(.274,.051,.012),new le({color:16738093}));h.position.z=.135,c.node.add(h),l.push(h)}return Xn(c),l[0]}function Ru(i,t,e,n){let s=new Rt(i);s.node.position.set(t,.002,e),s.node.rotation.y=n;for(let o of[-1,1]){s.box(ze,o*.292,.247,0,.023,.494,.026),s.box(Ze,o*.292,.012,0,.052,.024,.103);for(let a=0;a<3;a++)s.box(Vc,o*.292,.044+a*.062,0,.026,.027,.028)}s.soft(1055010,0,.517,0,.621,.195,.059);let r=[-.196,0,.196].map(o=>{s.tube(4612209,o,.516,.037,.075,.03,xi);let a=new kt(new Ge(.06,24,16),new le);return a.scale.z=.55,a.position.set(o,.516,.056),s.node.add(a),a});return Xn(s),o=>{let a=["\u7EA2\u706F","\u9EC4\u706F","\u7EFF\u706F"].indexOf(o);r.forEach((c,l)=>c.material.color.set(o==="\u53CD\u5149"&&l===2?16776437:a===l?[16721175,16756999,1769333][l]:2503491))}}function ar(i,t,e,n,s){for(let r=0;r<n;r++){let o=(r-(n-1)/2)*.113,a=t+o*Math.cos(s),c=e-o*Math.sin(s),l=[1623753,16758345,14635893,4225743][r];i.tube(Ze,a,.026,c,.047,.015),i.orb(16762785,a,.206,c,.032,.038,.032),i.orb(ze,a,.224,c,.035,.025,.035),i.soft(l,a,.129,c,.079,.104,.044,[0,s,0]);for(let h of[-1,1])i.tube(ze,a+.021*h*Math.cos(s),.068,c-.021*h*Math.sin(s),.012,.089)}}function Uh(i,t,e,n,s){let r=n%2?Iu:Vc;for(let o of[-1,1])i.tube(ze,t+o*.084,s?.038:.065,e,.044,.026,s?null:xi),i.tube(10139329,t+o*.084,s?.044:.065,e,.026,.032,s?null:xi);i.box(r,t,s?.046:.079,e,.19,.028,.038),i.box(ze,t+.052,s?.06:.129,e,.081,.025,.046),i.beam(r,[t-.089,.05,e],[t-.067,s?.054:.208,e+(s?.11:0)],.014),i.box(ze,t-.067,s?.054:.208,e+(s?.11:0),.021,s?.093:.017,s?.024:.091)}var us=["\u82CFA\xB7N325J","\u82CFA\xB7K6198","\u82CFA\xB7F7206"];function bx(i){us.forEach((e,n)=>{let s=1.702-.62*n;i.soft(Mx,1.731,.122,s,.326,.184,.437),i.soft(2184608,1.758,.225,s,.237,.127,.346),i.box(1585988,1.636,.237,s,.012,.078,.288),i.box(ze,1.553,.114,s,.017,.073,.386);for(let r of[-1,1]){i.box(16737352,1.549,.172,s+r*.152,.019,.035,.087,null,!0);for(let o of[-1,1])i.tube(ze,1.72+r*.103,.059,s+o*.205,.051,.044,xi)}ve(i.node,e,{x:1.541,y:.115,z:s,yaw:-Kn,width:.202,height:.056,bg:"#195bdf"})});let t=fs.map(({x:e,z:n,down:s},r)=>{let o=[!1,!0].map(c=>{let l=new Rt(i.node);return Uh(l,e,n-(c?.049:0),r,c),l.finish()}),a=c=>{o[0].visible=!c,o[1].visible=c};return a(s),a});Uh(i,-.175,-.973,1,!1),Uh(i,-.818,.11,2,!1);for(let e=0;e<4;e++){let n=[4295147,14763839,3322234,9346213][e],s=.82+e*.153;i.soft(n,.57,.101,s,.169,.161,.128),i.box(ze,.57,.184,s,.14,.009,.116),i.box(n,e%2?.57:.511,e%2?.2:.259,s,.182,.02,.138,[0,0,e%2?0:1.26]),i.box(Ze,.656,.122,s,.004,.055,.051)}return t}function Uu(i){Fi(i,2.76);let t=new Rt(i);wx(i,t);let e=bx(t);ar(t,-1.087,-1.23,3,0),ar(t,-1.255,-1.044,2,Kn),ar(t,-.851,-.952,3,0),ar(t,-.948,-.608,3,0),ar(t,-.56,.09,3,Kn),ar(t,-1.192,.178,2,Kn);for(let{z:l,name:h,color:A,count:f}of Jn)Pu(t,.51,l,h,Kn,A,f);let n=Pu(t,-1.148,1.01,"D \u697C",-Kn,9923669,0,!0),s=[Ru(i,-.302,-1.71,Kn),Ru(i,-.107,1.292,Math.PI)];t.box(15648913,-.797,.217,1.141,.57,.403,.253),t.box(5400181,-.797,.428,1.141,.597,.037,.294);let r=[];for(let l of[-1,1]){t.tube(ze,-.797+l*.126,.28,1.287,.103,.049,xi),t.tube(Ze,-.797+l*.126,.28,1.314,.094,.011,xi);let h=-.797+l*.126;for(let f=-10;f<=10;f++){let u=f*Math.PI*.075;t.box(ze,h-.076*Math.sin(u),.28+.076*Math.cos(u),1.321,.002,.01+(f%5===0?.007:0),.001,[0,0,u])}t.tube(ze,h,.28,1.332,.007,.008,xi);let A=new kt(new Ue(.005,.071,.004).translate(0,.0355,0),new le({color:15025437}));A.position.set(h,.28,1.326),i.add(A),r.push(A)}ve(t.node,"235.1 kWh",{x:-.797,y:.104,z:1.277,width:.355,height:.084,bg:"#172635",color:"#74ffd9"});let o=new Rt(i);o.tube(ze,0,.142,0,.012,.286),o.tube(Iu,0,.015,0,.068,.027),o.tube(16462372,0,.298,0,.112,.024,xi),o.tube(Ze,0,.298,.013,.091,.009,xi),o.box(ze,0,.289,.024,.016,.123,.007),o.cone(ze,0,.346,.025,.04,.052),o.box(15018272,0,.3,.036,.209,.022,.015,[0,0,-.8]);let a=o.finish();Xn(t);let c=kc(i,16748071);return nr(c,.61,.72),{car:c,hotspot:n,stop:a,lights:s,needles:r,slots:e}}var Lu={\u7EA2\u706F:[249,45,29],\u9EC4\u706F:[249,179,20],\u7EFF\u706F:[14,249,95],\u53CD\u5149:[249,249,249]},Sx={\u7EA2\u706F:0,\u9EC4\u706F:1,\u7EFF\u706F:2,\u53CD\u5149:2};function Ex(i){let t=new Uint8ClampedArray(37632);for(let e=0;e<3;e++)for(let n=0;n<56;n++)for(let s=0;s<56;s++){let r=Math.hypot(s-27.5,n-27.5)/25,o=(n*56*3+e*56+s)*4;if(r>1)continue;let a=Sx[i]===e,c=a?Lu[i]:[32,42,53],l=1-.45*r*r,h=r<.26&&a&&i==="\u7EFF\u706F";for(let A=0;A<3;A++)t[o+A]=h?249:Math.round(c[A]*l);t[o+3]=255}return t}function Tx(i,t,e){let n=Math.max(i,t,e),s=n-Math.min(i,t,e);if(n<120||255*s<80*n)return!1;let r=n===t?60+30*(e-i)/s:n===e?120+30*(i-t)/s:30*(t-e)/s;return r>=40&&r<=100}function Dx(i,t){let e=0;for(let n=0;n<i.length;n++){if(!i[n])continue;let s=[n];i[n]=0;let r=0;for(;s.length;){let o=s.pop();r++;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=o%t+c,h=o+a*t+c;l>=0&&l<t&&i[h]&&(s.push(h),i[h]=0)}}e=Math.max(e,r)}return e}function Px(i){let t=Ex(i),e=new Uint8Array(3136),n=[0,0,0],s=0,r=0;for(let o=0;o<56;o++)for(let a=0;a<56;a++){let c=Math.hypot(a-27.5,o-27.5)/25;c<=.7&&s++;for(let l=0;l<3;l++){let h=4*(o*3*56+l*56+a),A=t[h],f=t[h+1],u=t[h+2];c<=.7&&(n[l]+=Math.max(A,f,u)),l===2&&c<=.9&&(r++,e[o*56+a]=Number(Tx(A,f,u)))}}return{pixels:t,size:56,scores:n.map(o=>Math.round(100*o/(255*s))),area:Math.round(100*Dx(e,56)/r)}}var Gc=Object.fromEntries(Object.keys(Lu).map(i=>[i,Px(i)]));var Ix=[[0,0],[1.085,0],[2.79,0],[3.44,0],[3.44,.58],[3.44,1.204],[3.44,1.87],[3.44,2.512],[3.44,3.424],[2.493,3.424],[1.807,3.424],[1.807,1.204],[2.7,1.204],[1.807,1.204],[1.807,1.828],[1.807,3.424],...Rh.slice(15)],Ux=[0,1,2,3,4,5,13,12,11,10,9,7,6,7,8,9,15,16,17,18,19,20],Lx=[["\u8D77\u70B9","home"],["\u7B2C\u4E00\u5904\u4FE1\u53F7\u706F","light"],["A \u8857\u5165\u53E3","people"],["\u8F6C\u5165 A \u8857","turn"],["A \u8857\u4EBA\u5076","people"],["\u8BC6\u522B\u7981\u884C\u724C","sign"],["\u53CC\u5411\u4EBA\u5076","people"],["\u5185\u8857\u8F6C\u5F2F","turn"],["B \u8857\u4E0E\u7B2C\u4E8C\u5904\u4FE1\u53F7\u706F","light"],["\u7AD9\u623F\u8DEF\u53E3","turn"],["\u53CC\u9488\u4E0E\u6570\u663E\u4EEA\u8868","meter"],["D \u697C\u8F6C\u89D2","turn"],["D \u697C\u5F02\u5E38\u6E29\u5EA6","heat"],["B \u8857\u4EBA\u5076","people"],["\u8FD4\u56DE\u8F66\u573A","turn"],["\u4E00\u53F7\u8F66\u4F4D","plate"],["\u4E8C\u53F7\u8F66\u4F4D\u4E0E\u5783\u573E\u6876","trash"],["\u53CC\u697C\u706B\u70B9\u4E0E\u4E09\u53F7\u8F66\u4F4D","fire"],["\u697C\u5B87\u590D\u6838\u4E0E\u5F55\u50CF","fire"],["\u7535\u52A8\u8F66\u8BA1\u6570","bike"],["\u6CCA\u8F66\u5B8C\u6210","end"]];function Fx(i){return(i?Ix:Rh).map(([t,e],n)=>{let s=i?Ux[n]:n,[r,o]=Lx[s];return{x:1.7-t,z:e-1.71,key:s,title:r,kind:o}})}function xo(i,t=0){let e=i%28;return t?["","\u7EA2\u706F","\u7EFF\u706F","\u53CD\u5149","\u9EC4\u706F"][t]:e<10?"\u7EA2\u706F":e<25?"\u7EFF\u706F":"\u9EC4\u706F"}var Qx=i=>Math.atan2(Math.sin(i),Math.cos(i)),Fu=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),Lh=i=>i===17?8.4:i===18?3.2:1.65,ds=i=>i.wait>Lh(i.points[i.index].key);function Qu(i=0){let t=Fx(i),e={points:t,branch:i,mode:0,index:0,x:0,z:0,yaw:0,clock:0,phase:"hold",wait:0,frame:null,done:!1};function n(){let{key:a}=t[e.index],c=t[e.index+1],l=ds(e);return{0:-Math.PI/2,1:-Math.PI/2,2:0,4:Math.PI/2,5:i?Math.PI/2:0,6:l?0:Math.PI,8:e.wait<1.1?-Math.PI/2:0,10:Math.PI,12:Math.PI/2,13:Math.PI/2,15:Math.PI/2,16:l?-Math.PI/2:Math.PI/2,17:l?Math.PI/2:-Math.PI/2,18:l?Math.PI/2:-Math.PI/2,19:Math.PI/2,20:-Math.PI/2}[a]??Fu(t[e.index],c)}function s(a){let c=t[a];Object.assign(e,{index:a,x:c.x,z:c.z,phase:"hold",wait:0,frame:null,done:!1}),e.yaw=n()}function r(){s(t.findIndex(a=>a.key===18)),e.wait=Lh(18)+.01,e.yaw=n()}function o(a){if(e.done)return;e.clock+=a;let c=t[e.index],l=t[e.index+1],h=e.phase==="hold"?n():c.key>=15&&c.key<=18?Math.PI/2:Fu(c,l),A=Qx(h-e.yaw);if(e.yaw+=Math.sign(A)*Math.min(Math.abs(A),a*3.68),!(Math.abs(A)>.02))if(e.phase==="hold"){if(e.wait+=a,!l){e.done=!0;return}if(c.kind==="light"){if(c.key===8&&e.wait<1.15)return;let f=e.clock*1e3;if(!e.frame||f-e.frame.ms>=120){let{scores:u,area:m}=Gc[xo(e.clock,e.mode)];e.frame=Eu(e.frame,Hc(u,m).label,f)}if(e.frame.label!=="\u7EFF\u706F"||!e.frame.confirmed||e.wait<.88)return}else{let f=c.kind==="turn"?.16:c.key===0?.38:[6,16,17,18].includes(c.key)?Lh(c.key)+1.61:1.66;if(e.wait<f)return}e.phase="move"}else{let f=Math.hypot(l.x-e.x,l.z-e.z),u=a*(c.key===18?.36:.55);if(f<=u){let m=e.yaw;s(e.index+1),e.yaw=m}else e.x+=(l.x-e.x)*u/f,e.z+=(l.z-e.z)*u/f}}return s(0),{state:e,jump:s,parking:r,setMode(a){e.mode=a,e.frame=null},update(a){let c=Math.ceil(a*60);for(let l=0;l<c;l++)o(a/c)}}}var cr="#52ffcc",Fh="#ffb535",Qh=i=>Math.max(0,Math.min(1,i)),Nu=["\u539F\u59CB\u5E27","\u7F29\u653E\u8865\u8FB9","\u68C0\u6D4B\u6846","\u8BFB\u697C\u724C","\u706B\u70B9\u5F52\u5C5E"],Nx=["\u7B2C 169 \u5E27 \xB7 1280 \xD7 1024\uFF0C\u4E24\u680B\u697C\u540C\u65F6\u5165\u955C\u3002","\u7B49\u6BD4\u7F29\u81F3 640 \xD7 512\uFF0C\u4E0A\u4E0B\u5404\u8865 64 px\uFF0C\u4FDD\u6301\u697C\u724C\u6BD4\u4F8B\u3002","\u7528\u4EBA\u5DE5\u6846\u6A21\u62DF YOLO11n \u7684 Name \u548C Fire \u8F93\u51FA\uFF0C\u5750\u6807\u6620\u5C04\u56DE\u539F\u56FE\u3002","\u88C1\u51FA\u4E24\u5757\u697C\u724C\uFF0C\u5C55\u793A\u9884\u7F6E\u7684 OCR \u6587\u672C\u3002\u6BD4\u8F83\u5B83\u4EEC\u4E0E\u53D6\u666F\u4E2D\u5FC3\u7684\u8DDD\u79BB\u3002","\u6309\u724C\u9AD8\u4F30\u7B97\u697C\u9762\uFF0C\u53EA\u63A5\u6536\u843D\u5728\u697C\u9762\u5185\u4E14\u5F52\u5C5E\u660E\u786E\u7684\u706B\u70B9\u3002"];function zu(i,t,e){let n=i.getContext("2d"),s=new Image;s.src="./assets/aic.jpg",i.width=800,i.height=480;let r=document.createElement("canvas");r.width=r.height=640,s.onload=()=>{let v=r.getContext("2d");v.fillStyle="#727272",v.fillRect(0,0,640,640),v.drawImage(s,0,64,640,512),u=!0};let o=v=>t.querySelector(v),a=o(".stages"),c=o(".vision-note"),l=o(".vision-result");a.innerHTML=Nu.map((v,x)=>`<button data-layer="${x}">${v}</button>`).join("");let h=0,A=!0,f=.32,u=!0;function m(v){f=v,o('[data-input="center"]').value=Math.round(v*100),Jt(o('[data-value="center"]'),Math.round(v*100)+" %"),u=!0,e()}function g(v,x=!1){h=v,A=x,u=!0,o(".replay").textContent=x?"\u6682\u505C\u5206\u89E3":v>=5?"\u91CD\u65B0\u5206\u89E3":"\u7EE7\u7EED\u5206\u89E3"}a.querySelectorAll("button").forEach((v,x)=>v.onclick=()=>g(x===4?5:x+.99)),o(".replay").onclick=()=>g(h>=5?0:h,!A),o('[data-input="center"]').oninput=v=>{m(+v.target.value/100),g(5)},i.onpointerdown=v=>{let x=i.getBoundingClientRect(),B=((v.clientX-x.left)*800/x.width-10)/560;B>=.15&&B<=.85&&(m(B),g(5))};function p(v,x,B,b,w=17){n.fillStyle=b,n.font="bold "+w+'px "Microsoft YaHei",Arial',n.fillText(v,x,B)}function d(v){if(A)h=Math.min(5,h+v/1.65),h===5&&g(5);else if(!u)return;if(!s.naturalWidth)return;u=!1;let x=Math.min(4,Math.floor(h)),B=h-x,{index:b,hits:w}=or(f),E=w.filter(Boolean).length;Jt(c,Nx[x]),Jt(l,x<4?Nu[x]+"   /   0"+(x+1):b<0?"\u4E3B\u697C\u4E0D\u660E\u786E\uFF0C\u6682\u7F13\u64AD\u62A5":Fn[b].name+" \xB7 "+E+" \u4E2A\u706B\u70B9"),Array.from(a.children).forEach((y,_)=>y.setAttribute("aria-pressed",String(_===x))),n.fillStyle="#07151e",n.fillRect(0,0,800,480);let R=560/1280;if(n.save(),n.translate(10,16),n.scale(R,R),x===1){let _=1280*(1-.2*Qh(B*3)),T=(1280-_)/2;n.drawImage(r,T,(1024-_)/2,_,_)}else n.drawImage(s,0,0,1280,1024);if(x>=2){n.fillStyle="#00111e6e",n.fillRect(0,0,1280,1024);let y=(T,U,H,z)=>{let[F,k,N,D]=T;H&&n.drawImage(s,F,k,N-F,D-k,F,k,N-F,D-k),n.strokeStyle=U,n.lineWidth=H?6:3,n.setLineDash(H?[]:[10,9]),n.strokeRect(F-3,k-3,N-F+6,D-k+6),n.setLineDash([]),z&&(n.fillStyle=U,n.fillRect(F-3,k-45,z.length*19+12,40),p(z,F+2,k-14,"#062531",32))},_=x===2?B*1250:1/0;if(Fn.forEach(({box:T},U)=>{T[1]<_&&y(T,cr,!0,x>=3?"#0"+(U+1):"Name")}),Ph.forEach((T,U)=>{if(T[1]>_)return;let H=x<4||w[U];if(x===4&&w[U]){let[z,F,k,N]=Fn[b].box,D=(z+k)/2,G=N,rt=Qh(B*2.6-U*.15);n.beginPath(),n.moveTo(D,G),n.lineTo(D+((T[0]+T[2])/2-D)*rt,G+((T[1]+T[3])/2-G)*rt),n.lineWidth=3,n.strokeStyle=Fh,n.stroke()}y(T,H?Fh:"#bac7d4",H,x===2?"Fire":"")}),x>=3&&(n.fillStyle="#ffffffce",n.fillRect(f*1280-2,0,5,1024),b>=0&&x===4)){let[T,U,H,z]=Fn[b].box,F=(T+H)/2,k=Math.max(.58*(H-T),3*(z-U));n.fillStyle="#33ffd630",n.strokeStyle=cr,n.fillRect(F-k,z,k*2,10*(z-U)),n.strokeRect(F-k,z,k*2,10*(z-U))}}if(n.restore(),x<4){let y=16+448*B,_=n.createLinearGradient(0,y-70,0,y);_.addColorStop(0,"#1afacc00"),_.addColorStop(1,"#1afacc50"),n.fillStyle=_,n.fillRect(10,y-70,560,70),n.shadowBlur=14,n.shadowColor=cr,n.fillStyle=cr,n.fillRect(10,y,560,3),n.shadowBlur=0}if(p(["RGB","INPUT","BOXES","NAME","OUTPUT"][x],596,49,cr,21),p(x===1?"640 \xD7 640":"1280 \xD7 1024",596,80,"#afc6df",21),x<3)for(let y=0;y<3;y++){let _=111+y*112;n.drawImage(s,0,0,1280,1024,596,_,170,96),n.globalCompositeOperation="multiply",n.fillStyle=["#ff0000","#00ff00","#0000ff"][y],n.fillRect(596,_,170,96),n.globalCompositeOperation="source-over",p(["R","G","B"][y],604,_+26,"white",21)}else Fn.forEach(({box:[y,_,T,U],name:H},z)=>{let F=127+z*138;n.globalAlpha=x===3?Qh(B*3-z):1,n.drawImage(s,y,_,T-y,U-_,596,F,173,59),p(H,596,F+91,z===b?cr:"#b8c5d1",23)}),n.globalAlpha=1,x===4&&p(b<0?"\u5F85\u590D\u6838":"FIRE   \xD7   "+E,596,435,Fh,26)}return m(.32),g(0,!0),{draw:d,start(v){m(v),g(0,!0)},get center(){return f}}}function zx(i,t,e,n,s,r){let{key:o}=i.points[i.index],a=ds(i);if(s)return s.tracks.filter(A=>A.visible).map(A=>[1.61,A.down?.06:.12,A.z,.139,A.down?.115:.216,"#"+A.id+" "+(A.confirmed?A.down?"\u5012\u4F0F":"\u6B63\u5E38":A.hits+"/6")]);if(i.phase!=="hold")return[];let c=xo(i.clock,i.mode),l=(A,f,u,m=!1)=>Array.from({length:u},(g,p)=>{let d=(p-(u-1)/2)*.113;return[A+(m?0:d),.14,f-(m?d:0),.093,.231,"#"+(p+1)]}),h=A=>[1.54,.115,1.702-A*.62,.211,.058,us[A]];switch(o){case 0:case 1:return[[-.242,.519,-1.71,.63,.203,c]];case 2:return l(-1.087,-1.23,3);case 4:return l(-1.255,-1.044,2,!0);case 5:return[i.branch?[-1.45,.31,-.51,.24,.24,"\u7981\u6B62\u5DE6\u8F6C"]:[-1.71,.31,-.26,.24,.24,"\u7981\u6B62\u76F4\u884C"]];case 6:return a?l(-.948,-.608,3):l(-.851,-.952,3);case 8:return i.wait<1.1?l(-.56,.09,3,!0):[[-.107,.519,1.237,.63,.203,c]];case 10:return[[-.923,.282,1.33,.199,.195,e+" \u2103"],[-.671,.282,1.33,.199,.195,n+" %"],[-.797,.104,1.28,.36,.088,"235.1 kWh"]];case 12:return[[-1.283,.096+(t-1)*.084,1.01,.295,.066,"\u70ED\u533A \xB7 "+t+" F"]];case 13:return l(-1.192,.178,2,!0);case 15:return[h(0)];case 16:return a?Array.from({length:4},(A,f)=>[.651,.146,.82+f*.153,.139,.243,f%2?"\u95ED":"\u5F00"]):[h(1)];case 17:case 18:return a?o===17?[h(2)]:[]:(o===17?[Jn[or(r).index]].filter(Boolean):Jn.slice(1)).flatMap(({name:f,count:u,z:m})=>[[.635,.583,m,.31,.08,f,!0],...Array.from({length:u},(g,p)=>[.656,.092+(p*2+1)*.084,m-(p%2?-.077:.063),.059,.069,"Fire",!0])]);default:return[]}}function Ou(i){let t=document.createElement("canvas");t.className="optics",i.querySelector(".arena").append(t);let e=t.getContext("2d"),n=new P,s=new P;return(r,o,a,c,l,h,A,f)=>{let u=t.clientWidth,m=t.clientHeight;if(!u||!m)return;let g=Math.min(2,devicePixelRatio);if((t.width!==Math.floor(u*g)||t.height!==Math.floor(m*g))&&(t.width=u*g,t.height=m*g,e.scale(g,g)),e.clearRect(0,0,u,m),a!==1){let p=function(B,b){return n.set(o.x+b*Math.sin(o.yaw+B),.031,o.z+b*Math.cos(o.yaw+B)).project(r),[(n.x+1)*u/2,(1-n.y)*m/2]},[d,v]=p(0,0),x=o.phase==="hold"?.75:.47;e.fillStyle="#26ffe355",e.strokeStyle="#5bffde",e.lineWidth=1.25,e.beginPath(),e.moveTo(d,v);for(let B=-10;B<=10;B++)e.lineTo(...p(B*.053,x));e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.arc(d,v,Math.min(u,m)*.046,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(d,v),e.lineTo(...p(Math.sin(o.clock*6)*.52,x)),e.stroke();return}e.textAlign="left",e.font='bold 12px Consolas,"Microsoft YaHei"',e.fillStyle="#7dffe7",e.fillText(A?"REC  /  "+A.frame+" F":"CAM 01   /   \u6295\u5F71\u6807\u6CE8",15,m-21),s.setFromMatrixColumn(r.matrixWorld,0);for(let[p,d,v,x,B,b,w]of zx(o,c,l,h,A,f)){let E=[],R=[];for(let F of[-1,1])for(let k of[-1,1])n.set(p,d+B*k/2,v),w?n.z+=x*F/2:n.addScaledVector(s,x*F/2),n.project(r),!(n.z<-1||n.z>1)&&(E.push(u*(n.x+1)/2),R.push(m*(1-n.y)/2));if(E.length!==4)continue;let y=Math.min(...E),_=Math.min(...R),T=Math.max(...E)-y,U=Math.max(...R)-_;if(T>u*1.5||U>m*1.55)continue;let H=b==="Fire"||b.includes("\u5012\u4F0F")?"#ffb239":"#5bffe1";e.strokeStyle=H,e.lineWidth=1.4,e.strokeRect(y,_,T,U);let z=Math.min(13,T*.31,U*.31);e.lineWidth=3;for(let F of[0,1])for(let k of[0,1]){let N=y+F*T,D=_+k*U;e.beginPath(),e.moveTo(N+(1-2*F)*z,D),e.lineTo(N,D),e.lineTo(N,D+(1-2*k)*z),e.stroke()}e.fillStyle=H,e.fillRect(y,_-19,e.measureText(b).width+12,19),e.fillStyle="#092836",e.fillText(b,y+6,_-5)}}}var Nh=i=>i?"P"+i:"HOME",Ox={\u7EFF\u706F:"#44f59b",\u7EA2\u706F:"#ff5136",\u9EC4\u706F:"#ffc03f",\u53CD\u5149:"#ffffff"};function kx(i){let t=new Dn(new $t,new eo({color:8364724,dashSize:.071,gapSize:.053})),e=new Dn(new $t,new Bn({color:5701583}));i.add(t,e);let n=new ge(new Float32Array(69),3),s=-1;return e.geometry.setAttribute("position",n),e.frustumCulled=!1,{branch(r){s=-1,t.geometry.dispose(),t.geometry=new $t().setFromPoints(r.map(({x:o,z:a})=>new P(o,.013,a))),t.computeLineDistances(),r.forEach(({x:o,z:a},c)=>n.setXYZ(c,o,.016,a))},move({x:r,z:o,index:a,points:c}){s!==a+1&&c[s]&&n.setXYZ(s,c[s].x,.016,c[s].z),s=a+1,n.setXYZ(s,r,.016,o),e.geometry.setDrawRange(0,a+2),n.needsUpdate=!0}}}function ku(i){let{scene:t,root:e,$:n,aside:s,play:r,setView:o,redraw:a}=i,c=Uu(t),l=kx(t),h=Ou(e),A=fs.map(K=>K.down),f=null,u,m=1,g=-1,p="light",d=2,v=26,x=54;s.innerHTML=`<small>AIC\u3000/\u3000\u667A\u6167\u793E\u533A</small><h2>\u793E\u533A\u5DE1\u68C0</h2>
    <div class="feature"><button class="jump-fire">${Ln("locate")} \u706B\u70B9\u8BC6\u522B\u5206\u89E3</button>
      <button class="jump-bike">${Ln("play")} \u626B\u505C\u8F66\u533A</button></div>
    <div class="row"><b>\u7981\u884C\u724C\u4F4D\u7F6E</b><span>\u6362\u7EBF\u4ECE\u8D77\u70B9\u51FA\u53D1</span></div>
    ${ui("branch",["\u7981\u6B62\u76F4\u884C \xB7 A","\u7981\u6B62\u5DE6\u8F6C \xB7 B"])}
    <div class="row"><b>\u5DE1\u68C0\u822A\u70B9</b><span class="coord"></span></div>
    <select aria-label="\u524D\u5F80\u5DE1\u68C0\u822A\u70B9"></select>
    <dialog class="focus-frame" aria-label="\u5B9E\u62CD\u5E27\u7684\u706B\u70B9\u8BC6\u522B\u5206\u89E3"></dialog>
    <div class="inspector">
      <section class="signal-panel">
        <div class="row"><b>\u4FE1\u53F7\u706F\u8F93\u5165</b><span>\u7EA2 10 s / \u7EFF 15 s / \u9EC4 3 s</span></div>
        ${ui("light",["\u81EA\u52A8","\u7EA2\u706F","\u7EFF\u706F","\u53CD\u5149","\u9EC4\u706F"])}
        <canvas class="lamp-feed" width="600" height="210" aria-label="\u706F\u4F4D\u4EAE\u5EA6\u4E0E\u7EFF\u8272\u9762\u79EF"></canvas>
        <strong class="light-result"></strong><p class="light-note"></p>
      </section>
      <section class="fire-panel" hidden>
        <div class="row"><b>\u697C\u5B87\u706B\u70B9 \xB7 \u5B9E\u62CD\u6837\u4F8B</b><button class="enlarge">${Ln("expand")} \u653E\u5927</button></div>
        <canvas class="photo" aria-label="\u6D4B\u8BD5\u5E27 169 \u7684\u56FE\u50CF\u5904\u7406\u5206\u89E3"></canvas>
        <div class="stages"></div>
        <div class="row"><strong class="vision-result"></strong><button class="replay"></button></div>
        <p class="vision-note"></p>${ln("\u53D6\u666F\u4E2D\u5FC3",15,85,1,32,"center")}
        <p>\u4EBA\u5DE5\u6807\u6846\u4E0E\u697C\u540D\u793A\u4F8B \xB7 \u62D6\u5230\u4E24\u697C\u4E2D\u95F4\uFF0C\u8BD5\u8BD5\u80FD\u5426\u5F52\u697C\u3002</p>
      </section>
      <section class="bike-panel" hidden>
        <div class="row"><b>\u505C\u8F66\u5E26\u6A2A\u79FB\u5F55\u50CF</b><span>20 Hz \xB7 \u8F68\u8FF9\u4EFF\u771F</span></div>
        <strong class="bike-result"></strong>
        <div class="slots">${fs.map((K,ot)=>`<button data-slot="${ot}"></button>`).join("")}</div>
        <p>\u70B9\u51FB\u8F66\u53F7\u5207\u6362\u5012\u4F0F\u72B6\u6001\u3002\u4EE5\u8F66\u53F7\u6A21\u62DF\u8DDF\u8E2A ID\uFF0C\u540C\u4E00\u8F86\u8F66\u8FDB\u5165\u753B\u9762\u4E2D\u592E\u6EE1 6 \u5E27\u624D\u8BA1\u5165\u603B\u6570\u3002\u70B9\u300C\u626B\u505C\u8F66\u533A\u300D\u53EF\u91CD\u653E\u3002</p>
        <p>\u8857\u533A\u53E6\u6709\u8FDD\u505C\u8F66\u8F86\uFF0CA \u8857\u548C B \u8857\u5404 1 \u8F86\uFF0C\u5355\u72EC\u7EDF\u8BA1\u3002</p>
      </section>
      <section class="task-panel" hidden><b class="task-caption"></b><p class="task-description"></p>
        <div class="heat-input">${ln("\u5F02\u5E38\u697C\u5C42",1,6,1,2,"heat")}</div>
        <div class="meter-input">${ln("\u6E29\u5EA6\u6307\u9488",0,50,1,26,"temp")}${ln("\u6E7F\u5EA6\u6307\u9488",0,100,1,54,"rh")}</div>
        <button class="show-light">\u5207\u6362\u4FE1\u53F7\u706F\u8F93\u5165</button>
      </section>
    </div>`,n(".local-controls").innerHTML=`<button class="prev" aria-label="\u4E0A\u4E00\u822A\u70B9">${Ln("left")}</button>
    <span class="meter"></span><button class="next" aria-label="\u4E0B\u4E00\u822A\u70B9">${Ln("right")}</button>
    <button class="speed" title="\u64AD\u653E\u500D\u901F">1\xD7</button>`;let B=zu(n(".photo"),e,a),b=n(".lamp-feed").getContext("2d"),w=n(".scene-tag"),E=n(".hud-note"),R=n("select"),y=n(".focus-frame"),_=n(".fire-panel");function T(K){e.classList.toggle("expanded",K),n(".enlarge").innerHTML=Ln(K?"shrink":"expand")+(K?"\u6536\u8D77":"\u653E\u5927"),K?(r(!1),y.append(_),y.showModal()):(y.close(),n(".inspector").append(_))}y.oncancel=K=>{K.preventDefault(),T(!1)},n(".enlarge").onclick=()=>T(!e.classList.contains("expanded"));function U(K){p=K;for(let ot of["signal","fire","task","bike"])n("."+ot+"-panel").hidden=(ot==="signal"?"light":ot)!==K;K!=="fire"&&e.classList.contains("expanded")&&T(!1)}function H(K){u=Qu(K),Yn(e,"branch",K),Yn(e,"light",0);let{points:ot}=u.state;c.stop.position.set(K?-1.42:-1.71,.013,K?-.51:-.229),c.stop.rotation.y=K?-Math.PI/2:Math.PI,l.branch(ot),R.innerHTML=ot.map(({title:nt},wt)=>`<option value="${wt}">${Nh(wt)}\u3000${nt}</option>`).join(""),g=-1,r(!1),a()}function z(K){r(!1),u.jump(K),f=null,g=-1,a()}let F=K=>z(Re.clamp(u.state.index+K,0,u.state.points.length-1));n(".prev").onclick=()=>F(-1),n(".next").onclick=()=>F(1),n(".jump-fire").onclick=()=>{z(u.state.points.findIndex(K=>K.key===17)),o(1),U("fire"),T(!0)};function k(){u.parking(),g=-1,o(1),r(!0)}n(".jump-bike").onclick=k;let N=Array.from(e.querySelectorAll("[data-slot]"));N.forEach((K,ot)=>K.onclick=()=>{A[ot]=!A[ot],c.slots[ot](A[ot]),a()});function D(K){let ot=K.points.find(nt=>nt.key===18);f=Du(ot.z,K.z,A),p!=="bike"&&U("bike"),Jt(n(".bike-result"),"\u5DF2\u786E\u8BA4 "+f.total+" / "+fs.length+"\u3000\u6B63\u5E38 "+f.upright+"\u3000\u5012\u4F0F "+f.fallen);for(let nt of f.tracks){let wt=N[nt.id-1];Jt(wt,"#"+nt.id+" "+(nt.down?"\u5012\u4F0F":"\u6B63\u5E38")),wt.setAttribute("aria-pressed",String(nt.down)),wt.classList.toggle("locked",nt.confirmed),wt.classList.toggle("scanning",nt.visible)}}n(".show-light").onclick=()=>U("light"),n(".speed").onclick=K=>{m=m===4?1:m*2,K.target.textContent=m+"\xD7"},R.onchange=()=>z(+R.value),e.querySelectorAll("[data-branch]").forEach(K=>K.onclick=()=>H(+K.dataset.branch)),e.querySelectorAll("[data-light]").forEach(K=>K.onclick=()=>{let ot=+K.dataset.light;u.setMode(ot),Yn(e,"light",ot),a()}),n('[data-input="heat"]').oninput=K=>{d=+K.target.value,a()},n('[data-input="temp"]').oninput=K=>{v=+K.target.value,a()},n('[data-input="rh"]').oninput=K=>{x=+K.target.value,a()};function G(K){let{key:ot,kind:nt}=K;if(n(".heat-input").hidden=nt!=="heat",n(".meter-input").hidden=nt!=="meter",ot===0||nt==="light"){U("light");return}if(nt==="fire"){U("fire"),B.start(ot===17?.32:.69);return}if(nt==="bike"){U("bike");return}U("task");let wt={people:["\u8857\u533A\u8BA1\u6570","\u524D\u89C6\u76F8\u673A\u8F6C\u5411\u7ACB\u724C\u3002\u6309\u6240\u5728\u8857\u533A\u7D2F\u52A0\u4EBA\u5076\uFF0C\u53CC\u5411\u70B9\u9700\u8981\u5206\u522B\u89C2\u5BDF\u4E24\u4FA7\u3002\u6C99\u76D8\u6446\u653E\u4E86 A \u8857\u548C B \u8857\u5404 8 \u4EBA\u3002"],turn:["\u539F\u5730\u8F6C\u5411","\u5E95\u76D8\u5BF9\u51C6\u4E0B\u4E00\u6BB5\u9053\u8DEF\uFF0C\u518D\u6CBF\u89C4\u5212\u7EBF\u79FB\u52A8\u3002\u70B9\u9009\u5730\u9762\u9644\u8FD1\u7684\u822A\u70B9\u53EF\u4EE5\u8DF3\u8F6C\u3002"],sign:["\u8DEF\u53E3\u51B3\u7B56",u.state.branch?"\u5DE6\u4FA7\u7981\u6B62\u901A\u884C\uFF0C\u6CBF\u5916\u8857\u76F4\u884C\uFF0C\u5148\u770B D \u697C\u3002":"\u524D\u65B9\u7981\u6B62\u76F4\u884C\uFF0C\u5DE6\u8F6C\u8FDB\u5165 A\u3001B \u8857\u533A\u3002"],heat:["\u70ED\u6210\u50CF\u4E0E\u697C\u5C42\u5BF9\u9F50","\u8C03\u6574\u5F02\u5E38\u697C\u5C42\uFF0C\u89C2\u5BDF D \u697C\u6A59\u8272\u70ED\u533A\u3002\u7528\u70ED\u70B9\u4E2D\u5FC3\u5728\u697C\u4F53\u5185\u7684\u76F8\u5BF9\u9AD8\u5EA6\u5339\u914D\u697C\u5C42\u3002"],meter:["\u7AD9\u623F\u8BFB\u8868","\u5207\u5230\u8F66\u8F7D\u89C6\u89D2\uFF0C\u62D6\u52A8\u6307\u9488\u6A21\u62DF\u8868\u76D8\u53D8\u5316\u3002\u4EE5\u5DE6\u7AEF\u4E3A\u96F6\uFF0C\u6309\u626B\u8FC7\u7684\u89D2\u5EA6\u6362\u7B97\u8BFB\u6570\u3002\u4E0B\u65B9\u6570\u663E\u4E3A OCR \u793A\u4F8B\u3002"],plate:["\u8F66\u724C\u5B9A\u4F4D","\u5148\u9009\u6700\u9760\u8FD1\u753B\u9762\u4E2D\u5FC3\u7684\u8F66\u724C\uFF0C\u88C1\u5207\u540E\u9001\u5165 OCR\u30021 \u53F7\u8F66\u4F4D\u793A\u4F8B\u4E3A "+us[0]+"\u3002"],trash:["\u8F66\u724C\u4E0E\u5783\u573E\u6876","\u9762\u5411 2 \u53F7\u8F66\u4F4D\u8BFB\u53D6 "+us[1]+"\uFF0C\u518D\u6389\u5934\u5173\u8054\u56DB\u4E2A\u6876\u7684\u989C\u8272\u3001\u6876\u76D6\u548C\u6295\u653E\u7269\u3002\u84DD\u3001\u7EFF\u5F00\u76D6\uFF0C\u7EA2\u3001\u7070\u5173\u76D6\u3002"],end:["\u5F52\u4F4D","\u8F66\u5934\u671D\u5411\u8857\u9053\uFF0C\u505C\u56DE\u8D77\u70B9\u3002\u53EF\u6362\u7981\u884C\u724C\u4F4D\u7F6E\u91CD\u8DD1\u53E6\u4E00\u6761\u8DEF\u7EBF\u3002"]},[Y,J]=wt[nt];Jt(n(".task-caption"),Y),Jt(n(".task-description"),J)}function rt(K){let ot=b,{scores:nt,area:wt,size:Y,pixels:J}=Gc[K],ut=Hc(nt,wt),mt=document.createElement("canvas");mt.width=Y*3,mt.height=Y,mt.getContext("2d").putImageData(new ImageData(J,Y*3,Y),0,0),ot.fillStyle="#071621",ot.fillRect(0,0,600,210),ot.textAlign="center",ot.font="bold 24px Consolas",nt.forEach((vt,Xt)=>{let ee=113+Xt*187;ot.shadowBlur=vt>50?27:0,ot.shadowColor=Ox[K],ot.drawImage(mt,Xt*Y,0,Y,Y,ee-62,17,124,124),ot.shadowBlur=0,ot.strokeStyle="#d7ffff",ot.lineWidth=2,ot.setLineDash([7,7]),ot.beginPath(),ot.arc(ee,79,39,0,2*Math.PI),ot.stroke(),ot.fillStyle="#deedf5",ot.fillText("V "+vt+"%",ee,179)}),Jt(n(".light-result"),ut.label+" \xB7 \u7EFF\u8272\u8FDE\u901A\u57DF "+wt+" %"),Jt(n(".light-note"),"\u6A21\u62DF\u706F\u4F4D \xB7 "+ut.reason+" \u7EFF\u533A\u987B\u8FBE\u5230 2%\uFF0C\u8FDE\u7EED\u4E24\u5E27\u786E\u8BA4\u7EFF\u706F\u540E\u653E\u884C\u3002")}let pt="";return H(0),{idle(K){p==="fire"&&B.draw(K)},overlay(K){h(K,u.state,i.view,d,v,x,f,B.center)},startLabel:"\u5F00\u59CB\u5DE1\u68C0",ended:()=>u.state.done,reset:()=>H(u.state.branch),pick(K){if(i.view===1)return;let ot=Jn.map(({z:J},ut)=>{let mt=new je(new P(.323,0,J-.188),new P(.697,.72,J+.188)),vt=K.ray.intersectBox(mt,new P);return{i:ut,d:vt?K.ray.origin.distanceTo(vt):1/0}}).sort((J,ut)=>J.d-ut.d);if(Number.isFinite(ot[0].d)){z(u.state.points.findIndex(J=>J.key===(ot[0].i?18:17))),o(1);return}let nt=K.ray.intersectPlane(new gn(new P(0,1,0),0),new P);if(!nt)return;if(nt.x>1.38&&nt.x<1.99&&nt.z>-1.41&&nt.z<-.12){k();return}let wt=.28,Y=-1;u.state.points.forEach(({x:J,z:ut},mt)=>{let vt=Math.hypot(J-nt.x,ut-nt.z);vt<wt&&(wt=vt,Y=mt)}),Y>=0&&z(Y)},update(K,ot){let nt=u.state;K>0&&(u.update(K*m),nt.done&&r(!1));let wt=nt.points[nt.index],Y=xo(nt.clock,nt.mode);g!==nt.index&&(g=nt.index,R.value=String(nt.index),G(wt),n(".prev").disabled=!nt.index,n(".next").disabled=nt.index===nt.points.length-1,Jt(n(".meter"),Nh(nt.index)+" / "+(nt.points.length-1))),pt!==Y&&(pt=Y,rt(Y),c.lights.forEach(mt=>mt(Y))),c.hotspot.position.y=.079+(d-1)*.084,Jt(n('[data-value="heat"]'),d+" F"),Jt(n('[data-value="temp"]'),v+" \u2103"),Jt(n('[data-value="rh"]'),x+" %"),c.needles.forEach((mt,vt)=>mt.rotation.z=(.5-(vt?x/100:v/50))*Math.PI*1.5),c.car.position.set(nt.x,.009,nt.z),c.car.rotation.y=nt.yaw,wt.key===18&&ds(nt)||wt.key===19?(K||!f||f.tracks.some((mt,vt)=>mt.down!==A[vt])||p!=="bike")&&D(nt):f=null,p==="fire"&&B.draw(K>0?ot*m:ot),l.move(nt),Jt(n(".coord"),(1.7-nt.x).toFixed(2)+" , "+(nt.z+1.71).toFixed(2)+" m"),Jt(w,(nt.branch?"B":"A")+"  /  "+nt.clock.toFixed(1)+" s\u3000\xB7\u3000\u8DEF\u7EBF\u4EFF\u771F");let ut=wt.title;return f?ut=(wt.key===19?"\u5F55\u50CF\u7ED3\u675F":"\u6A2A\u79FB\u5F55\u50CF")+"\u3000\xB7\u3000\u6B63\u5E38 "+f.upright+"\u3000\u5012\u4F0F "+f.fallen:nt.phase==="move"?ut="\u524D\u5F80 "+Nh(nt.index+1)+" \xB7 "+nt.points[nt.index+1].title:!wt.key&&i.view!==1?ut="\u62D6\u52A8\u73AF\u89C6 \xB7 \u70B9\u697C\u5B87\u6216\u505C\u8F66\u533A\u4F53\u9A8C":wt.kind==="light"?ut=Y+(nt.frame?.label==="\u7EFF\u706F"?nt.frame.confirmed?" \xB7 \u5DF2\u786E\u8BA4":" \xB7 \u7B2C 1 \u5E27":" \xB7 \u505C\u8F66\u7B49\u5F85"):wt.key===17&&ds(nt)?ut="3 \u53F7\u8F66\u4F4D \xB7 "+us[2]:wt.key===17?ut=Jn[or(B.center).index]?.name??"\u4E24\u697C\u95F4\u7684\u53D6\u666F \xB7 \u6682\u7F13\u64AD\u62A5":wt.key===18&&(ut=Jn.slice(1).map(mt=>mt.name+" "+mt.count+" \u5904").join("\u3000\xB7\u3000")),Jt(E,ut),K>0},shot(K,ot){let nt=u.state,wt=nt.points[nt.index];if(c.car.visible=K!==1,K===1){let J=nt.phase==="hold",ut=ds(nt),mt=J?wt.kind:"moving",vt=mt==="heat"||mt==="fire"&&!ut,Xt=mt==="light"&&(wt.key!==8||nt.wait>=1.1),ee=vt?.422:mt==="sign"?.475:Xt?.466:mt==="meter"?.224:f?.066:mt==="moving"?.209:.096,I=vt?wt.key===18?94:85:mt==="sign"?83:mt==="meter"?80:76,it=mt==="heat"&&nt.branch?-.26:vt&&wt.key===18?-.135:0;if(vt&&wt.key===17){let tt=Re.clamp((B.center-.32)/.37,0,1);it=(Re.lerp(Jn[0].z,Jn[1].z,tt)-nt.z)*.825/(nt.x-.025-.635)}return Uc(c.car,[0,.247,.025],[it,ee,.85],I)}let Y=K===2;return{focus:[0,0,.24],distance:(Y?7.04:7.82)*Math.max(1,(Y?1:1.08)/ot),pitch:.976,yaw:.27,fov:43}}}}var Wc=(i,t,e)=>Math.min(e,Math.max(t,i)),vi=3+Math.PI;function Hu(i,t){let e=(r,o)=>((r-98)*539-(o-260)*3)/290530,n=Wc(e(i,t),0,1),s=e(372,261);return n<=s?12.5*(n/s-1):12.5*(n-s)/(1-s)}function zh(i){let t=i%vi;if(t<1.5)return[-.75+t,-.5,0];if(t<1.5+Math.PI/2){let n=(t-1.5)*2;return[.75+.5*Math.sin(n),-.5*Math.cos(n),-n]}if(t<3+Math.PI/2)return[.75-(t-1.5-Math.PI/2),.5,-Math.PI];let e=(t-3-Math.PI/2)*2;return[-.75-.5*Math.sin(e),.5*Math.cos(e),-Math.PI-e]}var Xc=[["\u9759\u6B62\u6298\u8FD4",5,0],["A \u2192 B",8,1.5],["\u6574\u5708\u5C45\u4E2D",30,vi],["\u6307\u5B9A\u4F4D\u7F6E",30,vi],["\u5355\u5708\u505C\u8F66",20,vi]];function Oh(i=0,t=-5,e=8){let n=i===3?t:0;return{mode:i,x:n,v:0,goal:i===0?5:n,angle:0,t:0,d:0,brakeCm:e,stopped:!1,peak:0,hold:0,done:!1,passed:!1,history:[],confirmed:!1}}function Hx(i,t){if(i.mode!==4){i.d=Math.min(t,i.t*.34);return}let s=vi-i.brakeCm/100,r=Wc(i.t-s/.34,0,.34/.72);i.d=Math.min(s,i.t*.34)+.34*r-.5*.72*r**2,i.stopped=r>=.34/.72}function Vu(i,t,e){let[,n,s]=Xc[i.mode],r=Math.ceil(t*240);for(let o=0;o<r&&!i.done;o++){let a=t/r;i.t+=a,s&&Hx(i,s);let c=Wc((i.x-i.goal)*.02*e+i.v*.0095,-.14,.14);i.angle+=(c-i.angle)*(1-Math.exp(-a/.048));let l=s?8*Math.sin(5*i.t)+2.8*Math.cos(12*i.t):0;i.v+=(-700.7*Math.sin(i.angle)-.52*i.v+l)*a,i.x+=i.v*a,Math.abs(i.x)>12&&(i.x=Wc(i.x,-12,12),i.v*=-.24);let h=Math.abs(i.x-i.goal);i.mode===0?(h<=.6||i.hold>0&&h<=.9?i.hold+=a:i.hold=0,i.peak=Math.max(i.peak,i.x-5,-5-i.x),i.hold>=.15&&i.goal===5&&(i.goal=-5,i.hold=0),i.goal===-5&&i.hold>=.15&&(i.confirmed=!0),i.confirmed&&(i.peak=Math.max(i.peak,h))):i.peak=Math.max(i.peak,h),(!i.history.length||i.t-i.history.at(-1)[0]>=.025)&&(i.history.push([i.t,i.x,i.goal]),i.history.length>240&&i.history.shift());let A=i.mode===4?i.stopped:s>0&&i.d>=s;(i.t>=n||A)&&(i.done=!0,i.mode===0?i.passed=i.confirmed&&i.peak<=1:i.mode===4?i.passed=i.stopped&&Math.abs(i.d-vi)<=.02:i.passed=A&&i.peak<=1)}}var _i=1713971,lr=16381415,kh=16738091,Vx=323025;function Gx(i){Fi(i,2.03,1255478,3.04,1.83);let t=new Rt(i);t.box(9271134,0,-.043,0,3.08,.083,1.86),t.box(16185328,0,-.0035,0,3.04,.007,1.82);let e=[],n=[];for(let r=0;r<=320;r++){let[o,a,c]=zh(vi*r/320);for(let h of[-.009,.009])e.push(o+Math.sin(c)*h,.001,a+Math.cos(c)*h);let l=r*2;r&&n.push(l-2,l-1,l,l,l-1,l+1)}let s=new $t;s.setAttribute("position",new Kt(e,3)),s.setIndex(n),i.add(new kt(s,new le({color:1252903,side:Ke}))),t.box(_i,-.75,.001,-.5,.018,.003,.05),t.box(_i,-.75,.001,-.5,.001,.002,.3);for(let[r,o,a]of[[-.75,-.7,"A"],[.75,-.7,"B"],[.75,.69,"C"],[-.75,.69,"D"]])ve(i,a,{x:r,y:.003,z:o,width:.405,height:.134,flat:!0,color:"#123547"});for(let r=0;r<31;r++)t.box(5145234,(r-15)*.05,.001,.175,.002,.002,r%5?.019:.049);ve(i,"1.50 m",{z:.104,y:.003,width:.351,height:.091,flat:!0,color:"#116173"}),ve(i,"H   /   2026",{z:-.102,y:.002,width:.584,height:.132,flat:!0,color:"#315871"});for(let r of[-1.39,1.39])for(let o of[-.76,.76])t.box(2314345,r,.003,o,.101,.006,.019),t.box(2314345,r,.003,o,.019,.006,.101);Xn(t)}function Wx(i){let t=new Rt(i);t.soft(_i,0,.044,0,.323,.027,.176),t.box(kh,.01,.056,0,.315,.009,.174);for(let c of[-1,1]){t.box(1205881,0,.066,c*.054,.185,.014,.055);for(let l=0;l<7;l++)t.box(c>0?_i:16762726,-.078+.021*l,.079,c*.055,.012,.012,.031);for(let l of[-1,1])t.tube(_i,.107*l,.033,.096*c,.032,.023,[Math.PI/2,0,0]),t.tube(8890305,.107*l,.033,.11*c,.022,.006,[Math.PI/2,0,0]),t.tube(kh,.107*l,.033,.114*c,.01,.007,[Math.PI/2,0,0]);t.beam(lr,[0,.056,.08*c],[0,.274,.052*c],.004)}t.box(_i,0,.273,0,.041,.018,.122),t.tube(27264,0,.258,0,.014,.021),t.box(lr,-.125,.094,0,.022,.075,.042),t.box(_i,.116,.09,0,.042,.059,.041),t.box(lr,.16,.042,0,.014,.019,.086),t.box(3930096,.157,.059,0,.011,.007,.048,null,!0);let e=t.finish();nr(e,.57,.37);let n=new Rt(e);n.box(lr,.125,0,0,.25,.005,.02);for(let c of[-1,1])n.box(lr,.125,.004,c*.0084,.25,.01,.003);n.box(lr,.125,.003,.016,.25,.004,.013);for(let c=0;c<=250;c++)n.box(c===125?kh:_i,c*.001,.0056,.014,34e-5,5e-4,c%10===5?.01:c%5?.003:.006);for(let c of[0,.25])n.box(_i,c,.009,0,.002,.021,.02);let s=n.finish();s.position.set(-.125,.132,0);let r=new kt(new Ge(.005,32,20),new be({color:9149092,metalness:.55,roughness:.15}));s.add(r);let o=new kt(new Ue(.003,.001,.021),new le({color:Vx}));s.add(o);let a=new kt(new Rn(.005,.005,1),new be({color:14732445}));return e.add(a),{node:e,ball:r,beam:s,aim:o,servo:a}}function Xx(i,t){let e=i.getContext("2d");e.fillStyle="#07151f",e.fillRect(0,0,620,220),e.lineWidth=1;for(let n of[35,72.5,110,147.5,185])e.strokeStyle="#23424f",e.beginPath(),e.moveTo(0,n),e.lineTo(620,n),e.stroke();for(let n of[2,1]){e.beginPath(),e.setLineDash(n===1?[]:[9,7]),e.strokeStyle=n===1?"#4becc6":"#ffcd79",e.lineWidth=3;for(let s of t.history)e.lineTo(607-(t.t-s[0])*94,110-s[n]*9);e.stroke()}e.setLineDash([]),e.fillStyle="#83aabc",e.font="19px Consolas",e.fillText("cm",10,23),e.fillText("0",10,105)}function Gu(i){let{scene:t,$:e,aside:n,root:s,redraw:r,play:o}=i;Gx(t);let a=Wx(t),c=0,l=-5,h=Oh(),A=1,f=8,u=1;n.innerHTML=`<small>TI\u3000/\u3000H \u9898 \xB7 \u63A7\u5236\u4EFF\u771F</small><h2>\u8F66\u8F7D\u5E73\u8861\u6EDA\u7403</h2>
    ${ui("req",Xc.map(p=>p[0]))}
    <p class="rule"></p><div class="target">${ln("\u6307\u5B9A\u4F4D\u7F6E",-10,10,.5,-5,"goal")}</div>
    <div class="braking">${ln("\u63D0\u524D\u5239\u8F66",0,18,.5,8,"brake")}
      <p>\u4EFF\u771F\u5DE1\u822A\u901F\u5EA6 0.34 m/s\uFF0C\u51CF\u901F\u5EA6 0.72 m/s\xB2\u3002\u8BD5\u7740\u6539\u53D8\u5236\u52A8\u8DDD\u79BB\uFF0C\u8BA9\u8F66\u8EAB\u4E2D\u5FC3\u505C\u5728 A \u70B9\u3002</p></div>
    <div class="row"><strong class="values"></strong><span class="time"></span></div>
    <canvas class="plot" width="620" height="220" aria-label="\u94A2\u7403\u4F4D\u7F6E\u548C\u76EE\u6807\u66F2\u7EBF"></canvas>
    <div class="row"><b>\u5B9E\u7EBF \xB7 \u7403\u5FC3</b><span>\u865A\u7EBF \xB7 \u76EE\u6807\u4F4D\u7F6E</span></div>
    ${ln("\u53CD\u9988\u589E\u76CA",.35,2.5,.05,1,"gain")}
    <div class="row"><b>\u56FE\u4F20\u6807\u5B9A \xB7 \u70B9\u51FB\u56FE\u4E2D\u94A2\u7403</b><span>\u5B9E\u62CD</span></div>
    <button class="calibration" aria-label="\u5728\u56FE\u4F20\u4E0A\u9009\u62E9\u7403\u5FC3"><img src="./assets/ball.webp" alt="H \u9898\u5C0F\u8F66\u7684\u4FEF\u89C6\u5B9E\u62CD"><i></i></button>
    <p class="reading"></p>`,e(".local-controls").innerHTML='<button class="nudge">\u65BD\u52A0\u6270\u52A8</button><button class="speed" title="\u64AD\u653E\u500D\u901F">1\xD7</button>',e(".speed").onclick=p=>{u=u===4?1:u*2,p.target.textContent=u+"\xD7"};let m=()=>{h=Oh(c,l,f),Yn(s,"req",c),e(".target").hidden=c!==3,e(".braking").hidden=c!==4,Jt(e(".rule"),["\u9759\u6B62\u65F6\u4ECE 0 \u5230 +5 cm\uFF0C\u518D\u6298\u8FD4\u81F3 \u22125 cm\u30025 \u79D2\u5185\u5B8C\u6210\uFF0C\u8D85\u8C03\u4E0D\u8D85\u8FC7 1 cm\u3002","8 \u79D2\u5185\u901A\u8FC7 1.5 m \u7684 AB \u76F4\u9053\uFF0C\u94A2\u7403\u504F\u79BB\u4E2D\u5FC3\u4E0D\u8D85\u8FC7 1 cm\u3002","30 \u79D2\u5185\u987A\u65F6\u9488\u8DD1\u5B8C\u4E00\u5708\uFF0C\u94A2\u7403\u504F\u79BB\u4E2D\u5FC3\u4E0D\u8D85\u8FC7 1 cm\u3002","\u8D77\u70B9\u653E\u5728\u6307\u5B9A\u4F4D\u7F6E\uFF0C30 \u79D2\u5185\u5B8C\u6210\u6574\u5708\uFF0C\u4FDD\u6301\u8BEF\u5DEE\u5728 \xB11 cm \u5185\u3002","\u987A\u65F6\u9488\u5FAA\u8FF9\u4E00\u5708\uFF0C20 \u79D2\u5185\u5728 A \u70B9\u505C\u8F66\uFF0C\u505C\u8F66\u504F\u5DEE\u4E0D\u8D85\u8FC7 2 cm\u3002"][c]),o(!1),r()};s.querySelectorAll("[data-req]").forEach(p=>p.onclick=()=>{c=+p.dataset.req,m(),i.setView(c===0?1:0)}),e(".nudge").onclick=()=>{h.done&&m(),h.v+=h.x>=0?-21:21,o(!0)},e('[data-input="gain"]').oninput=p=>{A=+p.target.value,r()},e('[data-input="goal"]').oninput=p=>{l=+p.target.value,m()},e('[data-input="brake"]').oninput=p=>{f=+p.target.value,m()};function g(p,d){let v=Math.max(98,Math.min(p,637)),x=Hu(v,d);e(".calibration i").style.left=v/6.4+"%",Jt(e(".reading"),"x = "+Math.round(v)+" px \u2192 "+x.toFixed(2)+" cm\u3002\u6807\u5B9A\u96F6\u4F4D\u5728 372 px\uFF0C\u5DE6\u53F3\u4E24\u6BB5\u5206\u522B\u6362\u7B97\u3002")}return e(".calibration").onclick=p=>{let d=p.currentTarget.getBoundingClientRect();g((p.clientX-d.left)*640/d.width,(p.clientY-d.top)*480/d.height)},g(266,266),m(),{reset:m,ended:()=>h.done,startLabel:"\u5F00\u59CB\u5B9E\u9A8C",update(p){p&&(Vu(h,p*u,A),h.done&&o(!1));let[d,v,x]=zh(h.d);a.node.position.set(d,.002,v),a.node.rotation.y=x,a.beam.rotation.z=h.angle,a.ball.position.set(.125+h.x/100,.0076,0),a.aim.position.set(.125+h.goal/100,.0059,.017);let B=.132+.241*Math.sin(h.angle)-.091;a.servo.scale.y=B,a.servo.position.set(.116,.091+B/2,0),Jt(e(".scene-tag"),"H  /  "+Xc[c][0]+"\u3000\xB7\u3000"+h.d.toFixed(2)+" m");let b=c===4?"\u505C\u8F66\u504F\u5DEE "+(100*Math.abs(h.d-vi)).toFixed(2):"\u5CF0\u503C\u504F\u5DEE "+h.peak.toFixed(2);return Jt(e(".hud-note"),h.done?(h.passed?"\u4EFF\u771F\u8FBE\u6807":"\u8D85\u51FA\u9650\u5236")+" \xB7 "+b+" cm":"\u6881\u89D2 "+(h.angle*180/Math.PI).toFixed(2)+"\xB0\u3000\xB7\u3000\u76EE\u6807 "+h.goal+" cm"),Jt(e(".values"),"\u7403\u5FC3 "+h.x.toFixed(2)+" cm"),Jt(e(".time"),h.t.toFixed(2)+" s"),Jt(e('[data-value="brake"]'),f+" cm"),Jt(e('[data-value="gain"]'),A.toFixed(2)+" \xD7"),Jt(e('[data-value="goal"]'),l+" cm"),(p||!h.t)&&Xx(e(".plot"),h),p>0},shot(p,d){if(p===1){let v=a.node.localToWorld(new P(0,.249,.028)),x=a.node.localToWorld(new P(0,.132,0));return{eye:v,look:x,fov:2*Math.atan(.148/(.12*d))*180/Math.PI}}return{distance:(p===2?2.9:3.31)*Math.max(1,1.55/d),pitch:.95,yaw:.19}}}}var yn={"0_0":[0,-2],"0_J":[0,-1.4],"1_2":[-.4,-1.4],"1_3":[.4,-1.4]},vo=[["0_0","0_J"],["0_J","1_2"],["0_J","1_3"]],Yc=["1_2","2_1","3_1","4_1","5_1","5_2","5_3","5_4","4_4","3_4","2_4","1_3"];for(let i=2;i<=5;i++)for(let t=1;t<=4;t++){let e=i+"_"+t;yn[e]=[(t-2.5)*.8,(i-1)*.8-1.4],t>1&&vo.push([i+"_"+(t-1),e]),(i>2||t===2||t===3)&&vo.push([i-1+"_"+t,e])}var Hh=[null,["2_1","3_1"],["4_4","5_4"]];function Yx(i){let t=["0_0"];for(let e of[...Yc,"0_0"]){let n=[[t.at(-1)]],s=new Set(n[0]);for(;n.length;){let r=n.shift(),o=r.at(-1);if(o===e){t.push(...r.slice(1));break}for(let a of vo){if(!a.includes(o)||i&&a.every(l=>i.includes(l)))continue;let c=a.find(l=>l!==o);s.has(c)||(s.add(c),n.push([...r,c]))}}}return t}function Wu(i){return{route:Yx(i),i:0,x:0,z:-2,yaw:0,turn:!1,visits:0,done:!1}}function Vh(i,t){if(i.done)return{angle:0,lateral:0,d:0,k:0};let[e,n]=yn[i.route[i.i]],[s,r]=yn[i.route[i.i+1]],o=Math.atan2(s-e,r-n),a=o-i.yaw,c=Math.atan2(Math.sin(a),Math.cos(a)),l=Math.sin(o),h=Math.cos(o),A=(s-i.x)*l+(r-i.z)*h,f=(s-i.x)*h-(r-i.z)*l,u=Math.min(t,Math.max(.06,A)),m=f*Math.cos(a)+u*Math.sin(a),g=i.turn?0:Math.max(-7,Math.min(7,2*m/(u*u+f*f)));return{angle:c,lateral:f,d:u,k:g,remaining:A,x:s,z:r}}function Xu(i,t,e){let n=Math.ceil(t*120);for(let s=0;s<n&&!i.done;s++){let r=t/n,{angle:o,remaining:a,x:c,z:l,k:h}=Vh(i,e);if(i.turn){i.yaw+=Math.sign(o)*Math.min(3.83*r,Math.abs(o)),i.turn=Math.abs(o)>.012;continue}if(a<.006){i.x=c,i.z=l,i.i++,i.turn=!0,i.route[i.i]===Yc[i.visits]&&i.visits++,i.done=i.i===i.route.length-1;continue}i.yaw+=.42*h*r,i.x+=.42*r*Math.sin(i.yaw),i.z+=.42*r*Math.cos(i.yaw)}}function qx(i){Fi(i,3,1320500,3.25,4.46);let t=new Rt(i);t.box(6651276,0,-.055,0,3.27,.103,4.49);for(let[r,o]of vo){let[a,c]=yn[r],[l,h]=yn[o],A=Math.abs(a-l),f=Math.abs(c-h);t.box(14871277,(a+l)/2,.001,(c+h)/2,A+.46,.01,f+.46);for(let u of[-1,1]){let m=(a+l)/2+(A?0:u*.234),g=(c+h)/2+(f?0:u*.234);t.box(16774878,m,.051,g,A?Math.max(.028,A-.452):.028,.096,f?Math.max(.028,f-.452):.028)}}Yc.forEach((r,o)=>{let[a,c]=yn[r];t.tube(950407,a,.009,c,.128,.009),ve(i,String(o+1).padStart(2,"0"),{x:a,y:.015,z:c,width:.7,height:.201,flat:!0})});for(let r=0;r<3;r++)for(let o=0;o<3;o++){let a=(o-1)*.8,c=-.2+r*.8;t.box(6388616,a,.086,c,.264,.154,.264),t.box(2836055,a,.178,c,.3,.035,.3);for(let l of[-1,1])t.box(16300084,a+.092*l,.201,c,.052,.012,.287,[0,.34,0]),o===2&&t.box(2308429,a+.4+l*.284,.263,c,.038,.526,.086);o===2&&(t.box(2112338,a+.4,.548,c,.64,.064,.164),t.box(5897440,a+.4,.512,c,.49,.013,.084,null,!0))}for(let r of[-1,1]){t.box(2314864,r*.955,.234,-1.57,.577,.462,.525);for(let o=-1;o<2;o++)t.box(10012365,r*.955,.244+o*.094,-1.302,.39,.033,.023);t.box(15642709,r*.955,.486,-1.57,.597,.056,.542)}Xn(t);let e=new Rt(i);e.box(15692595,0,.135,0,.417,.27,.24);for(let r=-1;r<2;r++)e.box(1452345,r*.117,.133,0,.044,.261,.247,[0,0,.35]);let n=kc(i,444866);nr(n,.65,.67,.011);let s=new Dn(new $t,new Bn({color:15166256}));return i.add(s),{car:n,barrier:e.finish(),line:s}}function jx(i,{angle:t,lateral:e,d:n,k:s}){let r=i.getContext("2d");r.fillStyle="#071522",r.fillRect(0,0,600,330);let o=300,a=289;r.strokeStyle="#183343",r.lineWidth=1;for(let c=0;c<600;c+=35)r.beginPath(),r.moveTo(c,0),r.lineTo(c,330),r.stroke(),r.beginPath(),r.moveTo(0,c),r.lineTo(600,c),r.stroke();r.save(),r.translate(o,a),r.rotate(t),r.fillStyle="#164653",r.fillRect((e-.226)*510,-475,.452*510,600),r.fillStyle="#83b5c2";for(let c=-2;c<16;c++)r.fillRect(e*510-2,-c*33,4,16);r.fillStyle="#ffcf67",r.beginPath(),r.arc(e*510,-n*510,11,0,7),r.fill(),r.restore(),r.strokeStyle="#56f1bc",r.lineWidth=5,r.beginPath(),r.moveTo(o,a);for(let c=0;c<=35;c++){let l=c/70;r.lineTo(o+(s?(1-Math.cos(s*l))/s:0)*510,a-510*(s?Math.sin(s*l)/s:l))}r.stroke(),r.fillStyle="#fdf3d7",r.fillRect(o-21,a-13,42,32)}function Yu(i){let{scene:t,root:e,$:n,aside:s,play:r,redraw:o}=i,{car:a,line:c,barrier:l}=qx(t),h=0,A,f=.2;s.innerHTML=`<small>ROBOCUP\u3000/\u3000\u89C6\u89C9\u5FAA\u8FF9\u4EFF\u771F</small><h2>\u4FA6\u67E5\u673A\u5668\u4EBA</h2>
    <b>\u8BBE\u7F6E\u8DEF\u969C</b>${ui("block",["\u7545\u901A","\u5C01\u5DE6\u8DEF","\u5C01\u53F3\u8DEF"])}
    <p>\u6309\u8D5B\u9053\u62D3\u6251\u8BBF\u95EE 12 \u4E2A\u5DE1\u903B\u70B9\u3002\u6362\u8DEF\u969C\u540E\u91CD\u65B0\u89C4\u5212\uFF0C\u6A59\u7EBF\u6807\u51FA\u65B0\u7684\u884C\u9A76\u8DEF\u7EBF\u3002</p>
    <div class="row"><b>\u4FEF\u89C6\u4E2D\u5FC3\u7EBF</b><span>\u524D\u89C6\u70B9 \xB7 \u9EC4\u8272</span></div>
    <canvas class="path-feed" width="600" height="330" aria-label="\u524D\u89C6\u70B9\u548C\u9884\u6D4B\u8F6C\u5411"></canvas>
    ${ln("\u524D\u89C6\u8DDD\u79BB",12,46,1,20,"look")}
    <strong class="curve"></strong><p>\u5728\u76F4\u8DEF\u4E0A\u70B9\u300C\u6A2A\u5411\u504F\u79FB\u300D\uFF0C\u770B\u7EFF\u8272\u9884\u6D4B\u7EBF\u5982\u4F55\u56DE\u5230\u865A\u7EBF\u3002\u524D\u89C6\u8DDD\u79BB\u8D8A\u77ED\uFF0C\u540C\u6837\u504F\u5DEE\u4E0B\u7684\u8F6C\u5411\u8D8A\u6025\u3002</p>
    <p>\u56FE\u4E2D\u7528\u8D5B\u9053\u51E0\u4F55\u6A21\u62DF\u5206\u5272\u7ED3\u679C\u3002\u5B9E\u8F66\u7531 RK3588 \u4ECE\u524D\u89C6\u56FE\u63D0\u53D6\u9053\u8DEF\uFF0C\u518D\u6295\u5F71\u5230\u4FEF\u89C6\u5E73\u9762\u3002</p>`,n(".local-controls").innerHTML='<button class="offset">\u6A2A\u5411\u504F\u79FB</button>',n(".offset").onclick=()=>{A.done&&u();let[m,g]=yn[A.route[A.i]],[p,d]=yn[A.route[A.i+1]],v=Math.atan2(p-m,d-g);p===m?A.x=m+.092*Math.cos(v):A.z=g-.092*Math.sin(v),o()};function u(){if(A=Wu(Hh[h]),Yn(e,"block",h),l.visible=!!h,h){let[[m,g],[p,d]]=Hh[h].map(v=>yn[v]);l.position.set((m+p)/2,0,(g+d)/2)}c.geometry.dispose(),c.geometry=new $t().setFromPoints(A.route.map(m=>new P(yn[m][0],.022,yn[m][1]))),r(!1),o()}return e.querySelectorAll("[data-block]").forEach(m=>m.onclick=()=>{h=+m.dataset.block,u()}),n('[data-input="look"]').oninput=m=>{f=+m.target.value/100,o()},u(),{reset:u,startLabel:"\u51FA\u53D1",ended:()=>A.done,update(m){m&&(Xu(A,m,f),A.done&&r(!1)),a.position.set(A.x,.018,A.z),a.rotation.y=A.yaw,Jt(n(".scene-tag"),"\u5DE1\u903B\u70B9\u3000"+A.visits+" / 12"),Jt(n(".hud-note"),A.done?"\u5DE1\u903B\u7ED3\u675F \xB7 \u5DF2\u5F52\u4F4D":A.route[A.i]+" \u2192 "+A.route[A.i+1]+(A.turn?"\u3000\u8DEF\u53E3\u5BF9\u6B63":"\u3000\u89C6\u89C9\u5FAA\u8FF9"));let g=Vh(A,f);return Jt(n(".curve"),"\u8F6C\u5411\u66F2\u7387 \u03BA = "+g.k.toFixed(2)+" m\u207B\xB9"),Jt(n('[data-value="look"]'),Math.round(f*100)+" cm"),jx(n(".path-feed"),g),m>0},shot(m,g){return m===1?Uc(a,[0,.226,.175],[0,.035,.95],76):{distance:(m===2?7.56:8.2)*Math.max(1,.94/g),pitch:1.026,yaw:.41,focus:[0,0,.22]}}}}var un={frames:498,seconds:.0166667,joints:["Hips","Spine","Chest","UpperChest","LeftShoulder","LeftUpperArm","LeftHand","RightShoulder","RightUpperArm","RightHand","LeftUpperLeg","LeftLowerLeg","LeftFoot","RightUpperLeg","RightLowerLeg","RightFoot"],points:"IAC4AxkAGACABBwADAAfBQ4AAAC+BQAAXv9mBTYAX/9iBEAAof/cA2v/rgB3Bdj/sQCdBEv/8f9rBKP+of+MAy0Aav8WAnb/bv8iAKj/oQCUA///zgD0AeD/1gAAABIAIAC4AxkAGACABBwADAAfBQ4AAAC+BQAAXv9mBTYAX/9iBEAAof/cA2v/rgB3Bdj/sQCdBEv/8f9rBKP+of+MAy0Aav8WAnb/bv8iAKj/oQCUA///zgD0AeD/1gAAABIAIAC4AxkAGACABBwADAAfBQ4AAAC+BQAAXv9mBTYAX/9iBEAAof/cA2v/rgB3Bdj/sQCdBEv/8f9rBKP+of+MAy0Aav8WAnb/bv8iAKj/oQCUA///zgD0AeD/1gAAABIAHQC5AxcAFgCABBoACwAgBQ0AAAC/BQAAX/9oBTsAX/9kBEQAnP/zA2L/rAB2BdL/rwCdBEP//f9RBJb+nf+NAywAZP8OAor/af8aALz/nQCUA/z/yAD0Adb/zwAAAAgAHQC5AxcAFgCABBoACwAgBQ0AAAC/BQAAX/9oBTsAX/9kBEQAnP/zA2L/rAB2BdL/rwCdBEP//f9RBJb+nf+NAywAZP8OAor/af8aALz/nQCUA/z/yAD0Adb/zwAAAAgAGgC4AxcAFQCABBoACgAfBQ0AAAC+BQAAX/9oBT4AXv9lBEMAmf8LBFb/qwB1Bc//rwCbBEH/DAA2BJH+m/+OAy4AW/8FAqf/Yf8RANj/mgCTA/v/wwD0AcX/yAAAAPf/GgC4AxcAFQCABBoACgAfBQ0AAAC+BQAAX/9oBT4AXv9lBEMAmf8LBFb/qwB1Bc//rwCbBEH/DAA2BJH+m/+OAy4AW/8FAqf/Yf8RANj/mgCTA/v/wwD0AcX/yAAAAPf/GgC4AxcAFQCABBoACgAfBQ0AAAC+BQAAX/9oBT4AXv9lBEMAmf8LBFb/qwB1Bc//rwCbBEH/DAA2BJH+m/+OAy4AW/8FAqf/Yf8RANj/mgCTA/v/wwD0AcX/yAAAAPf/GgC1AxsAFQB9BBwACwAcBQ4AAAC7BQAAYP9mBUEAXf9iBD4AmP8lBEj/qgByBc3/sgCVBET/HQAZBJb+m/+MAzIAUf/9AcX/Wf8JAPb/mgCPA///wAD0AbD/xAAAAOL/GgC1AxsAFQB9BBwACwAcBQ4AAAC7BQAAYP9mBUEAXf9iBD4AmP8lBEj/qgByBc3/sgCVBET/HQAZBJb+m/+MAzIAUf/9AcX/Wf8JAPb/mgCPA///wAD0AbD/xAAAAOL/HACvAyEAFgB3BCIACwAWBREAAAC1BQAAYf9gBUMAXP9cBDYAm/89BDz/qwBrBc7/tgCKBE3/LQD8A6P+nP+GAzsAS//0AeD/Vf8AABIAmgCJAwIAwwD4AYv/yAAEAL3/HACvAyEAFgB3BCIACwAWBREAAAC1BQAAYf9gBUMAXP9cBDYAm/89BDz/qwBrBc7/tgCKBE3/LQD8A6P+nP+GAzsAS//0AeD/Vf8AABIAmgCJAwIAwwD4AYv/yAAEAL3/HgC0AyoAGAB7BCkADAAaBRUAAAC4BQAAYf9kBUQAW/9hBCwAoP9hBDL/qwBuBdH/vQCGBFv/PADsA7b+oP+JA0UAT//0Afn/Wf8AACoAnQCOAwkAxwAOAmX/zgAaAJb/HgC0AyoAGAB7BCkADAAaBRUAAAC4BQAAYf9kBUQAW/9hBCwAoP9hBDL/qwBuBdH/vQCGBFv/PADsA7b+oP+JA0UAT//0Afn/Wf8AACoAnQCOAwkAxwAOAmX/zgAaAJb/HgC0AyoAGAB7BCkADAAaBRUAAAC4BQAAYf9kBUQAW/9hBCwAoP9hBDL/qwBuBdH/vQCGBFv/PADsA7b+oP+JA0UAT//0Afn/Wf8AACoAnQCOAwkAxwAOAmX/zgAaAJb/HwC3Ay4AGAB/BC0ADAAdBRcAAAC7BQAAYf9nBUQAWv9mBBsApv+FBCX/rABwBdP/xwCDBG3/RwDjA8z+of+MA0kAU//0AQkAXf8AADoAngCTAwwAygAjAkf/0gAvAHj/HwC3Ay4AGAB/BC0ADAAdBRcAAAC7BQAAYf9nBUQAWv9mBBsApv+FBCX/rABwBdP/xwCDBG3/RwDjA8z+of+MA0kAU//0AQkAXf8AADoAngCTAwwAygAjAkf/0gAvAHj/IAC6AzEAGQCCBDAADAAfBRgAAAC9BQAAYP9pBUEAWf9rBAoArP+nBBv/rQBzBdf/0wCABIH/UwDeA+T+of+OA0oAVf/0ARgAYP8AAEkAnwCWAxAAywAyAjX/0gA+AGf/IAC6AzEAGQCCBDAADAAfBRgAAAC9BQAAYP9pBUEAWf9rBAoArP+nBBv/rQBzBdf/0wCABIH/UwDeA+T+of+OA0oAVf/0ARgAYP8AAEkAnwCWAxAAywAyAjX/0gA+AGf/IgC7AzgAGgCDBDUADQAgBRoAAAC9BQAAXv9pBT0AWf9vBPX/sf/CBA//rwB0Bd3/3gB/BJf/XADeA/r+o/+PA1AAV//0ASoAYv8AAFsAoQCXAxkAygA6AjL/0QBGAGP/IgC7AzgAGgCDBDUADQAgBRoAAAC9BQAAXv9pBT0AWf9vBPX/sf/CBA//rwB0Bd3/3gB/BJf/XADeA/r+o/+PA1AAV//0ASoAYv8AAFsAoQCXAxkAygA6AjL/0QBGAGP/IgC7AzgAGgCDBDUADQAgBRoAAAC9BQAAXv9pBT0AWf9vBPX/sf/CBA//rwB0Bd3/3gB/BJf/XADeA/r+o/+PA1AAV//0ASoAYv8AAFsAoQCXAxkAygA6AjL/0QBGAGP/JQC7Az0AHACDBDgADgAgBRwAAAC9BQAAXf9nBTcAWf9yBN//tP/WBAH/sQB2BeX/7AB+BLT/ZwDhAxX/pv+QA1MAWv/0ATcAZP8AAGgApQCXAyEAywA9Ajb/0gBJAGf/JQC7Az0AHACDBDgADgAgBRwAAAC9BQAAXf9nBTcAWf9yBN//tP/WBAH/sQB2BeX/7AB+BLT/ZwDhAxX/pv+QA1MAWv/0ATcAZP8AAGgApQCXAyEAywA9Ajb/0gBJAGf/KAC8A0MAHgCEBDwADwAgBR4AAAC9BQAAXP9lBTAAW/90BM3/uf/eBPP+swB4Be7/+gB/BNX/cwDpAzH/qP+RA1gAX//0AUAAaf8AAHEAqACYAykAzAA6AkP/0wBGAHX/KAC8A0MAHgCEBDwADwAgBR4AAAC9BQAAXP9lBTAAW/90BM3/uf/eBPP+swB4Be7/+gB/BNX/cwDpAzH/qP+RA1gAX//0AUAAaf8AAHEAqACYAykAzAA6AkP/0wBGAHX/KQC9A0kAHgCFBD8ADwAhBSAAAAC9BQAAW/9jBSkAX/90BMT/v//ZBOj+tAB6Bff/BQGDBPX/fQD2A0r/qv+RA1wAY//0AUUAbf8AAHYAqgCZAzEAywA2AlP/0wBCAIT/KQC9A0kAHgCFBD8ADwAhBSAAAAC9BQAAW/9jBSkAX/90BMT/v//ZBOj+tAB6Bff/BQGDBPX/fQD2A0r/qv+RA1wAY//0AUUAbf8AAHYAqgCZAzEAywA2AlP/0wBCAIT/KQC9A0kAHgCFBD8ADwAhBSAAAAC9BQAAW/9jBSkAX/90BMT/v//ZBOj+tAB6Bff/BQGDBPX/fQD2A0r/qv+RA1wAY//0AUUAbf8AAHYAqgCZAzEAywA2AlP/0wBCAIT/KAC9A00AHQCFBEEADgAhBSEAAAC9BQAAWv9iBSIAYv9xBMD/xf/HBOD+tQB7Bf//DwGIBBIAhAAJBF7/qP+SA14AY//0AUYAbf8AAHcAqQCZAzcAxwAvAmT/0QA7AJX/KAC9A00AHQCFBEEADgAhBSEAAAC9BQAAWv9iBSIAYv9xBMD/xf/HBOD+tQB7Bf//DwGIBBIAhAAJBF7/qP+SA14AY//0AUYAbf8AAHcAqQCZAzcAxwAvAmT/0QA7AJX/JQC8A08AGwCEBEMADQAgBSEAAAC8BQAAWf9hBRwAY/9uBMH/yv+tBNv+tQB6BQYAFgGMBCoAiAAaBHD/pf+SA2AAYf/0AUQAav8AAHUApwCXAzwAwQAkAnr/ygAwAKv/JQC8A08AGwCEBEMADQAgBSEAAAC8BQAAWf9hBRwAY/9uBMH/yv+tBNv+tQB6BQYAFgGMBCoAiAAaBHD/pf+SA2AAYf/0AUQAav8AAHUApwCXAzwAwQAkAnr/ygAwAKv/IwC7A1AAGQCDBEMADQAfBSEAAAC7BQAAWP9gBRYAYv9pBMX/zP+KBNr+tQB6BQsAGwGQBD0AiAAsBH7/ov+RA14AX//0AT0Aaf8AAG4ApQCWA0AAvgAaAo//xQAmAMD/IwC7A1AAGQCDBEMADQAfBSEAAAC7BQAAWP9gBRYAYv9pBMX/zP+KBNr+tQB6BQsAGwGQBD0AiAAsBH7/ov+RA14AX//0AT0Aaf8AAG4ApQCWA0AAvgAaAo//xQAmAMD/IwC7A1AAGQCDBEMADQAfBSEAAAC7BQAAWP9gBRYAYv9pBMX/zP+KBNr+tQB6BQsAGwGQBD0AiAAsBH7/ov+RA14AX//0AT0Aaf8AAG4ApQCWA0AAvgAaAo//xQAmAMD/IgC6A1EAGQCCBEMADAAeBSEAAAC6BQAAWP9eBRIAX/9kBMn/y/9iBN3+tQB5BQ8AHQGSBEgAhAA/BIb/of+RA1sAYP/0AS8Aaf8AAGAApACUA0UAvAAQAqf/wQAcANj/IgC6A1EAGQCCBEMADAAeBSEAAAC6BQAAWP9eBRIAX/9kBMn/y/9iBN3+tQB5BQ8AHQGSBEgAhAA/BIb/of+RA1sAYP/0AS8Aaf8AAGAApACUA0UAvAAQAqf/wQAcANj/IgC4A08AGQB/BEEADAAcBSEAAAC4BQAAWP9cBQ8AXf9gBM//yf88BOX+tQB4BRIAHAGQBEsAewBSBIr/oP+PA1UAY//0ARYAa/8AAEgApACRA0cAugAGArv/vAASAO3/IgC4A08AGQB/BEEADAAcBSEAAAC4BQAAWP9cBQ8AXf9gBM//yf88BOX+tQB4BRIAHAGQBEsAewBSBIr/oP+PA1UAY//0ARYAa/8AAEgApACRA0cAugAGArv/vAASAO3/IgC0A0oAGQB7BD4ADQAYBR8AAAC0BQAAWP9XBQ0AW/9ZBNn/xv8SBPf+tQB0BRIAFgGIBEIAaQBhBIP/of+KA00AaP/0AfT/bv8AACYApQCNA0QAuAD7Acv/uQAHAP3/IgC0A0oAGQB7BD4ADQAYBR8AAAC0BQAAWP9XBQ0AW/9ZBNn/xv8SBPf+tQB0BRIAFgGIBEIAaQBhBIP/of+KA00AaP/0AfT/bv8AACYApQCNA0QAuAD7Acv/uQAHAP3/IgC0A0oAGQB7BD4ADQAYBR8AAAC0BQAAWP9XBQ0AW/9ZBNn/xv8SBPf+tQB0BRIAFgGIBEIAaQBhBIP/of+KA00AaP/0AfT/bv8AACYApQCNA0QAuAD7Acv/uQAHAP3/JACxA0QAGwB5BDoADQAWBR0AAACyBQAAWP9VBQ0AWv9UBOP/wv/wAwv/tQBzBRAAEQGDBDcAWgBxBH//o/+IA0YAbf/3Adb/cf8DAAgApwCLAz4AuAD0Adf/ugAAAAkAJACxA0QAGwB5BDoADQAWBR0AAACyBQAAWP9VBQ0AWv9UBOP/wv/wAwv/tQBzBRAAEQGDBDcAWgBxBH//o/+IA0YAbf/3Adb/cf8DAAgApwCLAz4AuAD0Adf/ugAAAAkAJwC1Az0AHQB9BDYADgAaBRsAAAC3BQAAWf9ZBRAAWf9XBPH/vf/ZAyX/tQB4BQsACQGDBCcASQCFBHj/pv+LA0AAb/8DArT/c/8PAOb/qQCPAzYAugD0AeD/vQAAABIAJwC1Az0AHQB9BDYADgAaBRsAAAC3BQAAWf9ZBRAAWf9XBPH/vf/ZAyX/tQB4BQsACQGDBCcASQCFBHj/pv+LA0AAb/8DArT/c/8PAOb/qQCPAzYAugD0AeD/vQAAABIAJwC1Az0AHQB9BDYADgAaBRsAAAC3BQAAWf9ZBRAAWf9XBPH/vf/ZAyX/tQB4BQsACQGDBCcASQCFBHj/pv+LA0AAb/8DArT/c/8PAOb/qQCPAzYAugD0AeD/vQAAABIAKAC5AzkAHgCABDQADwAdBRoAAAC7BQAAWf9dBRMAV/9ZBP//t//KAzz/tgB7BQcA/gCCBBAAMwCWBG7/p/+PAz4AbP8RApr/b/8dAMz/qgCSAy8AvAD0Ae3/wAAAAB4AKAC5AzkAHgCABDQADwAdBRoAAAC7BQAAWf9dBRMAV/9ZBP//t//KAzz/tgB7BQcA/gCCBBAAMwCWBG7/p/+PAz4AbP8RApr/b/8dAMz/qgCSAy8AvAD0Ae3/wAAAAB4AKAC7AzUAHgCDBDEADwAgBRgAAAC+BQAAWf9gBRgAVf9cBA4Asf/CA1L/tQB+BQEA8gCBBPj/IgChBF//p/+RAz0AY/8fAoP/aP8rALX/qgCVAycAvwD0Afb/xQAAACgAKAC7AzUAHgCDBDEADwAgBRgAAAC+BQAAWf9gBRgAVf9cBA4Asf/CA1L/tQB+BQEA8gCBBPj/IgChBF//p/+RAz0AY/8fAoP/aP8rALX/qgCVAycAvwD0Afb/xQAAACgAJgC8Ay8AHQCEBC0ADwAiBRcAAADABQAAWv9jBR0AVP9fBB0ArP/AA2L/tQB+Bfn/5wCABN//EgCoBFD/pf+TAzsAW/8rAnH/YP83AKL/pwCWAx0AwQD0Afz/yAAAAC0AJgC8Ay8AHQCEBC0ADwAiBRcAAADABQAAWv9jBR0AVP9fBB0ArP/AA2L/tQB+Bfn/5wCABN//EgCoBFD/pf+TAzsAW/8rAnH/YP83AKL/pwCWAx0AwQD0Afz/yAAAAC0AJgC8Ay8AHQCEBC0ADwAiBRcAAADABQAAWv9jBR0AVP9fBB0ArP/AA2L/tQB+Bfn/5wCABN//EgCoBFD/pf+TAzsAW/8rAnH/YP83AKL/pwCWAx0AwQD0Afz/yAAAAC0AIwC9AykAGwCFBCkADQAjBRQAAADBBQAAWv9mBSMAVP9iBCoApf/GA2v/tAB9BfH/2wCABMP/AwCpBDj/ov+TAzgAVf8yAmP/W/8+AJX/owCWAxMAwAD0Afv/yQAAACwAIwC9AykAGwCFBCkADQAjBRQAAADBBQAAWv9mBSMAVP9iBCoApf/GA2v/tAB9BfH/2wCABMP/AwCpBDj/ov+TAzgAVf8yAmP/W/8+AJX/owCWAxMAwAD0Afv/yQAAACwAHwC9AyMAGACEBCUADAAjBRIAAADBBQAAWv9pBSkAU/9lBDcAn//NA3P/sgB8Ben/0QCBBKv/+f+jBB7/n/+TAzUAVP8yAl7/Wv8+AI//nwCWAwoAvgD0Afb/xwAAACgAHwC9AyMAGACEBCUADAAjBRIAAADBBQAAWv9pBSkAU/9lBDcAn//NA3P/sgB8Ben/0QCBBKv/+f+jBB7/n/+TAzUAVP8yAl7/Wv8+AI//nwCWAwoAvgD0Afb/xwAAACgAGQC9AxwAFACEBCAACgAjBRAAAADCBQAAW/9sBTEAVP9pBEUAmv/aA3j/rwB6Bd//xgCCBJL/8P+XBAH/mf+TAzEAUv8yAln/WP8+AIr/mQCWAwAAuAD0Aev/wgAAABwAGQC9AxwAFACEBCAACgAjBRAAAADCBQAAW/9sBTEAVP9pBEUAmv/aA3j/rwB6Bd//xgCCBJL/8P+XBAH/mf+TAzEAUv8yAln/WP8+AIr/mQCWAwAAuAD0Aev/wgAAABwAGQC9AxwAFACEBCAACgAjBRAAAADCBQAAW/9sBTEAVP9pBEUAmv/aA3j/rwB6Bd//xgCCBJL/8P+XBAH/mf+TAzEAUv8yAln/WP8+AIr/mQCWAwAAuAD0Aev/wgAAABwAFgC8AxkAEgCEBB0ACQAjBQ4AAADCBQAAXP9uBTcAVf9rBFAAlf/pA3j/rQB4Bdf/vgCEBH7/6/+IBOb+lv+SAy8AWP8lAmr/Xv8xAJz/lQCWA/v/sgD0AeD/vAAAABEAFgC8AxkAEgCEBB0ACQAjBQ4AAADCBQAAXP9uBTcAVf9rBFAAlf/pA3j/rQB4Bdf/vgCEBH7/6/+IBOb+lv+SAy8AWP8lAmr/Xv8xAJz/lQCWA/v/sgD0AeD/vAAAABEAEgC7AxYADwCDBBsABwAiBQ0AAADBBQAAXf9uBTwAVP9sBFcAkP/8A3T/qgB1BdH/twCGBGr/6v91BMz+kv+RAy0AWv8dAnP/X/8pAKX/kACVA/f/qQD0Acj/swAAAPn/EgC7AxYADwCDBBsABwAiBQ0AAADBBQAAXf9uBTwAVP9sBFcAkP/8A3T/qgB1BdH/twCGBGr/6v91BMz+kv+RAy0AWv8dAnP/X/8pAKX/kACVA/f/qQD0Acj/swAAAPn/DQC3AxQADAB/BBoABgAeBQ0AAAC+BQAAXv9sBUEAUv9qBFgAi/8RBGv/qABwBcz/swCEBF3/7f9eBLr+jv+OAy4AUP8QAor/V/8cALz/iwCQA/H/oQD0AaX/qwAAANb/DQC3AxQADAB/BBoABgAeBQ0AAAC+BQAAXv9sBUEAUv9qBFgAi/8RBGv/qABwBcz/swCEBF3/7f9eBLr+jv+OAy4AUP8QAor/V/8cALz/iwCQA/H/oQD0AaX/qwAAANb/DQC3AxQADAB/BBoABgAeBQ0AAAC+BQAAXv9sBUEAUv9qBFgAi/8RBGv/qABwBcz/swCEBF3/7f9eBLr+jv+OAy4AUP8QAor/V/8cALz/iwCQA/H/oQD0AaX/qwAAANb/CwCtAxYACwB1BBwABgAUBQ4AAACzBQAAYP9kBUgAT/9hBFcAi/8oBGH/pQBkBcb/sQB5BFb/9P88BK/+jf+EAzUARv/+Aar/T/8KANv/hwCGA+7/mgD0AXb/pgAAAKf/CwCtAxYACwB1BBwABgAUBQ4AAACzBQAAYP9kBUgAT/9hBFcAi/8oBGH/pQBkBcb/sQB5BFb/9P88BK/+jf+EAzUARv/+Aar/T/8KANv/hwCGA+7/mgD0AXb/pgAAAKf/CgCoAxgACwBwBB8ABgAPBQ8AAACvBQAAYv9gBU0AS/9dBFEAi/89BFf/owBeBcL/sgByBFX/+/8kBK3+jv9/AzsAQf/0AcL/S/8AAPP/hQCDA+r/kwABAkP/owANAHP/CgCoAxgACwBwBB8ABgAPBQ8AAACvBQAAYv9gBU0AS/9dBFEAi/89BFf/owBeBcL/sgByBFX/+/8kBK3+jv9/AzsAQf/0AcL/S/8AAPP/hQCDA+r/kwABAkP/owANAHP/CwCtAxsADAB1BCIABgAUBREAAACyBQAAZP9lBVIASf9jBEgAj/9eBE7/ogBhBb//uQBxBF3/BwAXBLX+j/+CA0EAP//0Adf/Sv8AAAcAhACIA+r/jwAXAiD/oAAjAFD/CwCtAxsADAB1BCIABgAUBREAAACyBQAAZP9lBVIASf9jBEgAj/9eBE7/ogBhBb//uQBxBF3/BwAXBLX+j/+CA0EAP//0Adf/Sv8AAAcAhACIA+r/jwAXAiD/oAAjAFD/CwCtAxsADAB1BCIABgAUBREAAACyBQAAZP9lBVIASf9jBEgAj/9eBE7/ogBhBb//uQBxBF3/BwAXBLX+j/+CA0EAP//0Adf/Sv8AAAcAhACIA+r/jwAXAiD/oAAjAFD/DACvAx8ADQB3BCYABwAWBRMAAAC1BQAAZv9oBVYASP9nBD0Alv97BEb/oQBjBb3/wABwBGb/EgAMBMH+kP+FA0UAPv/0Aen/S/8AABkAhQCKA+7/jgAqAgr/nQA2ADr/DACvAx8ADQB3BCYABwAWBRMAAAC1BQAAZv9oBVYASP9nBD0Alv97BEb/oQBjBb3/wABwBGb/EgAMBMH+kP+FA0UAPv/0Aen/S/8AABkAhQCKA+7/jgAqAgr/nQA2ADr/DQCxAyQADwB5BCoABwAYBRUAAAC2BQAAZ/9qBVkASP9rBC4Anv+ZBDz/oABkBbz/yABuBHH/HQACBM7+kf+IA0oAPv/0Afv/S/8AACsAhwCMA/T/jgA2Av/+mwBCADD/DQCxAyQADwB5BCoABwAYBRUAAAC2BQAAZ/9qBVkASP9rBC4Anv+ZBDz/oABkBbz/yABuBHH/HQACBM7+kf+IA0oAPv/0Afv/S/8AACsAhwCMA/T/jgA2Av/+mwBCADD/DQCxAyQADwB5BCoABwAYBRUAAAC2BQAAZ/9qBVkASP9rBC4Anv+ZBDz/oABkBbz/yABuBHH/HQACBM7+kf+IA0oAPv/0Afv/S/8AACsAhwCMA/T/jgA2Av/+mwBCADD/DwCzAyYAEAB7BCoACAAZBRUAAAC4BQAAZ/9rBVgASv9wBBsAp/+xBDH/oQBmBb7/0wBuBIL/KQD9A+D+kv+KA0sAPP/0AQ0ASv8AAD0AiACNA/b/kAA/Avj+mwBLACj/DwCzAyYAEAB7BCoACAAZBRUAAAC4BQAAZ/9rBVgASv9wBBsAp/+xBDH/oQBmBb7/0wBuBIL/KQD9A+D+kv+KA0sAPP/0AQ0ASv8AAD0AiACNA/b/kAA/Avj+mwBLACj/DwC0AyUAEAB8BCoACAAbBRUAAAC5BQAAZf9rBVQATP90BAcAsP/EBCX/owBoBcH/4QBvBJj/NwD/A/f+k/+MA0kAO//0ARkASv8AAEgAiQCNA/f/lABDAvT+nQBPACX/DwC0AyUAEAB8BCoACAAbBRUAAAC5BQAAZf9rBVQATP90BAcAsP/EBCX/owBoBcH/4QBvBJj/NwD/A/f+k/+MA0kAO//0ARkASv8AAEgAiQCNA/f/lABDAvT+nQBPACX/EQC2AyYAEQB+BCoACAAcBRUAAAC7BQAAY/9sBU4AT/95BPT/uf/SBBj/pQBrBcf/8ABzBLD/QwAGBA//k/+NA0cAPv/0AR4ATf8AAE4AiwCPA/r/mABDAvr+oQBPACv/EQC2AyYAEQB+BCoACAAcBRUAAAC7BQAAY/9sBU4AT/95BPT/uf/SBBj/pQBrBcf/8ABzBLD/QwAGBA//k/+NA0cAPv/0AR4ATf8AAE4AiwCPA/r/mABDAvr+oQBPACv/EQC2AyYAEQB+BCoACAAcBRUAAAC7BQAAY/9sBU4AT/95BPT/uf/SBBj/pQBrBcf/8ABzBLD/QwAGBA//k/+NA0cAPv/0AR4ATf8AAE4AiwCPA/r/mABDAvr+oQBPACv/EwC0AykAEgB8BC0ACQAaBRcAAAC4BQAAYP9pBUYAU/94BOT/wv/TBAv/qQBqBdH//wB1BMr/TgAQBCj/lf+KA0YASP/0Af3/Vv8AAC0AkACPAwEAnwA+Agb/qABKADj/EwC0AykAEgB8BC0ACQAaBRcAAAC4BQAAYP9pBUYAU/94BOT/wv/TBAv/qQBqBdH//wB1BMr/TgAQBCj/lf+KA0YASP/0Af3/Vv8AAC0AkACPAwEAnwA+Agb/qABKADj/FgCyAy4AEgB6BDEACQAYBRkAAAC2BQAAXf9lBT4AWP91BNr/zP/KBAL/rABpBdv/CwF3BOH/VgAbBD//mP+HA0kAU//0Aen/YP8AABkAlACOAwoApQAzAh7/rwA/AE//FgCyAy4AEgB6BDEACQAYBRkAAAC2BQAAXf9lBT4AWP91BNr/zP/KBAL/rABpBdv/CwF3BOH/VgAbBD//mP+HA0kAU//0Aen/YP8AABkAlACOAwoApQAzAh7/rwA/AE//FgC2AzYAEgB+BDUACQAcBRoAAAC5BQAAWv9oBTYAXP92BNX/0v+8BPn+rwBuBeX/FQF/BPX/WgAwBFP/mP+MA1AAUf/0AQoAXv8AADsAlQCRAxUApgAsAjj/sAA4AGn/FgC2AzYAEgB+BDUACQAcBRoAAAC5BQAAWv9oBTYAXP92BNX/0v+8BPn+rwBuBeX/FQF/BPX/WgAwBFP/mP+MA1AAUf/0AQoAXv8AADsAlQCRAxUApgAsAjj/sAA4AGn/FgC2AzYAEgB+BDUACQAcBRoAAAC5BQAAWv9oBTYAXP92BNX/0v+8BPn+rwBuBeX/FQF/BPX/WgAwBFP/mP+MA1AAUf/0AQoAXv8AADsAlQCRAxUApgAsAjj/sAA4AGn/FwCrAzYAEgBzBDcACQAQBRsAAACuBQAAWP9bBS4AXv9nBNP/1f+YBPH+sABjBe3/GgF3BAcAXAA0BGL/mP9/A0kAZP/0AcT/bf8AAPX/lwCHAxgApwAaAkn/sQAmAHr/FwCrAzYAEgBzBDcACQAQBRsAAACuBQAAWP9bBS4AXv9nBNP/1f+YBPH+sABjBe3/GgF3BAcAXAA0BGL/mP9/A0kAZP/0AcT/bf8AAPX/lwCHAxgApwAaAkn/sQAmAHr/GACvAzsAEgB3BDgACQAUBRwAAACxBQAAV/9dBSUAXf9nBNH/0/+ABOv+sgBpBff/GwF9BBcAWgBIBHH/l/+FA0wAZv/0Adf/b/8AAAkAmACKAyMAowAPAm//qwAbAKD/GACvAzsAEgB3BDgACQAUBRwAAACxBQAAV/9dBSUAXf9nBNH/0/+ABOv+sgBpBff/GwF9BBcAWgBIBHH/l/+FA0wAZv/0Adf/b/8AAAkAmACKAyMAowAPAm//qwAbAKD/GQCwAz8AEwB3BDoACQAUBR0AAACyBQAAVv9cBR4AXP9kBND/z/9hBOf+swBqBf//FwF9BCEAUgBiBHr/mP+GA0wAbf/0Adn/dP8AAAoAmgCKAywAoAAFAo7/pwARAMD/GQCwAz8AEwB3BDoACQAUBR0AAACyBQAAVv9cBR4AXP9kBND/z/9hBOf+swBqBf//FwF9BCEAUgBiBHr/mP+GA0wAbf/0Adn/dP8AAAoAmgCKAywAoAAFAo7/pwARAMD/GQCwAz8AEwB3BDoACQAUBR0AAACyBQAAVv9cBR4AXP9kBND/z/9hBOf+swBqBf//FwF9BCEAUgBiBHr/mP+GA0wAbf/0Adn/dP8AAAoAmgCKAywAoAAFAo7/pwARAMD/HACtA0AAFAB1BDoACgASBR0AAACvBQAAV/9XBRkAW/9dBNL/yv8/BOn+tABqBQQADwF5BCMARgB4BH//m/+DA0kAef/0Acr/fv8AAPz/ngCHAzIAoQD8Aab/pwAIANf/HACtA0AAFAB1BDoACgASBR0AAACvBQAAV/9XBRkAW/9dBNL/yv8/BOn+tABqBQQADwF5BCMARgB4BH//m/+DA0kAef/0Acr/fv8AAPz/ngCHAzIAoQD8Aab/pwAIANf/HgCtA0AAFgB0BDoACwARBR0AAACuBQAAV/9VBRYAWf9ZBNj/w/8gBPH+tABrBQcABAF0BB4ANgCMBIH/nP+DA0UAe//+Aar/fv8KANz/oACHAzUAowD0Ab3/qAAAAO//HgCtA0AAFgB0BDoACwARBR0AAACuBQAAV/9VBRYAWf9ZBNj/w/8gBPH+tABrBQcABAF0BB4ANgCMBIH/nP+DA0UAe//+Aar/fv8KANz/oACHAzUAowD0Ab3/qAAAAO//HgCtA0AAFgB0BDoACwARBR0AAACuBQAAV/9VBRYAWf9ZBNj/w/8gBPH+tABrBQcABAF0BB4ANgCMBIH/nP+DA0UAe//+Aar/fv8KANz/oACHAzUAowD0Ab3/qAAAAO//HwCyAz0AGAB6BDkADAAXBR0AAAC0BQAAV/9aBRUAV/9bBOH/u/8KBP/+tABxBQcA9wB2BBEAJgCmBH7/nv+KA0IAcf8VAob/df8hALj/oQCMAzIAowD0Acz/pwAAAP7/HwCyAz0AGAB6BDkADAAXBR0AAAC0BQAAV/9aBRUAV/9bBOH/u/8KBP/+tABxBQcA9wB2BBEAJgCmBH7/nv+KA0IAcf8VAob/df8hALj/oQCMAzIAowD0Acz/pwAAAP7/IAC2AzkAGQB+BDcADAAbBRwAAAC4BQAAWP9eBRcAVf9dBOz/tP/4AxH/tQB2BQUA6gB4BP3/FgC2BHX/nv+OAz8AZP8qAmn/af82AJr/oQCPAysAogD0AdL/pgAAAAQAIAC2AzkAGQB+BDcADAAbBRwAAAC4BQAAWP9eBRcAVf9dBOz/tP/4AxH/tQB2BQUA6gB4BP3/FgC2BHX/nv+OAz8AZP8qAmn/af82AJr/oQCPAysAogD0AdL/pgAAAAQAIAC6AzQAGQCCBDQADQAfBRoAAAC8BQAAWP9iBRsAVP9gBPz/rv/rAyb/tAB5Bf//3gB6BOX/CADABGX/nv+SAzwAVv86Alb/Xv9GAIf/oACSAyIAogD0Adn/pgAAAAsAIAC6AzQAGQCCBDQADQAfBRoAAAC8BQAAWP9iBRsAVP9gBPz/rv/rAyb/tAB5Bf//3gB6BOX/CADABGX/nv+SAzwAVv86Alb/Xv9GAIf/oACSAyIAogD0Adn/pgAAAAsAIAC6AzQAGQCCBDQADQAfBRoAAAC8BQAAWP9iBRsAVP9gBPz/rv/rAyb/tAB5Bf//3gB6BOX/CADABGX/nv+SAzwAVv86Alb/Xv9GAIf/oACSAyIAogD0Adn/pgAAAAsAHgC8Ay8AGQCEBDAADAAiBRgAAAC/BQAAWf9mBR8AVP9iBBAAqP/iAz7/tAB7Bfn/1QB9BM///f/DBFD/nf+VAzoAT/9GAkn/WP9SAHr/nwCUAxoAowD0AeH/pwAAABMAHgC8Ay8AGQCEBDAADAAiBRgAAAC/BQAAWf9mBR8AVP9iBBAAqP/iAz7/tAB7Bfn/1QB9BM///f/DBFD/nf+VAzoAT/9GAkn/WP9SAHr/nwCUAxoAowD0AeH/pwAAABMAHAC9AykAFwCFBCwADAAjBRYAAADBBQAAWf9pBSYAVP9lBCIApf/hA1H/swB7BfD/zAB/BLT/9P+/BDP/m/+VAzcAUv9LAj7/W/9XAG//nQCVAxIAowD0AeT/qAAAABYAHAC9AykAFwCFBCwADAAjBRYAAADBBQAAWf9pBSYAVP9lBCIApf/hA1H/swB7BfD/zAB/BLT/9P+/BDP/m/+VAzcAUv9LAj7/W/9XAG//nQCVAxIAowD0AeT/qAAAABYAGwC9AyUAFgCFBCkACwAjBRQAAADBBQAAWv9rBS0AVf9nBDQAov/lA2H/sQB5Bef/xQCCBJv/7v+1BBL/mv+UAzQAXv9KAjb/ZP9WAGj/mwCWAwwApAD0Aeb/qgAAABcAGwC9AyUAFgCFBCkACwAjBRQAAADBBQAAWv9rBS0AVf9nBDQAov/lA2H/sQB5Bef/xQCCBJv/7v+1BBL/mv+UAzQAXv9KAjb/ZP9WAGj/mwCWAwwApAD0Aeb/qgAAABcAGwC9AyUAFgCFBCkACwAjBRQAAADBBQAAWv9rBS0AVf9nBDQAov/lA2H/sQB5Bef/xQCCBJv/7v+1BBL/mv+UAzQAXv9KAjb/ZP9WAGj/mwCWAwwApAD0Aeb/qgAAABcAGAC8Ax4AEwCEBCQACgAiBRIAAADBBQAAXP9tBTUAVP9pBEUAoP/uA23/rgB3Bd3/vwCEBIP/6/+nBPH+l/+SAy8Aa/9EAjT/cP9QAGb/mACWAwQApQD0AeL/qwAAABQAGAC8Ax4AEwCEBCQACgAiBRIAAADBBQAAXP9tBTUAVP9pBEUAoP/uA23/rgB3Bd3/vwCEBIP/6/+nBPH+l/+SAy8Aa/9EAjT/cP9QAGb/mACWAwQApQD0AeL/qwAAABQAFQC7AxoAEQCDBCAACAAiBRAAAADABQAAXf9tBTwAU/9rBFIAnf/7A3P/qwB1BdX/uwCFBHD/7P+UBNT+lf+QAywAef83Aj7/fP9DAHD/lQCWA///pwD0Ad7/rgAAABAAFQC7AxoAEQCDBCAACAAiBRAAAADABQAAXf9tBTwAU/9rBFIAnf/7A3P/qwB1BdX/uwCFBHD/7P+UBNT+lf+QAywAef83Aj7/fP9DAHD/lQCWA///pwD0Ad7/rgAAABAAFQC7AxoAEQCDBCAACAAiBRAAAADABQAAXf9tBTwAU/9rBFIAnf/7A3P/qwB1BdX/uwCFBHD/7P+UBNT+lf+QAywAef83Aj7/fP9DAHD/lQCWA///pwD0Ad7/rgAAABAAEgC6AxoADwCCBB8ABwAhBQ8AAADBBQAAXv9vBUAAUf9tBFoAmv8NBHT/qQBzBc//ugCHBGP/8P+ABL/+k/+QAy8AcP8oAlr/df80AIz/kQCWA/z/pQD0AdX/rQAAAAcAEgC6AxoADwCCBB8ABwAhBQ8AAADBBQAAXv9vBUAAUf9tBFoAmv8NBHT/qQBzBc//ugCHBGP/8P+ABL/+k/+QAy8AcP8oAlr/df80AIz/kQCWA/z/pQD0AdX/rQAAAAcADwC6AxwADQCCBB8ABgAhBRAAAADABQAAX/9wBUQATv9uBF0AmP8iBHD/qABxBcz/uwCIBFz/+P9tBLL+kP+QAzUAYf8aAn3/af8mAK7/jgCUA/z/owD0Acr/qgAAAPv/DwC6AxwADQCCBB8ABgAhBRAAAADABQAAX/9wBUQATv9uBF0AmP8iBHD/qABxBcz/uwCIBFz/+P9tBLL+kP+QAzUAYf8aAn3/af8mAK7/jgCUA/z/owD0Acr/qgAAAPv/DAC4AyAACwCABCEABgAfBREAAAC+BQAAX/9vBUYAS/9tBFsAmP82BGn/pwBuBcr/wACEBF3/AwBYBK/+jv+PAz0AUf8LAqr/XP8XANr/igCRA/3/oAD0Abb/qAAAAOf/DAC4AyAACwCABCEABgAfBREAAAC+BQAAX/9vBUYAS/9tBFsAmP82BGn/pwBuBcr/wACEBF3/AwBYBK/+jv+PAz0AUf8LAqr/XP8XANr/igCRA/3/oAD0Abb/qAAAAOf/DAC4AyAACwCABCEABgAfBREAAAC+BQAAX/9vBUYAS/9tBFsAmP82BGn/pwBuBcr/wACEBF3/AwBYBK/+jv+PAz0AUf8LAqr/XP8XANr/igCRA/3/oAD0Abb/qAAAAOf/CwCvAyQACgB3BCQABQAWBRIAAAC1BQAAYP9nBUgAR/9lBFUAmP9CBGD/pgBkBcr/xgB3BGP/DgA/BLX+jf+GA0MAS//5Ac3/WP8FAP3/hwCJA/3/oAD0AY//qAAAAMD/CwCvAyQACgB3BCQABQAWBRIAAAC1BQAAYP9nBUgAR/9lBFUAmP9CBGD/pgBkBcr/xgB3BGP/DgA/BLX+jf+GA0MAS//5Ac3/WP8FAP3/hwCJA/3/oAD0AY//qAAAAMD/CwCvAykACwB3BCkABQAWBRUAAAC0BQAAYP9oBUsARP9mBE4Amv9WBFn/pQBiBcn/zQByBG//FgA1BMD+jv+GA0sASv/0AeT/WP8AABQAhwCJAwAAoAAAAm3/qQAMAJ7/CwCvAykACwB3BCkABQAWBRUAAAC0BQAAYP9oBUsARP9mBE4Amv9WBFn/pQBiBcn/zQByBG//FgA1BMD+jv+GA0sASv/0AeT/WP8AABQAhwCJAwAAoAAAAm3/qQAMAJ7/CwCvAykACwB3BCkABQAWBRUAAAC0BQAAYP9oBUsARP9mBE4Amv9WBFn/pQBiBcn/zQByBG//FgA1BMD+jv+GA0sASv/0AeT/WP8AABQAhwCJAwAAoAAAAm3/qQAMAJ7/CwC2Ay4ACwB+BC0ABQAdBRcAAAC7BQAAYf9wBU0AQf9uBEcAnP9sBFT/pQBoBcr/1AB0BHz/HgA1BM7+j/+MA1IAT//0AQcAXv8AADYAhwCRAwMAoAAZAkv/qwAlAHv/CwC2Ay4ACwB+BC0ABQAdBRcAAAC7BQAAYf9wBU0AQf9uBEcAnP9sBFT/pQBoBcr/1AB0BHz/HgA1BM7+j/+MA1IAT//0AQcAXv8AADYAhwCRAwMAoAAZAkv/qwAlAHv/CwC6AzIACwCCBDAABgAgBRgAAAC+BQAAYP9zBU0APf9yBD8Anf95BE3/pQBrBcv/3AB0BIz/JAA2BN/+kP+QA1gATP/0ASgAXf8AAFgAhgCUAwYAnwApAjT/qgA1AGX/CwC6AzIACwCCBDAABgAgBRgAAAC+BQAAYP9zBU0APf9yBD8Anf95BE3/pQBrBcv/3AB0BIz/JAA2BN/+kP+QA1gATP/0ASgAXf8AAFgAhgCUAwYAnwApAjT/qgA1AGX/DQC8AzQADACEBDIABgAiBRkAAADABQAAYP91BUwAOf91BDcAm/+ABEf/pgBtBc3/4wB1BJ//KAA6BPT+kf+SA1oAUP/0ATsAYP8AAGoAiACXAwgAngA4AiL/qgBEAFL/DQC8AzQADACEBDIABgAiBRkAAADABQAAYP91BUwAOf91BDcAm/+ABEf/pgBtBc3/4wB1BJ//KAA6BPT+kf+SA1oAUP/0ATsAYP8AAGoAiACXAwgAngA4AiL/qgBEAFL/DQC+AzQADACGBDIABgAjBRkAAADBBQAAX/92BUkANf92BDIAmf+BBEL/pwBvBdD/5wB1BLL/KQBABAn/kf+TA1kAU//0AUYAZP8AAHUAiACZAwgAnABCAhf/qABOAEf/DQC+AzQADACGBDIABgAjBRkAAADBBQAAX/92BUkANf92BDIAmf+BBEL/pwBvBdD/5wB1BLL/KQBABAn/kf+TA1kAU//0AUYAZP8AAHUAiACZAwgAnABCAhf/qABOAEf/DQC+AzQADACGBDIABgAjBRkAAADBBQAAX/92BUkANf92BDIAmf+BBEL/pwBvBdD/5wB1BLL/KQBABAn/kf+TA1kAU//0AUYAZP8AAHUAiACZAwgAnABCAhf/qABOAEf/CgC/AzIACgCHBDEABQAlBRgAAADDBQAAXf94BUUAMv94BDEAl/9/BEH/qABwBdT/6gB1BMT/JgBJBB//jv+UA1YAVv/0AUkAZ/8AAHgAhgCaAwcAmQBGAhH/pgBSAEL/CgC/AzIACgCHBDEABQAlBRgAAADDBQAAXf94BUUAMv94BDEAl/9/BEH/qABwBdT/6gB1BMT/JgBJBB//jv+UA1YAVv/0AUkAZ/8AAHgAhgCaAwcAmQBGAhH/pgBSAEL/BwC/AzEABgCHBC8AAwAmBRcAAADEBQAAW/95BUAAMf95BDMAl/98BET/qQBwBdf/6wB1BNL/IQBSBDL/i/+UA1UAVf/0AUsAZv8AAHoAggCbAwYAlgBCAhj/pABOAEf/BwC/AzEABgCHBC8AAwAmBRcAAADEBQAAW/95BUAAMf95BDMAl/98BET/qQBwBdf/6wB1BNL/IQBSBDL/i/+UA1UAVf/0AUsAZv8AAHoAggCbAwYAlgBCAhj/pABOAEf/BwC/AzEABgCHBC8AAwAmBRcAAADEBQAAW/95BUAAMf95BDMAl/98BET/qQBwBdf/6wB1BNL/IQBSBDL/i/+UA1UAVf/0AUsAZv8AAHoAggCbAwYAlgBCAhj/pABOAEf/BADAAzEABACIBC4AAgAmBRcAAADEBQAAWf96BT0AM/95BDgAmv95BEr/qQBwBdr/6wB1BN3/GgBdBEX/if+VA1YAVf/0AU0AZv8AAHwAgACbAwYAlQA3Aij/pQBDAFf/BADAAzEABACIBC4AAgAmBRcAAADEBQAAWf96BT0AM/95BDgAmv95BEr/qQBwBdr/6wB1BN3/GgBdBEX/if+VA1YAVf/0AU0AZv8AAHwAgACbAwYAlQA3Aij/pQBDAFf/AwDAAzEAAwCIBC0AAQAmBRYAAADFBQAAWP97BToANP95BD0Anv93BE//qQBwBdz/7AB1BOb/FABoBFb/iP+VA1YAVf/0AUwAZf8AAHwAfgCbAwUAlQAuAjf/pwA6AGb/AwDAAzEAAwCIBC0AAQAmBRYAAADFBQAAWP97BToANP95BD0Anv93BE//qQBwBdz/7AB1BOb/FABoBFb/iP+VA1YAVf/0AUwAZf8AAHwAfgCbAwUAlQAuAjf/pwA6AGb/AwC/Ay8AAwCHBCsAAQAmBRUAAADFBQAAWP96BTkAN/94BEAAof93BFP/qQBwBd3/7QB2BOn/DAB0BGb/iP+VA1UAVP/0AUQAZP8AAHQAfgCbAwQAlwAiAkv/qgAuAHn/AwC/Ay8AAwCHBCsAAQAmBRUAAADFBQAAWP96BTkAN/94BEAAof93BFP/qQBwBd3/7QB2BOn/DAB0BGb/iP+VA1UAVP/0AUQAZP8AAHQAfgCbAwQAlwAiAkv/qgAuAHn/AwC/Ay8AAwCHBCsAAQAmBRUAAADFBQAAWP96BTkAN/94BEAAof93BFP/qQBwBd3/7QB2BOn/DAB0BGb/iP+VA1UAVP/0AUQAZP8AAHQAfgCbAwQAlwAiAkv/qgAuAHn/BQC/Ay0ABACHBCkAAgAmBRQAAADEBQAAWP95BTgAOv93BEMApf93BFX/qgBxBdz/7AB2BOX/BQB8BG3/if+UA1MAWP/0ATQAaP8AAGMAgACaAwIAmwAZAl7/rgAlAIz/BQC/Ay0ABACHBCkAAgAmBRQAAADEBQAAWP95BTgAOv93BEMApf93BFX/qgBxBdz/7AB2BOX/BQB8BG3/if+UA1MAWP/0ATQAaP8AAGMAgACaAwIAmwAZAl7/rgAlAIz/CAC+AysABgCGBCgAAwAlBRQAAADDBQAAWf93BToAP/90BEYApv90BFf/qgBxBdr/6QB1BNz//f+CBHD/jP+TA04AX//0AR4Abf8AAE4AhQCZAwQAoQARAnD/sAAdAKD/CAC+AysABgCGBCgAAwAlBRQAAADDBQAAWf93BToAP/90BEYApv90BFf/qgBxBdr/6QB1BNz//f+CBHD/jP+TA04AX//0AR4Abf8AAE4AhQCZAwQAoQARAnD/sAAdAKD/DAC4AygACQCABCcABAAfBRMAAAC9BQAAW/9wBT4ARv9tBEsApP9pBFn/qQBsBdb/4gBvBMr/8P+BBG3/jv+MA0QAav/0Aej/df8AABkAigCUAwYApwAFAoT/sgARALX/DAC4AygACQCABCcABAAfBRMAAAC9BQAAW/9wBT4ARv9tBEsApP9pBFn/qQBsBdb/4gBvBMr/8P+BBG3/jv+MA0QAav/0Aej/df8AABkAigCUAwYApwAFAoT/sgARALX/DAC4AygACQCABCcABAAfBRMAAAC9BQAAW/9wBT4ARv9tBEsApP9pBFn/qQBsBdb/4gBvBMr/8P+BBG3/jv+MA0QAav/0Aej/df8AABkAigCUAwYApwAFAoT/sgARALX/DwCxAyQACwB5BCUABgAYBRIAAAC2BQAAXf9oBUIATP9lBFEAn/9bBFr/qABmBdH/2ABoBLP/4f+ABGT/kf+EAz4Ad//0AcL/fv8AAPP/jgCOAwMAqgD7AZD/swAHAMH/DwCxAyQACwB5BCUABgAYBRIAAAC2BQAAXf9oBUIATP9lBFEAn/9bBFr/qABmBdH/2ABoBLP/4f+ABGT/kf+EAz4Ad//0AcL/fv8AAPP/jgCOAwMAqgD7AZD/swAHAMH/EgCuAx4ADgB2BCIABwAVBREAAAC0BQAAYf9jBUgAVP9gBFgAmP9PBF3/pwBlBcj/ywBoBJj/0v+EBFb/lf+CAzkAcf/8AZ//eP8IANH/kQCKA/v/qwD0AZT/tQAAAMX/EgCuAx4ADgB2BCIABwAVBREAAAC0BQAAYf9jBUgAVP9gBFgAmP9PBF3/pwBlBcj/ywBoBJj/0v+EBFb/lf+CAzkAcf/8AZ//eP8IANH/kQCKA/v/qwD0AZT/tQAAAMX/FQCyAxkAEQB6BB4ACQAZBQ8AAAC4BQAAZf9mBU8AXP9jBF8AkP9KBGH/pABrBcD/vgBxBHz/wv+QBET/mP+GAzkAZP8NAoj/a/8ZALr/kgCOA/D/rAD0AZr/uAAAAMr/FQCyAxkAEQB6BB4ACQAZBQ8AAAC4BQAAZf9mBU8AXP9jBF8AkP9KBGH/pABrBcD/vgBxBHz/wv+QBET/mP+GAzkAZP8NAoj/a/8ZALr/kgCOA/D/rAD0AZr/uAAAAMr/FQCyAxkAEQB6BB4ACQAZBQ8AAAC4BQAAZf9mBU8AXP9jBF8AkP9KBGH/pABrBcD/vgBxBHz/wv+QBET/mP+GAzkAZP8NAoj/a/8ZALr/kgCOA/D/rAD0AZr/uAAAAMr/FgC3AxUAFAB/BBsACgAeBQ4AAAC9BQAAaf9rBVYAYv9nBGYAif9IBGb/oQBxBbj/sQB8BGP/tP+cBC3/m/+NAzwAQ/8mAnX/Tv8yAKX/kACSA+X/rwD0Aaf/vgAAANb/FgC3AxUAFAB/BBsACgAeBQ4AAAC9BQAAaf9rBVYAYv9nBGYAif9IBGb/oQBxBbj/sQB8BGP/tP+cBC3/m/+NAzwAQ/8mAnX/Tv8yAKX/kACSA+X/rwD0Aaf/vgAAANb/FwC6AxEAFQCCBBgACwAhBQwAAADABQAAbv9tBV4Aaf9qBG0Ag/9HBG3/nQB0Ba7/pQCEBEv/qf+hBBT/nv+QAz0AMf82Amn/Pv9CAJn/jwCUA9z/tAD0AbT/xQAAAOP/FwC6AxEAFQCCBBgACwAhBQwAAADABQAAbv9tBV4Aaf9qBG0Ag/9HBG3/nQB0Ba7/pQCEBEv/qf+hBBT/nv+QAz0AMf82Amn/Pv9CAJn/jwCUA9z/tAD0AbT/xQAAAOP/FwC6AxEAFQCCBBgACwAhBQwAAADABQAAbv9tBV4Aaf9qBG0Ag/9HBG3/nQB0Ba7/pQCEBEv/qf+hBBT/nv+QAz0AMf82Amn/Pv9CAJn/jwCUA9z/tAD0AbT/xQAAAOP/FwC7Aw4AFgCDBBYACwAiBQsAAADBBQAAcv9uBWQAbf9qBHEAfv9JBHD/mQB1Baf/mwCJBDr/oP+hBPv+n/+RAz4AI/9DAmD/Mv9PAJD/jQCVA9X/uQD0Abz/ygAAAOv/FwC7Aw4AFgCDBBYACwAiBQsAAADBBQAAcv9uBWQAbf9qBHEAfv9JBHD/mQB1Baf/mwCJBDr/oP+hBPv+n/+RAz4AI/9DAmD/Mv9PAJD/jQCVA9X/uQD0Abz/ygAAAOv/FgC7AwwAFQCDBBUACwAiBQoAAADBBQAAdf9uBWgAb/9rBHIAef9OBHD/lQB1BaL/lACNBCz/m/+gBOL+n/+RAz8AG/9LAlr/Kv9XAIr/igCVA9D/uQD0AcD/zAAAAO//FgC7AwwAFQCDBBUACwAiBQoAAADBBQAAdf9uBWgAb/9rBHIAef9OBHD/lQB1BaL/lACNBCz/m/+gBOL+n/+RAz8AG/9LAlr/Kv9XAIr/igCVA9D/uQD0AcD/zAAAAO//FAC6AwsAFACCBBMACgAhBQoAAADBBQAAeP9vBW0AcP9rBHEAdP9XBG7/kgB0BZ3/jgCOBCP/mf+jBM7+nv+QAz4AI/9JAlb/Mf9VAIX/iACVA83/uQD0AcL/zAAAAPD/FAC6AwsAFACCBBMACgAhBQoAAADBBQAAeP9vBW0AcP9rBHEAdP9XBG7/kgB0BZ3/jgCOBCP/mf+jBM7+nv+QAz4AI/9JAlb/Mf9VAIX/iACVA83/uQD0AcL/zAAAAPD/FAC6AwsAFACCBBMACgAhBQoAAADBBQAAeP9vBW0AcP9rBHEAdP9XBG7/kgB0BZ3/jgCOBCP/mf+jBM7+nv+QAz4AI/9JAlb/Mf9VAIX/iACVA83/uQD0AcL/zAAAAPD/EwC5AwkAEwCBBBIACQAhBQkAAADABQAAev9uBW8Ab/9qBG4Abv9hBGr/kAByBZr/iwCNBCD/mP+mBMX+nf+OAzsAN/89Alb/Q/9JAIf/iACVA83/uQD0AcP/ywAAAPH/EwC5AwkAEwCBBBIACQAhBQkAAADABQAAev9uBW8Ab/9qBG4Abv9hBGr/kAByBZr/iwCNBCD/mP+mBMX+nf+OAzsAN/89Alb/Q/9JAIf/iACVA83/uQD0AcP/ywAAAPH/EwC5AwoAEgCBBBIACQAgBQkAAADABQAAef9uBW4Aa/9rBGUAZ/9sBGH/kAByBZr/iwCMBCH/mv+pBMP+nP+OAzsAQv8xAmT/Tv89AJT/iQCVA8//uAD0AcP/ygAAAPH/EwC5AwoAEgCBBBIACQAgBQkAAADABQAAef9uBW4Aa/9rBGUAZ/9sBGH/kAByBZr/iwCMBCH/mv+pBMP+nP+OAzsAQv8xAmT/Tv89AJT/iQCVA8//uAD0AcP/ygAAAPH/FAC5AwsAEgCBBBIACQAhBQkAAADABQAAd/9uBWwAZv9sBFkAYv96BFX/kQByBZ3/jQCLBCb/nv+tBMb+nP+OAzsASv8kAnb/Vv8wAKf/igCVA9L/tgD0Ab7/xwAAAO7/FAC5AwsAEgCBBBIACQAhBQkAAADABQAAd/9uBWwAZv9sBFkAYv96BFX/kQByBZ3/jQCLBCb/nv+tBMb+nP+OAzsASv8kAnb/Vv8wAKf/igCVA9L/tgD0Ab7/xwAAAO7/FAC5AwsAEgCBBBIACQAhBQkAAADABQAAd/9uBWwAZv9sBFkAYv96BFX/kQByBZ3/jQCLBCb/nv+tBMb+nP+OAzsASv8kAnb/Vv8wAKf/igCVA9L/tgD0Ab7/xwAAAO7/FAC5Aw4AEgCBBBMACQAhBQoAAADABQAAc/9uBWcAX/9tBEgAYf+MBEb/lQByBaP/kwCIBDL/pf+vBND+nP+OAz0ATv8SApz/W/8eAMz/jACVA9j/sgD0AbX/wgAAAOT/FAC5Aw4AEgCBBBMACQAhBQoAAADABQAAc/9uBWcAX/9tBEgAYf+MBEb/lQByBaP/kwCIBDL/pf+vBND+nP+OAz0ATv8SApz/W/8eAMz/jACVA9j/sgD0AbX/wgAAAOT/FQC3AxIAEgB/BBYACQAeBQsAAAC+BQAAbv9sBV8AWP9sBDYAZ/+cBDf/mgBwBav/ngCBBEf/sf+tBOX+nP+MAz8AU/8GArf/YP8SAOf/jQCSA97/rwD0AaP/vQAAANP/FQC3AxIAEgB/BBYACQAeBQsAAAC+BQAAbv9sBV8AWP9sBDYAZ/+cBDf/mgBwBav/ngCBBEf/sf+tBOX+nP+MAz8AU/8GArf/YP8SAOf/jQCSA97/rwD0AaP/vQAAANP/FQC3AxIAEgB/BBYACQAeBQsAAAC+BQAAbv9sBV8AWP9sBDYAZ/+cBDf/mgBwBav/ngCBBEf/sf+tBOX+nP+MAz8AU/8GArf/YP8SAOf/jQCSA97/rwD0AaP/vQAAANP/FgCwAxgAEgB4BBsACQAXBQ0AAAC2BQAAav9kBVgAUv9mBCYAcP+kBCv/nwBoBbX/qgBzBGD/vv+nBP/+nP+EA0MAWf/0Adb/Z/8AAAYAjwCLA+b/qAD0AYL/tgAAALL/FgCwAxgAEgB4BBsACQAXBQ0AAAC2BQAAav9kBVgAUv9mBCYAcP+kBCv/nwBoBbX/qgBzBGD/vv+nBP/+nP+EA0MAWf/0Adb/Z/8AAAYAjwCLA+b/qAD0AYL/tgAAALL/FgC2AyMAEgB+BCQACQAdBRIAAAC7BQAAZP9qBU4ATP9vBBIAeP+1BBv/pQBtBcT/tQB0BHr/y/+wBBn/m/+LA0oAX//0AfT/bf8AACQAkACRA/T/nwAIAmL/rgAUAJL/FgC2AyMAEgB+BCQACQAdBRIAAAC7BQAAZP9qBU4ATP9vBBIAeP+1BBv/pQBtBcT/tQB0BHr/y/+wBBn/m/+LA0oAX//0AfT/bf8AACQAkACRA/T/nwAIAmL/rgAUAJL/FQC7AywAEQCDBCsACQAhBRYAAAC/BQAAX/9vBUUAR/92BP//g//DBA7/qgBxBdH/vwB1BJb/1/+2BDT/mv+QA1AAY//0ARAAcv8AAEAAkQCWAwAAlwAfAkP/pgArAHP/FQC7AywAEQCDBCsACQAhBRYAAAC/BQAAX/9vBUUAR/92BP//g//DBA7/qgBxBdH/vwB1BJb/1/+2BDT/mv+QA1AAY//0ARAAcv8AAEAAkQCWAwAAlwAfAkP/pgArAHP/FQC7AywAEQCDBCsACQAhBRYAAAC/BQAAX/9vBUUAR/92BP//g//DBA7/qgBxBdH/vwB1BJb/1/+2BDT/mv+QA1AAY//0ARAAcv8AAEAAkQCWAwAAlwAfAkP/pgArAHP/FQC+AzUAEQCGBDIACQAkBRkAAADCBQAAXP9xBTsAQv97BO3/if/LBAD/rQB1Bd7/ygB1BLX/5P+7BFD/mf+TA1YAZ//0ASsAd/8AAFsAkgCaAw0AlQA0AjH/owBAAGH/FQC+AzUAEQCGBDIACQAkBRkAAADCBQAAXP9xBTsAQv97BO3/if/LBAD/rQB1Bd7/ygB1BLX/5P+7BFD/mf+TA1YAZ//0ASsAd/8AAFsAkgCaAw0AlQA0AjH/owBAAGH/FgDBAz8AEQCIBDoACAAmBR0AAADDBQAAWf9yBTIAPP+ABNf/if/PBOv+sAB3Bev/1AB2BNX/8f+/BGz/mP+VA1sAbf/0AUIAfP8AAHIAlACcAxsAlQBFAir/ogBRAFr/FgDBAz8AEQCIBDoACAAmBR0AAADDBQAAWf9yBTIAPP+ABNf/if/PBOv+sAB3Bev/1AB2BNX/8f+/BGz/mP+VA1sAbf/0AUIAfP8AAHIAlACcAxsAlQBFAir/ogBRAFr/FgDCA0kAEACKBEEACAAmBSEAAADDBQAAV/9xBSkAN/+EBMH/if/OBNb+sQB4Bfj/3QB4BPb//f/DBIr/l/+WA2IAcv/0AVoAgP8AAIoAlQCeAyoAlgBTAij/ogBfAFj/FgDCA0kAEACKBEEACAAmBSEAAADDBQAAV/9xBSkAN/+EBMH/if/OBNb+sQB4Bfj/3QB4BPb//f/DBIr/l/+WA2IAcv/0AVoAgP8AAIoAlQCeAyoAlgBTAij/ogBfAFj/FgDCA0kAEACKBEEACAAmBSEAAADDBQAAV/9xBSkAN/+EBMH/if/OBNb+sQB4Bfj/3QB4BPb//f/DBIr/l/+WA2IAcv/0AVoAgP8AAIoAlQCeAyoAlgBTAij/ogBfAFj/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDCA1IADwCKBEgABwAmBSQAAADBBQAAVf9vBSEANf+HBK//iv/MBMP+sgB4BQMA4AB5BAgAAQDEBJv/lv+WA2cAcv/0AWUAgP8AAJUAlQCeAzYAlQBgAiT/oQBsAFT/FQDDA1EADwCKBEcABwAmBSQAAADCBQAAVf9vBSAANf+IBK7/iv/NBML+sgB5BQMA4AB5BAgAAQDFBJv/lv+XA2YAdf/0AWQAg/8AAJQAlQCfAzYAlQBhAiT/oQBtAFT/FQDDA1EADwCKBEcABwAmBSQAAADCBQAAVf9vBSAANf+IBK7/iv/NBML+sgB5BQMA4AB5BAgAAQDFBJv/lv+XA2YAdf/0AWQAg/8AAJQAlQCfAzYAlQBhAiT/oQBtAFT/GADCA0EAEQCKBDoACQAnBR0AAADEBQAAV/9wBSYAO/+DBL//jP+8BM7+sgB7Bff/4AB7BPz/AQDHBI//mf+WA1gAdf/0AUwAg/8AAHwAmACeAyUAnwA+Aj//qQBKAHD/GADCA0EAEQCKBDoACQAnBR0AAADEBQAAV/9wBSYAO/+DBL//jP+8BM7+sgB7Bff/4AB7BPz/AQDHBI//mf+WA1gAdf/0AUwAg/8AAHwAmACeAyUAnwA+Aj//qQBKAHD/GwC+AzYAFACGBDAACgAkBRgAAADCBQAAWf9tBSwAQv96BNP/jf+pBN7+sQB5Bez/2AB5BNb/+P+7BGT/nP+UA04Aa//0AS4Aev8AAF0AmgCYAxkApgAcAmf/rQAoAJj/GwC+AzYAFACGBDAACgAkBRgAAADCBQAAWf9tBSwAQv96BNP/jf+pBN7+sQB5Bez/2AB5BNb/+P+7BGT/nP+UA04Aa//0AS4Aev8AAF0AmgCYAxkApgAcAmf/rQAoAJj/GwC+AzYAFACGBDAACgAkBRgAAADCBQAAWf9tBSwAQv96BNP/jf+pBN7+sQB5Bez/2AB5BNb/+P+7BGT/nP+UA04Aa//0AS4Aev8AAF0AmgCYAxkApgAcAmf/rQAoAJj/HgC5Ay4AFwCBBCoADAAfBRUAAAC+BQAAW/9nBTEAR/9vBOX/jv+ZBO/+sAB2BeP/zgB5BK//7v+xBDf/n/+QA0cAZf/0AQ0Ac/8AAD0AnQCTAxAAqQAFAor/rwARALz/HgC5Ay4AFwCBBCoADAAfBRUAAAC+BQAAW/9nBTEAR/9vBOX/jv+ZBO/+sAB2BeP/zgB5BK//7v+xBDf/n/+QA0cAZf/0AQ0Ac/8AAD0AnQCTAxAAqQAFAor/rwARALz/IgC0AygAGwB8BCUADQAbBRIAAAC5BQAAXv9hBTYATP9lBPb/kP+IBP7+sABzBdz/xQB9BIv/5/+pBAv/o/+LA0MAY//0AfP/cP8AACMAoQCOAwoArQD1Aar/swABANz/IgC0AygAGwB8BCUADQAbBRIAAAC5BQAAXv9hBTYATP9lBPb/kP+IBP7+sABzBdz/xQB9BIv/5/+pBAv/o/+LA0MAY//0AfP/cP8AACMAoQCOAwoArQD1Aar/swABANz/IgC0AygAGwB8BCUADQAbBRIAAAC5BQAAXv9hBTYATP9lBPb/kP+IBP7+sABzBdz/xQB9BIv/5/+pBAv/o/+LA0MAY//0AfP/cP8AACMAoQCOAwoArQD1Aar/swABANz/JgC7AyIAHgCDBCAADwAhBRAAAADABQAAYP9mBToAUv9oBAMAk/+HBAn/rwB7Bdb/uwCPBGn/4f+wBOH+qP+SAz8AYP8BAtn/bv8NAAkApQCUAwMAsQD0Acv/twAAAP3/JgC7AyIAHgCDBCAADwAhBRAAAADABQAAYP9mBToAUv9oBAMAk/+HBAn/rwB7Bdb/uwCPBGn/4f+wBOH+qP+SAz8AYP8BAtn/bv8NAAkApQCUAwMAsQD0Acv/twAAAP3/KAC8AyAAHwCEBB4ADwAiBQ8AAADBBQAAYf9mBTwAUv9oBAUAlP+HBAv/rgB9BdP/uwCRBGb/4P+yBN3+qf+TAz0AYf8DAtP/bv8PAAQApgCVAwAAsgD0Ac7/uAAAAAAAKAC8AyAAHwCEBB4ADwAiBQ8AAADBBQAAYf9mBTwAUv9oBAUAlP+HBAv/rgB9BdP/uwCRBGb/4P+yBN3+qf+TAz0AYf8DAtP/bv8PAAQApgCVAwAAsgD0Ac7/uAAAAAAAKgC8AyAAIACEBB4AEAAiBQ8AAADBBQAAYv9lBT4AVP9mBA8Akf+BBBP/rgB9BdH/ugCSBGP/3/+zBNv+rP+TAz4AY/8DAtT/cf8PAAQAqACVA///tQD0AdD/vAAAAAEAKgC8AyAAIACEBB4AEAAiBQ8AAADBBQAAYv9lBT4AVP9mBA8Akf+BBBP/rgB9BdH/ugCSBGP/3/+zBNv+rP+TAz4AY/8DAtT/cf8PAAQAqACVA///tQD0AdD/vAAAAAEAKgC8AyAAIACEBB4AEAAiBQ8AAADBBQAAYv9lBT4AVP9mBA8Akf+BBBP/rgB9BdH/ugCSBGP/3/+zBNv+rP+TAz4AY/8DAtT/cf8PAAQAqACVA///tQD0AdD/vAAAAAEAMAC8Ax0AJQCEBBwAEgAiBQ4AAADBBQAAZv9kBUUAWf9iBCYAiv9zBCf/rAB/Bcn/sQCbBEv/3P+5BLr+s/+SAz8Aaf8HAsX/df8TAPb/rQCWA/j/vAD0Adj/xgAAAAkAMAC8Ax0AJQCEBBwAEgAiBQ4AAADBBQAAZv9kBUUAWf9iBCYAiv9zBCf/rAB/Bcn/sQCbBEv/3P+5BLr+s/+SAz8Aaf8HAsX/df8TAPb/rQCWA/j/vAD0Adj/xgAAAAkAMgC9AxgAJwCFBBkAFAAjBQ0AAADBBQAAaf9kBUkAXf9hBDMAhf9rBDL/qwCBBcP/qwCjBDv/2v+/BKP+tv+TAzwAXv8XAp//av8jAND/rgCXA+//vwD0Adz/zAAAAAwAMgC9AxgAJwCFBBkAFAAjBQ0AAADBBQAAaf9kBUkAXf9hBDMAhf9rBDL/qwCBBcP/qwCjBDv/2v+/BKP+tv+TAzwAXv8XAp//av8jAND/rgCXA+//vwD0Adz/zAAAAAwAMwC9AxUAKACFBBgAFAAjBQwAAADCBQAAav9jBUwAX/9gBDoAgP9lBDj/qgCBBcD/pwCoBDH/2v/EBJT+t/+TAzsAVf8lAof/Yv8xALf/rgCXA+n/wAD0Ad3/zgAAAA0AMwC9AxUAKACFBBgAFAAjBQwAAADCBQAAav9jBUwAX/9gBDoAgP9lBDj/qgCBBcD/pwCoBDH/2v/EBJT+t/+TAzsAVf8lAof/Yv8xALf/rgCXA+n/wAD0Ad3/zgAAAA0AMwC9AxUAKACFBBgAFAAjBQwAAADCBQAAav9jBUwAX/9gBDoAgP9lBDj/qgCBBcD/pwCoBDH/2v/EBJT+t/+TAzsAVf8lAof/Yv8xALf/rgCXA+n/wAD0Ad3/zgAAAA0AMwC9AxUAKQCFBBkAFAAjBQwAAADCBQAAa/9jBU0AYf9gBDwAfP9jBDn/qQCBBb//pwCqBC7/3P/HBI/+uP+UAzwAUf8sAnz/Xv84AKz/rgCYA+j/wAD0Ad//zwAAAA8AMwC9AxUAKQCFBBkAFAAjBQwAAADCBQAAa/9jBU0AYf9gBDwAfP9jBDn/qQCBBb//pwCqBC7/3P/HBI/+uP+UAzwAUf8sAnz/Xv84AKz/rgCYA+j/wAD0Ad//zwAAAA8ANAC+AxcAKQCFBBoAFQAjBQ0AAADBBQAAa/9jBU0AYf9gBDsAef9jBDj/qgCBBcD/qQCqBC//3v/JBI/+uf+UAz4AUv8vAnr/X/87AKr/rwCYA+r/wAD0AeP/zwAAABMANAC+AxcAKQCFBBoAFQAjBQ0AAADBBQAAa/9jBU0AYf9gBDsAef9jBDj/qgCBBcD/qQCqBC//3v/JBI/+uf+UAz4AUv8vAnr/X/87AKr/rwCYA+r/wAD0AeP/zwAAABMANAC+AxsAKQCFBBwAFQAjBQ4AAADBBQAAav9jBUsAXv9hBDMAdf9lBDD/qwCBBcP/qwCoBDT/4f/LBJT+uf+UA0EAVv8qAoT/Y/82ALT/rwCYA+//wAD0Aej/zgAAABgANAC+AxsAKQCFBBwAFQAjBQ4AAADBBQAAav9jBUsAXv9hBDMAdf9lBDD/qwCBBcP/qwCoBDT/4f/LBJT+uf+UA0EAVv8qAoT/Y/82ALT/rwCYA+//wAD0Aej/zgAAABgANAC+AxsAKQCFBBwAFQAjBQ4AAADBBQAAav9jBUsAXv9hBDMAdf9lBDD/qwCBBcP/qwCoBDT/4f/LBJT+uf+UA0EAVv8qAoT/Y/82ALT/rwCYA+//wAD0Aej/zgAAABgANAC+Ax8AKQCFBB8AFAAjBQ8AAADBBQAAaP9kBUgAW/9iBCsAcv9qBCj/rACBBcf/rgCmBDv/5P/OBJ7+uP+UA0QAWv8lAo//Z/8xAMD/sACYA/X/vwD0Aez/zAAAABwANAC+Ax8AKQCFBB8AFAAjBQ8AAADBBQAAaP9kBUgAW/9iBCsAcv9qBCj/rACBBcf/rgCmBDv/5P/OBJ7+uP+UA0QAWv8lAo//Z/8xAMD/sACYA/X/vwD0Aez/zAAAABwANAC+AyMAKACFBCEAFAAjBREAAADBBQAAZv9kBUUAWf9iBCMAcP9tBCD/rgCBBcz/sgCkBEP/5v/RBKj+t/+UA0YAXf8fApv/av8rAMv/sACYA/v/vQD0Ae//ygAAACAANAC+AyMAKACFBCEAFAAjBREAAADBBQAAZv9kBUUAWf9iBCMAcP9tBCD/rgCBBcz/sgCkBEP/5v/RBKj+t/+UA0YAXf8fApv/av8rAMv/sACYA/v/vQD0Ae//ygAAACAANAC+AyMAKACFBCEAFAAjBREAAADBBQAAZv9kBUUAWf9iBCMAcP9tBCD/rgCBBcz/sgCkBEP/5v/RBKj+t/+UA0YAXf8fApv/av8rAMv/sACYA/v/vQD0Ae//ygAAACAAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC+AyUAKACGBCMAFAAjBREAAADBBQAAZv9kBUMAWP9jBCEAb/9uBB//rgCBBc7/sgCjBEb/5//RBKv+tv+UA0cAXv8fAp3/av8rAM3/sACYA/7/vQD0AfH/yQAAACEAMwC4AykAKACABCkAFAAdBRQAAAC7BQAAY/9dBTwAVf9cBBoAbf9nBBf/sQB7Bdj/tQCdBFD/6v/LBLX+tf+OA0cAXf8XAp//av8jAND/sACSAwUAtwD0AcH/wgAAAPH/MwC4AykAKACABCkAFAAdBRQAAAC7BQAAY/9dBTwAVf9cBBoAbf9nBBf/sQB7Bdj/tQCdBFD/6v/LBLX+tf+OA0cAXf8XAp//av8jAND/sACSAwUAtwD0AcH/wgAAAPH/MQCvAzwAJQB2BDcAEgATBRsAAACvBQAAXf9SBSkATP9SBP7/a/9eBPz+tQBxBfP/xQCGBIP/+P/ABO/+sv+DA1AAef/0Adr/g/8AAAsAsgCLAyIAtAD/AZT/vQALAMX/MQCvAzwAJQB2BDcAEgATBRsAAACvBQAAXf9SBSkATP9SBP7/a/9eBPz+tQBxBfP/xQCGBIP/+P/ABO/+sv+DA1AAef/0Adr/g/8AAAsAsgCLAyIAtAD/AZT/vQALAMX/LgC8A0YAIQCDBD8AEAAfBR8AAAC7BQAAWv9dBRoARf9iBNr/dv9xBNv+tgB9BQYAzwCKBK//AQDNBB//rv+PA1MAjf/0AQIAlf8AADMAsACZAzUAsgAgAnr/uQAsAKz/LgC8A0YAIQCDBD8AEAAfBR8AAAC7BQAAWv9dBRoARf9iBNr/dv9xBNv+tgB9BQYAzwCKBK//AQDNBB//rv+PA1MAjf/0AQIAlf8AADMAsACZAzUAsgAgAnr/uQAsAKz/LgC8A0YAIQCDBD8AEAAfBR8AAAC7BQAAWv9dBRoARf9iBNr/dv9xBNv+tgB9BQYAzwCKBK//AQDNBB//rv+PA1MAjf/0AQIAlf8AADMAsACZAzUAsgAgAnr/uQAsAKz/KQDCA08AHACJBEUADgAlBSIAAADBBQAAWf9iBQ0AQ/9rBMH/gf97BMX+tQCDBRYA1ACKBNH/BgDVBEX/qf+VA1UAmf/0ASIAof8AAFMArACgA0YAsQA0AnP/tQBAAKX/KQDCA08AHACJBEUADgAlBSIAAADBBQAAWf9iBQ0AQ/9rBMH/gf97BMX+tQCDBRYA1ACKBNH/BgDVBEX/qf+VA1UAmf/0ASIAof8AAFMArACgA0YAsQA0AnP/tQBAAKX/JADGA1cAFwCNBEoACwAoBSUAAADDBQAAWP9lBQEAQ/9wBKv/jv+CBLP+swCHBSQA1QCKBO//CADdBGf/pP+XA1YApf/0AUEAq/8AAHMAqACkA1QAsABFAm7/sgBRAJ//JADGA1cAFwCNBEoACwAoBSUAAADDBQAAWP9lBQEAQ/9wBKv/jv+CBLP+swCHBSQA1QCKBO//CADdBGf/pP+XA1YApf/0AUEAq/8AAHMAqACkA1QAsABFAm7/sgBRAJ//JADGA1cAFwCNBEoACwAoBSUAAADDBQAAWP9lBQEAQ/9wBKv/jv+CBLP+swCHBSQA1QCKBO//CADdBGf/pP+XA1YApf/0AUEAq/8AAHMAqACkA1QAsABFAm7/sgBRAJ//JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1cAFwCNBEoACwApBSUAAADEBQAAWP9lBQEARP9yBKf/lP+EBLD+swCHBSQA2ACKBPn/CwDgBHL/pP+YA1UAq//0AUoAsP8AAHsAqAClA1UAsgBNAmX/tABZAJf/JADGA1QAFwCNBEcADAApBSQAAADEBQAAWP9mBQMARf9yBK3/mf+FBLf+swCHBSEA2ACJBPX/CwDfBG//pP+YA1QAqP/0AUYArv8AAHcAqACkA1IAsABDAm//sgBPAKH/JADGA1QAFwCNBEcADAApBSQAAADEBQAAWP9mBQMARf9yBK3/mf+FBLf+swCHBSEA2ACJBPX/CwDfBG//pP+YA1QAqP/0AUYArv8AAHcAqACkA1IAsABDAm//sgBPAKH/JADEA0kAGACLBD0ADAAoBR4AAADEBQAAWP9oBRAARP9vBMn/mP+DBNT+tQCDBQ4A0gCHBNb/AwDYBE7/o/+XA1AAnv/0ATQApP8AAGUApwCgA0AAqAAdAp3/rAApAM//JADEA0kAGACLBD0ADAAoBR4AAADEBQAAWP9oBRAARP9vBMn/mP+DBNT+tQCDBQ4A0gCHBNb/AwDYBE7/o/+XA1AAnv/0ATQApP8AAGUApwCgA0AAqAAdAp3/rAApAM//JAC/A0IAGgCGBDYADQAjBRsAAADABQAAWP9mBR0AQ/9pBOX/k/+ABO/+tAB9Bf7/ygCFBLb/+//QBCz/pP+TA1AAlf/0AREAnP8AAEIApgCaAzMApwADAsz/rQAPAP7/JAC/A0IAGgCGBDYADQAjBRsAAADABQAAWP9mBR0AQ/9pBOX/k/+ABO/+tAB9Bf7/ygCFBLb/+//QBCz/pP+TA1AAlf/0AREAnP8AAEIApgCaAzMApwADAsz/rQAPAP7/JAC/A0IAGgCGBDYADQAjBRsAAADABQAAWP9mBR0AQ/9pBOX/k/+ABO/+tAB9Bf7/ygCFBLb/+//QBCz/pP+TA1AAlf/0AREAnP8AAEIApgCaAzMApwADAsz/rQAPAP7/JAC3AzsAGgB/BDIADQAcBRkAAAC6BQAAWv9hBSgAQv9iBPz/jv97BAT/swB1BfH/wwB/BJ3/9f/FBA7/pf+MA00Aj//7AdL/lv8HAAMApgCTAyYAqAD0AeX/sAAAABcAJAC3AzsAGgB/BDIADQAcBRkAAAC6BQAAWv9hBSgAQv9iBPz/jv97BAT/swB1BfH/wwB/BJ3/9f/FBA7/pf+MA00Aj//7AdL/lv8HAAMApgCTAyYAqAD0AeX/sAAAABcAJAC7AzQAGwCDBC8ADQAhBRcAAAC+BQAAXf9nBTQARP9nBBIAif+DBBn/sQB4BeP/ugCGBIT/7v/FBPD+pf+QA0oAi/8WApX/kP8iAMb/pACXAxkAqQD0Afz/tQAAACwAJAC7AzQAGwCDBC8ADQAhBRcAAAC+BQAAXf9nBTQARP9nBBIAif+DBBn/sQB4BeP/ugCGBIT/7v/FBPD+pf+QA0oAi/8WApX/kP8iAMb/pACXAxkAqQD0Afz/tQAAACwAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARv9oBCAAh/+GBCb/rwB4Bdv/uACGBHz/7P/FBOj+pv+RA0oAif8lAnr/jv8xAKz/owCYAxIAqwD0AQoAuQAAADoAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARf9oBCAAhf+HBCb/rwB4Bdv/uACHBHz/7P/FBOj+pv+RA0oAiP8lAnr/jf8xAKz/owCYAxIAqwD0AQsAuAAAADsAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARf9oBCAAhf+HBCb/rwB4Bdv/uACHBHz/7P/FBOj+pv+RA0oAiP8lAnr/jf8xAKz/owCYAxIAqwD0AQsAuAAAADsAJAC8AzAAGwCEBCwADQAiBRYAAADABQAAX/9pBTsARf9oBCAAhf+HBCb/rwB4Bdv/uACHBHz/7P/FBOj+pv+RA0oAiP8lAnr/jf8xAKz/owCYAxIAqwD0AQsAuAAAADsAGwC+AykAFQCGBCcACwAkBRQAAADCBQAAXv9uBT0ARP9tBCIAgf+OBCf/rQB4Bdf/tQCHBHf/6v/GBOP+nP+UA0QAdf8mAnr/fP8yAKv/mQCYAwkAnwD0Af7/rAAAAC8AGwC+AykAFQCGBCcACwAkBRQAAADCBQAAXv9uBT0ARP9tBCIAgf+OBCf/rQB4Bdf/tQCHBHf/6v/GBOP+nP+UA0QAdf8mAnr/fP8yAKv/mQCYAwkAnwD0Af7/rAAAAC8AFQC/AycAEQCHBCUACQAlBRIAAADEBQAAXf9xBTsAQP9wBB8Ae/+WBCX/rAB4Bdj/rwCKBHD/6P/RBNr+lv+WA0MAZf8YApv/bv8kAM3/kwCXAwYAlQD0Aez/oAAAAB0AFQC/AycAEQCHBCUACQAlBRIAAADEBQAAXf9xBTsAQP9wBB8Ae/+WBCX/rAB4Bdj/rwCKBHD/6P/RBNr+lv+WA0MAZf8YApv/bv8kAM3/kwCXAwYAlQD0Aez/oAAAAB0AFQC/AycAEQCHBCUACQAlBRIAAADEBQAAXf9xBTsAQP9wBB8Ae/+WBCX/rAB4Bdj/rwCKBHD/6P/RBNr+lv+WA0MAZf8YApv/bv8kAM3/kwCXAwYAlQD0Aez/oAAAAB0AEQC+AygADwCGBCQACAAlBRIAAADDBQAAW/9xBTYAPv9xBBcAf/+cBB//rQB3Bdz/sQCHBHj/7P/VBOH+kv+XA0MAXP8LAsL/Zv8XAPP/jwCVAwgAjgD0Adj/mAAAAAkAEQC+AygADwCGBCQACAAlBRIAAADDBQAAW/9xBTYAPv9xBBcAf/+cBB//rQB3Bdz/sQCHBHj/7P/VBOH+kv+XA0MAXP8LAsL/Zv8XAPP/jwCVAwgAjgD0Adj/mAAAAAkADwC8AykADQCEBCQABwAjBRIAAADCBQAAWf9wBTIAPP9wBA4AhP+gBBn/rQB1BeD/swCEBH//8P/XBOj+j/+WA0QAVv8AAuv/Yv8MABsAjQCTAwsAiAD0Acj/kQAAAPn/DwC8AykADQCEBCQABwAjBRIAAADCBQAAWf9wBTIAPP9wBA4AhP+gBBn/rQB1BeD/swCEBH//8P/XBOj+j/+WA0QAVv8AAuv/Yv8MABsAjQCTAwsAiAD0Acj/kQAAAPn/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAhBRIAAADABQAAWP9uBS8AO/9vBAkAhf+gBBX/rgBzBeP/swCBBIP/8f/VBOz+jf+VA0UAU//5AQgAYf8FADgAiwCQAw0AhQD0Abv/jQAAAO3/DQC6AyoADACCBCQABgAgBRIAAAC/BQAAWP9uBS8AO/9uBAkAhv+gBBX/rgByBeP/swCBBIP/8f/VBOz+jf+UA0QAU//5AQcAYP8FADgAiwCPAw0AhQD0Abf/jAAAAOn/DQC6AyoADACCBCQABgAgBRIAAAC/BQAAWP9uBS8AO/9uBAkAhv+gBBX/rgByBeP/swCBBIP/8f/VBOz+jf+UA0QAU//5AQcAYP8FADgAiwCPAw0AhQD0Abf/jAAAAOn/DQC6AyoADACCBCQABgAgBRIAAAC/BQAAWP9uBS8AO/9uBAkAhv+gBBX/rgByBeP/swCBBIP/8f/VBOz+jf+UA0QAU//5AQcAYP8FADgAiwCPAw0AhQD0Abf/jAAAAOn/EQC2AzgADwB+BDEABwAcBRkAAAC6BQAAVv9mBSAAPf9nBPP/j/+eBAP/sQBwBfn/yAByBMH/AQDHBDL/kP+QA0sAVv/0AQ8AY/8AAD8AkACMAyEAiAACApD/jgAOAMH/EQC2AzgADwB+BDEABwAcBRkAAAC6BQAAVv9mBSAAPf9nBPP/j/+eBAP/sQBwBfn/yAByBMH/AQDHBDL/kP+QA0sAVv/0AQ8AY/8AAD8AkACMAyEAiAACApD/jgAOAMH/EwC7A0UADwCCBDsABwAgBR0AAAC9BQAAVf9nBRUAO/9nBPD/nP+sBAn/sgB1BQgA2wB1BPj/DwDLBHD/kv+TA1MAZv/0ASQAcf8AAFQAlACSAzMAjQASAor/kwAeALz/EwC7A0UADwCCBDsABwAgBR0AAAC9BQAAVf9nBRUAO/9nBPD/nP+sBAn/sgB1BQgA2wB1BPj/DwDLBHD/kv+TA1MAZv/0ASQAcf8AAFQAlACSAzMAjQASAor/kwAeALz/FQC+A0oADwCFBD8ACAAiBR8AAAC/BQAAVf9oBRAARv9pBNz/sf+zBPv+swB5BQ8A6QB7BBkAFwDRBJr/lP+VA1cAcf/0AS8AfP8AAGAAlgCWAzsAkAAXAo//lwAjAMH/FQC+A0oADwCFBD8ACAAiBR8AAAC/BQAAVf9oBRAARv9pBNz/sf+zBPv+swB5BQ8A6QB7BBkAFwDRBJr/lP+VA1cAcf/0AS8AfP8AAGAAlgCWAzsAkAAXAo//lwAjAMH/FQC+A0oADwCFBD8ACAAiBR8AAAC/BQAAVf9oBRAARv9pBNz/sf+zBPv+swB5BQ8A6QB7BBkAFwDRBJr/lP+VA1cAcf/0AS8AfP8AAGAAlgCWAzsAkAAXAo//lwAjAMH/FwC/A04AEACHBEEACAAjBSAAAAC/BQAAVf9nBQ0AUP9qBNL/w/+2BPb+swB7BRQA9wCDBDgAHwDaBMP/lv+VA1sAev/0ATUAg/8AAGYAmACZA0AAkAAWAp3/mQAiAM7/FwC/A04AEACHBEEACAAjBSAAAAC/BQAAVf9nBQ0AUP9qBNL/w/+2BPb+swB7BRQA9wCDBDgAHwDaBMP/lv+VA1sAev/0ATUAg/8AAGYAmACZA0AAkAAWAp3/mQAiAM7/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCIBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+6BPL+swB9BRcA9wCFBD0AIADcBMj/mP+WA14Agf/0AToAiv8AAGsAmgCbA0MAkAAUAqj/mwAgANn/GADAA1EAEQCHBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+4BPL+swB8BRcA9wCFBD0AIADbBMj/mP+VA14Agf/0ATUAiv8AAGYAmgCaA0MAkQAUAqj/mwAgANn/GADAA1EAEQCHBEIACAAkBSEAAADABQAAVv9nBQoAWf9rBMr/0/+4BPL+swB8BRcA9wCFBD0AIADbBMj/mP+VA14Agf/0ATUAiv8AAGYAmgCaA0MAkQAUAqj/mwAgANn/HAC+A0cAFACFBDsACgAiBR0AAAC/BQAAV/9nBRoAV/9pBOX/zv+qBAf/swB5BQMA+ACBBCkAIQDYBLT/nP+TA1kAif/0ARoAkP8AAEsAnQCYAzQAlgAFAsD/oQARAPD/HAC+A0cAFACFBDsACgAiBR0AAAC/BQAAV/9nBRoAV/9pBOX/zv+qBAf/swB5BQMA+ACBBCkAIQDYBLT/nP+TA1kAif/0ARoAkP8AAEsAnQCYAzQAlgAFAsD/oQARAPD/HAC+A0cAFACFBDsACgAiBR0AAAC/BQAAV/9nBRoAV/9pBOX/zv+qBAf/swB5BQMA+ACBBCkAIQDYBLT/nP+TA1kAif/0ARoAkP8AAEsAnQCYAzQAlgAFAsD/oQARAPD/HgC3AzwAFgB/BDMACwAdBRkAAAC6BQAAWf9kBSsAVf9jBAUAxv+UBCD/sgBzBe//7wB2BP//FQDIBIv/n/+NA1MAiv/4AeT/kP8EABYAnwCSAyQAmwD0Ad7/qAAAAA8AHgC3AzwAFgB/BDMACwAdBRkAAAC6BQAAWf9kBSsAVf9jBAUAxv+UBCD/sgBzBe//7wB2BP//FQDIBIv/n/+NA1MAiv/4AeT/kP8EABYAnwCSAyQAmwD0Ad7/qAAAAA8AHgC7AzQAFwCDBC8ACwAhBRcAAAC/BQAAXP9qBTUAUf9oBBcAvf+NBC7/sAB2BeP/1gB5BLj/9/+9BEX/n/+RA04AgP8QAqj/h/8cANr/nQCWAxcAnQD0Ae3/qQAAAB0AHgC7AzQAFwCDBC8ACwAhBRcAAAC/BQAAXP9qBTUAUf9oBBcAvf+NBC7/sAB2BeP/1gB5BLj/9/+9BEX/n/+RA04AgP8QAqj/h/8cANr/nQCWAxcAnQD0Ae3/qQAAAB0AHgC9Ay8AFwCFBCwADAAjBRYAAADBBQAAXv9tBT0AT/9qBCYAtP+CBDj/rQB3Bdn/wwCCBIX/4f+9BBT/n/+TA0oAev8mAn3/gv8yAK7/nACYAw4AngD0Afz/qwAAACwAHgC9Ay8AFwCFBCwADAAjBRYAAADBBQAAXv9tBT0AT/9qBCYAtP+CBDj/rQB3Bdn/wwCCBIX/4f+9BBT/n/+TA0oAev8mAn3/gv8yAK7/nACYAw4AngD0Afz/qwAAACwAHgC9Ay8AFwCFBCwADAAjBRYAAADBBQAAXv9tBT0AT/9qBCYAtP+CBDj/rQB3Bdn/wwCCBIX/4f+9BBT/n/+TA0oAev8mAn3/gv8yAK7/nACYAw4AngD0Afz/qwAAACwAHQC9AykAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8+AlT/ff9KAIX/mwCYAwQAngD0AQMAqwAAADMAHQC9AykAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8+AlT/ff9KAIX/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATv9rBDQArP92BEL/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATP9rBDMAqv91BEH/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AygAFwCFBCkADAAjBRQAAADCBQAAYf9uBUUATP9rBDMAqv91BEH/qwB3BdD/sQCRBFj/zP/DBOj+n/+TA0YAdf8/AlP/ff9LAIT/mwCYAwQAngD0AQMAqwAAADMAHQC9AykAFwCFBCkADAAjBRQAAADBBQAAYf9uBUUAPP9uBCcAiv9qBDD/qwB3BdD/yQCSBFj/AwDFBLj+oP+SA0cAef85Alv/gP9FAIz/mwCYAwUAoQD0AQYArgAAADcAHQC9AykAFwCFBCkADAAjBRQAAADBBQAAYf9uBUUAPP9uBCcAiv9qBDD/qwB3BdD/yQCSBFj/AwDFBLj+oP+SA0cAef85Alv/gP9FAIz/mwCYAwUAoQD0AQYArgAAADcAHAC9AzcAFgCFBDAACwAjBRgAAADBBQAAXf9uBT0AEf98BAQAKv9PBAX/rQB2Bdv/8ACUBG7/XQDJBJ/+nv+TA1EAfv8hAo3/hf8tAL//nACYAxkApAD0ARoArgAAAEsAHAC9AzcAFgCFBDAACwAjBRgAAADBBQAAXf9uBT0AEf98BAQAKv9PBAX/rQB2Bdv/8ACUBG7/XQDJBJ/+nv+TA1EAfv8hAo3/hf8tAL//nACYAxkApAD0ARoArgAAAEsAHAC9AzcAFgCFBDAACwAjBRgAAADBBQAAXf9uBT0AEf98BAQAKv9PBAX/rQB2Bdv/8ACUBG7/XQDJBJ/+nv+TA1EAfv8hAo3/hf8tAL//nACYAxkApAD0ARoArgAAAEsAGgC+A0IAEwCGBDYACgAjBRsAAADBBQAAWv9uBTQA5P6VBOT/v/5DBPD+sAB2Bej/CAGWBIX/pgDNBJr+mv+VA1oAev8RArv/gv8dAOz/mgCYAyoAowD0ASsArAAAAFwAGgC+A0IAEwCGBDYACgAjBRsAAADBBQAAWv9uBTQA5P6VBOT/v/5DBPD+sAB2Bej/CAGWBIX/pgDNBJr+mv+VA1oAev8RArv/gv8dAOz/mgCYAyoAowD0ASsArAAAAFwAFwC/A0oAEQCGBDoACAAjBR0AAADABQAAV/9uBSsAx/6qBM//av5ABPT+sQB1BfL/FgGYBJf/7QDTBJ3+l/+VA14Aev8HAtv/gv8TAAwAmACYAzYAogD0ATYAqQAAAGgAFwC/A0oAEQCGBDoACAAjBR0AAADABQAAV/9uBSsAx/6qBM//av5ABPT+sQB1BfL/FgGYBJf/7QDTBJ3+l/+VA14Aev8HAtv/gv8TAAwAmACYAzYAogD0ATYAqQAAAGgAFwC/A0oAEQCGBDoACAAjBR0AAADABQAAV/9uBSsAx/6qBM//av5ABPT+sQB1BfL/FgGYBJf/7QDTBJ3+l/+VA14Aev8HAtv/gv8TAAwAmACYAzYAogD0ATYAqQAAAGgAEwC/A1EADgCGBD0ABwAiBR8AAAC/BQAAVf9tBSIArf7DBL7/IP5GBAr/sQB1Bf3/IwGbBKn/MwHWBKz+k/+VA2IAef//Afr/gf8LACwAlQCYA0IAoAD0AUIApgAAAHMAEwC/A1EADgCGBD0ABwAiBR8AAAC/BQAAVf9tBSIArf7DBL7/IP5GBAr/sQB1Bf3/IwGbBKn/MwHWBKz+k/+VA2IAef//Afr/gf8LACwAlQCYA0IAoAD0AUIApgAAAHMAEwC/A1IADQCGBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7KBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+WA2MAev/+AQAAgf8KADIAlACYA0QAoAD0AUMApgAAAHUAEwC/A1IADQCGBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7KBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+WA2MAev/+AQAAgf8KADIAlACYA0QAoAD0AUMApgAAAHUAEwC/A1IADQCGBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7KBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+WA2MAev/+AQAAgf8KADIAlACYA0QAoAD0AUMApgAAAHUAEwC/A1IADQCGBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7KBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+WA2MAev/+AQAAgf8KADIAlACYA0QAoAD0AUMApgAAAHUAEwC/A1IADQCGBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7KBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+WA2MAev/+AQAAgf8KADIAlACYA0QAoAD0AUMApgAAAHUAEwC+A1IADQCFBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7JBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+VA2IAe//9AQAAg/8JADIAlACYA0QAoAD0AT8ApQAAAHEAEwC+A1IADQCFBD4ABwAiBR8AAAC/BQAAVf9tBSEApv7JBLv/EP5KBBH/sQB1Bf7/JQGbBKz/OgHWBK/+kv+VA2IAe//9AQAAg/8JADIAlACYA0QAoAD0AT8ApQAAAHEAEwC4A08ADQB/BD8ABwAcBSAAAAC5BQAAVf9mBRwAmv7NBLv/7/1KBCn/sgBvBQQAJQGVBLH/OgHRBLX+kv+NA1sAhv/0Af7/jf8AADAAlQCTA0QAoAD1Af3/pAABAC8AEwC4A08ADQB/BD8ABwAcBSAAAAC5BQAAVf9mBRwAmv7NBLv/7/1KBCn/sgBvBQQAJQGVBLH/OgHRBLX+kv+NA1sAhv/0Af7/jf8AADAAlQCTA0QAoAD1Af3/pAABAC8AEwC4A08ADQB/BD8ABwAcBSAAAAC5BQAAVf9mBRwAmv7NBLv/7/1KBCn/sgBvBQQAJQGVBLH/OgHRBLX+kv+NA1sAhv/0Af7/jf8AADAAlQCTA0QAoAD1Af3/pAABAC8AFAC8A1AADACDBEIABgAgBSEAAAC8BQAAVP9oBRUAj/7WBMD/0v1QBEr/sgB0BQwABgGtBHr/NAHuBIP+k/+PA1cAmf/0AQEAnf8AADMAlwCZA0gApAAIAsz/pwAUAP7/FAC8A1AADACDBEIABgAgBSEAAAC8BQAAVP9oBRUAj/7WBMD/0v1QBEr/sgB0BQwABgGtBHr/NAHuBIP+k/+PA1cAmf/0AQEAnf8AADMAlwCZA0gApAAIAsz/pwAUAP7/FAC+A1EACwCGBEUABgAiBSIAAAC+BQAAVP9pBRAAiP7YBMn/wf1PBGj/sgB3BRMAigAfBSH//wBmBUT+lP+QA1IArP/0AQIAr/8AADQAmACdA0sAqQAfAp//rAArANH/FAC+A1EACwCGBEUABgAiBSIAAAC+BQAAVP9pBRAAiP7YBMn/wf1PBGj/sgB3BRMAigAfBSH//wBmBUT+lP+QA1IArP/0AQIAr/8AADQAmACdA0sAqQAfAp//rAArANH/FQDAA1EACwCHBEcABQAjBSMAAAC/BQAAVP9qBQsAhv7VBNX/uv1KBIP/sQB5BRgAQAByBS7/3gC0BWr+lv+PA08Avf/0AQQAvv8AADYAmQChA08ArwA0AoD/sQBAALL/FQDAA1EACwCHBEcABQAjBSMAAAC/BQAAVP9qBQsAhv7VBNX/uv1KBIP/sQB5BRgAQAByBS7/3gC0BWr+lv+PA08Avf/0AQQAvv8AADYAmQChA08ArwA0AoD/sQBAALL/FQDAA1EACwCHBEcABQAjBSMAAAC/BQAAVP9qBQsAhv7VBNX/uv1KBIP/sQB5BRgAQAByBS7/3gC0BWr+lv+PA08Avf/0AQQAvv8AADYAmQChA08ArwA0AoD/sQBAALL/FgDBA1EACgCJBEcABQAkBSQAAADABQAAVP9qBQgAh/7PBOD/uf1CBJj/sQB7BRwAHQCfBUr/0wDXBZj+l/+QA0sAyP/0AQYAx/8AADgAmgCjA1AAtABGAmj/tgBSAJr/FgDBA1EACgCJBEcABQAkBSQAAADABQAAVP9qBQgAh/7PBOD/uf1CBJj/sQB7BRwAHQCfBUr/0wDXBZj+l/+QA0sAyP/0AQYAx/8AADgAmgCjA1AAtABGAmj/tgBSAJr/FgDCA08ACgCKBEcABQAmBSMAAADCBQAAVP9rBQQAiv7KBOj/u/05BKn/sQB8BR8ACQC6BWL/0QDmBcH+mP+QA0cAzf/0AQkAzP8AADsAmwClA08AtgBTAlj/uQBfAIr/FgDCA08ACgCKBEcABQAmBSMAAADCBQAAVP9rBQQAiv7KBOj/u/05BKn/sQB8BR8ACQC6BWL/0QDmBcH+mP+QA0cAzf/0AQkAzP8AADsAmwClA08AtgBTAlj/uQBfAIr/FgDDA00ACgCLBEYABQAnBSMAAADDBQAAVP9sBQIAjv7FBPD/wP0xBLf/sQB+BSEA///KBXP/0QDsBdz+mP+RA0QAz//0AQwAzf8AAD4AmwCmA04AuABbAk3/uwBnAH//FgDDA00ACgCLBEYABQAnBSMAAADDBQAAVP9sBQIAjv7FBPD/wP0xBLf/sQB+BSEA///KBXP/0QDsBdz+mP+RA0QAz//0AQwAzf8AAD4AmwCmA04AuABbAk3/uwBnAH//FgDDA00ACgCLBEYABQAnBSMAAADDBQAAVP9sBQIAjv7FBPD/wP0xBLf/sQB+BSEA///KBXP/0QDsBdz+mP+RA0QAz//0AQwAzf8AAD4AmwCmA04AuABbAk3/uwBnAH//FwDEA0sACgCLBEUABQAoBSIAAADEBQAAVf9sBQAAkP7CBPL/w/0rBL//sAB/BSIA+f/VBYD/0QDvBfL+mf+RA0MAz//0AQ4Azf8AAEAAnACnA0wAuQBeAkn/vABqAHv/FwDEA0sACgCLBEUABQAoBSIAAADEBQAAVf9sBQAAkP7CBPL/w/0rBL//sAB/BSIA+f/VBYD/0QDvBfL+mf+RA0MAz//0AQ4Azf8AAEAAnACnA0wAuQBeAkn/vABqAHv/GADEA0sACwCMBEQABQAoBSIAAADEBQAAVf9sBQAAkv7BBPL/xv0nBMP/sQCABSIA9//ZBYT/0gDuBfr+mv+RA0IAzv/0AQ8Azf8AAEEAnQCoA0wAuQBeAkr/vQBqAHv/GADEA0sACwCMBEQABQAoBSIAAADEBQAAVf9sBQAAkv7BBPL/xv0nBMP/sQCABSIA9//ZBYT/0gDuBfr+mv+RA0IAzv/0AQ8Azf8AAEEAnQCoA0wAuQBeAkr/vQBqAHv/GADEA0sADACMBEQABgAoBSIAAADEBQAAVf9sBQAAk/7ABPD/x/0mBMH/sQCABSIA9v/bBYX/0gDvBf3+mv+SA0MAy//0ARAAyv8AAEIAnQCnA0wAuQBWAlP/vABiAIX/GADEA0sADACMBEQABgAoBSIAAADEBQAAVf9sBQAAk/7ABPD/x/0mBMH/sQCABSIA9v/bBYX/0gDvBf3+mv+SA0MAy//0ARAAyv8AAEIAnQCnA0wAuQBWAlP/vABiAIX/GADEA0sADACMBEQABgAoBSIAAADEBQAAVf9sBQAAk/7ABPD/x/0mBMH/sQCABSIA9v/bBYX/0gDvBf3+mv+SA0MAy//0ARAAyv8AAEIAnQCnA0wAuQBWAlP/vABiAIX/GgDEA0oADQCMBEIABgAoBSEAAADFBQAAVf9sBQAAk/7ABOz/x/0nBLf/sQCBBSEA9v/cBYX/0ADzBfr+m/+SA0IAx//0AQ4Axv8AAEAAngCmA0sAuQBLAmD/vABXAJL/GgDEA0oADQCMBEIABgAoBSEAAADFBQAAVf9sBQAAk/7ABOz/x/0nBLf/sQCBBSEA9v/cBYX/0ADzBfr+m/+SA0IAx//0AQ4Axv8AAEAAngCmA0sAuQBLAmD/vABXAJL/GgDEA0gADgCLBEAABwAoBSAAAADEBQAAVv9rBQEAlf6/BOP/yv0pBKX/sgCBBR8A9v/dBYT/yQD6BfD+nP+TA0EAw//0AQsAwv8AAD0AnwClA0oAuQA8Anb/ugBIAKj/GgDEA0gADgCLBEAABwAoBSAAAADEBQAAVv9rBQEAlf6/BOP/yv0pBKX/sgCBBR8A9v/dBYT/yQD6BfD+nP+TA0EAw//0AQsAwv8AAD0AnwClA0oAuQA8Anb/ugBIAKj/GgDEA0gADgCLBEAABwAoBSAAAADEBQAAVv9rBQEAlf6/BOP/yv0pBKX/sgCBBR8A9v/dBYT/yQD6BfD+nP+TA0EAw//0AQsAwv8AAD0AnwClA0oAuQA8Anb/ugBIAKj/GwDCA0YADwCKBD0ACAAnBR8AAADEBQAAVv9qBQIAmP68BNz/0f0pBIz/sgCABR0A9v/dBYP/wAAABuP+m/+TAz8Au//0AQUAu/8AADcAnwCiA0oAtgAqApH/tQA2AMP/GwDCA0YADwCKBD0ACAAnBR8AAADEBQAAVv9qBQIAmP68BNz/0f0pBIz/sgCABR0A9v/dBYP/wAAABuP+m/+TAz8Au//0AQUAu/8AADcAnwCiA0oAtgAqApH/tQA2AMP/GgDBA0MAEACJBDoACAAmBR0AAADDBQAAVv9pBQIAnv63BNL/4f0pBGj/sgB/BRsA9v/cBYH/sgAHBtL+m/+TAzwAtv/0Af7/tv8AADAAngCgA0cAsgAdAqT/rwApANb/GgDBA0MAEACJBDoACAAmBR0AAADDBQAAVv9pBQIAnv63BNL/4f0pBGj/sgB/BRsA9v/cBYH/sgAHBtL+m/+TAzwAtv/0Af7/tv8AADAAngCgA0cAsgAdAqT/rwApANb/GgDBA0MAEACJBDoACAAmBR0AAADDBQAAVv9pBQIAnv63BNL/4f0pBGj/sgB/BRsA9v/cBYH/sgAHBtL+m/+TAzwAtv/0Af7/tv8AADAAngCgA0cAsgAdAqT/rwApANb/GgC+A0AAEACGBDcACAAjBRsAAADBBQAAVv9nBQMApv6wBMr/+P0nBEL/sgB9BRkA///SBXH/pQAFBq/+mv+RAzkAsP/0Ae//sf8AACEAnQCcA0QAqQAOAr7/pgAaAPD/GgC+A0AAEACGBDcACAAjBRsAAADBBQAAVv9nBQMApv6wBMr/+P0nBEL/sgB9BRkA///SBXH/pQAFBq/+mv+RAzkAsP/0Ae//sf8AACEAnQCcA0QAqQAOAr7/pgAaAPD/GgC7Az0AEACDBDQACAAhBRoAAAC+BQAAVv9lBQQAtP6kBMH/Hv4iBBr/swB6BRYADwDCBVr/mgD7BYX+mf+PAzcAq//0AeL/rf8AABQAnQCYA0EAogACAtX/nQAOAAYAGgC7Az0AEACDBDQACAAhBRoAAAC+BQAAVv9lBQQAtP6kBMH/Hv4iBBr/swB6BRYADwDCBVr/mgD7BYX+mf+PAzcAq//0AeL/rf8AABQAnQCYA0EAogACAtX/nQAOAAYAGQC3Az0AEQB/BDMACAAdBRoAAAC7BQAAVv9hBQUAxP6XBLz/Rv4aBP3+swB2BRUAGAC3BU7/hADzBWn+mP+MAzgAp//0AdX/qP8AAAcAnACTA0AAmAD2AfX/lAACACcAGQC3Az0AEQB/BDMACAAdBRoAAAC7BQAAVv9hBQUAxP6XBLz/Rv4aBP3+swB2BRUAGAC3BU7/hADzBWn+mP+MAzgAp//0AdX/qP8AAAcAnACTA0AAmAD2AfX/lAACACcAGQC3Az0AEQB/BDMACAAdBRoAAAC7BQAAVv9hBQUAxP6XBLz/Rv4aBP3+swB2BRUAGAC3BU7/hADzBWn+mP+MAzgAp//0AdX/qP8AAAcAnACTA0AAmAD2AfX/lAACACcAGQC6Az0AEQCBBDMACAAfBRoAAAC9BQAAVv9jBQcA0/6SBLb/c/4cBOP+swB4BRMABQDCBWD/UgD/BW/+mP+OAzkApf/9Ab3/p/8JAO//nACVAz8AlAD0AQwAkQAAAD4AGQC6Az0AEQCBBDMACAAfBRoAAAC9BQAAVv9jBQcA0/6SBLb/c/4cBOP+swB4BRMABQDCBWD/UgD/BW/+mP+OAzkApf/9Ab3/p/8JAO//nACVAz8AlAD0AQwAkQAAAD4AGgC8Az4AEgCDBDQACQAhBRoAAAC+BQAAVv9lBQkA4v6NBLP/qP4gBM7+swB6BREA9//LBXD/HwAGBnb+mf+QAzwAp/8GAqv/qf8SAN3/nQCXAz8AkwD0ASMAkQAAAFUAGgC8Az4AEgCDBDQACQAhBRoAAAC+BQAAVv9lBQkA4v6NBLP/qP4gBM7+swB6BREA9//LBXD/HwAGBnb+mf+QAzwAp/8GAqv/qf8SAN3/nQCXAz8AkwD0ASMAkQAAAFUAHAC8Az8AEgCDBDYACQAhBRsAAAC+BQAAVv9lBQsA8f6GBLL/4P4kBML+swB6BRAA7P/QBYH/5v8IBoP+m/+QAzwAsf8WAoX/sv8iALf/nwCYA0AAlAD0ATUAkwAAAGcAHAC8Az8AEgCDBDYACQAhBRsAAAC+BQAAVv9lBQsA8f6GBLL/4P4kBML+swB6BRAA7P/QBYH/5v8IBoP+m/+QAzwAsf8WAoX/sv8iALf/nwCYA0AAlAD0ATUAkwAAAGcAHAC8Az8AEgCDBDYACQAhBRsAAAC+BQAAVv9lBQsA8f6GBLL/4P4kBML+swB6BRAA7P/QBYH/5v8IBoP+m/+QAzwAsf8WAoX/sv8iALf/nwCYA0AAlAD0ATUAkwAAAGcAHQC7A0AAEwCDBDgACgAgBRwAAAC9BQAAVv9kBQ0AAf9/BLP/Gv8pBL/+swB5BQ4A1v/aBa3/q/8LBrH+nP+PAz0Auv8kAmv/uP8wAJ3/oACYAz8AlQD0AT8AlgAAAHEAHQC7A0AAEwCDBDgACgAgBRwAAAC9BQAAVv9kBQ0AAf9/BLP/Gv8pBL/+swB5BQ4A1v/aBa3/q/8LBrH+nP+PAz0Auv8kAmv/uP8wAJ3/oACYAz8AlQD0AT8AlgAAAHEAHQC7A0AAEwCDBDgACgAgBRwAAAC9BQAAVv9kBQ8AD/96BLb/TP8uBMX+swB5BQ4Azv/dBcf/f/8HBtP+nf+OAz0AwP8zAlP/vf8/AIX/oQCYAz4AlgD0AUQAmAAAAHYAHQC7A0AAEwCDBDgACgAgBRwAAAC9BQAAVv9kBQ8AD/96BLb/TP8uBMX+swB5BQ4Azv/dBcf/f/8HBtP+nf+OAz0AwP8zAlP/vf8/AIX/oQCYAz4AlgD0AUQAmAAAAHYAHQC7A0AAEwCCBDoACgAfBR0AAAC9BQAAVv9kBQ8AG/91BLv/ef8yBNH+swB5BQ0AyP/hBev/WP8BBgL/nf+OAzwAx/9AAkD/wv9MAHL/oQCYAz8AlQD0AUgAmAAAAHoAHQC7A0AAEwCCBDoACgAfBR0AAAC9BQAAVv9kBQ8AG/91BLv/ef8yBNH+swB5BQ0AyP/hBev/WP8BBgL/nf+OAzwAx/9AAkD/wv9MAHL/oQCYAz8AlQD0AUgAmAAAAHoAHQC7A0AAEwCCBDoACgAfBR0AAAC9BQAAVv9kBQ8AG/91BLv/ef8yBNH+swB5BQ0AyP/hBev/WP8BBgL/nf+OAzwAx/9AAkD/wv9MAHL/oQCYAz8AlQD0AUgAmAAAAHoAHAC8A0EAEwCDBDsACQAgBR4AAAC9BQAAVv9kBRAAJf9xBML/nf81BOP+swB5BQ0Ax//kBRIAPP/7BTj/m/+QAzwAv/9WAif/uv9iAFn/nwCYAz4AkwD0AUkAlgAAAHsAHAC8A0EAEwCDBDsACQAgBR4AAAC9BQAAVv9kBRAAJf9xBML/nf81BOP+swB5BQ0Ax//kBRIAPP/7BTj/m/+QAzwAv/9WAif/uv9iAFn/nwCYAz4AkwD0AUkAlgAAAHsAGgC9Az8AEgCFBD0ACQAiBR4AAAC/BQAAVv9mBREALf9vBMz/uv83BPj+swB6BQ0AyP/mBSgAKP/2BVv/mf+TAzgArf94AgP/qf+EADT/nQCYAz0AkAD0AUIAkAAAAHQAGgC9Az8AEgCFBD0ACQAiBR4AAAC/BQAAVv9mBREALf9vBMz/uv83BPj+swB6BQ0AyP/mBSgAKP/2BVv/mf+TAzgArf94AgP/qf+EADT/nQCYAz0AkAD0AUIAkAAAAHQAGgC9Az8AEgCFBD0ACQAiBR4AAAC/BQAAVv9mBREALf9vBMz/uv83BPj+swB6BQ0AyP/mBSgAKP/2BVv/mf+TAzgArf94AgP/qf+EADT/nQCYAz0AkAD0AUIAkAAAAHQAGQC9AzkAEQCFBD0ACQAiBR8AAAC/BQAAVv9nBREANP9rBNj/0P81BBD/swB6BQ0Ay//fBUgAGv/pBYr/mf+WAyMAqf+ZAtT+pv+lAAb/mwCWA0IAmgD0ARcAigAAAEcAGQC9AzkAEQCFBD0ACQAiBR8AAAC/BQAAVv9nBREANP9rBNj/0P81BBD/swB6BQ0Ay//fBUgAGv/pBYr/mf+WAyMAqf+ZAtT+pv+lAAb/mwCWA0IAmgD0ARcAigAAAEcAFwC+AzcAEACGBD0ACAAjBR4AAADABQAAVf9pBREAOP9rBOH/3v80BCD/swB6BQ4Az//aBV4AEP/dBa3/lv+XAyEAo/+3Ar7+oP/DAPD+mACWAz8AlgD0ARgAhgAAAEcAFwC+AzcAEACGBD0ACAAjBR4AAADABQAAVf9pBREAOP9rBOH/3v80BCD/swB6BQ4Az//aBV4AEP/dBa3/lv+XAyEAo/+3Ar7+oP/DAPD+mACWAz8AlgD0ARgAhgAAAEcAFQC+AzwADgCGBDwABwAjBR4AAADABQAAVf9pBQ8AO/9pBOv/5v8wBC//sgB5BQ4A0v/WBWwACv/PBcf/lP+VAy0AtP+BAvL+r/+NACP/mACYA0EAiwD0ATUAhAAAAGcAFQC+AzwADgCGBDwABwAjBR4AAADABQAAVf9pBQ8AO/9pBOv/5v8wBC//sgB5BQ4A0v/WBWwACv/PBcf/lP+VAy0AtP+BAvL+r/+NACP/mACYA0EAiwD0ATUAhAAAAGcAFQC+AzwADgCGBDwABwAjBR4AAADABQAAVf9pBQ8AO/9pBOv/5v8wBC//sgB5BQ4A0v/WBWwACv/PBcf/lP+VAy0AtP+BAvL+r/+NACP/mACYA0EAiwD0ATUAhAAAAGcAFAC9Az4ADQCFBDsABwAiBR0AAAC/BQAAVf9pBQ4APf9oBPP/6f8sBDr/sgB4BQ8A1//NBX0ACf+/Bd//k/+TAzMAvv9eAhr/uP9qAEv/lwCYA0IAhwD0AUcAhAAAAHkAFAC9Az4ADQCFBDsABwAiBR0AAAC/BQAAVf9pBQ4APf9oBPP/6f8sBDr/sgB4BQ8A1//NBX0ACf+/Bd//k/+TAzMAvv9eAhr/uP9qAEv/lwCYA0IAhwD0AUcAhAAAAHkAFAC8A0AADQCEBDkABwAhBRwAAAC/BQAAVP9oBQ0APv9mBPz/6P8kBEP/sgB3BQ8A2v/IBYcACf+yBe7/k/+RAzgAwf9CAj//u/9OAHH/lwCXA0MAhQD0AVQAhQAAAIYAFAC8A0AADQCEBDkABwAhBRwAAAC/BQAAVP9oBQ0APv9mBPz/6P8kBEP/sgB3BQ8A2v/IBYcACf+yBe7/k/+RAzgAwf9CAj//u/9OAHH/lwCXA0MAhQD0AVQAhQAAAIYAFQC8A0AADgCDBDcABwAhBRsAAAC+BQAAVf9oBQ0AO/9lBAcA4f8eBEv/sgB3BQ8A3P/FBYwAC/+oBfX/lP+QAzkAwf8xAlj/u/89AIr/mACXA0IAhQD0AVsAhgAAAI0AFQC8A0AADgCDBDcABwAhBRsAAAC+BQAAVf9oBQ0AO/9lBAcA4f8eBEv/sgB3BQ8A3P/FBYwAC/+oBfX/lP+QAzkAwf8xAlj/u/89AIr/mACXA0IAhQD0AVsAhgAAAI0AFQC8A0AADgCDBDcABwAhBRsAAAC+BQAAVf9oBQ0AO/9lBAcA4f8eBEv/sgB3BQ8A3P/FBYwAC/+oBfX/lP+QAzkAwf8xAlj/u/89AIr/mACXA0IAhQD0AVsAhgAAAI0AFwC7Az8ADwCDBDUACAAgBRsAAAC+BQAAVf9mBQwAOf9kBA0A2P8ZBE3/swB4BQ4A3v/EBY8ADf+jBfj/lv+QAzsAv/8jAm//uv8vAKH/mgCWA0EAhgD0AWAAiAAAAJIAFwC7Az8ADwCDBDUACAAgBRsAAAC+BQAAVf9mBQwAOf9kBA0A2P8ZBE3/swB4BQ4A3v/EBY8ADf+jBfj/lv+QAzsAv/8jAm//uv8vAKH/mgCWA0EAhgD0AWAAiAAAAJIAGQC7Az4AEQCCBDMACAAgBRoAAAC+BQAAVf9mBQwAMf9kBBIAxP8WBEv/swB4BQ0A3//DBZEAEP+hBfj/mP+QAzwAt/8ZAoH/tP8lALP/nACWAz8AiAD0AWMAiQAAAJUAGQC7Az4AEQCCBDMACAAgBRoAAAC+BQAAVf9mBQwAMf9kBBIAxP8WBEv/swB4BQ0A3//DBZEAEP+hBfj/mP+QAzwAt/8ZAoH/tP8lALP/nACWAz8AiAD0AWMAiQAAAJUAGgC7AzwAEgCDBDAACQAgBRgAAAC+BQAAVv9lBQ0AKv9lBBUAov8TBD7/swB5BQwA4P/EBZAAFP+kBfL/mf+QAzsArv8SAo7/rf8eAMD/nQCWAzwAiQD0AWMAigAAAJUAGgC7AzwAEgCDBDAACQAgBRgAAAC+BQAAVv9lBQ0AKv9lBBUAov8TBD7/swB5BQwA4P/EBZAAFP+kBfL/mf+QAzsArv8SAo7/rf8eAMD/nQCWAzwAiQD0AWMAigAAAJUAGgC7AzwAEgCDBDAACQAgBRgAAAC+BQAAVv9lBQ0AKv9lBBUAov8TBD7/swB5BQwA4P/EBZAAFP+kBfL/mf+QAzsArv8SAo7/rf8eAMD/nQCWAzwAiQD0AWMAigAAAJUAHAC7AzgAFACDBC0ACgAhBRcAAAC/BQAAVv9lBQ4AIP9nBBYAg/8RBDX/tAB6BQkA4f/EBY0AG/+rBeb/mv+RAzkAqf8OApX/qf8aAMf/ngCVAzcAiQD0AWEAigAAAJMAHAC7AzgAFACDBC0ACgAhBRcAAAC/BQAAVv9lBQ4AIP9nBBYAg/8RBDX/tAB6BQkA4f/EBY0AG/+rBeb/mv+RAzkAqf8OApX/qf8aAMf/ngCVAzcAiQD0AWEAigAAAJMAHQC7AzQAFQCDBCoACgAhBRUAAAC/BQAAV/9mBRAAE/9rBBQAVv8PBCr/tAB7BQUA4f/FBYoAJP+0Bdj/m/+RAzUAqP8LApr/p/8XAMz/nwCVAzMAigD0AVwAigAAAI4AHQC7AzQAFQCDBCoACgAhBRUAAAC/BQAAV/9mBRAAE/9rBBQAVv8PBCr/tAB7BQUA4f/FBYoAJP+0Bdj/m/+RAzUAqP8LApr/p/8XAMz/nwCVAzMAigD0AVwAigAAAI4A"};var Jx=Uint8Array.from(atob(un.points),i=>i.charCodeAt(0)),Zx=new DataView(Jx.buffer),qc=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[7,8],[8,9],[0,10],[10,11],[11,12],[0,13],[13,14],[14,15]],hr=[1,4,5,7,8,10,11,13,14],qu=new P(0,1,0),jc=(i,t)=>new P(...[0,2,4].map(e=>Zx.getInt16((i*un.joints.length+t)*6+e,!0)/1e3));function $x(i){Fi(i,2.4,726573);let t=new Rt(i);t.tube(1187642,0,-.087,0,1.72,.127);for(let e of[.49,.96,1.57])t.ring(e>1?5760753:3302522,0,-.014,0,e);for(let e=0;e<60;e++){let n=e*Math.PI/30;t.box(6019571,1.4*Math.sin(n),-.018,1.4*Math.cos(n),.012,.005,e%5?.053:.143,[0,n,0],!0)}for(let e=-8;e<=8;e++){let n=e*.158,s=1.58+.48*Math.cos(n*3);t.box(1651281,1.64*Math.sin(n),s/2,1.64*Math.cos(n),.089,s,.053,[0,n,0]),t.box(e%2?7657214:6586101,1.64*Math.sin(n),s,1.64*Math.cos(n),.092,.021,.06,null,!0)}Xn(t)}function tv(i){let t=new Ge(1,18,12),e=new Rn(.8,1,1,12),n=un.joints.map((h,A)=>{let f=new kt(t,new be({color:2443107}));return f.scale.setScalar(A===0?.091:.047),i.add(f),f}),s=qc.map(()=>{let h=new kt(e,new be({color:11915234}));return i.add(h),h}),r=hr.map(()=>{let h=new kt(new Ue(.105,.055,.102),new le({color:3011818}));return i.add(h),h}),o=new kt(t,new be({color:14214903}));o.scale.set(.112,.138,.11),i.add(o);let a=new Dn(new $t,new Bn({color:16760659})),c=new ge(new Float32Array(150),3);a.geometry.setAttribute("position",c),a.frustumCulled=!1,i.add(a);function l(h,A){n.forEach((m,g)=>m.position.copy(jc(h,g))),o.position.copy(n[3].position),o.position.y+=.157,qc.forEach(([m,g],p)=>{let d=n[m].position,v=n[g].position,x=v.clone().sub(d),B=s[p];B.position.lerpVectors(d,v,.5);let b=p<3?.102:p===9||p===12?.069:.045;B.scale.set(b,x.length(),b),B.quaternion.setFromUnitVectors(qu,x.normalize()),B.material.color.setHex(p===hr[A]?16755765:12242657);let w=hr.indexOf(p);if(w>=0){let E=r[w];E.position.copy(B.position),E.quaternion.copy(B.quaternion),E.scale.set(b/.041,.7,b/.041),E.material.color.setHex(w===A?16745005:2220782)}});let f=Math.min(50,h+1),u=qc[hr[A]][1];for(let m=0;m<f;m++)jc(h-m,u).toArray(c.array,m*3);c.needsUpdate=!0,a.geometry.setDrawRange(0,f)}return{devices:r,segments:s,pose:l}}function ju(i){let{scene:t,root:e,$:n,aside:s,play:r,redraw:o}=i;$x(t);let{devices:a,segments:c,pose:l}=tv(t),h=0,A=1,f=4,u=!0,m=["\u80F8\u90E8","\u5DE6\u4E0A\u81C2","\u5DE6\u524D\u81C2","\u53F3\u4E0A\u81C2","\u53F3\u524D\u81C2","\u5DE6\u5927\u817F","\u5DE6\u5C0F\u817F","\u53F3\u5927\u817F","\u53F3\u5C0F\u817F"];s.innerHTML=`<small>WS63\u3000/\u3000\u5B9E\u5F55\u56DE\u653E</small><h2>\u4EBA\u4F53\u52A8\u6355</h2>
    <p>2026.07.18\u3000\xB7\u3000498 \u5E27\u3000\xB7\u300060 Hz</p>
    ${ln("\u56DE\u653E\u5E27",1,un.frames,1,1,"frame")}
    <div class="row"><b>\u9009\u62E9\u8EAB\u4F53\u90E8\u4F4D</b><span>\u70B9\u51FB\u53D1\u5149\u8282\u70B9</span></div>
    ${ui("joint",m)}
    <strong class="segment"></strong><canvas class="pose-chart" width="600" height="198" aria-label="\u6240\u9009\u9AA8\u6BB5\u4E0E\u7AD6\u76F4\u65B9\u5411\u7684\u5939\u89D2\u53D8\u5316"></canvas>
    <p>\u4E5D\u8DEF\u59FF\u6001\u7ECF\u7F51\u5173\u6C47\u5165\u9AA8\u67B6\u3002\u9EC4\u7EBF\u8DDF\u968F\u6240\u9009\u9AA8\u6BB5\u672B\u7AEF\uFF0C\u66F2\u7EBF\u662F\u8FD9\u4E00\u6BB5\u4E0E\u7AD6\u76F4\u5411\u4E0A\u65B9\u5411\u7684\u5939\u89D2\u3002</p>
    <p>\u6309\u5B9E\u5F55 BVH \u5173\u8282\u5750\u6807\u91CD\u5EFA\uFF0C\u5934\u90E8\u4E3A\u793A\u610F\u3002\u53D1\u5149\u5757\u8868\u793A\u5BF9\u5E94\u9AA8\u6BB5\u3002</p>`,n(".local-controls").innerHTML='<button class="prev">\u4E0A\u4E00\u5E27</button><button class="next">\u4E0B\u4E00\u5E27</button><button class="speed">1\xD7</button>';let g=n(".pose-chart").getContext("2d"),p=n('[data-input="frame"]'),d=hr.map(B=>Array.from({length:un.frames},(b,w)=>{let[E,R]=qc[B];return jc(w,R).sub(jc(w,E)).angleTo(qu)*180/Math.PI}));function v(B){h=Re.clamp(B,0,un.frames-1),u=!0,r(!1)}function x(B){f=B,Yn(e,"joint",f),u=!0,o()}return x(f),n(".prev").onclick=()=>v(Math.floor(h)-1),n(".next").onclick=()=>v(Math.floor(h)+1),n(".speed").onclick=B=>{A=A===1?.25:A===.25?.5:1,B.target.textContent=A+"\xD7"},p.oninput=()=>v(+p.value-1),e.querySelectorAll("[data-joint]").forEach(B=>B.onclick=()=>x(+B.dataset.joint)),{auto:!0,reset:()=>v(0),startLabel:"\u64AD\u653E",pick(B){let b=B.intersectObjects([...a,...c],!1)[0]?.object;if(!b)return;let w=a.includes(b)?a.indexOf(b):hr.indexOf(c.indexOf(b));w>=0&&x(w)},update(B){if(B&&(h=(h+B*A/un.seconds)%un.frames),!u&&!B)return!1;u=!1;let b=Math.floor(h),w=d[f];l(b,f),p.value=b+1,Jt(n('[data-value="frame"]'),b+1+" / "+un.frames),Jt(n(".segment"),m[f]+"\u3000"+w[b].toFixed(1)+"\xB0"),Jt(n(".scene-tag"),"BVH\u3000/\u3000"+(b*un.seconds).toFixed(2)+" s"),Jt(n(".hud-note"),m[f]+"\u3000\xB7\u3000\u62D6\u52A8\u65CB\u8F6C\u89C2\u5BDF"),g.fillStyle="#051324",g.fillRect(0,0,600,198),g.strokeStyle="#2c536b",g.lineWidth=1;for(let E=0;E<9;E++)g.beginPath(),g.moveTo(E*75,0),g.lineTo(E*75,198),g.stroke();return g.beginPath(),g.strokeStyle="#54e3d0",g.lineWidth=3,w.forEach((E,R)=>g.lineTo(R*600/(un.frames-1),190-E)),g.stroke(),g.fillStyle="#ffd070",g.fillRect(b*600/(un.frames-1),0,3,198),!0},shot(B,b){return B===1?{focus:a[f].position.toArray(),distance:1.59,yaw:2.69,pitch:.14}:{focus:[0,.88,0],distance:(B===2?4.9:3.45)*Math.max(1,.72/b),yaw:2.72,pitch:.16}}}}var ev={aic:ku,ball:Gu,robo:Yu,ws63:ju},nv={aic:["\u65C1\u89C2","\u8F66\u8F7D","\u4FEF\u89C6"],ball:["\u65C1\u89C2","\u8F66\u8F7D","\u4FEF\u89C6"],robo:["\u65C1\u89C2","\u8F66\u8F7D","\u4FEF\u89C6"],ws63:["\u5168\u8EAB","\u8FD1\u666F","\u4FEF\u89C6"]};function iv(i){let t=new Set;i.traverse(e=>{(e.isInstancedMesh||e.isLight&&e.dispose)&&t.add(e),e.geometry&&t.add(e.geometry);for(let n of[e.material].flat())n&&(n.map&&t.add(n.map),t.add(n))});for(let e of t)e.dispose();i.clear()}function Ku(i,t,e,{exit:n,switchTo:s,archive:r}){t.innerHTML=`<div class="mission-bar">
    <button class="exit" aria-label="\u9000\u51FA\u4F53\u9A8C">${Ln("back")} <span>\u8FD4\u56DE</span></button>
    <div class="subjects">${Rc.map(N=>`<button data-place="${N.id}" aria-pressed="${N.id===e}">${N.short}</button>`).join("")}</div>
    <button class="archive" aria-label="\u6280\u672F\u6863\u6848">${Ln("cube")} <span>\u6280\u672F\u6863\u6848</span></button>
    </div><div class="mission-body">
      <div class="arena">
        <div class="screen" tabindex="0" aria-label="\u62D6\u52A8\u65CB\u8F6C\u573A\u5730\uFF0C\u6EDA\u8F6E\u7F29\u653E"></div>
        <div class="switches">${nv[e].map((N,D)=>`<button data-view="${D}">${N}</button>`).join("")}</div>
        <div class="scene-tag"></div><div class="hud-note"></div>
        <div class="transport">
          <button class="run"></button><button class="reset" aria-label="\u91CD\u65B0\u5F00\u59CB">\u91CD\u7F6E</button>
          <div class="local-controls"></div>
        </div>
      </div>
      <aside class="instruments"></aside>
    </div>`,t.dataset.place=e;let o=N=>t.querySelector(N),a=o(".screen"),c=o(".run"),l=o("aside");o(".exit").onclick=n,o(".archive").onclick=r,t.querySelectorAll("[data-place]").forEach(N=>N.onclick=()=>{N.dataset.place!==e&&s(N.dataset.place)});let h=new ci,A=new ye(43,1,.006,140),f=new AbortController,u=!1,m,g=0,p=0,d=!1,v,x=!0,B=1,b=0,w=0;function E(N){d=N;let D=N?"\u6682\u505C":y?.ended?.()?"\u518D\u6765\u4E00\u6B21":y?.startLabel||"\u5F00\u59CB";c.innerHTML=Ln(N?"pause":"play")+D,c.setAttribute("aria-label",D),x=!0}function R(N){p=N,b=w=0,B=1,x=!0,t.querySelectorAll("[data-view]").forEach(D=>D.setAttribute("aria-pressed",String(+D.dataset.view===p))),o(".arena").dataset.view=p}let y;y=ev[e]({scene:h,root:t,$:o,aside:l,play:E,setView:R,redraw:()=>x=!0,get running(){return d},get view(){return p},signal:f.signal});let _=()=>{y.ended?.()&&y.reset(),E(!d)};c.onclick=_,o(".reset").onclick=()=>{y.reset(),R(0),E(!1)},t.querySelectorAll("[data-view]").forEach(N=>N.onclick=()=>R(+N.dataset.view)),R(0),E(!!y.auto),a.onpointerdown=N=>{a.setPointerCapture(N.pointerId),v={x:N.clientX,y:N.clientY,travel:0}},a.onpointermove=N=>{if(!v||!a.hasPointerCapture(N.pointerId))return;let D=N.clientX-v.x,G=N.clientY-v.y;v.travel+=Math.hypot(D,G),v.x=N.clientX,v.y=N.clientY,p===2&&v.travel>5&&R(0),b-=D*.008,w=Re.clamp(w+G*.006,-1.23,1.1),x=!0},a.onpointerup=N=>{if(v&&v.travel<6&&y.pick){let D=a.getBoundingClientRect(),G=new ns;G.setFromCamera({x:(N.clientX-D.left)*2/D.width-1,y:1-(N.clientY-D.top)*2/D.height},A),y.pick(G),x=!0}v=null},a.onlostpointercapture=()=>v=null,a.onwheel=N=>{N.preventDefault(),B=Re.clamp(B*Math.exp(N.deltaY*.001),.38,1.65),x=!0};function T(){if(!u)return;let N=a.clientWidth,D=a.clientHeight;!N||!D||(i.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(19e5/(N*D)))),i.setSize(N,D,!1),A.aspect=N/D,x=!0)}let U=new ResizeObserver(T);U.observe(a);let H=new P;function z(){let{focus:N=[0,0,0],distance:D,yaw:G=0,pitch:rt=.77,eye:pt,look:K,fov:ot=42}=y.shot(p,A.aspect);if(A.fov=pt?Math.min(126,ot*B):ot,A.updateProjectionMatrix(),pt)A.position.copy(pt),A.lookAt(K),A.rotateY(b),A.rotateX(-w);else{H.set(...N);let nt=p===2?1e-5:Math.PI/2-Re.clamp(rt+w,.072,1.55);A.position.setFromSphericalCoords(D*B,nt,p===2?0:G+b).add(H),A.lookAt(H)}}function F(N){if(!u)return;m=requestAnimationFrame(F);let D=Math.max(0,Math.min(.22,(N-g)*.001));if(g=N,!d&&!x){y.idle?.(D);return}(y.update(d?D:0,D)||x||d)&&(z(),i.render(h,A),y.overlay?.(A),x=!1)}function k(N){N!==u&&(u=N,cancelAnimationFrame(m),N&&(a.append(i.domElement),i.shadowMap.enabled=!0,i.shadowMap.type=Ys,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,g=performance.now(),T(),m=requestAnimationFrame(F)))}return{active:k,escape(){return t.classList.contains("expanded")?(o(".enlarge").click(),!0):!1},key(N){t.classList.contains("expanded")||(N.code==="KeyV"&&R((p+1)%3),N.code==="Space"&&!N.target.closest("button,input,select")&&(N.preventDefault(),_()))},dispose(){k(!1),f.abort(),U.disconnect(),y.dispose?.(),iv(h),i.renderLists.dispose(),t.replaceChildren(),t.classList.remove("expanded")}}}function Ju(i,t){let e=new Rt(i);e.node.position.set(27,0,-45),e.node.rotation.y=-.46,e.tube(3625317,0,-3.7,0,7.551,6),e.tube(4949088,0,-.596,0,7.621,.57),e.cone(6903654,0,-11,0,7.5,13,[0,0,Math.PI]);let n=2311773,s=16773070;for(let l of[-1,1])for(let h of[-1,1])e.beam(n,[0,13,1.5*l],[h*5,-.31,3*l],.361),e.beam(s,[0,12,1.8*l],[h*3.69,-.284,3.2*l],.163);e.tube(n,0,13,0,1.133,4.983,[Math.PI/2,0,0]),e.tube(16760657,0,13,0,.785,5.06,[Math.PI/2,0,0],!0),e.finish();let r=10.571,o=new Rt(e.node),a=[];for(let l of[-1,1])o.ring(s,0,0,l*.87,r,[0,0,0],!1),o.ring(16765040,0,0,l*.87,r*.84,[0,0,0]);for(let l=0;l<14;l++){let h=l*Math.PI/7,A=Math.sin(h)*r,f=Math.cos(h)*r;for(let g of[-1,1])o.beam(s,[0,0,.87*g],[A,f,.87*g],.058),o.beam(n,[A,f,g*.87],[.84*r*Math.sin(h+.449),.84*r*Math.cos(h+.449),g*.87],.083);o.beam(n,[A,f,-1.08],[A,f,1.08],.098);let u=new Rt(e.node),m=[14961975,169097,16757059,3630755][l%4];u.tube(n,0,-.43,0,.066,.86),u.box(16772028,0,-1.41,0,1.56,1.51,1.801),u.box(m,0,-1.993,0,1.682,.718,1.889),u.box(m,0,-.658,0,1.865,.215,2.016),u.box(1594738,0,-1.186,0,1.314,.728,1.83);for(let g of[-1,1])u.box(s,g*.28,-1.194,0,.054,.728,1.853);a.push(u.finish())}let c=o.finish();c.position.y=13,t.push(l=>{let h=l*.107;c.rotation.z=-h,a.forEach((A,f)=>{let u=h+f*Math.PI/7;A.position.set(Math.sin(u)*r,13+Math.cos(u)*r,0)})})}function Zu(i,t){let e=new Rt(i);e.orb(16770221,0,0,0,6.54,2.16,2.15),e.orb(12994862,0,.063,0,6.599,.618,2.213);for(let s of[-1,1]){e.box(14112818,-5.15,1.285*s,0,2.451,1.454,.151,[0,0,-.42*s]),e.box(2179936,0,-2.136,s*.473,2.66,.674,.075);for(let r=-2;r<=2;r++)e.box(16770456,r*.472,-2.071,s*.526,.336,.314,.056,null,!0)}e.box(2050140,0,-2.254,0,2.775,.91,.964),ve(e.node,"LEVI EXPRESS",{x:0,y:.16,z:2.247,width:4.6,height:.738});let n=e.finish();t.push(s=>{let r=s*.041+3.05;n.position.set(41*Math.sin(r),13+Math.sin(s*.263)*1.16,41*Math.cos(r)),n.rotation.y=r})}var Qn=1655642,ps=16773061,Kc=13077831;var sv=5474377,$u=[15163703,1473137,13992726,10962772,2458762,4741550],rv=["AIC","ROBOCUP","TI  /  H","AWARDS","LEVI","WS63"];function ov(i,t,e){let n=$u[e];for(let s of[-1,1]){let r=3.41*s;i.tube(Qn,r,2.87,0,.172,5.74),i.tube(ps,r,.62,0,.26,1.21),i.tube(Kc,r,1.27,0,.32,.18),i.tube(n,r,4.67,0,.251,.98),i.cone(Qn,r,5.77,0,.514,.8),i.orb(16771976,r,6.24,0,.164,.164,.164,!0),i.beam(Qn,[r,3.65,0],[s*1.94,5.21,0],.084),i.beam(Kc,[r,4.16,0],[s*2.57,5.19,0],.062),i.box(Qn,r,2.96,0,.9,1.217,.362),ve(i.node,"0"+(e+1),{width:1.35,height:.71,x:r,y:2.996,z:.19,color:"#ffea9a",size:110});for(let o=0;o<5;o++)i.orb(16773023,s*(2.2+.207*o),4.92,.02,.081,.081,.081,!0)}i.box(Qn,0,5.156,0,7.63,.374,.469),i.box(ps,0,5.35,0,7.73,.094,.58),i.box(n,0,5.49,0,7.523,.269,.649),i.box(Qn,0,5.196,0,4.27,1.352,.601);for(let s of[4.54,5.864])i.box(Kc,0,s,0,4.36,.086,.656);for(let s of[-1,1])ve(i.node,t.site,{width:3.91,height:.83,y:5.364,z:.325*s,yaw:s>0?0:Math.PI,size:91}),ve(i.node,rv[e],{width:1.862,height:.332,y:4.842,z:.328*s,yaw:s>0?0:Math.PI,color:"#ffcf66"})}function av(i,t,e,n){i.tube(7160373,t,n*.22,e,n*.062,n*.46);for(let s=0;s<4;s++)i.cone([1526102,1861206,3375452,6463850][s],t,n*(.399+s*.181),e,n*(.274-.036*s),n*.46)}function cv(i,t,e,n,s){i.box(Qn,t,1,e,2.471,2.1,1.816),i.box(ps,t,2.118,e,2.51,.293,1.96),i.box(3240836,t,1.49,e+.919,2.021,.96,.028),i.box(Kc,t,.955,e+1.094,2.61,.109,.586);for(let r of[-1,1])i.box(11430210,t+r*1.06,1.623,e+.948,.096,1.456,.071);for(let r=-3;r<=3;r++){let o=t+r*.387,a=r%2?n:ps;i.box(a,o,2.353,e+.816,.39,.111,1.636,[.267,0,0]),i.box(a,o,2.009,e+1.578,.39,.29,.087),i.box(r%3?16767876:5560778,o,.621,e+.91,.16,.158,.061,null,!0)}for(let r=0;r<5;r++){let o=t-.91+r*.442;i.tube(r%2?n:ps,o,1.133,e+1.14,.111,.244),i.tube(Qn,o,1.255,e+1.14,.115,.033)}ve(i.node,s%2?"COFFEE":"TICKETS",{x:t,y:1.644,z:.946+e,width:1.63,height:.379,color:"#fff2bf"})}function lv(i,t,e,n){let s=new Rt(i);s.node.position.set(t.x,0,t.z),s.node.rotation.y=-t.angle;let r=$u[e];cv(s,e%2?8.79:-8.79,-4.412,r,e);for(let a of[-1,1]){for(let c=0;c<6;c++){let l=(.773+.103*c)*a;av(s,10.51*Math.sin(l),-10.51*Math.cos(l),2.61+n()*3.161)}for(let c=-3;c<=4;c++){let l=c*1.18;s.box(3241579,a*9.83,.304,l,1.378,.602,1.179),s.rock(sv,a*9.83,.77,l,.672,.45,.674);for(let h=0;h<4;h++)s.rock(h%2?r:ps,a*9.83+n()-.5,1.123+n()*.142,l+n()-.5,.137,.132,.156)}for(let c of[-1,1])s.box(Qn,a*9.257,.326,.96*c,.491,.652,.098);for(let c=0;c<3;c++)s.box(12151358,a*(9.24+c*.189),.613,0,.165,.095,2.56);s.box(14518612,a*9.761,1.058,0,.1,.618,2.54);for(let c=-9;c<=9;c++)s.box(c%2?r:ps,a*7.31,.009,c*.453,.18,.024,.387)}for(let a=-3;a<=3;a++){let c=a*.235;s.box(r,c,.029,4.18,.116,.024,.368,[0,-.66*Math.sign(a),0])}s.finish(!0);let o=new Rt(i);o.node.position.set(t.x*30.1/46,0,t.z*30.1/46),o.node.rotation.y=-t.angle,ov(o,t,e),o.finish(!0)}function hv(i,t){let e=new Rt(i);for(let n=0;n<54;n++){let s=n*Math.PI/27,r=88+t()*18,o=r*Math.sin(s),a=r*Math.cos(s),c=5+t()*17+7*Math.cos(s*6),l=4.2+t()*5,h=(A,f,u,m,g,p=0,d=!1)=>{e.box(A,o+Math.sin(s)*p,f,a+Math.cos(s)*p,u,m,g,[0,s,0],d)};h(n%3?5145241:5736610,c/2-5,l,c+10,5.3),h(15189657,c+.264,l+.44,.55,5.89),h(Qn,c+1,l*.61,1.045,3);for(let A=1;A<c-1;A+=2.03)h(2643322,A,l*.874,1.221,.135,-2.659),t()<.58&&h(n%3?16768917:9562094,A,l*.75,.393,.106,-2.746,!0);n%3===0&&e.tube(Qn,o,c+2.974,a,.113,4.3)}e.finish()}function Av(i){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=hs(246);e.fillStyle="#958475",e.fillRect(0,0,1024,1024);for(let o=0;o<16;o++)for(let a=-1;a<9;a++){let c=a*128+o%2*64,l=o*64;e.fillStyle=["#e4c8a0","#e9cfa8","#dec39c","#e6caa5"][Math.floor(n()*4)],e.fillRect(c+1,l+1,126,62),e.fillStyle="#fff0d3",e.fillRect(c+2,l+1,122,1)}let s=new Pn(t);s.colorSpace=Me,s.wrapS=s.wrapT=Ls,s.repeat.set(3.2,3.2),s.anisotropy=8;let r=new kt(new $i(20.4,144),new be({map:s,roughness:.91}));r.rotation.x=-Math.PI/2,r.position.y=.004,r.receiveShadow=!0,i.add(r)}function td(i,t){let e=hs(2609);Av(i),hv(i,e),Te.forEach((s,r)=>lv(i,s,r,e));let n=new Rt(i);for(let[s,{x:r,z:o}]of sr.entries())for(let a=0;a<110;a++){let c=e()*2*Math.PI,l=Math.sqrt(e())*3.14,h=4.9+e()*1.37+(3.14-l)*.53;n.rock(s%2?[15693421,16360582,16281938][a%3]:[15903026,16765010,11713847][a%3],r+l*Math.sin(c),h,o+l*Math.cos(c),.33+e()*.4,.351,.538,[e(),c,e()])}n.finish(),Ju(i,t),Zu(i,t)}var _o=go.filter((i,t)=>t%3===2);function fv(i){return i.ground?_o.findIndex(t=>Math.abs(t.height-i.y)<.02&&Math.hypot(i.x-t.x,i.z-t.z)<=t.radius):-1}function uv(){let i=new Ws;for(let e=0;e<10;e++){let n=e*Math.PI/5,s=e%2?.212:.487;i[e?"lineTo":"moveTo"](s*Math.sin(n),s*Math.cos(n))}i.closePath();let t=new Zr(i,{depth:.093,bevelThickness:.031,bevelSize:.026,bevelSegments:2});return new kt(t,new be({color:16765262,emissive:14046976,emissiveIntensity:.48,metalness:.3,roughness:.33}))}function ed(i){let t=_o.map(A=>{let f=uv();return i.add(f),f.position.set(A.x,A.height+1.13,A.z),f}),e=document.querySelector("#star-count"),n=new ge(new Float32Array(432),3),s=new $t;s.setAttribute("position",n);let r=new Di({color:16767827,map:Li(),transparent:!0,size:.374,depthWrite:!1}),o=new Zi(s,r);o.visible=!1,o.frustumCulled=!1,i.add(o);let a=new P,c=0,l=0;function h(){let A=l===_o.length,f=A?13:3.7;if(r.size=A?.848:.38,r.opacity=1-c/(A?3.8:1.53),r.opacity<=0){o.visible=!1;return}for(let u=0;u<n.count;u++){let m=u*2.39996,g=(.4+Math.sin(u*45)*.21)*c*f;n.setXYZ(u,a.x+g*Math.sin(m),a.y+f*(.6+.37*Math.sin(u*33))*c-3.8*c**2,a.z+g*Math.cos(m))}n.needsUpdate=!0}return(A,f,u)=>{if(t.forEach((g,p)=>{g.visible&&(g.rotation.y=A*1.74+p,g.position.y=_o[p].height+1.14+.113*Math.sin(A*3+p))}),o.visible&&(c+=f,h()),!u)return;let m=fv(u);m<0||!t[m].visible||(t[m].visible=!1,l++,e.textContent=l===_o.length?"\u2605 \u5168\u90E8\u96C6\u9F50":"\u2605 "+l+" / 6",f>0&&(c=0,a.copy(t[m].position),o.visible=!0,h()))}}function dv(i,t){i.shadowMap.enabled=!0,i.shadowMap.type=Ys,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,t.castShadow=!0;let e=matchMedia("(pointer:coarse)").matches?1024:2048;t.shadow.mapSize.set(e,e);let n=t.shadow.camera;Object.assign(n,{left:-61,right:61,top:61,bottom:-61,near:.5,far:220}),t.shadow.bias=-25e-5,t.shadow.normalBias=.052,t.shadow.intensity=.8,n.updateProjectionMatrix()}function pv(i){let t=new ci,e=[],n=Li();t.background=new Ot(16768956),t.fog=new Ji(16770512,.0074),t.add(new li(16775149,10993628,1.58));let s=new Hn(16768170,2.19);s.position.set(65,81,-50),t.add(s),dv(i,s);let r=new Hn(16773859,.59);r.position.set(-8,7,12),t.add(r),iu(t,e),su(t,e);let o=hu(t,e);return mu(t,n,e),lu(t,n,e),vu(t,n,e),td(t,e),t.traverse(a=>{a.isMesh&&a.material?.isMeshStandardMaterial&&(a.receiveShadow=!0)}),{scene:t,updates:e,carriage:o}}window.createEngine=()=>{let i=new Tc({alpha:!0,antialias:!0,powerPreference:"high-performance"});return{cover:()=>Su(i),map:(...t)=>mv(i,...t),mission:(...t)=>Ku(i,...t)}};function mv(i,t,e,n){let s=document.createElement("div");s.className="walk-canvas",t.append(s);let r=new ye(68,1,.075,480),{scene:o,updates:a,carriage:c}=pv(i),l=ou(c,r,s),h=ed(o),A=!1,f=!1,u=!1,m,g=0,p=0,d=0,v=0,x=matchMedia("(prefers-reduced-motion: reduce)"),B=xu(e,r,n,G=>{k(G),b.lock()}),b=gu(r,s,{pick:B.pick,interact:B.interact,mouseMode:B.mouseMode,pause:()=>n("pause")}),w=0,E=0,R=1,y=0,_=0;function T(){return Math.min(devicePixelRatio||1,1.65,Math.sqrt(21e5/(d*v)))*R}function U(G){if(G<=0||(w++,E+=G,w<5||E<1.1))return;_=Math.round(w/E);let rt=R;_<32?(R=Math.max(.54,R*(_<16?.73:.88)),y=0):_>56?++y>=5&&(R=Math.min(1,R+.09),y=0):y=0,rt!==R&&i.setPixelRatio(T()),w=E=0}function H(){if(f&&(d=t.clientWidth,v=t.clientHeight,!(!d||!v)&&(i.setPixelRatio(T()),i.setSize(d,v,!1),r.aspect=d/v,r.fov=u?54:A?71:d<v?77:68,r.near=u?1:.075,r.updateProjectionMatrix(),o.fog.density=u?.0038:A?.0056:.0074,u))){let G=Math.max(154,145/r.aspect);r.far=G+300,r.updateProjectionMatrix(),r.position.set(0,G*.86,G*.51+8),r.lookAt(0,0,8)}}function z(G){u=G,B.flight(G),b.enable(f&&!u&&!A),H()}function F(G){A=G,l.show(G),z(!1),G||(b.visit(l.station),f&&b.lock())}function k(G){A&&(A=!1,l.show(!1),b.enable(f)),u&&z(!1),b.visit(G)}function N(G){if(!f)return;m=requestAnimationFrame(N);let rt=(G-g)/1e3;U(rt);let pt=Math.max(0,Math.min(rt,.24));g=G,b.move(pt);let K=x.matches&&!A?0:pt;p+=K;for(let ot of a)ot(p,K,r);h(p,K,u||A?null:b.position),A&&l.move(),i.render(o,r),A||B.update(d,v)}function D(G){f!==G&&(f=G,b.enable(G&&!u&&!A),cancelAnimationFrame(m),G&&(s.append(i.domElement),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,H(),g=performance.now(),m=requestAnimationFrame(N)))}return window.addEventListener("resize",H),{active:D,visit:k,lock:b.lock,toggleRide(){F(!A)},toggleFly(){A&&(A=!1,l.show(!1)),z(!u),u||b.lock()},get fps(){return _},setGain:b.setGain,get gain(){return b.gain}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
