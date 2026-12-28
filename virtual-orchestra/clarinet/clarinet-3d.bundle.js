var Clarinet3D=(()=>{var Oa=Object.defineProperty;var iu=Object.getOwnPropertyDescriptor;var ru=Object.getOwnPropertyNames;var su=Object.prototype.hasOwnProperty;var au=(i,e)=>{for(var t in e)Oa(i,t,{get:e[t],enumerable:!0})},ou=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ru(e))!su.call(i,r)&&r!==t&&Oa(i,r,{get:()=>e[r],enumerable:!(n=iu(e,r))||n.enumerable});return i};var lu=i=>ou(Oa({},"__esModule",{value:!0}),i);var Uf={};au(Uf,{createClarinet:()=>Df});var $n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var cu=0,Gl=1,xa=2;var dh=5,Xi=100,hu=101,uu=102;var ph=104,du=200,Ma=201,pu=202,fu=203,vo=204,_o=205,mu=206,gu=207,vu=208,_u=209,yu=210,xu=211,Mu=212,bu=213,Su=214,wu=0,Eu=1,Tu=2,Au=3,Ru=4,Cu=5,Pu=6,Lu=7;var fh=0;var mh=5;var gh=7;var vh=300,wr=301,Er=302,yo=303,xo=304,ba=306,$r=1e3,Qr=1001,Mo=1002,qn=1003,Iu=1004;var _s=1005;var fi=1006,Fa=1007;var yr=1008;var Di=1009,_h=1010,yh=1011,es=1012,Wl=1013,Zi=1014,mi=1015,fs=1016,jl=1017,Xl=1018,Tr=1020,xh=35902,Mh=1021,bh=1022,ni=1023,Sh=1024,wh=1025,ts=1026,Ar=1027,Eh=1028,ql=1029,Th=1030,Yl=1031;var Zl=1033,Xs=33776,qs=33777,Ys=33778,Zs=33779,bo=35840,So=35841,wo=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37808,Po=37809,Lo=37810,Io=37811,Do=37812,Uo=37813,No=37814,Oo=37815,Fo=37816,Bo=37817,zo=37818,ko=37819,Vo=37820,Ho=37821,Ks=36492,Go=36494,Wo=36495,Ah=36283,jo=36284,Xo=36285,qo=36286;var Js=2300,Yo=2301,Ba=2302,lc=2400,cc=2401,hc=2402;var vr="",Sn="srgb",Ur="srgb-linear",Sa="linear",Vt="srgb";var rr=7680;var Du=512,Uu=513,Nu=514,Ou=515,Fu=516,Bu=517,zu=518,ku=519,uc=35044;var dc="300 es",Rr=2e3,$s=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,Mr=Math.PI/180,ns=180/Math.PI;function tr(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mn[255&i]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[255&e]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[63&t|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[255&n]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function rn(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function Yr(i,e,t){return(1-t)*i+t*e}function _r(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var wa={DEG2RAD:Mr,RAD2DEG:ns,generateUUID:tr,clamp:rn,euclideanModulo:Zo,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Yr,damp:function(i,e,t,n){return Yr(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(Zo(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Mr},radToDeg:function(i){return i*ns},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),f=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*f,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*f,a*c);break;case"ZYZ":i.set(l*f,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Mn,denormalize:_r},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],_=r[0],m=r[3],g=r[6],v=r[1],y=r[4],w=r[7],T=r[2],E=r[5],z=r[8];return s[0]=o*_+a*v+l*T,s[3]=o*m+a*y+l*E,s[6]=o*g+a*w+l*z,s[1]=c*_+h*v+u*T,s[4]=c*m+h*y+u*E,s[7]=c*g+h*w+u*z,s[2]=d*_+p*v+f*T,s[5]=d*m+p*y+f*E,s[8]=d*g+p*w+f*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new bt;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vu(){let i=Qs("canvas");return i.style.display="block",i}var fc={};function qr(i){i in fc||(fc[i]=!0,console.warn(i))}var Ct={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Vt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vr?Sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function br(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var mc=[.64,.33,.3,.6,.15,.06],gc=[.2126,.7152,.0722],vc=[.3127,.329],_c=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),sr;Ct.define({[Ur]:{primaries:mc,whitePoint:vc,transfer:Sa,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:gc,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:mc,whitePoint:vc,transfer:Vt,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:gc,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var Ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{sr===void 0&&(sr=Qs("canvas")),sr.width=e.width,sr.height=e.height;let n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=255*gi(s[o]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*gi(t[n]/255)):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hu=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ka(r[o].image)):s.push(ka(r[o]))}else s=ka(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gu=0,Dn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=tr(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null,Dn.DEFAULT_MAPPING=vh,Dn.DEFAULT_ANISOTROPY=1;var Xt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,w=(p+1)/2,T=(g+1)/2,E=(h+d)/4,z=(u+_)/4,j=(f+m)/4;return y>w&&y>T?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=E/n,s=z/n):w>T?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=E/r,s=j/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=z/s,r=j/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Dn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],p=s[o+1],f=s[o+2],_=s[o+3];if(a===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(a===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==f){let m=1-a,g=l*d+c*p+h*f+u*_,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,g*v);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let w=a*v;if(l=l*m+d*w,c=c*m+p*w,h=h*m+f*w,u=u*m+_*w,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],p=s[o+2],f=s[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new B,xc=new vn,Rn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),xs.subVectors(this.max,Vr),ar.subVectors(e.a,Vr),or.subVectors(e.b,Vr),lr.subVectors(e.c,Vr),Ei.subVectors(or,ar),Ti.subVectors(lr,or),zi.subVectors(ar,lr);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-zi.z,zi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,zi.z,0,-zi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-zi.y,zi.x,0];return!!Ha(t,ar,or,lr,xs)&&(t=[1,0,0,0,1,0,0,0,1],!!Ha(t,ar,or,lr,xs)&&(Ms.crossVectors(Ei,Ti),t=[Ms.x,Ms.y,Ms.z],Ha(t,ar,or,lr,xs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Gn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,ys=new Rn,ar=new B,or=new B,lr=new B,Ei=new B,Ti=new B,zi=new B,Vr=new B,xs=new B,Ms=new B,ki=new B;function Ha(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ki.fromArray(i,s);let a=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wu=new Rn,Hr=new B,Ga=new B,ri=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Ga)),this.expandByPoint(Hr.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new B,Wa=new B,bs=new B,Ai=new B,ja=new B,Ss=new B,Xa=new B,_i=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wa.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Wa);let s=.5*e.distanceTo(t),o=-this.direction.dot(bs),a=Ai.dot(this.direction),l=-Ai.dot(bs),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wa).addScaledVector(bs,d),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),r=hi.dot(hi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r?null:((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r?null:((a>n||n!=n)&&(n=a),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,r,s){ja.subVectors(t,e),Ss.subVectors(n,e),Xa.crossVectors(ja,Ss);let o,a=this.direction.dot(Xa);if(a>0){if(r)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}Ai.subVectors(this.origin,e);let l=o*this.direction.dot(Ss.crossVectors(Ai,Ss));if(l<0)return null;let c=o*this.direction.dot(ja.cross(Ai));if(c<0||l+c>a)return null;let h=-o*Ai.dot(Xa);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,p,f,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,p,f,_,m)}set(e,t,n,r,s,o,a,l,c,h,u,d,p,f,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d+_*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Xu)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ri.crossVectors(n,Ln),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ri.crossVectors(n,Ln)),Ri.normalize(),ws.crossVectors(Ln,Ri),r[0]=Ri.x,r[4]=ws.x,r[8]=Ln.x,r[1]=Ri.y,r[5]=ws.y,r[9]=Ln.y,r[2]=Ri.z,r[6]=ws.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],_=n[6],m=n[10],g=n[14],v=n[3],y=n[7],w=n[11],T=n[15],E=r[0],z=r[4],j=r[8],k=r[12],Q=r[1],ne=r[5],ie=r[9],de=r[13],re=r[2],Ae=r[6],be=r[10],ke=r[14],Ue=r[3],ct=r[7],F=r[11],L=r[15];return s[0]=o*E+a*Q+l*re+c*Ue,s[4]=o*z+a*ne+l*Ae+c*ct,s[8]=o*j+a*ie+l*be+c*F,s[12]=o*k+a*de+l*ke+c*L,s[1]=h*E+u*Q+d*re+p*Ue,s[5]=h*z+u*ne+d*Ae+p*ct,s[9]=h*j+u*ie+d*be+p*F,s[13]=h*k+u*de+d*ke+p*L,s[2]=f*E+_*Q+m*re+g*Ue,s[6]=f*z+_*ne+m*Ae+g*ct,s[10]=f*j+_*ie+m*be+g*F,s[14]=f*k+_*de+m*ke+g*L,s[3]=v*E+y*Q+w*re+T*Ue,s[7]=v*z+y*ne+w*Ae+T*ct,s[11]=v*j+y*ie+w*be+T*F,s[15]=v*k+y*de+w*ke+T*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+e[15]*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],m=e[14],g=e[15],v=u*m*c-_*d*c+_*l*p-a*m*p-u*l*g+a*d*g,y=f*d*c-h*m*c-f*l*p+o*m*p+h*l*g-o*d*g,w=h*_*c-f*u*c+f*a*p-o*_*p-h*a*g+o*u*g,T=f*u*l-h*_*l-f*a*d+o*_*d+h*a*m-o*u*m,E=t*v+n*y+r*w+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/E;return e[0]=v*z,e[1]=(_*d*s-u*m*s-_*r*p+n*m*p+u*r*g-n*d*g)*z,e[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*g+n*l*g)*z,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*p-n*l*p)*z,e[4]=y*z,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*g+t*d*g)*z,e[6]=(f*l*s-o*m*s-f*r*c+t*m*c+o*r*g-t*l*g)*z,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*z,e[8]=w*z,e[9]=(f*u*s-h*_*s-f*n*p+t*_*p+h*n*g-t*u*g)*z,e[10]=(o*_*s-f*a*s+f*n*c-t*_*c-o*n*g+t*a*g)*z,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*z,e[12]=T*z,e[13]=(h*_*r-f*u*r+f*n*d-t*_*d-h*n*m+t*u*m)*z,e[14]=(f*a*r-o*_*r-f*n*l+t*_*l+o*n*m-t*a*m)*z,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*z,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,f=s*u,_=o*h,m=o*u,g=a*u,v=l*c,y=l*h,w=l*u,T=n.x,E=n.y,z=n.z;return r[0]=(1-(_+g))*T,r[1]=(p+w)*T,r[2]=(f-y)*T,r[3]=0,r[4]=(p-w)*E,r[5]=(1-(d+g))*E,r[6]=(m+v)*E,r[7]=0,r[8]=(f+y)*z,r[9]=(m-v)*z,r[10]=(1-(d+_))*z,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);let l=1/s,c=1/o,h=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(a===Rr)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else{if(a!==$s)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-o/(o-s),f=-o*s/(o-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,p=(n+r)*h,f,_;if(a===Rr)f=(o+s)*u,_=-2*u;else{if(a!==$s)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=s*u,_=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new B,Wn=new _t,ju=new B(0,0,0),Xu=new B(1,1,1),Ri=new B,ws=new B,Ln=new B,Mc=new _t,bc=new vn,si=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},qu=0,Sc=new B,hr=new vn,ui=new _t,Es=new B,Gr=new B,Yu=new B,Zu=new vn,wc=new B(1,0,0),Ec=new B(0,1,0),Tc=new B(0,0,1),Ac={type:"added"},Ku={type:"removed"},ur={type:"childadded",child:null},qa={type:"childremoved",child:null},Yn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new si,n=new vn,r=new B(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new bt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Tc,e)}translateOnAxis(e,t){return Sc.copy(e).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Gr,Es,this.up):ui.lookAt(Es,Gr,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(ui),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Yn.DEFAULT_UP=new B(0,1,0),Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new B,di=new B,Ya=new B,pi=new B,dr=new B,pr=new B,Rc=new B,Za=new B,Ka=new B,Ja=new B,$a=new Xt,Qa=new Xt,eo=new Xt,Li=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jn.subVectors(r,t),di.subVectors(n,t),Ya.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(di),l=jn.dot(Ya),c=di.dot(di),h=di.dot(Ya),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return $a.setScalar(0),Qa.setScalar(0),eo.setScalar(0),$a.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,n),eo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($a,s.x),o.addScaledVector(Qa,s.y),o.addScaledVector(eo,s.z),o}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),di.subVectors(e,t),jn.cross(di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),.5*jn.cross(di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;dr.subVectors(r,n),pr.subVectors(s,n),Za.subVectors(e,n);let l=dr.dot(Za),c=pr.dot(Za);if(l<=0&&c<=0)return t.copy(n);Ka.subVectors(e,r);let h=dr.dot(Ka),u=pr.dot(Ka);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(dr,o);Ja.subVectors(e,s);let p=dr.dot(Ja),f=pr.dot(Ja);if(f>=0&&p<=f)return t.copy(s);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(pr,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Rc.subVectors(s,r),a=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Rc,a);let g=1/(m+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function to(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ct.workingColorSpace){if(e=Zo(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=to(o,s,e+1/3),this.g=to(o,s,e),this.b=to(o,s,e-1/3)}return Ct.toWorkingColorSpace(this,r),this}setStyle(e,t=Sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Ct.fromWorkingColorSpace(gn.copy(this),e),65536*Math.round(rn(255*gn.r,0,255))+256*Math.round(rn(255*gn.g,0,255))+Math.round(rn(255*gn.b,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,s=gn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Sn){Ct.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ts);let n=Yr(Ci.h,Ts.h,t),r=Yr(Ci.s,Ts.s,t),s=Yr(Ci.l,Ts.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Mt;Mt.NAMES=Ch;var Ju=0,Ki=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=tr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=_o,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},na=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=$u();function $u(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}var nn=new B,As=new ze,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_r(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_r(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_r(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_r(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),r=Mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),r=Mn(r,this.array),s=Mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var ia=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qu=0,Nn=new _t,no=new Yn,fr=new B,In=new Rn,Wr=new Rn,dn=new B,Ot=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?ra:ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new B,1/0);if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(In.min,Wr.min),In.expandByPoint(dn),dn.addVectors(In.max,Wr.max),In.expandByPoint(dn)):(In.expandByPoint(Wr.min),In.expandByPoint(Wr.max))}In.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(dn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),dn.add(fr)),r=Math.max(r,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let j=0;j<n.count;j++)a[j]=new B,l[j]=new B;let c=new B,h=new B,u=new B,d=new ze,p=new ze,f=new ze,_=new B,m=new B;function g(j,k,Q){c.fromBufferAttribute(n,j),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(s,j),p.fromBufferAttribute(s,k),f.fromBufferAttribute(s,Q),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let ne=1/(p.x*f.y-f.x*p.y);isFinite(ne)&&(_.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(ne),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(ne),a[j].add(_),a[k].add(_),a[Q].add(_),l[j].add(m),l[k].add(m),l[Q].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let j=0,k=v.length;j<k;++j){let Q=v[j],ne=Q.start;for(let ie=ne,de=ne+Q.count;ie<de;ie+=3)g(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}let y=new B,w=new B,T=new B,E=new B;function z(j){T.fromBufferAttribute(r,j),E.copy(T);let k=a[j];y.copy(k),y.sub(T.multiplyScalar(T.dot(k))).normalize(),w.crossVectors(E,k);let Q=w.dot(l[j])<0?-1:1;o.setXYZW(j,y.x,y.y,y.z,Q)}for(let j=0,k=v.length;j<k;++j){let Q=v[j],ne=Q.start;for(let ie=ne,de=ne+Q.count;ie<de;ie+=3)z(e.getX(ie+0)),z(e.getX(ie+1)),z(e.getX(ie+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let _=0,m=l.length;_<m;_++){p=a.isInterleavedBufferAttribute?l[_]*a.data.stride+a.offset:l[_]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=e(r[a],n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cc=new _t,Vi=new _i,Rs=new ri,Pc=new B,Cs=new B,Ps=new B,Ls=new B,io=new B,Is=new B,Lc=new B,Ds=new B,$t=class extends Yn{constructor(e=new Ot,t=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Is.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(io.fromBufferAttribute(u,e),o?Is.addScaledVector(io,h):Is.addScaledVector(io.sub(t),h))}t.add(Is)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),Rs.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Rs,Pc)===null||Vi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))return;Cc.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(Cc),n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Vi)}}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=o[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)r=Us(this,g,e,n,c,h,u,a.getX(v),a.getX(v+1),a.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);f<_;f+=3)r=Us(this,o,e,n,c,h,u,a.getX(f),a.getX(f+1),a.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=o[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)r=Us(this,g,e,n,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);f<_;f+=3)r=Us(this,o,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Us(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Cs),i.getVertexPosition(l,Ps),i.getVertexPosition(c,Ls);let h=(function(u,d,p,f,_,m,g,v){let y;if(y=d.side===1?f.intersectTriangle(g,m,_,!0,v):f.intersectTriangle(_,m,g,d.side===0,v),y===null)return null;Ds.copy(v),Ds.applyMatrix4(u.matrixWorld);let w=p.ray.origin.distanceTo(Ds);return w<p.near||w>p.far?null:{distance:w,point:Ds.clone(),object:u}})(i,e,t,n,Cs,Ps,Ls,Lc);if(h){let u=new B;Li.getBarycoord(Lc,Cs,Ps,Ls,u),r&&(h.uv=Li.getInterpolatedAttribute(r,a,l,c,u,new ze)),s&&(h.uv1=Li.getInterpolatedAttribute(s,a,l,c,u,new ze)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Li.getNormal(Cs,Ps,Ls,d.normal),h.face=d,h.barycoord=u}return h}var yi=class i extends Ot{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;function f(_,m,g,v,y,w,T,E,z,j,k){let Q=w/z,ne=T/j,ie=w/2,de=T/2,re=E/2,Ae=z+1,be=j+1,ke=0,Ue=0,ct=new B;for(let F=0;F<be;F++){let L=F*ne-de;for(let P=0;P<Ae;P++){let $=P*Q-ie;ct[_]=$*v,ct[m]=L*y,ct[g]=re,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[g]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(P/z),u.push(1-F/j),ke+=1}}for(let F=0;F<j;F++)for(let L=0;L<z;L++){let P=d+L+Ae*F,$=d+L+Ae*(F+1),Y=d+(L+1)+Ae*(F+1),V=d+(L+1)+Ae*F;l.push(P,$,V),l.push($,Y,V),Ue+=6}a.addGroup(p,Ue,k),p+=Ue,d+=ke}f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,r,o,2),f("x","z","y",1,-1,e,n,-t,r,o,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Cr(i[t]);for(let r in n)e[r]=n[r]}return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var ed={clone:Cr,merge:bn},En=class extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ji=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new B,Ic=new ze,Dc=new ze,wn=class extends Ji{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ns*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Mr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ns*Math.atan(Math.tan(.5*Mr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Dc),t.subVectors(Dc,Ic)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Mr*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,Qo=class extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wn(mr,1,e,t);r.layers=this.layers,this.add(r);let s=new wn(mr,1,e,t);s.layers=this.layers,this.add(s);let o=new wn(mr,1,e,t);o.layers=this.layers,this.add(o);let a=new wn(mr,1,e,t);a.layers=this.layers,this.add(a);let l=new wn(mr,1,e,t);l.layers=this.layers,this.add(l);let c=new wn(mr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==$s)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},sa=class extends Dn{constructor(e,t,n,r,s,o,a,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:wr,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new $t(r,s),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=fi),new Qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ro=new B,td=new B,nd=new bt,Xn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ro.subVectors(n,t).cross(td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ro),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nd.getNormalMatrix(e),r=this.coplanarPoint(ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new ri,Ns=new B,rs=class{constructor(e=new Xn,t=new Xn,n=new Xn,r=new Xn,s=new Xn,o=new Xn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],_=r[10],m=r[11],g=r[12],v=r[13],y=r[14],w=r[15];if(n[0].setComponents(l-s,d-c,m-p,w-g).normalize(),n[1].setComponents(l+s,d+c,m+p,w+g).normalize(),n[2].setComponents(l+o,d+h,m+f,w+v).normalize(),n[3].setComponents(l-o,d-h,m-f,w-v).normalize(),n[4].setComponents(l-a,d-u,m-_,w-y).normalize(),t===Rr)n[5].setComponents(l+a,d+u,m+_,w+y).normalize();else{if(t!==$s)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(a,u,_,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ns.x=r.normal.x>0?e.max.x:e.min.x,Ns.y=r.normal.y>0?e.max.y:e.min.y,Ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function id(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(o,h),i.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)u=i.FLOAT;else if(a instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,s),c.length===0)i.bufferSubData(a,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Ui=class i extends Ot{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-o;for(let y=0;y<c;y++){let w=y*u-s;f.push(w,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let y=v+c*g,w=v+c*(g+1),T=v+1+c*(g+1),E=v+1+c*g;p.push(y,w,E),p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},it={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ti={basic:{uniforms:bn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:bn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:bn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:bn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:bn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:bn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:bn([it.points,it.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:bn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:bn([it.common,it.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:bn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:bn([it.sprite,it.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:bn([it.common,it.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:bn([it.lights,it.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ti.physical={uniforms:bn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Os={r:0,b:0,g:0},Gi=new si,rd=new _t;function sd(i,e,t,n,r,s,o){let a=new Mt(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function _(m,g){m.getRGB(Os,Ph(i)),n.buffers.color.setClear(Os.r,Os.g,Os.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),h=g,_(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,_(a,h)},render:function(m){let g=!1,v=f(m);v===null?_(a,h):v&&v.isColor&&(_(v,1),g=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let v=f(g);v&&(v.isCubeTexture||v.mapping===ba)?(c===void 0&&(c=new $t(new yi(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Cr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Gi.copy(g.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rd.makeRotationFromEuler(Gi)),c.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Vt,u===v&&d===v.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new Ui(2,2),new En({name:"BackgroundMaterial",uniforms:Cr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function ad(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,o=!1;function a(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let v=[],y=[],w=[];for(let T=0;T<t;T++)v[T]=0,y[T]=0,w[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:y,attributeDivisors:w,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let v=0,y=g.length;v<y;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let y=s.newAttributes,w=s.enabledAttributes,T=s.attributeDivisors;y[g]=1,w[g]===0&&(i.enableVertexAttribArray(g),w[g]=1),T[g]!==v&&(i.vertexAttribDivisor(g,v),T[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let y=0,w=v.length;y<w;y++)v[y]!==g[y]&&(i.disableVertexAttribArray(y),v[y]=0)}function f(g,v,y,w,T,E,z){z===!0?i.vertexAttribIPointer(g,v,y,T,E):i.vertexAttribPointer(g,v,y,w,T,E)}function _(){m(),o=!0,s!==r&&(s=r,a(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,v,y,w,T){let E=!1,z=(function(j,k,Q){let ne=Q.wireframe===!0,ie=n[j.id];ie===void 0&&(ie={},n[j.id]=ie);let de=ie[k.id];de===void 0&&(de={},ie[k.id]=de);let re=de[ne];return re===void 0&&(re=c(i.createVertexArray()),de[ne]=re),re})(w,y,v);s!==z&&(s=z,a(s.object)),E=(function(j,k,Q,ne){let ie=s.attributes,de=k.attributes,re=0,Ae=Q.getAttributes();for(let be in Ae)if(Ae[be].location>=0){let ke=ie[be],Ue=de[be];if(Ue===void 0&&(be==="instanceMatrix"&&j.instanceMatrix&&(Ue=j.instanceMatrix),be==="instanceColor"&&j.instanceColor&&(Ue=j.instanceColor)),ke===void 0||ke.attribute!==Ue||Ue&&ke.data!==Ue.data)return!0;re++}return s.attributesNum!==re||s.index!==ne})(g,w,y,T),E&&(function(j,k,Q,ne){let ie={},de=k.attributes,re=0,Ae=Q.getAttributes();for(let be in Ae)if(Ae[be].location>=0){let ke=de[be];ke===void 0&&(be==="instanceMatrix"&&j.instanceMatrix&&(ke=j.instanceMatrix),be==="instanceColor"&&j.instanceColor&&(ke=j.instanceColor));let Ue={};Ue.attribute=ke,ke&&ke.data&&(Ue.data=ke.data),ie[be]=Ue,re++}s.attributes=ie,s.attributesNum=re,s.index=ne})(g,w,y,T),T!==null&&e.update(T,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,(function(j,k,Q,ne){h();let ie=ne.attributes,de=Q.getAttributes(),re=k.defaultAttributeValues;for(let Ae in de){let be=de[Ae];if(be.location>=0){let ke=ie[Ae];if(ke===void 0&&(Ae==="instanceMatrix"&&j.instanceMatrix&&(ke=j.instanceMatrix),Ae==="instanceColor"&&j.instanceColor&&(ke=j.instanceColor)),ke!==void 0){let Ue=ke.normalized,ct=ke.itemSize,F=e.get(ke);if(F===void 0)continue;let L=F.buffer,P=F.type,$=F.bytesPerElement,Y=P===i.INT||P===i.UNSIGNED_INT||ke.gpuType===Wl;if(ke.isInterleavedBufferAttribute){let V=ke.data,b=V.stride,M=ke.offset;if(V.isInstancedInterleavedBuffer){for(let N=0;N<be.locationSize;N++)d(be.location+N,V.meshPerAttribute);j.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let N=0;N<be.locationSize;N++)u(be.location+N);i.bindBuffer(i.ARRAY_BUFFER,L);for(let N=0;N<be.locationSize;N++)f(be.location+N,ct/be.locationSize,P,Ue,b*$,(M+ct/be.locationSize*N)*$,Y)}else{if(ke.isInstancedBufferAttribute){for(let V=0;V<be.locationSize;V++)d(be.location+V,ke.meshPerAttribute);j.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let V=0;V<be.locationSize;V++)u(be.location+V);i.bindBuffer(i.ARRAY_BUFFER,L);for(let V=0;V<be.locationSize;V++)f(be.location+V,ct/be.locationSize,P,Ue,ct*$,ct/be.locationSize*V*$,Y)}}else if(re!==void 0){let Ue=re[Ae];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(be.location,Ue);break;case 3:i.vertexAttrib3fv(be.location,Ue);break;case 4:i.vertexAttrib4fv(be.location,Ue);break;default:i.vertexAttrib1fv(be.location,Ue)}}}}p()})(g,v,y,w),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let g in n){let v=n[g];for(let y in v){let w=v[y];for(let T in w)l(w[T].object),delete w[T];delete v[y]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let y in v){let w=v[y];for(let T in w)l(w[T].object),delete w[T];delete v[y]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let y=n[v];if(y[g.id]===void 0)continue;let w=y[g.id];for(let T in w)l(w[T].object),delete w[T];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function od(i,e,t){let n;function r(s,o,a){a!==0&&(i.drawArraysInstanced(n,s,o,a),t.update(o,n,a))}this.setMode=function(s){n=s},this.render=function(s,o){i.drawArrays(n,s,o),t.update(o,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,o,0,l,0,a);let h=0;for(let u=0;u<a;u++)h+=o[u]*l[u];t.update(h,n,1)}}}function ld(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===ni||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Di&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==mi&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function cd(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Xn,a=new bt,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=l.value,p!==!0||_===null){let m=d+4*f,g=u.matrixWorldInverse;a.getNormalMatrix(g),(_===null||_.length<m)&&(_=new Float32Array(m));for(let v=0,y=d;v!==f;++v,y+=4)o.copy(h[v]).applyMatrix4(g,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,v=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,v,d);for(let w=0;w!==v;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function hd(i){let e=new WeakMap;function t(r,s){return s===yo?r.mapping=wr:s===xo&&(r.mapping=Er),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===yo||s===xo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let o=r.image;if(o&&o.height>0){let a=new el(o.height);return a.fromEquirectangularTexture(i,r),e.set(r,a),r.addEventListener("dispose",n),t(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ss=class extends Ji{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=[.125,.215,.35,.446,.526,.582],jr=20,so=new ss,Nc=new Mt,ao=null,oo=0,lo=0,co=!1,ji=(1+Math.sqrt(5))/2,gr=1/ji,Oc=[new B(-ji,gr,0),new B(ji,gr,0),new B(-gr,0,ji),new B(gr,0,ji),new B(0,ji,-gr),new B(0,ji,gr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:fs,format:ni,colorSpace:Ur,depthBuffer:!1},r=Fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let a=[],l=[],c=[],h=o,u=o-4+1+Uc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>o-4?f=Uc[d-o+4-1]:d===0&&(f=0),c.push(f);let _=1/(p-2),m=-_,g=1+_,v=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,w=6,T=3,E=2,z=1,j=new Float32Array(T*w*y),k=new Float32Array(E*w*y),Q=new Float32Array(z*w*y);for(let ie=0;ie<y;ie++){let de=ie%3*2/3-1,re=ie>2?0:-1,Ae=[de,re,0,de+2/3,re,0,de+2/3,re+1,0,de,re,0,de+2/3,re+1,0,de,re+1,0];j.set(Ae,T*w*ie),k.set(v,E*w*ie);let be=[ie,ie,ie,ie,ie,ie];Q.set(be,z*w*ie)}let ne=new Ot;ne.setAttribute("position",new Qt(j,T)),ne.setAttribute("uv",new Qt(k,E)),ne.setAttribute("faceIndex",new Qt(Q,z)),a.push(ne),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(o,a,l){let c=new Float32Array(jr),h=new B(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,so)}_sceneToCubeUV(e,t,n,r){let s=new wn(90,1,t,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Nc),l.toneMapping=0,l.autoClear=!1;let u=new na({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new $t(new yi,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Nc),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,o[_],0),s.lookAt(a[_],0,0)):m===1?(s.up.set(0,0,o[_]),s.lookAt(0,a[_],0)):(s.up.set(0,o[_],0),s.lookAt(0,0,a[_]));let g=this._cubeSize;Fs(r,m*g,_>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===wr||e.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;Fs(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,so)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Oc[(r-s-1)%Oc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $t(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,_=isFinite(s)?1+Math.floor(3*f):jr;_>jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],g=0;for(let w=0;w<jr;++w){let T=w/f,E=Math.exp(-T*T/2);m.push(E),w===0?g+=E:w<_&&(g+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let y=this._sizeLods[r];Fs(t,3*y*(r>v-4?r-v+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,so)}};function Fc(i,e,t){let n=new On(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Bc(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function ud(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,o=s===yo||s===xo,a=s===wr||s===Er;if(o||a){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Pr(i)),l=o?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return o&&h&&h.height>0||a&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Pr(i)),l=o?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function dd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function pd(i,e,t,n){let r={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",o),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let m=0,g=_.length;m<g;m+=3){let v=_[m+0],y=_[m+1],w=_[m+2];c.push(v,y,y,w,w,v)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let m=0,g=_.length/3-1;m<g;m+=3){let v=m+0,y=m+1,w=m+2;c.push(v,y,y,w,w,v)}}}let p=new(Rh(c)?ra:ia)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function fd(i,e,t){let n,r,s;function o(a,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,a*s,c),t.update(l,n,c))}this.setMode=function(a){n=a},this.setIndex=function(a){r=a.type,s=a.bytesPerElement},this.render=function(a,l){i.drawElements(n,l,r,a*s),t.update(l,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,a,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<a.length;d++)o(a[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,a,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function md(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function gd(i,e,t){let n=new WeakMap,r=new Xt;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){let j=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*h),E=new ta(T,y,w,h);E.type=mi,E.needsUpdate=!0;let z=4*v;for(let k=0;k<h;k++){let Q=_[k],ne=m[k],ie=g[k],de=y*w*4*k;for(let re=0;re<Q.count;re++){let Ae=re*z;d===!0&&(r.fromBufferAttribute(Q,re),T[de+Ae+0]=r.x,T[de+Ae+1]=r.y,T[de+Ae+2]=r.z,T[de+Ae+3]=0),p===!0&&(r.fromBufferAttribute(ne,re),T[de+Ae+4]=r.x,T[de+Ae+5]=r.y,T[de+Ae+6]=r.z,T[de+Ae+7]=0),f===!0&&(r.fromBufferAttribute(ie,re),T[de+Ae+8]=r.x,T[de+Ae+9]=r.y,T[de+Ae+10]=r.z,T[de+Ae+11]=ie.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new ze(y,w)},n.set(o,u),o.addEventListener("dispose",j)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=o.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function vd(i,e,t,n){let r=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,l=o.geometry,c=e.get(o,l);if(r.get(c)!==a&&(e.update(c),r.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),r.get(o)!==a&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;r.get(h)!==a&&(h.update(),r.set(h,a))}return c},dispose:function(){r=new WeakMap}}}var aa=class extends Dn{constructor(e,t,n,r,s,o,a,l,c,h=1026){if(h!==ts&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Zi),n===void 0&&h===Ar&&(n=Tr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ih=new Dn,kc=new aa(1,1),Dh=new ta,Uh=new $o,Nh=new sa,Vc=[],Hc=[],Gc=new Float32Array(16),Wc=new Float32Array(9),jc=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vc[r];if(s===void 0&&(s=new Float32Array(r),Vc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=Hc[e];t===void 0&&(t=new Int32Array(e),Hc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _d(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function xd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Md(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function bd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),cn(t,n)}}function Sd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),cn(t,n)}}function wd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),cn(t,n)}}function Ed(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Td(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Ad(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Rd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Cd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Ld(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Id(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Dd(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=515,s=kc):s=Ih,t.setTexture2D(e||s,r)}function Ud(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Uh,r)}function Nd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nh,r)}function Od(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Dh,r)}function Fd(i,e){i.uniform1fv(this.addr,e)}function Bd(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function zd(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function kd(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vd(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hd(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gd(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wd(i,e){i.uniform1iv(this.addr,e)}function jd(i,e){i.uniform2iv(this.addr,e)}function Xd(i,e){i.uniform3iv(this.addr,e)}function qd(i,e){i.uniform4iv(this.addr,e)}function Yd(i,e){i.uniform1uiv(this.addr,e)}function Zd(i,e){i.uniform2uiv(this.addr,e)}function Kd(i,e){i.uniform3uiv(this.addr,e)}function Jd(i,e){i.uniform4uiv(this.addr,e)}function $d(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ih,s[o])}function Qd(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Uh,s[o])}function ep(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nh,s[o])}function tp(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Dh,s[o])}var tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return _d;case 35664:return yd;case 35665:return xd;case 35666:return Md;case 35674:return bd;case 35675:return Sd;case 35676:return wd;case 5124:case 35670:return Ed;case 35667:case 35671:return Td;case 35668:case 35672:return Ad;case 35669:case 35673:return Rd;case 5125:return Cd;case 36294:return Pd;case 36295:return Ld;case 36296:return Id;case 35678:case 36198:case 36298:case 36306:case 35682:return Dd;case 35679:case 36299:case 36307:return Ud;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Od}})(t.type)}},nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Fd;case 35664:return Bd;case 35665:return zd;case 35666:return kd;case 35674:return Vd;case 35675:return Hd;case 35676:return Gd;case 5124:case 35670:return Wd;case 35667:case 35671:return jd;case 35668:case 35672:return Xd;case 35669:case 35673:return qd;case 5125:return Yd;case 36294:return Zd;case 36295:return Kd;case 36296:return Jd;case 35678:case 36198:case 36298:case 36306:case 35682:return $d;case 35679:case 36299:case 36307:return Qd;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return tp}})(t.type)}},il=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ho=/(\w+)(\])?(\[|\.)?/g;function Xc(i,e){i.seq.push(e),i.map[e.id]=e}function np(i,e,t){let n=i.name,r=n.length;for(ho.lastIndex=0;;){let s=ho.exec(n),o=ho.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===r){Xc(t,c===void 0?new tl(a,i,e):new nl(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new il(a),Xc(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);np(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function qc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ip=0,Yc=new bt;function Zc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(a,l){let c=a.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),o)}return r}function rp(i,e){let t=(function(n){Ct._getMatrix(Yc,Ct.workingColorSpace,n);let r=`mat3( ${Yc.elements.map((s=>s.toFixed(4)))} )`;switch(Ct.getTransfer(n)){case Sa:return[r,"LinearTransferOETF"];case Vt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sp(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bs=new B;function ap(){return Ct.getLuminanceCoefficients(Bs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Bs.x.toFixed(4)}, ${Bs.y.toFixed(4)}, ${Bs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xr(i){return i!==""}function Kc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var op=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(op,cp)}var lp=new Map;function cp(i,e){let t=xt[e];if(t===void 0){let n=lp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return rl(t)}var hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace(hp,up)}function up(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function dp(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=(function(ne){let ie="SHADOWMAP_TYPE_BASIC";return ne.shadowMapType===1?ie="SHADOWMAP_TYPE_PCF":ne.shadowMapType===2?ie="SHADOWMAP_TYPE_PCF_SOFT":ne.shadowMapType===3&&(ie="SHADOWMAP_TYPE_VSM"),ie})(t),c=(function(ne){let ie="ENVMAP_TYPE_CUBE";if(ne.envMap)switch(ne.envMapMode){case wr:case Er:ie="ENVMAP_TYPE_CUBE";break;case ba:ie="ENVMAP_TYPE_CUBE_UV"}return ie})(t),h=(function(ne){let ie="ENVMAP_MODE_REFLECTION";return ne.envMap&&ne.envMapMode===Er&&(ie="ENVMAP_MODE_REFRACTION"),ie})(t),u=(function(ne){let ie="ENVMAP_BLENDING_NONE";if(ne.envMap)switch(ne.combine){case 0:ie="ENVMAP_BLENDING_MULTIPLY";break;case 1:ie="ENVMAP_BLENDING_MIX";break;case 2:ie="ENVMAP_BLENDING_ADD"}return ie})(t),d=(function(ne){let ie=ne.envMapCubeUVHeight;if(ie===null)return null;let de=Math.log2(ie)-2,re=1/ie;return{texelWidth:1/(3*Math.max(Math.pow(2,de),112)),texelHeight:re,maxMip:de}})(t),p=(function(ne){return[ne.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",ne.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)})(t),f=(function(ne){let ie=[];for(let de in ne){let re=ne[de];re!==!1&&ie.push("#define "+de+" "+re)}return ie.join(`
`)})(s),_=r.createProgram(),m,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(m=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?xt.tonemapping_pars_fragment:"",t.toneMapping!==0?sp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,rp("linearToOutputTexel",t.outputColorSpace),ap(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=rl(o),o=Kc(o,t),o=Jc(o,t),a=rl(a),a=Kc(a,t),a=Jc(a,t),o=$c(o),a=$c(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+m+o,w=v+g+a,T=qc(r,r.VERTEX_SHADER,y),E=qc(r,r.FRAGMENT_SHADER,w);function z(ne){if(i.debug.checkShaderErrors){let ie=r.getProgramInfoLog(_).trim(),de=r.getShaderInfoLog(T).trim(),re=r.getShaderInfoLog(E).trim(),Ae=!0,be=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Ae=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,T,E);else{let ke=Zc(r,T,"vertex"),Ue=Zc(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+ne.name+`
Material Type: `+ne.type+`

Program Info Log: `+ie+`
`+ke+`
`+Ue)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):de!==""&&re!==""||(be=!1);be&&(ne.diagnostics={runnable:Ae,programLog:ie,vertexShader:{log:de,prefix:m},fragmentShader:{log:re,prefix:g}})}r.deleteShader(T),r.deleteShader(E),j=new Sr(r,_),k=(function(ie,de){let re={},Ae=ie.getProgramParameter(de,ie.ACTIVE_ATTRIBUTES);for(let be=0;be<Ae;be++){let ke=ie.getActiveAttrib(de,be),Ue=ke.name,ct=1;ke.type===ie.FLOAT_MAT2&&(ct=2),ke.type===ie.FLOAT_MAT3&&(ct=3),ke.type===ie.FLOAT_MAT4&&(ct=4),re[Ue]={type:ke.type,location:ie.getAttribLocation(de,Ue),locationSize:ct}}return re})(r,_)}let j,k;r.attachShader(_,T),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),this.getUniforms=function(){return j===void 0&&z(this),j},this.getAttributes=function(){return k===void 0&&z(this),k};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=r.getProgramParameter(_,37297)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ip++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var pp=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new al(e),t.set(e,n)),n}},al=class{constructor(e){this.id=pp++,this.code=e,this.usedTimes=0}};function fp(i,e,t,n,r,s,o){let a=new is,l=new sl,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,v,y,w){let T=y.fog,E=w.geometry,z=m.isMeshStandardMaterial?y.environment:null,j=(m.isMeshStandardMaterial?t:e).get(m.envMap||z),k=j&&j.mapping===ba?j.image.height:null,Q=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let ne=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ie=ne!==void 0?ne.length:0,de,re,Ae,be,ke=0;if(E.morphAttributes.position!==void 0&&(ke=1),E.morphAttributes.normal!==void 0&&(ke=2),E.morphAttributes.color!==void 0&&(ke=3),Q){let Si=ti[Q];de=Si.vertexShader,re=Si.fragmentShader}else de=m.vertexShader,re=m.fragmentShader,l.update(m),Ae=l.getVertexShaderID(m),be=l.getFragmentShaderID(m);let Ue=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),F=w.isInstancedMesh===!0,L=w.isBatchedMesh===!0,P=!!m.map,$=!!m.matcap,Y=!!j,V=!!m.aoMap,b=!!m.lightMap,M=!!m.bumpMap,N=!!m.normalMap,I=!!m.displacementMap,A=!!m.emissiveMap,D=!!m.metalnessMap,S=!!m.roughnessMap,R=m.anisotropy>0,O=m.clearcoat>0,ae=m.dispersion>0,X=m.iridescence>0,ce=m.sheen>0,pe=m.transmission>0,ve=R&&!!m.anisotropyMap,Ne=O&&!!m.clearcoatMap,Ce=O&&!!m.clearcoatNormalMap,ye=O&&!!m.clearcoatRoughnessMap,je=X&&!!m.iridescenceMap,Ye=X&&!!m.iridescenceThicknessMap,et=ce&&!!m.sheenColorMap,He=ce&&!!m.sheenRoughnessMap,ut=!!m.specularMap,Ze=!!m.specularColorMap,vt=!!m.specularIntensityMap,nt=pe&&!!m.transmissionMap,at=pe&&!!m.thicknessMap,yt=!!m.gradientMap,an=!!m.alphaMap,It=m.alphaTest>0,zt=!!m.alphaHash,pn=!!m.extensions,Wt=0;m.toneMapped&&(Ue!==null&&Ue.isXRRenderTarget!==!0||(Wt=i.toneMapping));let he={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:de,fragmentShader:re,defines:m.defines,customVertexShaderID:Ae,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:L,batchingColor:L&&w._colorsTexture!==null,instancing:F,instancingColor:F&&w.instanceColor!==null,instancingMorph:F&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Ur,alphaToCoverage:!!m.alphaToCoverage,map:P,matcap:$,envMap:Y,envMapMode:Y&&j.mapping,envMapCubeUVHeight:k,aoMap:V,lightMap:b,bumpMap:M,normalMap:N,displacementMap:d&&I,emissiveMap:A,normalMapObjectSpace:N&&m.normalMapType===1,normalMapTangentSpace:N&&m.normalMapType===0,metalnessMap:D,roughnessMap:S,anisotropy:R,anisotropyMap:ve,clearcoat:O,clearcoatMap:Ne,clearcoatNormalMap:Ce,clearcoatRoughnessMap:ye,dispersion:ae,iridescence:X,iridescenceMap:je,iridescenceThicknessMap:Ye,sheen:ce,sheenColorMap:et,sheenRoughnessMap:He,specularMap:ut,specularColorMap:Ze,specularIntensityMap:vt,transmission:pe,transmissionMap:nt,thicknessMap:at,gradientMap:yt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:an,alphaTest:It,alphaHash:zt,combine:m.combine,mapUv:P&&_(m.map.channel),aoMapUv:V&&_(m.aoMap.channel),lightMapUv:b&&_(m.lightMap.channel),bumpMapUv:M&&_(m.bumpMap.channel),normalMapUv:N&&_(m.normalMap.channel),displacementMapUv:I&&_(m.displacementMap.channel),emissiveMapUv:A&&_(m.emissiveMap.channel),metalnessMapUv:D&&_(m.metalnessMap.channel),roughnessMapUv:S&&_(m.roughnessMap.channel),anisotropyMapUv:ve&&_(m.anisotropyMap.channel),clearcoatMapUv:Ne&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:et&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(m.sheenRoughnessMap.channel),specularMapUv:ut&&_(m.specularMap.channel),specularColorMapUv:Ze&&_(m.specularColorMap.channel),specularIntensityMapUv:vt&&_(m.specularIntensityMap.channel),transmissionMapUv:nt&&_(m.transmissionMap.channel),thicknessMapUv:at&&_(m.thicknessMap.channel),alphaMapUv:an&&_(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(N||R),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!E.attributes.uv&&(P||an),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:w.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ke,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:P&&m.map.isVideoTexture===!0&&Ct.getTransfer(m.map.colorSpace)===Vt,decodeVideoTextureEmissive:A&&m.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(m.emissiveMap.colorSpace)===Vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pn&&m.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)g.push(v),g.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)})(g,m),(function(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)})(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],v;if(g){let y=ti[g];v=ed.clone(y.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,g){let v;for(let y=0,w=h.length;y<w;y++){let T=h[y];if(T.cacheKey===g){v=T,++v.usedTimes;break}}return v===void 0&&(v=new dp(i,g,m,s),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function mp(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function th(){let i=[],e=0,t=[],n=[],r=[];function s(o,a,l,c,h,u){let d=i[e];return d===void 0?(d={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:u},i[e]=d):(d.id=o.id,d.object=o,d.geometry=a,d.material=l,d.groupOrder=c,d.renderOrder=o.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,a,l,c,h,u){let d=s(o,a,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(o,a,l,c,h,u){let d=s(o,a,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,a=i.length;o<a;o++){let l=i[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){t.length>1&&t.sort(o||gp),n.length>1&&n.sort(a||eh),r.length>1&&r.sort(a||eh)}}}function vp(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new th,i.set(e,[r])):t>=n.length?(r=new th,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function _p(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Mt};break;case"SpotLight":t={position:new B,direction:new B,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new B,halfWidth:new B,halfHeight:new B}}return i[e.id]=t,t}}}var yp=0;function xp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mp(i){let e=new _p,t=(function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new B);let r=new B,s=new _t,o=new _t;return{setup:function(a){let l=0,c=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,d=0,p=0,f=0,_=0,m=0,g=0,v=0,y=0,w=0,T=0;a.sort(xp);for(let z=0,j=a.length;z<j;z++){let k=a[z],Q=k.color,ne=k.intensity,ie=k.distance,de=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)l+=Q.r*ne,c+=Q.g*ne,h+=Q.b*ne;else if(k.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(k.sh.coefficients[re],ne);T++}else if(k.isDirectionalLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Ae=k.shadow,be=t.get(k);be.shadowIntensity=Ae.intensity,be.shadowBias=Ae.bias,be.shadowNormalBias=Ae.normalBias,be.shadowRadius=Ae.radius,be.shadowMapSize=Ae.mapSize,n.directionalShadow[u]=be,n.directionalShadowMap[u]=de,n.directionalShadowMatrix[u]=k.shadow.matrix,m++}n.directional[u]=re,u++}else if(k.isSpotLight){let re=e.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy(Q).multiplyScalar(ne),re.distance=ie,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,n.spot[p]=re;let Ae=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,Ae.updateMatrices(k),k.castShadow&&w++),n.spotLightMatrix[p]=Ae.matrix,k.castShadow){let be=t.get(k);be.shadowIntensity=Ae.intensity,be.shadowBias=Ae.bias,be.shadowNormalBias=Ae.normalBias,be.shadowRadius=Ae.radius,be.shadowMapSize=Ae.mapSize,n.spotShadow[p]=be,n.spotShadowMap[p]=de,v++}p++}else if(k.isRectAreaLight){let re=e.get(k);re.color.copy(Q).multiplyScalar(ne),re.halfWidth.set(.5*k.width,0,0),re.halfHeight.set(0,.5*k.height,0),n.rectArea[f]=re,f++}else if(k.isPointLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),re.distance=k.distance,re.decay=k.decay,k.castShadow){let Ae=k.shadow,be=t.get(k);be.shadowIntensity=Ae.intensity,be.shadowBias=Ae.bias,be.shadowNormalBias=Ae.normalBias,be.shadowRadius=Ae.radius,be.shadowMapSize=Ae.mapSize,be.shadowCameraNear=Ae.camera.near,be.shadowCameraFar=Ae.camera.far,n.pointShadow[d]=be,n.pointShadowMap[d]=de,n.pointShadowMatrix[d]=k.shadow.matrix,g++}n.point[d]=re,d++}else if(k.isHemisphereLight){let re=e.get(k);re.skyColor.copy(k.color).multiplyScalar(ne),re.groundColor.copy(k.groundColor).multiplyScalar(ne),n.hemi[_]=re,_++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===f&&E.hemiLength===_&&E.numDirectionalShadows===m&&E.numPointShadows===g&&E.numSpotShadows===v&&E.numSpotMaps===y&&E.numLightProbes===T||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=f,E.hemiLength=_,E.numDirectionalShadows=m,E.numPointShadows=g,E.numSpotShadows=v,E.numSpotMaps=y,E.numLightProbes=T,n.version=yp++)},setupView:function(a,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let _=0,m=a.length;_<m;_++){let g=a[_];if(g.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),c++}else if(g.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),o.identity(),s.copy(g.matrixWorld),s.premultiply(f),o.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),d++}else if(g.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(f),p++}}},state:n}}function nh(i){let e=new Mp(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function bp(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new nh(i),e.set(t,[s])):n>=r.length?(s=new nh(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var ol=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sp(i,e,t){let n=new rs,r=new ze,s=new ze,o=new Xt,a=new ol({depthPacking:3201}),l=new ll,c={},h=t.maxTextureSize,u={[cu]:1,[Gl]:0,[xa]:2},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ot;f.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function v(E,z){let j=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new On(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(z,null,j,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(z,null,j,p,_,null)}function y(E,z,j,k){let Q=null,ne=j.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(ne!==void 0)Q=ne;else if(Q=j.isPointLight===!0?l:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let ie=Q.uuid,de=z.uuid,re=c[ie];re===void 0&&(re={},c[ie]=re);let Ae=re[de];Ae===void 0&&(Ae=Q.clone(),re[de]=Ae,z.addEventListener("dispose",T)),Q=Ae}return Q.visible=z.visible,Q.wireframe=z.wireframe,Q.side=k===3?z.shadowSide!==null?z.shadowSide:z.side:z.shadowSide!==null?z.shadowSide:u[z.side],Q.alphaMap=z.alphaMap,Q.alphaTest=z.alphaTest,Q.map=z.map,Q.clipShadows=z.clipShadows,Q.clippingPlanes=z.clippingPlanes,Q.clipIntersection=z.clipIntersection,Q.displacementMap=z.displacementMap,Q.displacementScale=z.displacementScale,Q.displacementBias=z.displacementBias,Q.wireframeLinewidth=z.wireframeLinewidth,Q.linewidth=z.linewidth,j.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(i.properties.get(Q).light=j),Q}function w(E,z,j,k,Q){if(E.visible===!1)return;if(E.layers.test(z.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&Q===3)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld);let ie=e.update(E),de=E.material;if(Array.isArray(de)){let re=ie.groups;for(let Ae=0,be=re.length;Ae<be;Ae++){let ke=re[Ae],Ue=de[ke.materialIndex];if(Ue&&Ue.visible){let ct=y(E,Ue,k,Q);E.onBeforeShadow(i,E,z,j,ie,ct,ke),i.renderBufferDirect(j,null,ie,ct,E,ke),E.onAfterShadow(i,E,z,j,ie,ct,ke)}}}else if(de.visible){let re=y(E,de,k,Q);E.onBeforeShadow(i,E,z,j,ie,re,null),i.renderBufferDirect(j,null,ie,re,E,null),E.onAfterShadow(i,E,z,j,ie,re,null)}}let ne=E.children;for(let ie=0,de=ne.length;ie<de;ie++)w(ne[ie],z,j,k,Q)}function T(E){E.target.removeEventListener("dispose",T);for(let z in c){let j=c[z],k=E.target.uuid;k in j&&(j[k].dispose(),delete j[k])}}this.render=function(E,z,j){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let k=i.getRenderTarget(),Q=i.getActiveCubeFace(),ne=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(0),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let de=g!==3&&this.type===3,re=g===3&&this.type!==3;for(let Ae=0,be=E.length;Ae<be;Ae++){let ke=E[Ae],Ue=ke.shadow;if(Ue===void 0){console.warn("THREE.WebGLShadowMap:",ke,"has no shadow.");continue}if(Ue.autoUpdate===!1&&Ue.needsUpdate===!1)continue;r.copy(Ue.mapSize);let ct=Ue.getFrameExtents();if(r.multiply(ct),s.copy(Ue.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ct.x),r.x=s.x*ct.x,Ue.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ct.y),r.y=s.y*ct.y,Ue.mapSize.y=s.y)),Ue.map===null||de===!0||re===!0){let L=this.type!==3?{minFilter:qn,magFilter:qn}:{};Ue.map!==null&&Ue.map.dispose(),Ue.map=new On(r.x,r.y,L),Ue.map.texture.name=ke.name+".shadowMap",Ue.camera.updateProjectionMatrix()}i.setRenderTarget(Ue.map),i.clear();let F=Ue.getViewportCount();for(let L=0;L<F;L++){let P=Ue.getViewport(L);o.set(s.x*P.x,s.y*P.y,s.x*P.z,s.y*P.w),ie.viewport(o),Ue.updateMatrices(ke,L),n=Ue.getFrustum(),w(z,j,Ue.camera,ke,this.type)}Ue.isPointLightShadow!==!0&&this.type===3&&v(Ue,j),Ue.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,Q,ne)}}var wp={[wu]:1,[Tu]:6,[Ru]:7,[Au]:5,[Eu]:0,[Pu]:2,[Lu]:4,[Cu]:3};function Ep(i,e){let t=new function(){let S=!1,R=new Xt,O=null,ae=new Xt(0,0,0,0);return{setMask:function(X){O===X||S||(i.colorMask(X,X,X,X),O=X)},setLocked:function(X){S=X},setClear:function(X,ce,pe,ve,Ne){Ne===!0&&(X*=ve,ce*=ve,pe*=ve),R.set(X,ce,pe,ve),ae.equals(R)===!1&&(i.clearColor(X,ce,pe,ve),ae.copy(R))},reset:function(){S=!1,O=null,ae.set(-1,0,0,0)}}},n=new function(){let S=!1,R=!1,O=null,ae=null,X=null;return{setReversed:function(ce){if(R!==ce){let pe=e.get("EXT_clip_control");R?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT);let ve=X;X=null,this.setClear(ve)}R=ce},getReversed:function(){return R},setTest:function(ce){ce?Y(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(ce){O===ce||S||(i.depthMask(ce),O=ce)},setFunc:function(ce){if(R&&(ce=wp[ce]),ae!==ce){switch(ce){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}ae=ce}},setLocked:function(ce){S=ce},setClear:function(ce){X!==ce&&(R&&(ce=1-ce),i.clearDepth(ce),X=ce)},reset:function(){S=!1,O=null,ae=null,X=null,R=!1}}},r=new function(){let S=!1,R=null,O=null,ae=null,X=null,ce=null,pe=null,ve=null,Ne=null;return{setTest:function(Ce){S||(Ce?Y(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Ce){R===Ce||S||(i.stencilMask(Ce),R=Ce)},setFunc:function(Ce,ye,je){O===Ce&&ae===ye&&X===je||(i.stencilFunc(Ce,ye,je),O=Ce,ae=ye,X=je)},setOp:function(Ce,ye,je){ce===Ce&&pe===ye&&ve===je||(i.stencilOp(Ce,ye,je),ce=Ce,pe=ye,ve=je)},setLocked:function(Ce){S=Ce},setClear:function(Ce){Ne!==Ce&&(i.clearStencil(Ce),Ne=Ce)},reset:function(){S=!1,R=null,O=null,ae=null,X=null,ce=null,pe=null,ve=null,Ne=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,_=null,m=null,g=null,v=null,y=null,w=new Mt(0,0,0),T=0,E=!1,z=null,j=null,k=null,Q=null,ne=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),de=!1,re=0,Ae=i.getParameter(i.VERSION);Ae.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Ae)[1]),de=re>=1):Ae.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Ae)[1]),de=re>=2);let be=null,ke={},Ue=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),F=new Xt().fromArray(Ue),L=new Xt().fromArray(ct);function P(S,R,O,ae){let X=new Uint8Array(4),ce=i.createTexture();i.bindTexture(S,ce),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<O;pe++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(R+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return ce}let $={};function Y(S){a[S]!==!0&&(i.enable(S),a[S]=!0)}function V(S){a[S]!==!1&&(i.disable(S),a[S]=!1)}$[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),Y(i.DEPTH_TEST),n.setFunc(3),I(!1),A(1),Y(i.CULL_FACE),N(0);let b={[Xi]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};b[103]=i.MIN,b[104]=i.MAX;let M={[du]:i.ZERO,[Ma]:i.ONE,[pu]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function N(S,R,O,ae,X,ce,pe,ve,Ne,Ce){if(S!==0){if(d===!1&&(Y(i.BLEND),d=!0),S===5)X=X||R,ce=ce||O,pe=pe||ae,R===f&&X===g||(i.blendEquationSeparate(b[R],b[X]),f=R,g=X),O===_&&ae===m&&ce===v&&pe===y||(i.blendFuncSeparate(M[O],M[ae],M[ce],M[pe]),_=O,m=ae,v=ce,y=pe),ve.equals(w)!==!1&&Ne===T||(i.blendColor(ve.r,ve.g,ve.b,Ne),w.copy(ve),T=Ne),p=S,E=!1;else if(S!==p||Ce!==E){if(f===Xi&&g===Xi||(i.blendEquation(i.FUNC_ADD),f=Xi,g=Xi),Ce)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,m=null,v=null,y=null,w.set(0,0,0),T=0,p=S,E=Ce}}else d===!0&&(V(i.BLEND),d=!1)}function I(S){z!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),z=S)}function A(S){S!==0?(Y(i.CULL_FACE),S!==j&&(S===1?i.cullFace(i.BACK):S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),j=S}function D(S,R,O){S?(Y(i.POLYGON_OFFSET_FILL),Q===R&&ne===O||(i.polygonOffset(R,O),Q=R,ne=O)):V(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:Y,disable:V,bindFramebuffer:function(S,R){return l[S]!==R&&(i.bindFramebuffer(S,R),l[S]=R,S===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=R),S===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(S,R){let O=h,ae=!1;if(S){O=c.get(R),O===void 0&&(O=[],c.set(R,O));let X=S.textures;if(O.length!==X.length||O[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,pe=X.length;ce<pe;ce++)O[ce]=i.COLOR_ATTACHMENT0+ce;O.length=X.length,ae=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,ae=!0);ae&&i.drawBuffers(O)},useProgram:function(S){return u!==S&&(i.useProgram(S),u=S,!0)},setBlending:N,setMaterial:function(S,R){S.side===2?V(i.CULL_FACE):Y(i.CULL_FACE);let O=S.side===1;R&&(O=!O),I(O),S.blending===1&&S.transparent===!1?N(0):N(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let ae=S.stencilWrite;r.setTest(ae),ae&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),D(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:A,setLineWidth:function(S){S!==k&&(de&&i.lineWidth(S),k=S)},setPolygonOffset:D,setScissorTest:function(S){S?Y(i.SCISSOR_TEST):V(i.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=i.TEXTURE0+ie-1),be!==S&&(i.activeTexture(S),be=S)},bindTexture:function(S,R,O){O===void 0&&(O=be===null?i.TEXTURE0+ie-1:be);let ae=ke[O];ae===void 0&&(ae={type:void 0,texture:void 0},ke[O]=ae),ae.type===S&&ae.texture===R||(be!==O&&(i.activeTexture(O),be=O),i.bindTexture(S,R||$[S]),ae.type=S,ae.texture=R)},unbindTexture:function(){let S=ke[be];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,R){let O=o.get(R);O===void 0&&(O=new WeakMap,o.set(R,O));let ae=O.get(S);ae===void 0&&(ae=i.getUniformBlockIndex(R,S.name),O.set(S,ae))},uniformBlockBinding:function(S,R){let O=o.get(R).get(S);s.get(R)!==O&&(i.uniformBlockBinding(R,O,S.__bindingPointIndex),s.set(R,O))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){F.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),F.copy(S))},viewport:function(S){L.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),L.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},be=null,ke={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,_=null,m=null,g=null,v=null,y=null,w=new Mt(0,0,0),T=0,E=!1,z=null,j=null,k=null,Q=null,ne=null,F.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function ih(i,e,t,n){let r=(function(s){switch(s){case Di:case _h:return{byteLength:1,components:1};case es:case yh:case fs:return{byteLength:2,components:1};case jl:case Xl:return{byteLength:2,components:4};case Zi:case Wl:case mi:return{byteLength:4,components:1};case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Mh:case Sh:return i*e;case wh:return i*e*2;case Eh:case ql:return i*e/r.components*r.byteLength;case Th:case Yl:return i*e*2/r.components*r.byteLength;case bh:return i*e*3/r.components*r.byteLength;case ni:case Zl:return i*e*4/r.components*r.byteLength;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ks:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ah:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,M){return p?new OffscreenCanvas(b,M):Qs("canvas")}function _(b,M,N){let I=1,A=V(b);if((A.width>N||A.height>N)&&(I=N/Math.max(A.width,A.height)),I<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let D=Math.floor(I*A.width),S=Math.floor(I*A.height);u===void 0&&(u=f(D,S));let R=M?f(D,S):u;return R.width=D,R.height=S,R.getContext("2d").drawImage(b,0,0,D,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+D+"x"+S+")."),R}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),b}return b}function m(b){return b.generateMipmaps}function g(b){i.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,M,N,I,A=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let D=M;if(M===i.RED&&(N===i.FLOAT&&(D=i.R32F),N===i.HALF_FLOAT&&(D=i.R16F),N===i.UNSIGNED_BYTE&&(D=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(D=i.R8UI),N===i.UNSIGNED_SHORT&&(D=i.R16UI),N===i.UNSIGNED_INT&&(D=i.R32UI),N===i.BYTE&&(D=i.R8I),N===i.SHORT&&(D=i.R16I),N===i.INT&&(D=i.R32I)),M===i.RG&&(N===i.FLOAT&&(D=i.RG32F),N===i.HALF_FLOAT&&(D=i.RG16F),N===i.UNSIGNED_BYTE&&(D=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(D=i.RG8UI),N===i.UNSIGNED_SHORT&&(D=i.RG16UI),N===i.UNSIGNED_INT&&(D=i.RG32UI),N===i.BYTE&&(D=i.RG8I),N===i.SHORT&&(D=i.RG16I),N===i.INT&&(D=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(D=i.RGB8UI),N===i.UNSIGNED_SHORT&&(D=i.RGB16UI),N===i.UNSIGNED_INT&&(D=i.RGB32UI),N===i.BYTE&&(D=i.RGB8I),N===i.SHORT&&(D=i.RGB16I),N===i.INT&&(D=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),N===i.UNSIGNED_INT&&(D=i.RGBA32UI),N===i.BYTE&&(D=i.RGBA8I),N===i.SHORT&&(D=i.RGBA16I),N===i.INT&&(D=i.RGBA32I)),M===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),M===i.RGBA){let S=A?Sa:Ct.getTransfer(I);N===i.FLOAT&&(D=i.RGBA32F),N===i.HALF_FLOAT&&(D=i.RGBA16F),N===i.UNSIGNED_BYTE&&(D=S===Vt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return D!==i.R16F&&D!==i.R32F&&D!==i.RG16F&&D!==i.RG32F&&D!==i.RGBA16F&&D!==i.RGBA32F||e.get("EXT_color_buffer_float"),D}function w(b,M){let N;return b?M===null||M===Zi||M===Tr?N=i.DEPTH24_STENCIL8:M===mi?N=i.DEPTH32F_STENCIL8:M===es&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zi||M===Tr?N=i.DEPTH_COMPONENT24:M===mi?N=i.DEPTH_COMPONENT32F:M===es&&(N=i.DEPTH_COMPONENT16),N}function T(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==qn&&b.minFilter!==fi?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function E(b){let M=b.target;M.removeEventListener("dispose",E),(function(N){let I=n.get(N);if(I.__webglInit===void 0)return;let A=N.source,D=d.get(A);if(D){let S=D[I.__cacheKey];S.usedTimes--,S.usedTimes===0&&j(N),Object.keys(D).length===0&&d.delete(A)}n.remove(N)})(M),M.isVideoTexture&&h.delete(M)}function z(b){let M=b.target;M.removeEventListener("dispose",z),(function(N){let I=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(I.__webglFramebuffer[D]))for(let S=0;S<I.__webglFramebuffer[D].length;S++)i.deleteFramebuffer(I.__webglFramebuffer[D][S]);else i.deleteFramebuffer(I.__webglFramebuffer[D]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[D])}else{if(Array.isArray(I.__webglFramebuffer))for(let D=0;D<I.__webglFramebuffer.length;D++)i.deleteFramebuffer(I.__webglFramebuffer[D]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let D=0;D<I.__webglColorRenderbuffer.length;D++)I.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[D]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let A=N.textures;for(let D=0,S=A.length;D<S;D++){let R=n.get(A[D]);R.__webglTexture&&(i.deleteTexture(R.__webglTexture),o.memory.textures--),n.remove(A[D])}n.remove(N)})(M)}function j(b){let M=n.get(b);i.deleteTexture(M.__webglTexture);let N=b.source;delete d.get(N)[M.__cacheKey],o.memory.textures--}let k=0;function Q(b,M){let N=n.get(b);if(b.isVideoTexture&&(function(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){let I=b.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(I.complete!==!1)return void be(N,b,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}let ne={[$r]:i.REPEAT,[Qr]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},ie={[qn]:i.NEAREST,[Iu]:i.NEAREST_MIPMAP_NEAREST,[_s]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},de={[Du]:i.NEVER,[ku]:i.ALWAYS,[Uu]:i.LESS,[Ou]:i.LEQUAL,[Nu]:i.EQUAL,[zu]:i.GEQUAL,[Fu]:i.GREATER,[Bu]:i.NOTEQUAL};function re(b,M){if(M.type!==mi||e.has("OES_texture_float_linear")!==!1||M.magFilter!==fi&&M.magFilter!==Fa&&M.magFilter!==_s&&M.magFilter!==yr&&M.minFilter!==fi&&M.minFilter!==Fa&&M.minFilter!==_s&&M.minFilter!==yr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ne[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ne[M.wrapT]),b!==i.TEXTURE_3D&&b!==i.TEXTURE_2D_ARRAY||i.texParameteri(b,i.TEXTURE_WRAP_R,ne[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ie[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ie[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qn||M.minFilter!==_s&&M.minFilter!==yr||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ae(b,M){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",E));let I=M.source,A=d.get(I);A===void 0&&(A={},d.set(I,A));let D=(function(S){let R=[];return R.push(S.wrapS),R.push(S.wrapT),R.push(S.wrapR||0),R.push(S.magFilter),R.push(S.minFilter),R.push(S.anisotropy),R.push(S.internalFormat),R.push(S.format),R.push(S.type),R.push(S.generateMipmaps),R.push(S.premultiplyAlpha),R.push(S.flipY),R.push(S.unpackAlignment),R.push(S.colorSpace),R.join()})(M);if(D!==b.__cacheKey){A[D]===void 0&&(A[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),A[D].usedTimes++;let S=A[b.__cacheKey];S!==void 0&&(A[b.__cacheKey].usedTimes--,S.usedTimes===0&&j(M)),b.__cacheKey=D,b.__webglTexture=A[D].texture}return N}function be(b,M,N){let I=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(I=i.TEXTURE_3D);let A=Ae(b,M),D=M.source;t.bindTexture(I,b.__webglTexture,i.TEXTURE0+N);let S=n.get(D);if(D.version!==S.__version||A===!0){t.activeTexture(i.TEXTURE0+N);let R=Ct.getPrimaries(Ct.workingColorSpace),O=M.colorSpace===vr?null:Ct.getPrimaries(M.colorSpace),ae=M.colorSpace===vr||R===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let X=_(M.image,!1,r.maxTextureSize);X=Y(M,X);let ce=s.convert(M.format,M.colorSpace),pe=s.convert(M.type),ve,Ne=y(M.internalFormat,ce,pe,M.colorSpace,M.isVideoTexture);re(I,M);let Ce=M.mipmaps,ye=M.isVideoTexture!==!0,je=S.__version===void 0||A===!0,Ye=D.dataReady,et=T(M,X);if(M.isDepthTexture)Ne=w(M.format===Ar,M.type),je&&(ye?t.texStorage2D(i.TEXTURE_2D,1,Ne,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Ne,X.width,X.height,0,ce,pe,null));else if(M.isDataTexture)if(Ce.length>0){ye&&je&&t.texStorage2D(i.TEXTURE_2D,et,Ne,Ce[0].width,Ce[0].height);for(let He=0,ut=Ce.length;He<ut;He++)ve=Ce[He],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ve.width,ve.height,ce,pe,ve.data):t.texImage2D(i.TEXTURE_2D,He,Ne,ve.width,ve.height,0,ce,pe,ve.data);M.generateMipmaps=!1}else ye?(je&&t.texStorage2D(i.TEXTURE_2D,et,Ne,X.width,X.height),Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X.width,X.height,ce,pe,X.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,X.width,X.height,0,ce,pe,X.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Ne,Ce[0].width,Ce[0].height,X.depth);for(let He=0,ut=Ce.length;He<ut;He++)if(ve=Ce[He],M.format!==ni)if(ce!==null)if(ye){if(Ye)if(M.layerUpdates.size>0){let Ze=ih(ve.width,ve.height,M.format,M.type);for(let vt of M.layerUpdates){let nt=ve.data.subarray(vt*Ze/ve.data.BYTES_PER_ELEMENT,(vt+1)*Ze/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,vt,ve.width,ve.height,1,ce,nt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,ve.width,ve.height,X.depth,ce,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,He,Ne,ve.width,ve.height,X.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,ve.width,ve.height,X.depth,ce,pe,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,He,Ne,ve.width,ve.height,X.depth,0,ce,pe,ve.data)}else{ye&&je&&t.texStorage2D(i.TEXTURE_2D,et,Ne,Ce[0].width,Ce[0].height);for(let He=0,ut=Ce.length;He<ut;He++)ve=Ce[He],M.format!==ni?ce!==null?ye?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,He,0,0,ve.width,ve.height,ce,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,He,Ne,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ve.width,ve.height,ce,pe,ve.data):t.texImage2D(i.TEXTURE_2D,He,Ne,ve.width,ve.height,0,ce,pe,ve.data)}else if(M.isDataArrayTexture)if(ye){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,Ne,X.width,X.height,X.depth),Ye)if(M.layerUpdates.size>0){let He=ih(X.width,X.height,M.format,M.type);for(let ut of M.layerUpdates){let Ze=X.data.subarray(ut*He/X.data.BYTES_PER_ELEMENT,(ut+1)*He/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,X.width,X.height,1,ce,pe,Ze)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ce,pe,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,X.width,X.height,X.depth,0,ce,pe,X.data);else if(M.isData3DTexture)ye?(je&&t.texStorage3D(i.TEXTURE_3D,et,Ne,X.width,X.height,X.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ce,pe,X.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,X.width,X.height,X.depth,0,ce,pe,X.data);else if(M.isFramebufferTexture){if(je)if(ye)t.texStorage2D(i.TEXTURE_2D,et,Ne,X.width,X.height);else{let He=X.width,ut=X.height;for(let Ze=0;Ze<et;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,Ne,He,ut,0,ce,pe,null),He>>=1,ut>>=1}}else if(Ce.length>0){if(ye&&je){let He=V(Ce[0]);t.texStorage2D(i.TEXTURE_2D,et,Ne,He.width,He.height)}for(let He=0,ut=Ce.length;He<ut;He++)ve=Ce[He],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ce,pe,ve):t.texImage2D(i.TEXTURE_2D,He,Ne,ce,pe,ve);M.generateMipmaps=!1}else if(ye){if(je){let He=V(X);t.texStorage2D(i.TEXTURE_2D,et,Ne,He.width,He.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,pe,X)}else t.texImage2D(i.TEXTURE_2D,0,Ne,ce,pe,X);m(M)&&g(I),S.__version=D.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ke(b,M,N,I,A,D){let S=s.convert(N.format,N.colorSpace),R=s.convert(N.type),O=y(N.internalFormat,S,R,N.colorSpace),ae=n.get(M),X=n.get(N);if(X.__renderTarget=M,!ae.__hasExternalTextures){let ce=Math.max(1,M.width>>D),pe=Math.max(1,M.height>>D);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?t.texImage3D(A,D,O,ce,pe,M.depth,0,S,R,null):t.texImage2D(A,D,O,ce,pe,0,S,R,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),$(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,A,X.__webglTexture,0,P(M)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,A,X.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(b,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){let I=M.depthTexture,A=I&&I.isDepthTexture?I.type:null,D=w(M.stencilBuffer,A),S=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=P(M);$(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R,D,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,R,D,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,D,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,b)}else{let I=M.textures;for(let A=0;A<I.length;A++){let D=I[A],S=s.convert(D.format,D.colorSpace),R=s.convert(D.type),O=y(D.internalFormat,S,R,D.colorSpace),ae=P(M);N&&$(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,O,M.width,M.height):$(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,O,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,O,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(b){let M=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let I=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),I){let A=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,I.removeEventListener("dispose",A)};I.addEventListener("dispose",A),M.__depthDisposeCallback=A}M.__boundDepthTexture=I}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(A.depthTexture);D.__renderTarget=A,D.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);let S=D.__webglTexture,R=P(A);if(A.depthTexture.format===ts)$(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else{if(A.depthTexture.format!==Ar)throw new Error("Unknown depthTexture format");$(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0)}})(M.__webglFramebuffer,b)}else if(N){M.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[I]),M.__webglDepthbuffer[I]===void 0)M.__webglDepthbuffer[I]=i.createRenderbuffer(),Ue(M.__webglDepthbuffer[I],b,!1);else{let A=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=M.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,D)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ue(M.__webglDepthbuffer,b,!1);else{let I=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,A)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let F=[],L=[];function P(b){return Math.min(r.maxSamples,b.samples)}function $(b){let M=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Y(b,M){let N=b.colorSpace,I=b.format,A=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Ur&&N!==vr&&(Ct.getTransfer(N)===Vt?I===ni&&A===Di||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function V(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=k;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),k+=1,b},this.resetTextureUnits=function(){k=0},this.setTexture2D=Q,this.setTexture2DArray=function(b,M){let N=n.get(b);b.version>0&&N.__version!==b.version?be(N,b,M):t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)},this.setTexture3D=function(b,M){let N=n.get(b);b.version>0&&N.__version!==b.version?be(N,b,M):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)},this.setTextureCube=function(b,M){let N=n.get(b);b.version>0&&N.__version!==b.version?(function(I,A,D){if(A.image.length!==6)return;let S=Ae(I,A),R=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+D);let O=n.get(R);if(R.version!==O.__version||S===!0){t.activeTexture(i.TEXTURE0+D);let ae=Ct.getPrimaries(Ct.workingColorSpace),X=A.colorSpace===vr?null:Ct.getPrimaries(A.colorSpace),ce=A.colorSpace===vr||ae===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,ve=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let nt=0;nt<6;nt++)Ne[nt]=pe||ve?ve?A.image[nt].image:A.image[nt]:_(A.image[nt],!0,r.maxCubemapSize),Ne[nt]=Y(A,Ne[nt]);let Ce=Ne[0],ye=s.convert(A.format,A.colorSpace),je=s.convert(A.type),Ye=y(A.internalFormat,ye,je,A.colorSpace),et=A.isVideoTexture!==!0,He=O.__version===void 0||S===!0,ut=R.dataReady,Ze,vt=T(A,Ce);if(re(i.TEXTURE_CUBE_MAP,A),pe){et&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ye,Ce.width,Ce.height);for(let nt=0;nt<6;nt++){Ze=Ne[nt].mipmaps;for(let at=0;at<Ze.length;at++){let yt=Ze[at];A.format!==ni?ye!==null?et?ut&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at,0,0,yt.width,yt.height,ye,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at,Ye,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?ut&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at,0,0,yt.width,yt.height,ye,je,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at,Ye,yt.width,yt.height,0,ye,je,yt.data)}}}else{if(Ze=A.mipmaps,et&&He){Ze.length>0&&vt++;let nt=V(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ye,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ve){et?ut&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ne[nt].width,Ne[nt].height,ye,je,Ne[nt].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ye,Ne[nt].width,Ne[nt].height,0,ye,je,Ne[nt].data);for(let at=0;at<Ze.length;at++){let yt=Ze[at].image[nt].image;et?ut&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at+1,0,0,yt.width,yt.height,ye,je,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at+1,Ye,yt.width,yt.height,0,ye,je,yt.data)}}else{et?ut&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ye,je,Ne[nt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ye,ye,je,Ne[nt]);for(let at=0;at<Ze.length;at++){let yt=Ze[at];et?ut&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at+1,0,0,ye,je,yt.image[nt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at+1,Ye,ye,je,yt.image[nt])}}}m(A)&&g(i.TEXTURE_CUBE_MAP),O.__version=R.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version})(N,b,M):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)},this.rebindTextures=function(b,M,N){let I=n.get(b);M!==void 0&&ke(I.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ct(b)},this.setupRenderTarget=function(b){let M=b.texture,N=n.get(b),I=n.get(M);b.addEventListener("dispose",z);let A=b.textures,D=b.isWebGLCubeRenderTarget===!0,S=A.length>1;if(S||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=M.version,o.memory.textures++),D){N.__webglFramebuffer=[];for(let R=0;R<6;R++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[R]=[];for(let O=0;O<M.mipmaps.length;O++)N.__webglFramebuffer[R][O]=i.createFramebuffer()}else N.__webglFramebuffer[R]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let R=0;R<M.mipmaps.length;R++)N.__webglFramebuffer[R]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(S)for(let R=0,O=A.length;R<O;R++){let ae=n.get(A[R]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&$(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let R=0;R<A.length;R++){let O=A[R];N.__webglColorRenderbuffer[R]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[R]);let ae=s.convert(O.format,O.colorSpace),X=s.convert(O.type),ce=y(O.internalFormat,ae,X,O.colorSpace,b.isXRRenderTarget===!0),pe=P(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ce,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,N.__webglColorRenderbuffer[R])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let R=0;R<6;R++)if(M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)ke(N.__webglFramebuffer[R][O],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,O);else ke(N.__webglFramebuffer[R],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let R=0,O=A.length;R<O;R++){let ae=A[R],X=n.get(ae);t.bindTexture(i.TEXTURE_2D,X.__webglTexture),re(i.TEXTURE_2D,ae),ke(N.__webglFramebuffer,b,ae,i.COLOR_ATTACHMENT0+R,i.TEXTURE_2D,0),m(ae)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let R=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(R=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,I.__webglTexture),re(R,M),M.mipmaps&&M.mipmaps.length>0)for(let O=0;O<M.mipmaps.length;O++)ke(N.__webglFramebuffer[O],b,M,i.COLOR_ATTACHMENT0,R,O);else ke(N.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,R,0);m(M)&&g(R),t.unbindTexture()}b.depthBuffer&&ct(b)},this.updateRenderTargetMipmap=function(b){let M=b.textures;for(let N=0,I=M.length;N<I;N++){let A=M[N];if(m(A)){let D=v(b),S=n.get(A).__webglTexture;t.bindTexture(D,S),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if($(b)===!1){let M=b.textures,N=b.width,I=b.height,A=i.COLOR_BUFFER_BIT,D=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=n.get(b),R=M.length>1;if(R)for(let O=0;O<M.length;O++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let O=0;O<M.length;O++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),R){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S.__webglColorRenderbuffer[O]);let ae=n.get(M[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,N,I,0,0,N,I,A,i.NEAREST),l===!0&&(F.length=0,L.length=0,F.push(i.COLOR_ATTACHMENT0+O),b.depthBuffer&&b.resolveDepthBuffer===!1&&(F.push(D),L.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),R)for(let O=0;O<M.length;O++){t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,S.__webglColorRenderbuffer[O]);let ae=n.get(M[O]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=$}function Ap(i,e){return{convert:function(t,n=""){let r,s=Ct.getTransfer(n);if(t===Di)return i.UNSIGNED_BYTE;if(t===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(t===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===_h)return i.BYTE;if(t===yh)return i.SHORT;if(t===es)return i.UNSIGNED_SHORT;if(t===Wl)return i.INT;if(t===Zi)return i.UNSIGNED_INT;if(t===mi)return i.FLOAT;if(t===fs)return i.HALF_FLOAT;if(t===Mh)return i.ALPHA;if(t===bh)return i.RGB;if(t===ni)return i.RGBA;if(t===Sh)return i.LUMINANCE;if(t===wh)return i.LUMINANCE_ALPHA;if(t===ts)return i.DEPTH_COMPONENT;if(t===Ar)return i.DEPTH_STENCIL;if(t===Eh)return i.RED;if(t===ql)return i.RED_INTEGER;if(t===Th)return i.RG;if(t===Yl)return i.RG_INTEGER;if(t===Zl)return i.RGBA_INTEGER;if(t===Xs||t===qs||t===Ys||t===Zs)if(s===Vt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===bo||t===So||t===wo||t===Eo){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===To||t===Ao||t===Ro){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===To||t===Ao)return s===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Ro)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Co||t===Po||t===Lo||t===Io||t===Do||t===Uo||t===No||t===Oo||t===Fo||t===Bo||t===zo||t===ko||t===Vo||t===Ho){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Co)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Po)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Lo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Io)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Do)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Uo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===No)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Oo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Fo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Bo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===zo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ko)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Vo)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ho)return s===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ks||t===Go||t===Wo){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ks)return s===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ah||t===jo||t===Xo||t===qo){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ks)return r.COMPRESSED_RED_RGTC1_EXT;if(t===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Tr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var cl=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ii=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Dn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends vi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,_=new hl,m=t.getContextAttributes(),g=null,v=null,y=[],w=[],T=new ze,E=null,z=new wn;z.viewport=new Xt;let j=new wn;j.viewport=new Xt;let k=[z,j],Q=new cl,ne=null,ie=null;function de(L){let P=w.indexOf(L.inputSource);if(P===-1)return;let $=y[P];$!==void 0&&($.update(L.inputSource,L.frame,c||o),$.dispatchEvent({type:L.type,data:L.inputSource}))}function re(){r.removeEventListener("select",de),r.removeEventListener("selectstart",de),r.removeEventListener("selectend",de),r.removeEventListener("squeeze",de),r.removeEventListener("squeezestart",de),r.removeEventListener("squeezeend",de),r.removeEventListener("end",re),r.removeEventListener("inputsourceschange",Ae);for(let L=0;L<y.length;L++){let P=w[L];P!==null&&(w[L]=null,y[L].disconnect(P))}ne=null,ie=null,_.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,v=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function Ae(L){for(let P=0;P<L.removed.length;P++){let $=L.removed[P],Y=w.indexOf($);Y>=0&&(w[Y]=null,y[Y].disconnect($))}for(let P=0;P<L.added.length;P++){let $=L.added[P],Y=w.indexOf($);if(Y===-1){for(let b=0;b<y.length;b++){if(b>=w.length){w.push($),Y=b;break}if(w[b]===null){w[b]=$,Y=b;break}}if(Y===-1)break}let V=y[Y];V&&V.connect($)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let P=y[L];return P===void 0&&(P=new Zr,y[L]=P),P.getTargetRaySpace()},this.getControllerGrip=function(L){let P=y[L];return P===void 0&&(P=new Zr,y[L]=P),P.getGripSpace()},this.getHand=function(L){let P=y[L];return P===void 0&&(P=new Zr,y[L]=P),P.getHandSpace()},this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",de),r.addEventListener("selectstart",de),r.addEventListener("selectend",de),r.addEventListener("squeeze",de),r.addEventListener("squeezestart",de),r.addEventListener("squeezeend",de),r.addEventListener("end",re),r.addEventListener("inputsourceschange",Ae),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let P={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,P),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new On(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let P=null,$=null,Y=null;m.depth&&(Y=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=m.stencil?Ar:ts,$=m.stencil?Tr:Zi);let V={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(V),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new On(d.textureWidth,d.textureHeight,{format:ni,type:Di,depthTexture:new aa(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let be=new B,ke=new B;function Ue(L,P){P===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(P.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let P=L.near,$=L.far;_.texture!==null&&(_.depthNear>0&&(P=_.depthNear),_.depthFar>0&&($=_.depthFar)),Q.near=j.near=z.near=P,Q.far=j.far=z.far=$,ne===Q.near&&ie===Q.far||(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ne=Q.near,ie=Q.far),z.layers.mask=2|L.layers.mask,j.layers.mask=4|L.layers.mask,Q.layers.mask=z.layers.mask|j.layers.mask;let Y=L.parent,V=Q.cameras;Ue(Q,Y);for(let b=0;b<V.length;b++)Ue(V[b],Y);V.length===2?(function(b,M,N){be.setFromMatrixPosition(M.matrixWorld),ke.setFromMatrixPosition(N.matrixWorld);let I=be.distanceTo(ke),A=M.projectionMatrix.elements,D=N.projectionMatrix.elements,S=A[14]/(A[10]-1),R=A[14]/(A[10]+1),O=(A[9]+1)/A[5],ae=(A[9]-1)/A[5],X=(A[8]-1)/A[0],ce=(D[8]+1)/D[0],pe=S*X,ve=S*ce,Ne=I/(-X+ce),Ce=Ne*-X;if(M.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(Ce),b.translateZ(Ne),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),A[10]===-1)b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let ye=S+Ne,je=R+Ne,Ye=pe-Ce,et=ve+(I-Ce),He=O*R/je*ye,ut=ae*R/je*ye;b.projectionMatrix.makePerspective(Ye,et,He,ut,ye,je),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(Q,z,j):Q.projectionMatrix.copy(z.projectionMatrix),(function(b,M,N){N===null?b.matrix.copy(M.matrixWorld):(b.matrix.copy(N.matrixWorld),b.matrix.invert(),b.matrix.multiply(M.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*ns*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(L,Q,Y)},this.getCamera=function(){return Q},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(L){l=L,d!==null&&(d.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Q)};let ct=null,F=new Lh;F.setAnimationLoop((function(L,P){if(h=P.getViewerPose(c||o),f=P,h!==null){let $=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Y=!1;$.length!==Q.cameras.length&&(Q.cameras.length=0,Y=!0);for(let b=0;b<$.length;b++){let M=$[b],N=null;if(p!==null)N=p.getViewport(M);else{let A=u.getViewSubImage(d,M);N=A.viewport,b===0&&(e.setRenderTargetTextures(v,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(v))}let I=k[b];I===void 0&&(I=new wn,I.layers.enable(b),I.viewport=new Xt,k[b]=I),I.matrix.fromArray(M.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(M.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(N.x,N.y,N.width,N.height),b===0&&(Q.matrix.copy(I.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Y===!0&&Q.cameras.push(I)}let V=r.enabledFeatures;if(V&&V.includes("depth-sensing")){let b=u.getDepthInformation($[0]);b&&b.isValid&&b.texture&&_.init(e,b,r.renderState)}}for(let $=0;$<y.length;$++){let Y=w[$],V=y[$];Y!==null&&V!==void 0&&V.update(Y,P,c||o)}ct&&ct(L,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),f=null})),this.setAnimationLoop=function(L){ct=L},this.dispose=function(){}}},Wi=new si,Cp=new _t;function Pp(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,l=o.envMapRotation;a&&(r.envMap.value=a,Wi.copy(l),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),r.envMapRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(Wi)),r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Ph(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,o,a):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Lp(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let _=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=f[m];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return f[m]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=o.indexOf(d.__bindingPointIndex);o.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let g=m.uniforms,v=0,y=16;for(let T=0,E=g.length;T<E;T++){let z=Array.isArray(g[T])?g[T]:[g[T]];for(let j=0,k=z.length;j<k;j++){let Q=z[j],ne=Array.isArray(Q.value)?Q.value:[Q.value];for(let ie=0,de=ne.length;ie<de;ie++){let re=c(ne[ie]),Ae=v%y,be=Ae%re.boundary,ke=Ae+be;v+=be,ke!==0&&y-ke<re.storage&&(v+=y-ke),Q.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=v,v+=re.storage}}}let w=v%y;w>0&&(v+=y-w),m.__size=v,m.__cache={}})(u),p=(function(m){let g=(function(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let v=i.createBuffer(),y=m.__size,w=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let _=e.render.frame;s[u.id]!==_&&((function(m){let g=r[m.id],v=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,T=v.length;w<T;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let z=0,j=E.length;z<j;z++){let k=E[z];if(l(k,w,z,y)===!0){let Q=k.__offset,ne=Array.isArray(k.value)?k.value:[k.value],ie=0;for(let de=0;de<ne.length;de++){let re=ne[de],Ae=c(re);typeof re=="number"||typeof re=="boolean"?(k.__data[0]=re,i.bufferSubData(i.UNIFORM_BUFFER,Q+ie,k.__data)):re.isMatrix3?(k.__data[0]=re.elements[0],k.__data[1]=re.elements[1],k.__data[2]=re.elements[2],k.__data[3]=0,k.__data[4]=re.elements[3],k.__data[5]=re.elements[4],k.__data[6]=re.elements[5],k.__data[7]=0,k.__data[8]=re.elements[6],k.__data[9]=re.elements[7],k.__data[10]=re.elements[8],k.__data[11]=0):(re.toArray(k.__data,ie),ie+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);o=[],r={},s={}}}}var oa=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=0,this.toneMappingExposure=1;let w=this,T=!1,E=0,z=0,j=null,k=-1,Q=null,ne=new Xt,ie=new Xt,de=null,re=new Mt(0),Ae=0,be=t.width,ke=t.height,Ue=1,ct=null,F=null,L=new Xt(0,0,be,ke),P=new Xt(0,0,be,ke),$=!1,Y=new rs,V=!1,b=!1,M=new _t,N=new _t,I=new B,A=new Xt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function R(){return j===null?Ue:1}let O,ae,X,ce,pe,ve,Ne,Ce,ye,je,Ye,et,He,ut,Ze,vt,nt,at,yt,an,It,zt,pn,Wt,he=n;function Si(C,ue){return t.getContext(C,ue)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Kt,!1),t.addEventListener("webglcontextrestored",un,!1),t.addEventListener("webglcontextcreationerror",tn,!1),he===null){let ue="webgl2";if(he=Si(ue,C),he===null)throw Si(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function kr(){O=new dd(he),O.init(),zt=new Ap(he,O),ae=new ld(he,O,e,zt),X=new Ep(he,O),ae.reverseDepthBuffer&&d&&X.buffers.depth.setReversed(!0),ce=new md(he),pe=new mp,ve=new Tp(he,O,X,pe,ae,zt,ce),Ne=new hd(w),Ce=new ud(w),ye=new id(he),pn=new ad(he,ye),je=new pd(he,ye,ce,pn),Ye=new vd(he,je,ye,ce),yt=new gd(he,ae,ve),vt=new cd(pe),et=new fp(w,Ne,Ce,O,ae,pn,vt),He=new Pp(w,pe),ut=new vp,Ze=new bp(O),at=new sd(w,Ne,Ce,X,Ye,p,l),nt=new Sp(w,Ye,ae),Wt=new Lp(he,ce,ae,X),an=new od(he,O,ce),It=new fd(he,O,ce),ce.programs=et.programs,w.capabilities=ae,w.extensions=O,w.properties=pe,w.renderLists=ut,w.shadowMap=nt,w.state=X,w.info=ce}kr();let wt=new ul(w,he);function Kt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function un(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=ce.autoReset,ue=nt.enabled,_e=nt.autoUpdate,Pe=nt.needsUpdate,x=nt.type;kr(),ce.autoReset=C,nt.enabled=ue,nt.autoUpdate=_e,nt.needsUpdate=Pe,nt.type=x}function tn(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tn(C){let ue=C.target;ue.removeEventListener("dispose",Tn),(function(_e){(function(Pe){let x=pe.get(Pe).programs;x!==void 0&&(x.forEach((function(H){et.releaseProgram(H)})),Pe.isShaderMaterial&&et.releaseShaderCache(Pe))})(_e),pe.remove(_e)})(ue)}function kn(C,ue,_e){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,on(C,ue,_e),C.side=0,C.needsUpdate=!0,on(C,ue,_e),C.side=2):on(C,ue,_e)}this.xr=wt,this.getContext=function(){return he},this.getContextAttributes=function(){return he.getContextAttributes()},this.forceContextLoss=function(){let C=O.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=O.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(C){C!==void 0&&(Ue=C,this.setSize(be,ke,!1))},this.getSize=function(C){return C.set(be,ke)},this.setSize=function(C,ue,_e=!0){wt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(be=C,ke=ue,t.width=Math.floor(C*Ue),t.height=Math.floor(ue*Ue),_e===!0&&(t.style.width=C+"px",t.style.height=ue+"px"),this.setViewport(0,0,C,ue))},this.getDrawingBufferSize=function(C){return C.set(be*Ue,ke*Ue).floor()},this.setDrawingBufferSize=function(C,ue,_e){be=C,ke=ue,Ue=_e,t.width=Math.floor(C*_e),t.height=Math.floor(ue*_e),this.setViewport(0,0,C,ue)},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(L)},this.setViewport=function(C,ue,_e,Pe){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,ue,_e,Pe),X.viewport(ne.copy(L).multiplyScalar(Ue).round())},this.getScissor=function(C){return C.copy(P)},this.setScissor=function(C,ue,_e,Pe){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,ue,_e,Pe),X.scissor(ie.copy(P).multiplyScalar(Ue).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){X.setScissorTest($=C)},this.setOpaqueSort=function(C){ct=C},this.setTransparentSort=function(C){F=C},this.getClearColor=function(C){return C.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(C=!0,ue=!0,_e=!0){let Pe=0;if(C){let x=!1;if(j!==null){let H=j.texture.format;x=H===Zl||H===Yl||H===ql}if(x){let H=j.texture.type,Z=H===Di||H===Zi||H===es||H===Tr||H===jl||H===Xl,q=at.getClearColor(),W=at.getClearAlpha(),te=q.r,se=q.g,oe=q.b;Z?(f[0]=te,f[1]=se,f[2]=oe,f[3]=W,he.clearBufferuiv(he.COLOR,0,f)):(_[0]=te,_[1]=se,_[2]=oe,_[3]=W,he.clearBufferiv(he.COLOR,0,_))}else Pe|=he.COLOR_BUFFER_BIT}ue&&(Pe|=he.DEPTH_BUFFER_BIT),_e&&(Pe|=he.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he.clear(Pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Kt,!1),t.removeEventListener("webglcontextrestored",un,!1),t.removeEventListener("webglcontextcreationerror",tn,!1),ut.dispose(),Ze.dispose(),pe.dispose(),Ne.dispose(),Ce.dispose(),Ye.dispose(),pn.dispose(),Wt.dispose(),et.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",jt),wt.removeEventListener("sessionend",ir),yn.stop()},this.renderBufferDirect=function(C,ue,_e,Pe,x,H){ue===null&&(ue=D);let Z=x.isMesh&&x.matrixWorld.determinant()<0,q=(function(Oe,Se,Te,G,fe){Se.isScene!==!0&&(Se=D),ve.resetTextureUnits();let We=Se.fog,le=G.isMeshStandardMaterial?Se.environment:null,Le=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ur,$e=(G.isMeshStandardMaterial?Ce:Ne).get(G.envMap||le),Xe=G.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,st=!!Te.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!Te.morphAttributes.position,Je=!!Te.morphAttributes.normal,ht=!!Te.morphAttributes.color,Ee=0;G.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(Ee=w.toneMapping));let Ke=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,dt=Ke!==void 0?Ke.length:0,De=pe.get(G),U=g.state.lights;if(V===!0&&(b===!0||Oe!==Q)){let rt=Oe===Q&&G.id===k;vt.setState(G,Oe,rt)}let K=!1;G.version===De.__version?De.needsLights&&De.lightsStateVersion!==U.state.version||De.outputColorSpace!==Le||fe.isBatchedMesh&&De.batching===!1?K=!0:fe.isBatchedMesh||De.batching!==!0?fe.isBatchedMesh&&De.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&De.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&De.instancing===!1?K=!0:fe.isInstancedMesh||De.instancing!==!0?fe.isSkinnedMesh&&De.skinning===!1?K=!0:fe.isSkinnedMesh||De.skinning!==!0?fe.isInstancedMesh&&De.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&De.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&De.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&De.instancingMorph===!1&&fe.morphTexture!==null||De.envMap!==$e||G.fog===!0&&De.fog!==We?K=!0:De.numClippingPlanes===void 0||De.numClippingPlanes===vt.numPlanes&&De.numIntersection===vt.numIntersection?(De.vertexAlphas!==Xe||De.vertexTangents!==st||De.morphTargets!==Be||De.morphNormals!==Je||De.morphColors!==ht||De.toneMapping!==Ee||De.morphTargetsCount!==dt)&&(K=!0):K=!0:K=!0:K=!0:K=!0:(K=!0,De.__version=G.version);let me=De.currentProgram;K===!0&&(me=on(G,Se,fe));let ee=!1,Me=!1,J=!1,ge=me.getUniforms(),xe=De.uniforms;if(X.useProgram(me.program)&&(ee=!0,Me=!0,J=!0),G.id!==k&&(k=G.id,Me=!0),ee||Q!==Oe){X.buffers.depth.getReversed()?(M.copy(Oe.projectionMatrix),(function(gt){let ot=gt.elements;ot[2]=.5*ot[2]+.5*ot[3],ot[6]=.5*ot[6]+.5*ot[7],ot[10]=.5*ot[10]+.5*ot[11],ot[14]=.5*ot[14]+.5*ot[15]})(M),(function(gt){let ot=gt.elements;ot[11]===-1?(ot[10]=-ot[10]-1,ot[14]=-ot[14]):(ot[10]=-ot[10],ot[14]=1-ot[14])})(M),ge.setValue(he,"projectionMatrix",M)):ge.setValue(he,"projectionMatrix",Oe.projectionMatrix),ge.setValue(he,"viewMatrix",Oe.matrixWorldInverse);let rt=ge.map.cameraPosition;rt!==void 0&&rt.setValue(he,I.setFromMatrixPosition(Oe.matrixWorld)),ae.logarithmicDepthBuffer&&ge.setValue(he,"logDepthBufFC",2/(Math.log(Oe.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(he,"isOrthographic",Oe.isOrthographicCamera===!0),Q!==Oe&&(Q=Oe,Me=!0,J=!0)}if(fe.isSkinnedMesh){ge.setOptional(he,fe,"bindMatrix"),ge.setOptional(he,fe,"bindMatrixInverse");let rt=fe.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),ge.setValue(he,"boneTexture",rt.boneTexture,ve))}fe.isBatchedMesh&&(ge.setOptional(he,fe,"batchingTexture"),ge.setValue(he,"batchingTexture",fe._matricesTexture,ve),ge.setOptional(he,fe,"batchingIdTexture"),ge.setValue(he,"batchingIdTexture",fe._indirectTexture,ve),ge.setOptional(he,fe,"batchingColorTexture"),fe._colorsTexture!==null&&ge.setValue(he,"batchingColorTexture",fe._colorsTexture,ve));let tt=Te.morphAttributes;tt.position===void 0&&tt.normal===void 0&&tt.color===void 0||yt.update(fe,Te,me),(Me||De.receiveShadow!==fe.receiveShadow)&&(De.receiveShadow=fe.receiveShadow,ge.setValue(he,"receiveShadow",fe.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(xe.envMap.value=$e,xe.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&Se.environment!==null&&(xe.envMapIntensity.value=Se.environmentIntensity),Me&&(ge.setValue(he,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&(Ve=J,(qe=xe).ambientLightColor.needsUpdate=Ve,qe.lightProbe.needsUpdate=Ve,qe.directionalLights.needsUpdate=Ve,qe.directionalLightShadows.needsUpdate=Ve,qe.pointLights.needsUpdate=Ve,qe.pointLightShadows.needsUpdate=Ve,qe.spotLights.needsUpdate=Ve,qe.spotLightShadows.needsUpdate=Ve,qe.rectAreaLights.needsUpdate=Ve,qe.hemisphereLights.needsUpdate=Ve),We&&G.fog===!0&&He.refreshFogUniforms(xe,We),He.refreshMaterialUniforms(xe,G,Ue,ke,g.state.transmissionRenderTarget[Oe.id]),Sr.upload(he,Bi(De),xe,ve));var qe,Ve;if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Sr.upload(he,Bi(De),xe,ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(he,"center",fe.center),ge.setValue(he,"modelViewMatrix",fe.modelViewMatrix),ge.setValue(he,"normalMatrix",fe.normalMatrix),ge.setValue(he,"modelMatrix",fe.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let rt=G.uniformsGroups;for(let gt=0,ot=rt.length;gt<ot;gt++){let mt=rt[gt];Wt.update(mt,me),Wt.bind(mt,me)}}return me})(C,ue,_e,Pe,x);X.setMaterial(Pe,Z);let W=_e.index,te=1;if(Pe.wireframe===!0){if(W=je.getWireframeAttribute(_e),W===void 0)return;te=2}let se=_e.drawRange,oe=_e.attributes.position,Re=se.start*te,Ge=(se.start+se.count)*te;H!==null&&(Re=Math.max(Re,H.start*te),Ge=Math.min(Ge,(H.start+H.count)*te)),W!==null?(Re=Math.max(Re,0),Ge=Math.min(Ge,W.count)):oe!=null&&(Re=Math.max(Re,0),Ge=Math.min(Ge,oe.count));let Fe=Ge-Re;if(Fe<0||Fe===1/0)return;let Ie;pn.setup(x,Pe,q,_e,W);let we=an;if(W!==null&&(Ie=ye.get(W),we=It,we.setIndex(Ie)),x.isMesh)Pe.wireframe===!0?(X.setLineWidth(Pe.wireframeLinewidth*R()),we.setMode(he.LINES)):we.setMode(he.TRIANGLES);else if(x.isLine){let Oe=Pe.linewidth;Oe===void 0&&(Oe=1),X.setLineWidth(Oe*R()),x.isLineSegments?we.setMode(he.LINES):x.isLineLoop?we.setMode(he.LINE_LOOP):we.setMode(he.LINE_STRIP)}else x.isPoints?we.setMode(he.POINTS):x.isSprite&&we.setMode(he.TRIANGLES);if(x.isBatchedMesh)if(x._multiDrawInstances!==null)we.renderMultiDrawInstances(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount,x._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))we.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else{let Oe=x._multiDrawStarts,Se=x._multiDrawCounts,Te=x._multiDrawCount,G=W?ye.get(W).bytesPerElement:1,fe=pe.get(Pe).currentProgram.getUniforms();for(let We=0;We<Te;We++)fe.setValue(he,"_gl_DrawID",We),we.render(Oe[We]/G,Se[We])}else if(x.isInstancedMesh)we.renderInstances(Re,Fe,x.count);else if(_e.isInstancedBufferGeometry){let Oe=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Se=Math.min(_e.instanceCount,Oe);we.renderInstances(Re,Fe,Se)}else we.render(Re,Fe)},this.compile=function(C,ue,_e=null){_e===null&&(_e=C),g=Ze.get(_e),g.init(ue),y.push(g),_e.traverseVisible((function(x){x.isLight&&x.layers.test(ue.layers)&&(g.pushLight(x),x.castShadow&&g.pushShadow(x))})),C!==_e&&C.traverseVisible((function(x){x.isLight&&x.layers.test(ue.layers)&&(g.pushLight(x),x.castShadow&&g.pushShadow(x))})),g.setupLights();let Pe=new Set;return C.traverse((function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let H=x.material;if(H)if(Array.isArray(H))for(let Z=0;Z<H.length;Z++){let q=H[Z];kn(q,_e,x),Pe.add(q)}else kn(H,_e,x),Pe.add(H)})),y.pop(),g=null,Pe},this.compileAsync=function(C,ue,_e=null){let Pe=this.compile(C,ue,_e);return new Promise((x=>{function H(){Pe.forEach((function(Z){pe.get(Z).currentProgram.isReady()&&Pe.delete(Z)})),Pe.size!==0?setTimeout(H,10):x(C)}O.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)}))};let fn=null;function jt(){yn.stop()}function ir(){yn.start()}let yn=new Lh;function Vn(C,ue,_e,Pe){if(C.visible===!1)return;if(C.layers.test(ue.layers)){if(C.isGroup)_e=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ue);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){Pe&&A.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let H=Ye.update(C),Z=C.material;Z.visible&&m.push(C,H,Z,_e,A.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let H=Ye.update(C),Z=C.material;if(Pe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),A.copy(C.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),A.copy(H.boundingSphere.center)),A.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(Z)){let q=H.groups;for(let W=0,te=q.length;W<te;W++){let se=q[W],oe=Z[se.materialIndex];oe&&oe.visible&&m.push(C,H,oe,_e,A.z,se)}}else Z.visible&&m.push(C,H,Z,_e,A.z,null)}}let x=C.children;for(let H=0,Z=x.length;H<Z;H++)Vn(x[H],ue,_e,Pe)}function Nt(C,ue,_e,Pe){let x=C.opaque,H=C.transmissive,Z=C.transparent;g.setupLightsView(_e),V===!0&&vt.setGlobalState(w.clippingPlanes,_e),Pe&&X.viewport(ne.copy(Pe)),x.length>0&&Pn(x,ue,_e),H.length>0&&Pn(H,ue,_e),Z.length>0&&Pn(Z,ue,_e),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function An(C,ue,_e,Pe){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Pe.id]===void 0&&(g.state.transmissionRenderTarget[Pe.id]=new On(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?fs:Di,minFilter:yr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let x=g.state.transmissionRenderTarget[Pe.id],H=Pe.viewport||ne;x.setSize(H.z,H.w);let Z=w.getRenderTarget();w.setRenderTarget(x),w.getClearColor(re),Ae=w.getClearAlpha(),Ae<1&&w.setClearColor(16777215,.5),w.clear(),S&&at.render(_e);let q=w.toneMapping;w.toneMapping=0;let W=Pe.viewport;if(Pe.viewport!==void 0&&(Pe.viewport=void 0),g.setupLightsView(Pe),V===!0&&vt.setGlobalState(w.clippingPlanes,Pe),Pn(C,_e,Pe),ve.updateMultisampleRenderTarget(x),ve.updateRenderTargetMipmap(x),O.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let se=0,oe=ue.length;se<oe;se++){let Re=ue[se],Ge=Re.object,Fe=Re.geometry,Ie=Re.material,we=Re.group;if(Ie.side===2&&Ge.layers.test(Pe.layers)){let Oe=Ie.side;Ie.side=1,Ie.needsUpdate=!0,Hn(Ge,_e,Pe,Fe,Ie,we),Ie.side=Oe,Ie.needsUpdate=!0,te=!0}}te===!0&&(ve.updateMultisampleRenderTarget(x),ve.updateRenderTargetMipmap(x))}w.setRenderTarget(Z),w.setClearColor(re,Ae),W!==void 0&&(Pe.viewport=W),w.toneMapping=q}function Pn(C,ue,_e){let Pe=ue.isScene===!0?ue.overrideMaterial:null;for(let x=0,H=C.length;x<H;x++){let Z=C[x],q=Z.object,W=Z.geometry,te=Pe===null?Z.material:Pe,se=Z.group;q.layers.test(_e.layers)&&Hn(q,ue,_e,W,te,se)}}function Hn(C,ue,_e,Pe,x,H){C.onBeforeRender(w,ue,_e,Pe,x,H),C.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),x.onBeforeRender(w,ue,_e,Pe,C,H),x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=1,x.needsUpdate=!0,w.renderBufferDirect(_e,ue,Pe,x,C,H),x.side=0,x.needsUpdate=!0,w.renderBufferDirect(_e,ue,Pe,x,C,H),x.side=2):w.renderBufferDirect(_e,ue,Pe,x,C,H),C.onAfterRender(w,ue,_e,Pe,x,H)}function on(C,ue,_e){ue.isScene!==!0&&(ue=D);let Pe=pe.get(C),x=g.state.lights,H=g.state.shadowsArray,Z=x.state.version,q=et.getParameters(C,x.state,H,ue,_e),W=et.getProgramCacheKey(q),te=Pe.programs;Pe.environment=C.isMeshStandardMaterial?ue.environment:null,Pe.fog=ue.fog,Pe.envMap=(C.isMeshStandardMaterial?Ce:Ne).get(C.envMap||Pe.environment),Pe.envMapRotation=Pe.environment!==null&&C.envMap===null?ue.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",Tn),te=new Map,Pe.programs=te);let se=te.get(W);if(se!==void 0){if(Pe.currentProgram===se&&Pe.lightsStateVersion===Z)return ft(C,q),se}else q.uniforms=et.getUniforms(C),C.onBeforeCompile(q,w),se=et.acquireProgram(q,W),te.set(W,se),Pe.uniforms=q.uniforms;let oe=Pe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(oe.clippingPlanes=vt.uniform),ft(C,q),Pe.needsLights=(function(Re){return Re.isMeshLambertMaterial||Re.isMeshToonMaterial||Re.isMeshPhongMaterial||Re.isMeshStandardMaterial||Re.isShadowMaterial||Re.isShaderMaterial&&Re.lights===!0})(C),Pe.lightsStateVersion=Z,Pe.needsLights&&(oe.ambientLightColor.value=x.state.ambient,oe.lightProbe.value=x.state.probe,oe.directionalLights.value=x.state.directional,oe.directionalLightShadows.value=x.state.directionalShadow,oe.spotLights.value=x.state.spot,oe.spotLightShadows.value=x.state.spotShadow,oe.rectAreaLights.value=x.state.rectArea,oe.ltc_1.value=x.state.rectAreaLTC1,oe.ltc_2.value=x.state.rectAreaLTC2,oe.pointLights.value=x.state.point,oe.pointLightShadows.value=x.state.pointShadow,oe.hemisphereLights.value=x.state.hemi,oe.directionalShadowMap.value=x.state.directionalShadowMap,oe.directionalShadowMatrix.value=x.state.directionalShadowMatrix,oe.spotShadowMap.value=x.state.spotShadowMap,oe.spotLightMatrix.value=x.state.spotLightMatrix,oe.spotLightMap.value=x.state.spotLightMap,oe.pointShadowMap.value=x.state.pointShadowMap,oe.pointShadowMatrix.value=x.state.pointShadowMatrix),Pe.currentProgram=se,Pe.uniformsList=null,se}function Bi(C){if(C.uniformsList===null){let ue=C.currentProgram.getUniforms();C.uniformsList=Sr.seqWithValue(ue.seq,C.uniforms)}return C.uniformsList}function ft(C,ue){let _e=pe.get(C);_e.outputColorSpace=ue.outputColorSpace,_e.batching=ue.batching,_e.batchingColor=ue.batchingColor,_e.instancing=ue.instancing,_e.instancingColor=ue.instancingColor,_e.instancingMorph=ue.instancingMorph,_e.skinning=ue.skinning,_e.morphTargets=ue.morphTargets,_e.morphNormals=ue.morphNormals,_e.morphColors=ue.morphColors,_e.morphTargetsCount=ue.morphTargetsCount,_e.numClippingPlanes=ue.numClippingPlanes,_e.numIntersection=ue.numClipIntersection,_e.vertexAlphas=ue.vertexAlphas,_e.vertexTangents=ue.vertexTangents,_e.toneMapping=ue.toneMapping}yn.setAnimationLoop((function(C){fn&&fn(C)})),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(C){fn=C,wt.setAnimationLoop(C),C===null?yn.stop():yn.start()},wt.addEventListener("sessionstart",jt),wt.addEventListener("sessionend",ir),this.render=function(C,ue){if(ue!==void 0&&ue.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(ue),ue=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,ue,j),g=Ze.get(C,y.length),g.init(ue),y.push(g),N.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),Y.setFromProjectionMatrix(N),b=this.localClippingEnabled,V=vt.init(this.clippingPlanes,b),m=ut.get(C,v.length),m.init(),v.push(m),wt.enabled===!0&&wt.isPresenting===!0){let H=w.xr.getDepthSensingMesh();H!==null&&Vn(H,ue,-1/0,w.sortObjects)}Vn(C,ue,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(ct,F),S=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,S&&at.addToRenderList(m,C),this.info.render.frame++,V===!0&&vt.beginShadows();let _e=g.state.shadowsArray;nt.render(_e,C,ue),V===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Pe=m.opaque,x=m.transmissive;if(g.setupLights(),ue.isArrayCamera){let H=ue.cameras;if(x.length>0)for(let Z=0,q=H.length;Z<q;Z++)An(Pe,x,C,H[Z]);S&&at.render(C);for(let Z=0,q=H.length;Z<q;Z++){let W=H[Z];Nt(m,C,W,W.viewport)}}else x.length>0&&An(Pe,x,C,ue),S&&at.render(C),Nt(m,C,ue);j!==null&&(ve.updateMultisampleRenderTarget(j),ve.updateRenderTargetMipmap(j)),C.isScene===!0&&C.onAfterRender(w,C,ue),pn.resetDefaultState(),k=-1,Q=null,y.pop(),y.length>0?(g=y[y.length-1],V===!0&&vt.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,ue,_e){pe.get(C.texture).__webglTexture=ue,pe.get(C.depthTexture).__webglTexture=_e;let Pe=pe.get(C);Pe.__hasExternalTextures=!0,Pe.__autoAllocateDepthBuffer=_e===void 0,Pe.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,ue){let _e=pe.get(C);_e.__webglFramebuffer=ue,_e.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(C,ue=0,_e=0){j=C,E=ue,z=_e;let Pe=!0,x=null,H=!1,Z=!1;if(C){let q=pe.get(C);if(q.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(he.FRAMEBUFFER,null),Pe=!1;else if(q.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(q.__hasExternalTextures)ve.rebindTextures(C,pe.get(C.texture).__webglTexture,pe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let se=C.depthTexture;if(q.__boundDepthTexture!==se){if(se!==null&&pe.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let W=C.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(Z=!0);let te=pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(x=Array.isArray(te[ue])?te[ue][_e]:te[ue],H=!0):x=C.samples>0&&ve.useMultisampledRTT(C)===!1?pe.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?te[_e]:te,ne.copy(C.viewport),ie.copy(C.scissor),de=C.scissorTest}else ne.copy(L).multiplyScalar(Ue).floor(),ie.copy(P).multiplyScalar(Ue).floor(),de=$;if(X.bindFramebuffer(he.FRAMEBUFFER,x)&&Pe&&X.drawBuffers(C,x),X.viewport(ne),X.scissor(ie),X.setScissorTest(de),H){let q=pe.get(C.texture);he.framebufferTexture2D(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,he.TEXTURE_CUBE_MAP_POSITIVE_X+ue,q.__webglTexture,_e)}else if(Z){let q=pe.get(C.texture),W=ue||0;he.framebufferTextureLayer(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,q.__webglTexture,_e||0,W)}k=-1},this.readRenderTargetPixels=function(C,ue,_e,Pe,x,H,Z){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Z!==void 0&&(q=q[Z]),q){X.bindFramebuffer(he.FRAMEBUFFER,q);try{let W=C.texture,te=W.format,se=W.type;if(!ae.textureFormatReadable(te))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(se))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=C.width-Pe&&_e>=0&&_e<=C.height-x&&he.readPixels(ue,_e,Pe,x,zt.convert(te),zt.convert(se),H)}finally{let W=j!==null?pe.get(j).__webglFramebuffer:null;X.bindFramebuffer(he.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(C,ue,_e,Pe,x,H,Z){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Z!==void 0&&(q=q[Z]),q){let W=C.texture,te=W.format,se=W.type;if(!ae.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ue>=0&&ue<=C.width-Pe&&_e>=0&&_e<=C.height-x){X.bindFramebuffer(he.FRAMEBUFFER,q);let oe=he.createBuffer();he.bindBuffer(he.PIXEL_PACK_BUFFER,oe),he.bufferData(he.PIXEL_PACK_BUFFER,H.byteLength,he.STREAM_READ),he.readPixels(ue,_e,Pe,x,zt.convert(te),zt.convert(se),0);let Re=j!==null?pe.get(j).__webglFramebuffer:null;X.bindFramebuffer(he.FRAMEBUFFER,Re);let Ge=he.fenceSync(he.SYNC_GPU_COMMANDS_COMPLETE,0);return he.flush(),await(function(Fe,Ie,we){return new Promise((function(Oe,Se){setTimeout((function Te(){switch(Fe.clientWaitSync(Ie,Fe.SYNC_FLUSH_COMMANDS_BIT,0)){case Fe.WAIT_FAILED:Se();break;case Fe.TIMEOUT_EXPIRED:setTimeout(Te,we);break;default:Oe()}}),we)}))})(he,Ge,4),he.bindBuffer(he.PIXEL_PACK_BUFFER,oe),he.getBufferSubData(he.PIXEL_PACK_BUFFER,0,H),he.deleteBuffer(oe),he.deleteSync(Ge),H}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,ue=null,_e=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ue=arguments[0]||null,C=arguments[1]);let Pe=Math.pow(2,-_e),x=Math.floor(C.image.width*Pe),H=Math.floor(C.image.height*Pe),Z=ue!==null?ue.x:0,q=ue!==null?ue.y:0;ve.setTexture2D(C,0),he.copyTexSubImage2D(he.TEXTURE_2D,_e,0,0,Z,q,x,H),X.unbindTexture()},this.copyTextureToTexture=function(C,ue,_e=null,Pe=null,x=0){let H,Z,q,W,te,se,oe,Re,Ge;C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),Pe=arguments[0]||null,C=arguments[1],ue=arguments[2],x=arguments[3]||0,_e=null);let Fe=C.isCompressedTexture?C.mipmaps[x]:C.image;_e!==null?(H=_e.max.x-_e.min.x,Z=_e.max.y-_e.min.y,q=_e.isBox3?_e.max.z-_e.min.z:1,W=_e.min.x,te=_e.min.y,se=_e.isBox3?_e.min.z:0):(H=Fe.width,Z=Fe.height,q=Fe.depth||1,W=0,te=0,se=0),Pe!==null?(oe=Pe.x,Re=Pe.y,Ge=Pe.z):(oe=0,Re=0,Ge=0);let Ie=zt.convert(ue.format),we=zt.convert(ue.type),Oe;ue.isData3DTexture?(ve.setTexture3D(ue,0),Oe=he.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(ve.setTexture2DArray(ue,0),Oe=he.TEXTURE_2D_ARRAY):(ve.setTexture2D(ue,0),Oe=he.TEXTURE_2D),he.pixelStorei(he.UNPACK_FLIP_Y_WEBGL,ue.flipY),he.pixelStorei(he.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),he.pixelStorei(he.UNPACK_ALIGNMENT,ue.unpackAlignment);let Se=he.getParameter(he.UNPACK_ROW_LENGTH),Te=he.getParameter(he.UNPACK_IMAGE_HEIGHT),G=he.getParameter(he.UNPACK_SKIP_PIXELS),fe=he.getParameter(he.UNPACK_SKIP_ROWS),We=he.getParameter(he.UNPACK_SKIP_IMAGES);he.pixelStorei(he.UNPACK_ROW_LENGTH,Fe.width),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,Fe.height),he.pixelStorei(he.UNPACK_SKIP_PIXELS,W),he.pixelStorei(he.UNPACK_SKIP_ROWS,te),he.pixelStorei(he.UNPACK_SKIP_IMAGES,se);let le=C.isDataArrayTexture||C.isData3DTexture,Le=ue.isDataArrayTexture||ue.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let $e=pe.get(C),Xe=pe.get(ue),st=pe.get($e.__renderTarget),Be=pe.get(Xe.__renderTarget);X.bindFramebuffer(he.READ_FRAMEBUFFER,st.__webglFramebuffer),X.bindFramebuffer(he.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Je=0;Je<q;Je++)le&&he.framebufferTextureLayer(he.READ_FRAMEBUFFER,he.COLOR_ATTACHMENT0,pe.get(C).__webglTexture,x,se+Je),C.isDepthTexture?(Le&&he.framebufferTextureLayer(he.DRAW_FRAMEBUFFER,he.COLOR_ATTACHMENT0,pe.get(ue).__webglTexture,x,Ge+Je),he.blitFramebuffer(W,te,H,Z,oe,Re,H,Z,he.DEPTH_BUFFER_BIT,he.NEAREST)):Le?he.copyTexSubImage3D(Oe,x,oe,Re,Ge+Je,W,te,H,Z):he.copyTexSubImage2D(Oe,x,oe,Re,Ge+Je,W,te,H,Z);X.bindFramebuffer(he.READ_FRAMEBUFFER,null),X.bindFramebuffer(he.DRAW_FRAMEBUFFER,null)}else Le?C.isDataTexture||C.isData3DTexture?he.texSubImage3D(Oe,x,oe,Re,Ge,H,Z,q,Ie,we,Fe.data):ue.isCompressedArrayTexture?he.compressedTexSubImage3D(Oe,x,oe,Re,Ge,H,Z,q,Ie,Fe.data):he.texSubImage3D(Oe,x,oe,Re,Ge,H,Z,q,Ie,we,Fe):C.isDataTexture?he.texSubImage2D(he.TEXTURE_2D,x,oe,Re,H,Z,Ie,we,Fe.data):C.isCompressedTexture?he.compressedTexSubImage2D(he.TEXTURE_2D,x,oe,Re,Fe.width,Fe.height,Ie,Fe.data):he.texSubImage2D(he.TEXTURE_2D,x,oe,Re,H,Z,Ie,we,Fe);he.pixelStorei(he.UNPACK_ROW_LENGTH,Se),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,Te),he.pixelStorei(he.UNPACK_SKIP_PIXELS,G),he.pixelStorei(he.UNPACK_SKIP_ROWS,fe),he.pixelStorei(he.UNPACK_SKIP_IMAGES,We),x===0&&ue.generateMipmaps&&he.generateMipmap(Oe),X.unbindTexture()},this.copyTextureToTexture3D=function(C,ue,_e=null,Pe=null,x=0){return C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,Pe=arguments[1]||null,C=arguments[2],ue=arguments[3],x=arguments[4]||0),qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,ue,_e,Pe,x)},this.initRenderTarget=function(C){pe.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),X.unbindTexture()},this.resetState=function(){E=0,z=0,j=null,X.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Lr=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ff=new B;var Bf=new B,zf=new B,kf=new B,Vf=new ze,Hf=new ze,Gf=new _t,Wf=new B,jf=new B,Xf=new B,qf=new ze,Yf=new ze,Zf=new ze;var Kf=new B,Jf=new B;var $f=new B,Qf=new Xt,em=new Xt,tm=new B,nm=new _t,im=new B,rm=new ri,sm=new _t,am=new _i;var om=new _t,lm=new _t;var cm=new _t,hm=new _t;var um=new Rn,dm=new _t,pm=new $t,fm=new ri;var dl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},mm=new _t,gm=new Mt(1,1,1),vm=new rs,_m=new Rn,ym=new ri,xm=new B,Mm=new B,bm=new B,Sm=new dl,wm=new $t;var Em=new B,Tm=new B,Am=new _t,Rm=new _i,Cm=new ri,Pm=new B,Lm=new B;var Im=new B,Dm=new B;var Um=new _t,Nm=new _i,Om=new ri,Fm=new B;var as=class extends Dn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;o=t||e*n[s-1];let a,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),a=n[r]-o,a<0)l=r+1;else{if(!(a>0)){c=r;break}c=r-1}if(r=c,n[r]===o)return r/(s-1);let h=n[r];return(r+(o-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ze:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,r=[],s=[],o=[],a=new B,l=new _t;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(rn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rn(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ze){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=o?0:r),this.aClockwise!==!0||o||(s===r?s=-r:s-=r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends os{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s;return i+e*s+t*o+n*(o*s)}}}var zs=new B,uo=new Jl,po=new Jl,fo=new Jl,$i=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=r[(c-1)%s]:(zs.subVectors(r[0],r[1]).add(r[0]),a=zs);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(zs.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=zs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),uo.initNonuniformCatmullRom(a.x,u.x,d.x,l.x,f,_,m),po.initNonuniformCatmullRom(a.y,u.y,d.y,l.y,f,_,m),fo.initNonuniformCatmullRom(a.z,u.z,d.z,l.z,f,_,m)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(a.x,u.x,d.x,l.x,this.tension),po.initCatmullRom(a.y,u.y,d.y,l.y,this.tension),fo.initCatmullRom(a.z,u.z,d.z,l.z,this.tension));return n.set(uo.calc(h),po.calc(h),fo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rh(i,e,t,n,r){let s=.5*(n-e),o=.5*(r-t),a=i*i;return(2*t-2*n+s+o)*(i*a)+(-3*t+3*n-2*s-o)*a+s*i+t}function Kr(i,e,t,n){return(function(r,s){let o=1-r;return o*o*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Jr(i,e,t,n,r){return(function(s,o){let a=1-s;return a*a*a*o})(i,e)+(function(s,o){let a=1-s;return 3*a*a*s*o})(i,t)+(function(s,o){return 3*(1-s)*s*s*o})(i,n)+(function(s,o){return s*s*s*o})(i,r)}var la=class extends Fn{constructor(e=new ze,t=new ze,n=new ze,r=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ze){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,r.x,s.x,o.x,a.x),Jr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Fn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,r.x,s.x,o.x,a.x),Jr(e,r.y,s.y,o.y,a.y),Jr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Fn{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Fn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Fn{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Kr(e,r.x,s.x,o.x),Kr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Fn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Kr(e,r.x,s.x,o.x),Kr(e,r.y,s.y,o.y),Kr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(rh(a,l.x,c.x,h.x,u.x),rh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ze().fromArray(r))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:$i,CubicBezierCurve:la,CubicBezierCurve3:fl,EllipseCurve:os,LineCurve:ca,LineCurve3:ml,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:da}),gl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new pa[r.type]().fromJSON(r))}return this}},ls=class extends gl{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ha(this.currentPoint.clone(),new ze(e,t),new ze(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new la(this.currentPoint.clone(),new ze(e,t),new ze(n,r),new ze(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new os(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fa=class i extends Ot{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rn(r,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,d=new ze,p=new B,f=new B,_=new B,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(f)}for(let v=0;v<=t;v++){let y=n+v*h*r,w=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*w,u.y=e[E].y,u.z=e[E].x*T,o.push(u.x,u.y,u.z),d.x=v/t,d.y=E/(e.length-1),a.push(d.x,d.y);let z=l[3*E+0]*w,j=l[3*E+1],k=l[3*E+0]*T;c.push(z,j,k)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let w=y+v*e.length,T=w,E=w+e.length,z=w+e.length+1,j=w+1;s.push(T,E,j),s.push(z,j,E)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},vl=class i extends fa{constructor(e=1,t=1,n=4,r=8){let s=new ls;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},_l=class i extends Ot{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new B,h=new ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ma=class i extends Ot{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,_=[],m=n/2,g=0;function v(y){let w=f,T=new ze,E=new B,z=0,j=y===!0?e:t,k=y===!0?1:-1;for(let ne=1;ne<=r;ne++)u.push(0,m*k,0),d.push(0,k,0),p.push(.5,.5),f++;let Q=f;for(let ne=0;ne<=r;ne++){let ie=ne/r*l+a,de=Math.cos(ie),re=Math.sin(ie);E.x=j*re,E.y=m*k,E.z=j*de,u.push(E.x,E.y,E.z),d.push(0,k,0),T.x=.5*de+.5,T.y=.5*re*k+.5,p.push(T.x,T.y),f++}for(let ne=0;ne<r;ne++){let ie=w+ne,de=Q+ne;y===!0?h.push(de,de+1,ie):h.push(de+1,de,ie),z+=3}c.addGroup(g,z,y===!0?1:2),g+=z}(function(){let y=new B,w=new B,T=0,E=(t-e)/n;for(let z=0;z<=s;z++){let j=[],k=z/s,Q=k*(t-e)+e;for(let ne=0;ne<=r;ne++){let ie=ne/r,de=ie*l+a,re=Math.sin(de),Ae=Math.cos(de);w.x=Q*re,w.y=-k*n+m,w.z=Q*Ae,u.push(w.x,w.y,w.z),y.set(re,E,Ae).normalize(),d.push(y.x,y.y,y.z),p.push(ie,1-k),j.push(f++)}_.push(j)}for(let z=0;z<r;z++)for(let j=0;j<s;j++){let k=_[j][z],Q=_[j+1][z],ne=_[j+1][z+1],ie=_[j][z+1];(e>0||j!==0)&&(h.push(k,Q,ie),T+=3),(t>0||j!==s-1)&&(h.push(Q,ne,ie),T+=3)}c.addGroup(g,T,0),g+=T})(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class i extends ma{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qi=class i extends Ot{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];function a(d,p,f,_){let m=_+1,g=[];for(let v=0;v<=m;v++){g[v]=[];let y=d.clone().lerp(f,v/m),w=p.clone().lerp(f,v/m),T=m-v;for(let E=0;E<=T;E++)g[v][E]=E===0&&v===m?y:y.clone().lerp(w,E/T)}for(let v=0;v<m;v++)for(let y=0;y<2*(m-v)-1;y++){let w=Math.floor(y/2);y%2==0?(l(g[v][w+1]),l(g[v+1][w]),l(g[v][w])):(l(g[v][w+1]),l(g[v+1][w+1]),l(g[v+1][w]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,_){_<0&&d.x===1&&(o[p]=d.x-1),f.x===0&&f.z===0&&(o[p]=_/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new B,f=new B,_=new B;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],_),a(p,f,_,d)})(r),(function(d){let p=new B;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new B;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let _=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(_,1-m)}var p;(function(){let f=new B,_=new B,m=new B,g=new B,v=new ze,y=new ze,w=new ze;for(let T=0,E=0;T<s.length;T+=9,E+=6){f.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),m.set(s[T+6],s[T+7],s[T+8]),v.set(o[E+0],o[E+1]),y.set(o[E+2],o[E+3]),w.set(o[E+4],o[E+5]),g.copy(f).add(_).add(m).divideScalar(3);let z=u(g);h(v,E+0,f,z),h(y,E+2,_,z),h(w,E+4,m,z)}})(),(function(){for(let f=0;f<o.length;f+=6){let _=o[f+0],m=o[f+2],g=o[f+4],v=Math.max(_,m,g),y=Math.min(_,m,g);v>.9&&y<.1&&(_<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),g<.2&&(o[f+4]+=1))}})()})(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},xl=class i extends Qi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ks=new B,Vs=new B,mo=new B,Hs=new Li,Ml=class extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Mr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:m,c:g}=Hs;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Hs.getNormal(mo),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let y=(v+1)%3,w=u[v],T=u[y],E=Hs[h[v]],z=Hs[h[y]],j=`${w}_${T}`,k=`${T}_${w}`;k in d&&d[k]?(mo.dot(d[k].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(z.x,z.y,z.z)),d[k]=null):j in d||(d[j]={index0:c[v],index1:c[y],normal:mo.clone()})}}for(let f in d)if(d[f]){let{index0:_,index1:m}=d[f];ks.fromBufferAttribute(a,_),Vs.fromBufferAttribute(a,m),p.push(ks.x,ks.y,ks.z),p.push(Vs.x,Vs.y,Vs.z)}this.setAttribute("position",new pt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ga=class extends ls{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ls().fromJSON(r))}return this}},Ip=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=sh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,p;if(n&&(s=(function(f,_,m,g){let v=[],y,w,T,E,z;for(y=0,w=_.length;y<w;y++)T=_[y]*g,E=y<w-1?_[y+1]*g:f.length,z=sh(f,T,E,g,!1),z===z.next&&(z.steiner=!0),v.push(kp(z));for(v.sort(Fp),y=0;y<v.length;y++)m=Bp(v[y],m);return m})(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return cs(s,o,t,a,l,p,0),o};function sh(i,e,t,n,r){let s,o;if(r===(function(a,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(a[p]-a[d])*(a[d+1]+a[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)o=ah(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=ah(s,i[s],i[s+1],o);return o&&Ta(o,o.next)&&(us(o),o=o.next),o}function er(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ta(n,n.next)&&Jt(n.prev,n,n.next)!==0)n=n.next;else{if(us(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function cs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=bl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(_){let m,g,v,y,w,T,E,z,j=1;do{for(g=_,_=null,w=null,T=0;g;){for(T++,v=g,E=0,m=0;m<j&&(E++,v=v.nextZ,v);m++);for(z=j;E>0||z>0&&v;)E!==0&&(z===0||!v||g.z<=v.z)?(y=g,g=g.nextZ,E--):(y=v,v=v.nextZ,z--),w?w.nextZ=y:_=y,y.prevZ=w,w=y;g=v}w.nextZ=null,j*=2}while(T>1)})(f)})(i,n,r,s);let a,l,c=i;for(;i.prev!==i.next;)if(a=i.prev,l=i.next,s?Up(i,n,r,s):Dp(i))e.push(a.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),us(i),i=l.next,c=l.next;else if((i=l)===c){o?o===1?cs(i=Np(er(i),e,t),e,t,n,r,s,2):o===2&&Op(i,e,t,n,r,s):cs(er(i),e,t,n,r,s,1);break}}function Dp(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=r<s?r<o?r:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&xr(r,a,s,l,o,c,f.x,f.y)&&Jt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Up(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Jt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=bl(p,f,e,t,n),v=bl(_,m,e,t,n),y=i.prevZ,w=i.nextZ;for(;y&&y.z>=g&&w&&w.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==r&&y!==o&&xr(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=_&&w.y>=f&&w.y<=m&&w!==r&&w!==o&&xr(a,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==r&&y!==o&&xr(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=_&&w.y>=f&&w.y<=m&&w!==r&&w!==o&&xr(a,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Np(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ta(r,s)&&Oh(r,n,n.next,s)&&hs(r,s)&&hs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),us(n),us(n.next),n=i=s),n=n.next}while(n!==i);return er(n)}function Op(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=Fh(o,a);return o=er(o,o.next),l=er(l,l.next),cs(o,e,t,n,r,s,0),void cs(l,e,t,n,r,s,0)}a=a.next}o=o.next}while(o!==i)}function Fp(i,e){return i.x-e.x}function Bp(i,e){let t=(function(r,s){let o,a=s,l=-1/0,c=r.x,h=r.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=c&&m>l&&(l=m,o=a.x<a.next.x?a:a.next,m===c))return o}a=a.next}while(a!==s);if(!o)return null;let u=o,d=o.x,p=o.y,f,_=1/0;a=o;do c>=a.x&&a.x>=d&&c!==a.x&&xr(h<p?c:l,h,d,p,h<p?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),hs(a,r)&&(f<_||f===_&&(a.x>o.x||a.x===o.x&&zp(o,a)))&&(o=a,_=f)),a=a.next;while(a!==u);return o})(i,e);if(!t)return e;let n=Fh(t,i);return er(n,n.next),er(t,t.next)}function zp(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function bl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Oh(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(hs(i,e)&&hs(e,i)&&(function(t,n){let r=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do r.y>a!=r.next.y>a&&r.next.y!==r.y&&o<(r.next.x-r.x)*(a-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||Ta(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ta(i,e){return i.x===e.x&&i.y===e.y}function Oh(i,e,t,n){let r=Ws(Jt(i,e,t)),s=Ws(Jt(i,e,n)),o=Ws(Jt(t,n,i)),a=Ws(Jt(t,n,e));return r!==s&&o!==a||!(r!==0||!Gs(i,t,e))||!(s!==0||!Gs(i,n,e))||!(o!==0||!Gs(t,i,n))||!(a!==0||!Gs(t,e,n))}function Gs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ws(i){return i>0?1:i<0?-1:0}function hs(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function Fh(i,e){let t=new Sl(i.i,i.x,i.y),n=new Sl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ah(i,e,t,n){let r=new Sl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ii=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];oh(e),lh(n,e);let o=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,lh(n,t[l]);let a=Ip(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wl=class i extends Ot{constructor(e=new ga([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hp,y,w,T,E,z,j=!1;g&&(y=g.getSpacedPoints(h),j=!0,d=!1,w=g.computeFrenetFrames(h,!1),T=new B,E=new B,z=new B),d||(m=0,p=0,f=0,_=0);let k=a.extractPoints(c),Q=k.shape,ne=k.holes;if(!Ii.isClockWise(Q)){Q=Q.reverse();for(let I=0,A=ne.length;I<A;I++){let D=ne[I];Ii.isClockWise(D)&&(ne[I]=D.reverse())}}let ie=Ii.triangulateShape(Q,ne),de=Q;for(let I=0,A=ne.length;I<A;I++){let D=ne[I];Q=Q.concat(D)}function re(I,A,D){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(A,D)}let Ae=Q.length,be=ie.length;function ke(I,A,D){let S,R,O,ae=I.x-A.x,X=I.y-A.y,ce=D.x-I.x,pe=D.y-I.y,ve=ae*ae+X*X,Ne=ae*pe-X*ce;if(Math.abs(Ne)>Number.EPSILON){let Ce=Math.sqrt(ve),ye=Math.sqrt(ce*ce+pe*pe),je=A.x-X/Ce,Ye=A.y+ae/Ce,et=((D.x-pe/ye-je)*pe-(D.y+ce/ye-Ye)*ce)/(ae*pe-X*ce);S=je+ae*et-I.x,R=Ye+X*et-I.y;let He=S*S+R*R;if(He<=2)return new ze(S,R);O=Math.sqrt(He/2)}else{let Ce=!1;ae>Number.EPSILON?ce>Number.EPSILON&&(Ce=!0):ae<-Number.EPSILON?ce<-Number.EPSILON&&(Ce=!0):Math.sign(X)===Math.sign(pe)&&(Ce=!0),Ce?(S=-X,R=ae,O=Math.sqrt(ve)):(S=ae,R=X,O=Math.sqrt(ve/2))}return new ze(S/O,R/O)}let Ue=[];for(let I=0,A=de.length,D=A-1,S=I+1;I<A;I++,D++,S++)D===A&&(D=0),S===A&&(S=0),Ue[I]=ke(de[I],de[D],de[S]);let ct=[],F,L=Ue.concat();for(let I=0,A=ne.length;I<A;I++){let D=ne[I];F=[];for(let S=0,R=D.length,O=R-1,ae=S+1;S<R;S++,O++,ae++)O===R&&(O=0),ae===R&&(ae=0),F[S]=ke(D[S],D[O],D[ae]);ct.push(F),L=L.concat(F)}for(let I=0;I<m;I++){let A=I/m,D=p*Math.cos(A*Math.PI/2),S=f*Math.sin(A*Math.PI/2)+_;for(let R=0,O=de.length;R<O;R++){let ae=re(de[R],Ue[R],S);Y(ae.x,ae.y,-D)}for(let R=0,O=ne.length;R<O;R++){let ae=ne[R];F=ct[R];for(let X=0,ce=ae.length;X<ce;X++){let pe=re(ae[X],F[X],S);Y(pe.x,pe.y,-D)}}}let P=f+_;for(let I=0;I<Ae;I++){let A=d?re(Q[I],L[I],P):Q[I];j?(E.copy(w.normals[0]).multiplyScalar(A.x),T.copy(w.binormals[0]).multiplyScalar(A.y),z.copy(y[0]).add(E).add(T),Y(z.x,z.y,z.z)):Y(A.x,A.y,0)}for(let I=1;I<=h;I++)for(let A=0;A<Ae;A++){let D=d?re(Q[A],L[A],P):Q[A];j?(E.copy(w.normals[I]).multiplyScalar(D.x),T.copy(w.binormals[I]).multiplyScalar(D.y),z.copy(y[I]).add(E).add(T),Y(z.x,z.y,z.z)):Y(D.x,D.y,u/h*I)}for(let I=m-1;I>=0;I--){let A=I/m,D=p*Math.cos(A*Math.PI/2),S=f*Math.sin(A*Math.PI/2)+_;for(let R=0,O=de.length;R<O;R++){let ae=re(de[R],Ue[R],S);Y(ae.x,ae.y,u+D)}for(let R=0,O=ne.length;R<O;R++){let ae=ne[R];F=ct[R];for(let X=0,ce=ae.length;X<ce;X++){let pe=re(ae[X],F[X],S);j?Y(pe.x,pe.y+y[h-1].y,y[h-1].x+D):Y(pe.x,pe.y,u+D)}}}function $(I,A){let D=I.length;for(;--D>=0;){let S=D,R=D-1;R<0&&(R=I.length-1);for(let O=0,ae=h+2*m;O<ae;O++){let X=Ae*O,ce=Ae*(O+1);b(A+S+X,A+R+X,A+R+ce,A+S+ce)}}}function Y(I,A,D){l.push(I),l.push(A),l.push(D)}function V(I,A,D){M(I),M(A),M(D);let S=r.length/3,R=v.generateTopUV(n,r,S-3,S-2,S-1);N(R[0]),N(R[1]),N(R[2])}function b(I,A,D,S){M(I),M(A),M(S),M(A),M(D),M(S);let R=r.length/3,O=v.generateSideWallUV(n,r,R-6,R-3,R-2,R-1);N(O[0]),N(O[1]),N(O[3]),N(O[1]),N(O[2]),N(O[3])}function M(I){r.push(l[3*I+0]),r.push(l[3*I+1]),r.push(l[3*I+2])}function N(I){s.push(I.x),s.push(I.y)}(function(){let I=r.length/3;if(d){let A=0,D=Ae*A;for(let S=0;S<be;S++){let R=ie[S];V(R[2]+D,R[1]+D,R[0]+D)}A=h+2*m,D=Ae*A;for(let S=0;S<be;S++){let R=ie[S];V(R[0]+D,R[1]+D,R[2]+D)}}else{for(let A=0;A<be;A++){let D=ie[A];V(D[2],D[1],D[0])}for(let A=0;A<be;A++){let D=ie[A];V(D[0]+Ae*h,D[1]+Ae*h,D[2]+Ae*h)}}n.addGroup(I,r.length/3-I,0)})(),(function(){let I=r.length/3,A=0;$(de,A),A+=de.length;for(let D=0,S=ne.length;D<S;D++){let R=ne[D];$(R,A),A+=R.length}n.addGroup(I,r.length/3-I,1)})()}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];r.shapes.push(a.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pa[r.type]().fromJSON(r)),new i(n,e.options)}},Hp={generateTopUV:function(i,e,t,n,r){let s=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ze(s,o),new ze(a,l),new ze(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],_=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new ze(o,1-l),new ze(c,1-u),new ze(d,1-f),new ze(_,1-g)]:[new ze(a,1-l),new ze(h,1-u),new ze(p,1-f),new ze(m,1-g)]}},El=class i extends Qi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tl=class i extends Qi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Al=class i extends Ot{constructor(e=.5,t=1,n=32,r=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new B,f=new ze;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){let g=s+m/n*o;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<r;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,y=v,w=v+n+1,T=v+n+2,E=v+1;a.push(y,w,E),a.push(w,T,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rl=class i extends Ot{constructor(e=new ga([new ze(0,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];Ii.isClockWise(v)===!0&&(f[m]=v.reverse())}let _=Ii.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],y=v[0]+u,w=v[1]+u,T=v[2]+u;n.push(y,w,T),l+=3}}this.setIndex(n),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(s,3)),this.setAttribute("uv",new pt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}},Ir=class i extends Ot{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,p=[],f=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,w=0;g===0&&o===0?w=.5/t:g===n&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+y*a),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+w,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],w=h[g][v],T=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&p.push(y,w,E),(g!==n-1||l<Math.PI)&&p.push(w,T,E)}this.setIndex(p),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cl=class i extends Qi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ds=class i extends Ot{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let _=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let _=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,v=(r+1)*p+f;o.push(_,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Pl=class i extends Ot{constructor(e=1,t=.4,n=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:o},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=new B,d=new B,p=new B,f=new B,_=new B,m=new B,g=new B;for(let y=0;y<=n;++y){let w=y/n*s*Math.PI*2;v(w,s,o,e,p),v(w+.01,s,o,e,f),m.subVectors(f,p),g.addVectors(f,p),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let T=0;T<=r;++T){let E=T/r*Math.PI*2,z=-t*Math.cos(E),j=t*Math.sin(E);u.x=p.x+(z*g.x+j*_.x),u.y=p.y+(z*g.y+j*_.y),u.z=p.z+(z*g.z+j*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(T/r)}}for(let y=1;y<=n;y++)for(let w=1;w<=r;w++){let T=(r+1)*(y-1)+(w-1),E=(r+1)*y+(w-1),z=(r+1)*y+w,j=(r+1)*(y-1)+w;a.push(T,E,j),a.push(E,z,j)}function v(y,w,T,E,z){let j=Math.cos(y),k=Math.sin(y),Q=T/w*y,ne=Math.cos(Q);z.x=E*(2+ne)*.5*j,z.y=E*(2+ne)*k*.5,z.z=E*Math.sin(Q)*.5}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ll=class i extends Ot{constructor(e=new ua(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new ze,h=new B,u=[],d=[],p=[],f=[];function _(m){h=e.getPointAt(m/t,h);let g=o.normals[m],v=o.binormals[m];for(let y=0;y<=r;y++){let w=y/r*Math.PI*2,T=Math.sin(w),E=-Math.cos(w);l.x=E*g.x+T*v.x,l.y=E*g.y+T*v.y,l.z=E*g.z+T*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let v=(r+1)*(m-1)+(g-1),y=(r+1)*m+(g-1),w=(r+1)*m+g,T=(r+1)*(m-1)+g;f.push(v,y,T),f.push(y,w,T)}})()})(),this.setIndex(f),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Il=class extends Ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new B,s=new B;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let _=0;_<3;_++){let m=a.getX(p+_),g=a.getX(p+(_+1)%3);r.fromBufferAttribute(o,m),s.fromBufferAttribute(o,g),ch(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),ch(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ch(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Bm=Object.freeze({__proto__:null,BoxGeometry:yi,CapsuleGeometry:vl,CircleGeometry:_l,ConeGeometry:yl,CylinderGeometry:ma,DodecahedronGeometry:xl,EdgesGeometry:Ml,ExtrudeGeometry:wl,IcosahedronGeometry:El,LatheGeometry:fa,OctahedronGeometry:Tl,PlaneGeometry:Ui,PolyhedronGeometry:Qi,RingGeometry:Al,ShapeGeometry:Rl,SphereGeometry:Ir,TetrahedronGeometry:Cl,TorusGeometry:ds,TorusKnotGeometry:Pl,TubeGeometry:Ll,WireframeGeometry:Il});var Kn=class extends Ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends Kn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function js(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break n}if(e>=s)break t;{let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0}}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:s=e,a=2*t-n;break;case hc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:o=e,l=2*n-t;break;case hc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*_+.5*f,w=p*m-p*_;for(let T=0;T!==a;++T)s[T]=g*o[h+T]+v*o[c+T]+y*o[l+T]+w*o[u+T];return s}},Ul=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Nl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Gp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ba,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Zn.prototype.TimeBufferType=Float32Array,Zn.prototype.ValueBufferType=Float32Array,Zn.prototype.DefaultInterpolation=Yo;var qi=class extends Zn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool",qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=Js,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Zn{};Ol.prototype.ValueTypeName="color";var Fl=class extends Zn{};Fl.prototype.ValueTypeName="number";var Bl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(s,0,o,c-a,o,c,l);return s}},va=class extends Zn{InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion",va.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Zn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string",Yi.prototype.ValueBufferType=Array,Yi.prototype.DefaultInterpolation=Js,Yi.prototype.InterpolantFactoryMethodLinear=void 0,Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Zn{};zl.prototype.ValueTypeName="vector";var kl=class{constructor(e,t,n){let r=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,o===!1&&r.onStart!==void 0&&r.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Wp=new kl,Vl=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zm=new _t,km=new B,Vm=new B;var Hm=new _t,Gm=new B,Wm=new B;var jm=new _t,Xm=new _t,qm=new _t;var Ym=new B,Zm=new vn,Km=new B,Jm=new B;var $m=new B,Qm=new vn,e0=new B,t0=new B;var $l="\\[\\]\\.:\\/",jp=new RegExp("["+$l+"]","g"),go="[^"+$l+"]",Xp="[^"+$l.replace("\\.","")+"]",qp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",go)+/(WCOD+)?/.source.replace("WCOD",Xp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",go)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",go)+"$"),Yp=["material","materials","bones","map"],Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(e){let t=qp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Yp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=class{constructor(i,e,t){let n=t||Yt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray],Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n0=new Float32Array(1);var hh=new _t,_a=class{constructor(e,t,n=0,r=1/0){this.ray=new _i(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(e,t=!0,n=[]){return Hl(e,this,n,t),n.sort(uh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Hl(e[r],this,n,t);return n.sort(uh),n}};function uh(i,e){return i.distance-e.distance}function Hl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Hl(s[o],e,t,!0)}}var ps=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var i0=new ze;var r0=new B,s0=new B;var a0=new B;var o0=new B,l0=new _t,c0=new _t;var h0=new B,u0=new Mt,d0=new Mt;var p0=new B,f0=new B,m0=new B;var g0=new B,v0=new Ji;var _0=new Rn;var y0=new B;var ya=class extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Bh={type:"change"},ec={type:"start"},kh={type:"end"},Aa=new _i,zh=new Xn,Kp=Math.cos(70*wa.DEG2RAD),hn=new B,Cn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ql=1e-6,Ra=class extends ya{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new vn,this._lastTargetPosition=new B,this._quat=new vn().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ps,this._sphericalDelta=new ps,this._scale=1,this._panOffset=new B,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new B,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$p.bind(this),this._onPointerDown=Jp.bind(this),this._onPointerUp=Qp.bind(this),this._onContextMenu=of.bind(this),this._onMouseWheel=nf.bind(this),this._onKeyDown=rf.bind(this),this._onTouchStart=sf.bind(this),this._onTouchMove=af.bind(this),this._onMouseDown=ef.bind(this),this._onMouseMove=tf.bind(this),this._interceptControlDown=lf.bind(this),this._interceptControlUp=cf.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=Ht.NONE}update(e=null){let t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),r<-Math.PI?r+=Cn:r>Math.PI&&(r-=Cn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=hn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<Kp?this.object.lookAt(this.target):(zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(zh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ql||this._lastTargetPosition.distanceToSquared(this.target)>Ql?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;hn.copy(r).sub(this.target);let s=hn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Jp(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $p(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kh),this.state=Ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ef(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case $n.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case $n.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(ec)}function tf(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nf(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kh))}function rf(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function sf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(ec)}function af(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function of(i){this.enabled!==!1&&i.preventDefault()}function lf(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cf(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tt=Math.PI/180,en=i=>i<539?20:20+.3*Math.min(1,(i-539)/427),Or=i=>20.6+9*i+8*i*i+30.4*Math.pow(i,5.4);function hf(i){let e=c=>i.has(c),t=new Set,n=new Set,r=e("LE")||e("RE"),s=e("LF")||e("RF"),o=e("LFs")||e("RFs"),a=e("REb"),l=(e("R1")||e("R2"))&&!e("BF");return(e("T")||e("L1"))&&t.add("P"),l&&t.add("C"),e("R1")&&t.add("Bv"),(e("L2")||l)&&t.add("Ev"),(r||s||o||a)&&t.add("Fs"),(r||s||a)&&t.add("F"),(r||a)&&t.add("E"),a&&t.add("LEb"),e("A")&&n.add("Gs"),e("LCs")&&t.add("CsP"),e("R")&&n.add(e("R3")?"RV":"NV"),{closed:t,moved:n}}var Bn={RB:en,rootY:592,floorS:1127.5,JOINTS:["mp","neck","upper","lower","bell"],jointOf:i=>i<113?"neck":i<539?"upper":i<962?"lower":"bell",APART:{mp:[-66,0,-62],neck:[-42,0,0],upper:0,lower:0,bell:[56,0,0]},reach:[60,60],mix:[250,700],shadow:{half:240,cz:-24},label:"3D bass clarinet",capsules:i=>[{id:"body",a:i(118),b:i(978),r:19.6},{id:"bell",a:i(1e3,0,68),b:i(850,0,96),r:28}],refl:(i,e)=>[{obj:i.upper,a:e(120,0,0),u:e(1,0,0),r:20,L:419},{obj:i.lower,a:e(539,0,0),u:e(1,0,0),r:20.15,L:427}],VIEWS:{front:{az:-26,el:6},left:{az:90,el:5},back:{az:180,el:5},right:{az:-90,el:5},keys:{az:-12,el:5,x:[246,748],zoom:!0},mouth:{az:-90,el:8,x:[40,190],zoom:!0},lh:{az:-14,el:6,x:[240,600],zoom:!0},rh:{az:12,el:5,x:[540,760],zoom:!0},bell:{az:-40,el:12,x:[740,1142],zoom:!0}},linkage:hf,CHIP_LIST:[["T","LT","Thumb plate"],["R","LT","Register",!0],["A","L1","A",!0],["Gs","L1","G\u266F",!0],["L1","L1","E"],["L2","L2","D"],["Eb","L2","E\u266D / B\u266D",!0],["L3","L3","C"],["LCs","L4","C\u266F / G\u266F",!0],["LF","L4","F / C",!0],["LFs","L4","F\u266F / C\u266F",!0],["LE","L4","E / B",!0],["S1","R1","Side 1",!0],["S2","R1","Side 2",!0],["S3","R1","Side 3",!0],["S4","R1","Side 4",!0],["R1","R1","B\u266D"],["R2","R2","A"],["BF","R2","B / F\u266F",!0],["R3","R3","G"],["RFs","R4","F\u266F / C\u266F",!0],["RE","R4","E / B",!0],["RGs","R4","G\u266F / D\u266F",!0],["RF","R4","F / C",!0],["REb","R4","Low E\u266D",!0]],PICK_LIST:{T:["Thumb plate","LT"],R:["Register key","LT"],A:["A key","L1"],Gs:["G\u266F key","L1"],L1:["First finger plate (E), with the half-hole vent","L1"],L2:["Second finger plate (D)","L2"],Eb:["E\u266D / B\u266D key","L2"],L3:["Third finger plate (C)","L3"],LCs:["C\u266F / G\u266F key","L4"],LF:["F / C lever","L4"],LFs:["F\u266F / C\u266F lever","L4"],LE:["E / B lever","L4"],S1:["Side key 1","R1"],S2:["Side key 2","R1"],S3:["Side key 3","R1"],S4:["Side key 4","R1"],R1:["First finger plate (B\u266D)","R1"],R2:["Second finger plate (A)","R2"],BF:["B / F\u266F key","R2"],R3:["Third finger plate (G)","R3"],RFs:["F\u266F / C\u266F key","R4"],RE:["E / B key","R4"],RGs:["G\u266F / D\u266F key","R4"],RF:["F / C key","R4"],REb:["Low E\u266D key","R4"],P:["G cup (closed by the thumb plate or the first finger)",""],Ev:["E cup (closed by the second finger, or by the right hand)",""],C:["B\u266D cup (closed by the right hand's first or second finger)",""],Bv:["Vent cup (closed by the right first finger)",""],Fs:["F\u266F / C\u266F pad",""],F:["F / C pad",""],E:["E / B pad",""],LEb:["Low E\u266D pad, on the bell",""],CsP:["C\u266F / G\u266F pad (opened by the C\u266F / G\u266F key)",""],RV:["Register vent on the body (opens with the right third finger down)",""],NV:["Register vent on the neck (opens with the right third finger up)",""]},staticName(i,e,t,n){return i==="mp"?e==="reed"?"Reed":e==="lig"?"Ligature":e==="cork"?"Tenon cork":"Mouthpiece":i==="neck"?"Neck":i==="bell"?e==="ebonite"?"Floor peg tip":n<-20&&e==="silver"?"Floor peg":e==="silver"?"Bell ring":"Bell":e==="cork"?"Tenon cork":e==="ebonite"||e==="rest"?"Thumb rest":e==="silver"?t<128?"Register rod":Math.abs(t-539)<8?"Joint ring":n<-19&&(Math.abs(t-578)<7||Math.abs(t-470)<7)?"Strap ring":"Rod and posts":i==="upper"?"Upper joint":"Lower joint"}};function Vh(i){let{THREE:e,V3:t,AX:n,AY:r,AZ:s,clamp:o,smooth:a,sweep:l,lathe:c,place:h,spline:u,densify:d,rad:p,nrm:f,tan:_,wrap:m,wrapTh:g,ball:v,plateGeo:y,withUV:w,X:T,disc:E,rodSeg:z,cupH:j,cupGeo:k,padGeo:Q,seatGeo:ne,lever:ie,leverP:de,plate:re,flat:Ae,tearXY:be,capPad:ke,leverZ:Ue,dense:ct,initRods:F,M:L,joints:P,statics:$,add:Y,addTo:V,plain:b,fingers:M,reflCups:N,mkPart:I,partAdd:A,chooseSign:D,onRod:S,sleeve:R,cupOn:O,cupArm:ae,openCup:X,rocker:ce,MP:pe,Geo:ve,F32:Ne,canvasTex:Ce}=i,ye=(x,H,Z=0)=>t(x,Z,H),je=(x,H,Z=2.7,q=5.4)=>{let W=q/2;return h(c([[-W,0],[-W,Z-.75],[-W+.2,Z-.3],[-W+.65,Z],[W-.65,Z],[W-.2,Z-.3],[W,Z-.75],[W,0]],{segs:32,crease:50}),x,H)},Ye=(x,H,Z,q={})=>{let W=f(H),te=p(x,H,en(x)-.4),se=p(x,H,Z).distanceTo(te),oe=q.r||2.45,Re=se+.5,Ge=[[0,0],[0,3.6],[.35,3.55],[.7,3.15],[1.05,2.7],[1.5,oe+.05],[Re,oe]];for(let Fe=1;Fe<=8;Fe++){let Ie=Fe/8*Math.PI/2;Ge.push([Re+1.7*Math.sin(Ie),oe*Math.cos(Ie)])}return[h(c(Ge,{segs:32,crease:60}),te,W)]},et=(x,H,Z=1.25)=>[h(c([[0,0],[0,Z],[.12,Z],[.2,Z-.12],[.2,0]],{segs:20,crease:40}),x,H)],He=(x,H)=>{Y("silver",z(x.a,x.b,x.r));for(let Z of H){let q=x.at(Z),W=Math.max(2.3,x.r+.85);if(Y("silver",...Ye(Z,x.th,Math.hypot(q.y,q.z),{axis:x.dir,r:W})),Math.abs(Z-x.s0)<.01||Math.abs(Z-x.s1)<.01){let te=x.dir.clone().multiplyScalar(Math.abs(Z-x.s0)<.01?-1:1),se=q.clone().addScaledVector(te,W-.02);Y("silver",...et(se,te));let oe=f(x.th),Re=te.clone().cross(oe).normalize(),Ge=new e.BoxGeometry(.45,.4,2.3),Fe=new e.Matrix4().makeBasis(Re,te,oe);Fe.setPosition(se.clone().addScaledVector(te,.02)),Ge.applyMatrix4(Fe),Y("dark",Ge)}}},ut=x=>2.6+.07*x,Ze=x=>.09*x,vt=x=>ut(x)+Ze(x),nt=(x,H,Z)=>{let q=[[.3,H-.75],[0,H-.3],[.3,H],[x-Z,H]];for(let W=1;W<=8;W++){let te=W/8*Math.PI/2;q.push([x-Z+Z*Math.sin(te),H-Z+Z*Math.cos(te)])}return q},at=x=>(Math.sqrt(x*x+.0144)-.12)/(Math.sqrt(1.0144)-.12),yt=x=>{let H=ut(x),Z=1,q=x-Z,W=nt(H,x,Z);for(let te=1;te<=14;te++){let se=1-te/14;W.push([H+Ze(x)*(1-at(se)),q*se])}return c(W,{segs:72,crease:28})},an=(x,H,Z)=>Y("wood",h(c([[-7,Z*.78],[-1.15,Z*.78],[-.85,Z*.72],[-.85,Z*.6]],{segs:48,crease:40}),x.clone(),H)),It=x=>{let H=Math.min(x.sh,en(x.s)-Math.sqrt(Math.max(1,en(x.s)*en(x.s)-.36*x.r*x.r))+.95);return x.sh=H,x.seat=p(x.s,x.th,en(x.s)+H),x},zt=(x,H)=>(It(x),x.geo=yt,x.top=x.seat.clone().addScaledVector(x.n,vt(x.r)),H||an(x.seat,x.n,x.r),x),pn=i.cupTh,Wt=(x,H,Z,q)=>zt(pn(x,H,Z),q),he=(x,H,Z)=>zt(i.cupAt(x,H,Z)),Si=x=>[Math.atan2(x.y,x.z)/Tt,Math.hypot(x.y,x.z),x.x],kr=(x,H,Z,q,W,te,se={})=>{let oe=Math.hypot(q[0]-Z[0],q[1]-Z[1]),Re=46,Ge=40,Fe=(se.wf||.3)*oe,Ie=se.thick||2.3,we=se.tn||1,Oe=se.back||.45,Se=Je=>Math.sqrt(Math.max(0,1-Math.pow((Fe-Je)/Fe,2))),Te=Je=>(1+Math.cos(Math.PI*o((Je-Fe)/(oe-Fe),0,1)))/2,G=[],fe=[],We=[];for(let Je=0;Je<=Re;Je++){let ht=oe*Math.pow(Je/Re,1.5);G.push(x(Z[0]+(q[0]-Z[0])*ht/oe,Z[1]+(q[1]-Z[1])*ht/oe)),fe.push(ht<=Fe?W/2*Se(ht):te/2+(W-te)/2*Te(ht)),We.push(ht<=Fe?Ie*Math.pow(Se(ht),.85):we+(Ie-we)*Te(ht))}let le=l(G,1,{up:H,segs:Ge}),Le=le.attributes.position,$e=G[Re].clone().sub(G[0]).normalize(),Xe=$e.clone().cross(H).normalize(),st=Ge+1;for(let Je=0;Je<=Re;Je++)for(let ht=0;ht<=Ge;ht++){let Ee=ht/Ge*Math.PI*2,Ke=Math.cos(Ee),dt=Math.sin(Ee),De=G[Je].clone().addScaledVector(H,Ke*We[Je]*(Ke>=0?1:Oe)).addScaledVector(Xe,dt*fe[Je]);Le.setXYZ(Je*st+ht,De.x,De.y,De.z)}le.computeVertexNormals();let Be=le.attributes.normal;for(let Je=0;Je<=Re;Je++){let ht=Je*st,Ee=ht+Ge,Ke=t(Be.getX(ht)+Be.getX(Ee),Be.getY(ht)+Be.getY(Ee),Be.getZ(ht)+Be.getZ(Ee)).normalize();Be.setXYZ(ht,Ke.x,Ke.y,Ke.z),Be.setXYZ(Ee,Ke.x,Ke.y,Ke.z)}for(let Je=0;Je<=Ge;Je++)Be.setXYZ(Je,-$e.x,-$e.y,-$e.z);return le},wt=(x,H,Z,q={})=>{let W=x.length,te=q.segs||40,se=te+1,oe=[0];for(let G=1;G<W;G++)oe[G]=oe[G-1]+x[G].distanceTo(x[G-1]);let Re=oe[W-1],Ge=l(x,1,{up:H,segs:te,capB:!!q.cap}),Fe=Ge.attributes.position,Ie=t(),we=t(),Oe=Z(0,Re).hw<1e-6,Se=null;for(let G=0;G<W;G++){let fe=x[Math.min(W-1,G+1)].clone().sub(x[Math.max(0,G-1)]).normalize();if(!G)Ie.copy(H).addScaledVector(fe,-H.dot(fe)).normalize(),we.copy(fe);else{let Be=Se.clone().cross(fe),Je=Be.length();Je>1e-9&&Ie.applyAxisAngle(Be.divideScalar(Je),Math.atan2(Je,Se.dot(fe))),Ie.addScaledVector(fe,-Ie.dot(fe)).normalize()}Se=fe;let We=fe.clone().cross(Ie),le=Z(oe[G],Re),Le=2/(le.sq||2),$e=le.ridge||0,Xe=le.off||0,st=le.roll?Ie.clone().multiplyScalar(Math.cos(le.roll)).addScaledVector(We,Math.sin(le.roll)):Ie;if(le.aim&&le.aw>0){let Be=le.aim.clone().addScaledVector(fe,-le.aim.dot(fe)).normalize();st=st.clone().lerp(Be,le.aw).normalize()}(le.roll||le.aim&&le.aw>0)&&(We=fe.clone().cross(st));for(let Be=0;Be<=te;Be++){let Je=Be/te*Math.PI*2,ht=Math.cos(Je),Ee=Math.sin(Je),Ke=Math.sign(ht)*Math.pow(Math.abs(ht),Le),dt=Math.sign(Ee)*Math.pow(Math.abs(Ee),Le),De=x[G].clone().addScaledVector(st,Ke>=0?Ke*(le.hf+$e*(1-dt*dt)):Ke*le.hb).addScaledVector(We,Xe+dt*le.hw);Fe.setXYZ(G*se+Be,De.x,De.y,De.z)}if(q.cap&&G===W-1){let Be=x[G].clone().addScaledVector(st,(le.hf-le.hb)/2).addScaledVector(We,Xe);Fe.setXYZ(W*se,Be.x,Be.y,Be.z);for(let Je=0;Je<=te;Je++)Fe.setXYZ(W*se+1+Je,Fe.getX(G*se+Je),Fe.getY(G*se+Je),Fe.getZ(G*se+Je))}}Ge.computeVertexNormals();let Te=Ge.attributes.normal;for(let G=0;G<W;G++){let fe=G*se,We=fe+te,le=t(Te.getX(fe)+Te.getX(We),Te.getY(fe)+Te.getY(We),Te.getZ(fe)+Te.getZ(We)).normalize();Te.setXYZ(fe,le.x,le.y,le.z),Te.setXYZ(We,le.x,le.y,le.z)}if(Oe)for(let G=0;G<=te;G++)Te.setXYZ(G,-we.x,-we.y,-we.z);if(Z(Re,Re).hw<1e-6){let G=x[W-1].clone().sub(x[W-2]).normalize();for(let fe=0;fe<=te;fe++)Te.setXYZ((W-1)*se+fe,G.x,G.y,G.z)}return Ge},Kt=(x,H)=>{let Z=[],q=1,W=0;for(let te of H){for(;q<x.length-1&&W+x[q].distanceTo(x[q-1])<te;)W+=x[q].distanceTo(x[q-1]),q++;let se=x[q].distanceTo(x[q-1])||1;Z.push(x[q-1].clone().lerp(x[q],o((te-W)/se,0,1)))}return Z},un=(x,H,Z=.7)=>{let q=[];for(let W=0;W<=14;W++)q.push(H*Math.pow(W/14,1.7));for(let W=H+Z;W<x;W+=Z)q.push(W);return q.push(x),q},tn=(x,H,Z,q=4.4,W={})=>{let te=W.rise!=null?W.rise:Ze(x.r),se=W.pow||1,oe=W.k0||0,Re=H-x.th;for(;Re>180;)Re-=360;for(;Re<-180;)Re+=360;let Ge=_(x.th).multiplyScalar(Math.sign(Re)||1),Fe=le=>x.top.clone().addScaledVector(Ge,x.r*le).addScaledVector(x.n,-.1-te*Math.pow(Math.min(le,.9),se)),Ie=Fe(1.07).addScaledVector(x.n,-.45),we=Math.atan2(Ie.y,Ie.z)/Tt,Oe=Math.hypot(Ie.y,Ie.z),Se=x.th+Re-we;for(;Se>180;)Se-=360;for(;Se<-180;)Se+=360;let Te=[Fe(oe),Fe(oe+(.9-oe)/3),Fe(oe+2*(.9-oe)/3),Fe(.9),Ie];for(let le=1;le<=6;le++){let Le=le/6;Te.push(p(x.s,we+Se*Le,Math.max(en(x.s)+1.5,Oe+(Z+.8-Oe)*a(0,1,Le))))}let G=u(Te,60),fe=jt(G),We=x.r*(1-oe);return wt(Kt(G,un(fe,.01,.5)),x.n,le=>({hw:le<.02?0:le<We?.75*a(0,1.4,le)+.75*le/We:1.5+(q/2-1.5)*a(We,fe,le),hf:.22+.5*a(0,We,le),hb:.3+.45*a(0,.6*We,le),ridge:.55*a(.2*We,1.1*We,le),sq:4}),{segs:24,cap:!0})},Tn=(x,H,Z,q,W)=>{let te=H-x.th;for(;te>180;)te-=360;for(;te<-180;)te+=360;let se=_(x.th).multiplyScalar(Math.sign(te)||1),oe=(le,Le)=>x.seat.clone().addScaledVector(se,le).addScaledVector(x.n,q+Le),Re=oe(x.r+1.6,-1.8),Ge=Math.atan2(Re.y,Re.z)/Tt,Fe=Math.hypot(Re.y,Re.z),Ie=x.th+te-Ge;for(;Ie>180;)Ie-=360;for(;Ie<-180;)Ie+=360;let we=[oe(x.r*.2,-1.5),oe(x.r*.6,-1.5),oe(x.r,-1.55),Re];for(let le=1;le<=8;le++){let Le=le/8;we.push(p(x.s,Ge+Ie*Le,Fe+(Z+.3-Fe)*a(0,1,Le)))}let Oe=u(we,160),Se=jt(Oe),Te=x.r*.8+2.4,G=5.6,fe=x.r*.97,We=[];for(let le=0;le<Se;le+=le>Te-.8&&le<Te+1.6?.16:.8)We.push(le);return We.push(Se),W?[wt(Kt(Oe,un(Se,.01,.8)),x.n,le=>({hw:1.8+(.66*x.r-1.8)*Math.pow(1-a(x.r*.55,x.r*.8+8,le),1.5),hf:.9,hb:.9,ridge:.35*a(x.r*.8,x.r+8,le),sq:5}),{segs:32,cap:!0})]:[-1,1].map(le=>wt(Kt(Oe,We),x.n,Le=>{let $e=(Le-Te)/G,Xe=$e<=0?-(fe-.02):G*Math.sqrt(1-Math.pow(1-Math.min(1,$e),2)),st=fe-1.1*a(Te+G,Se,Le);return{hw:(st-Xe)/2,off:le*(st+Xe)/2,hf:.9,hb:.9,sq:7}},{segs:32,cap:!0}))},kn=(x,H,Z,q={})=>{let W=S(x,Z,H.s,{angle:q.angle||6,out:H.n,anchor:H.top.clone(),size:H.r,restUp:!0});O(W,H);let te=Z.at(H.s);return A(W,"key",tn(H,Z.th,Math.hypot(te.y,te.z),q.w||4,q.arm),R(Z,...q.tube||[H.s-3.4,H.s+3.4])),D(W,H.seat,H.n),W},fn=(x,H)=>{let Z=0;for(let W=1;W<x.length;W++){let te=x[W].distanceTo(x[W-1]);if(Z+te>=H)return{p:x[W-1].clone().lerp(x[W],(H-Z)/te),T:x[W].clone().sub(x[W-1]).normalize()};Z+=te}let q=x.length;return{p:x[q-1].clone(),T:x[q-1].clone().sub(x[q-2]).normalize()}},jt=x=>{let H=0;for(let Z=1;Z<x.length;Z++)H+=x[Z].distanceTo(x[Z-1]);return H},ir=(x,H,Z,q,W)=>{let{p:te,T:se}=fn(x,H);return h(c([[-Z/2,q],[-Z/2,W-.35],[-Z/2+.35,W],[Z/2-.35,W],[Z/2,W-.35],[Z/2,q]],{segs:72,crease:30}),te,se)},yn=x=>t(x.z,0,-x.x),Vn=(x,H,Z,q,W,te)=>{let se=[[-te/2,0],[-te/2,.86]];for(let Ie=1;Ie<=8;Ie++){let we=(-90+180*Ie/9)*Tt;se.push([te/2*Math.sin(we),.86+.14*Math.cos(we)])}se.push([te/2,.86],[te/2,0]);let oe=H.clone().normalize(),Re=Z.clone().addScaledVector(oe,-Z.dot(oe)).normalize(),Ge=c(se,{segs:48,crease:50}),Fe=new e.Matrix4().makeBasis(oe.clone().multiplyScalar(q/2),Re,oe.clone().cross(Re).multiplyScalar(W/2));return Fe.setPosition(x.clone().addScaledVector(oe,q/2)),Ge.applyMatrix4(Fe)},Nt=(()=>{let x=[[0,113]],H=0,Z=113,q=0,W=oe=>{H-=Math.sin(q*Tt)*oe,Z-=Math.cos(q*Tt)*oe,x.push([H,Z])},te=oe=>{let Re=Math.ceil(oe/1.2);for(let Ge=0;Ge<Re;Ge++)W(oe/Re)},se=(oe,Re)=>{let Ge=Math.ceil(Math.abs(Re)/2.5);for(let Fe=0;Fe<Ge;Fe++)q+=Re/Ge/2,W(oe*Math.abs(Re)/Ge*Tt),q+=Re/Ge/2};return te(6),se(38,152),te(10),se(46,-82),te(26),{P:d(x.map(([oe,Re])=>ye(Re,oe)),1.2),end:ye(Z,H),axis:ye(Math.cos(q*Tt),Math.sin(q*Tt))}})(),An=Nt.P,Pn=jt(An),Hn=x=>12.75-3.5*Math.pow(Math.min(1,x/(Pn-14)),1.35);V("neck","neck",l(An,x=>Hn(x),{segs:72})),V("neck","neck",T(c([[112.5,12.4],[136,12.4],[136.4,12],[136.4,9.6]],{segs:48,crease:40}))),V("neck","dark",h(E(9.6),t(136.5,0,0),n),h(E(9.4),fn(An,Pn-.2).p.addScaledVector(Nt.axis,-.3),fn(An,Pn).T));{let H=f(28),Z=q=>t(110.4,0,0).addScaledVector(H,q);V("neck","silver",b(T(c([[99.6,12.3],[99.8,13.2],[100.3,13.8],[101.1,14.05],[101.9,13.85],[102.4,13.6],[115.9,13.6],[116.2,14.5],[116.7,14.95],[117.5,14.95],[118,14.6],[118,12.4]],{segs:72,crease:30}))),b(h(c([[0,0],[0,3.4],[2.7,3.4],[3.2,2.9],[3.2,0]],{segs:32,crease:40}),Z(12.9),H)),b(h(c([[0,0],[0,1.25],[1.2,1.25],[1.5,1.9],[2.1,2.15],[2.7,1.9],[3.1,1.3],[4.6,1.2],[4.6,0]],{segs:32,crease:50}),Z(16),H)),b(Vn(Z(19.2),H,t(.45,0,0).add(_(28)),11,9,2)))}{let x=fn(An,Pn),H=Hn(Pn);V("neck","neck",h(c([[-13.8,H-.3],[-13.8,H+.5],[-13.6,13.2],[-13.3,13.75],[-12.9,14.15],[-12.4,14.75],[-11.6,14.95],[-10.8,14.75],[-.4,14.75],[0,14.35],[0,10]],{segs:72,crease:30}),x.p,x.T))}{$.mp.cork.length=0,$.mp.dark.length=0,$.mp.ebonite.splice(1);{let W=T(c([[70.6,14.05],[71,13.7],[71,9.2],[69,9.2]],{segs:56,crease:40})),te=W.attributes.position;for(let se=0;se<te.count;se++)te.getZ(se)<-9.4&&te.setZ(se,-9.4);W.computeVertexNormals(),V("mp","ebonite",W)}{$.mp.lig.length=0;let W=.62,te=pe.ZT+3.3,se=le=>(pe.rho(le)+.3+te)/2,oe=le=>(pe.rho(le)+.3-te)/2,Re=le=>(pe.rho(le)+.05)/se(le),Ge=(le,Le,$e)=>t(le,(se(le)+$e)*Math.sin(Le*Tt)*Re(le),oe(le)+(se(le)+$e)*Math.cos(Le*Tt)),Fe=(le,Le,$e,Xe,st)=>{let Be=[],Je=[];le.forEach((K,me)=>{let ee=st?Math.min(1,Math.sin(Math.PI/2*o(Math.min(K-le[0],le[le.length-1]-K)/.28,0,1))*.92+.08):1,Me=.05,J=Me+W*ee,ge=(Me+J)/2,xe=(J-Me)/2,tt=xe/(se(K)+ge)/Tt,qe=Le(K)+tt,Ve=$e(K)-tt,rt=[];for(let gt=0;gt<=Xe;gt++)rt.push([qe+(Ve-qe)*gt/Xe,J]);for(let gt=1;gt<6;gt++){let ot=Math.PI/2-Math.PI*gt/6;rt.push([Ve+tt*Math.cos(ot),ge+xe*Math.sin(ot)])}for(let gt=0;gt<=Xe;gt++)rt.push([Ve-(Ve-qe)*gt/Xe,Me]);for(let gt=1;gt<6;gt++){let ot=-Math.PI/2-Math.PI*gt/6;rt.push([qe+tt*Math.cos(ot),ge+xe*Math.sin(ot)])}for(let[gt,ot]of rt){let mt=Ge(K,gt,ot);Be.push(mt.x,mt.y,mt.z)}});let Ee=Be.length/3/le.length;for(let K=0;K<le.length-1;K++)for(let me=0;me<Ee;me++){let ee=K*Ee+me,Me=K*Ee+(me+1)%Ee,J=ee+Ee,ge=Me+Ee;Je.push(ee,Me,J,Me,ge,J)}let Ke=new ve;Ke.setAttribute("position",new Ne(Be,3)),Ke.setIndex(Je),Ke.computeVertexNormals();let dt=Math.floor(le.length/2)*Ee+Math.floor(Xe/2),De=t().fromBufferAttribute(Ke.attributes.normal,dt),U=t().fromBufferAttribute(Ke.attributes.position,dt);if(De.y*U.y+De.z*(U.z-oe(le[Math.floor(le.length/2)]))<0){let K=Ke.index.array;for(let me=0;me<K.length;me+=3){let ee=K[me+1];K[me+1]=K[me+2],K[me+2]=ee}Ke.computeVertexNormals()}return w(Ke)},Ie=(le,Le,$e)=>{let Xe=[];for(let st=0,Be=Math.round((Le-le)/$e);st<=Be;st++)Xe.push(le+(Le-le)*st/Be);return Xe},we=(le,Le)=>[le,le+.05,le+.12,le+.2,...Ie(le+.3,Le-.3,.6),Le-.2,Le-.12,Le-.05,Le],Oe=[37,43],Se=[56.2,62.2],Te=151;for(let[le,Le]of[Oe,Se])V("mp","lig",Fe(we(le,Le),()=>-Te,()=>Te,120,!0));let G=1.7,fe=le=>{let Le=Math.min(le-Oe[1],Se[0]-le);return Le>=G?0:G-Math.sqrt(Math.max(0,G*G-(G-o(Le,0,G))**2))},We=(()=>{let le=[];for(let Le=0;Le<=12;Le++)le.push(G*(1-Math.cos(Le/12*Math.PI/2)));return[Oe[1]-.25,...le.map(Le=>Oe[1]+Le),...Ie(Oe[1]+G+.8,Se[0]-G-.8,1),...le.map(Le=>Se[0]-Le).reverse(),Se[0]+.25]})();for(let[le,Le]of[[31,2.3],[-31,2.3],[111,2.5],[-111,2.5]]){let $e=Xe=>(Le+fe(Xe))/se(Xe)/Tt;V("mp","lig",Fe(We,Xe=>le-$e(Xe),Xe=>le+$e(Xe),16,!1))}for(let[le,[Le,$e]]of[Oe,Se].entries()){let Xe=(Le+$e)/2,st=Ge(Xe,Te-4,.3),Be=st.y+.1,Je=st.z-3.9;for(let ht of[-1,1])V("mp","lig",l([t(Xe,ht*Be,st.z+.6),t(Xe,ht*(Be+.1),st.z-.8),t(Xe,ht*(Be+.1),Je)],1,{up:n,scaleN:2,scaleB:.75,sq:4,segs:20,capA:!0,capB:!0}),h(c([[-1.25,0],[-1.25,1.7],[-1,2],[1,2],[1.25,1.7],[1.25,0]],{segs:32,crease:40}),t(Xe,ht*(Be+.1),Je),r));V("mp","lig",h(c([[-Be-3,0],[-Be-2.7,.9],[-Be-1.2,1],[Be+1.2,1],[Be+1.5,1.9],[Be+1.9,2.15],[Be+2.4,1.9],[Be+2.7,1.25],[Be+3.1,1.2],[Be+3.5,1.6],[Be+3.9,1.75],[Be+4.4,1.5],[Be+4.9,.95],[Be+5.6,.8],[Be+5.6,0]],{segs:32,crease:60}),t(Xe,0,Je),r.clone().negate()),Vn(t(Xe,-Be-4.7,Je),r.clone().negate(),le?t(.5,0,.87):t(.85,0,.53),7.2,5.6,1.3))}}let x=[1.33,1.3,1.3],H=Nt.axis,Z=ye(-H.z,H.x),q=new e.Matrix4().makeBasis(H.clone().multiplyScalar(x[0]),r.clone().multiplyScalar(x[1]),Z.multiplyScalar(x[2]));q.setPosition(Nt.end.clone().addScaledVector(H,-71*x[0]));for(let W of Object.values($.mp))for(let te of W)te.applyMatrix4(q)}for(let x of["silver","tube","neck","lig","rest"])L[x].roughness=.04;L.wood.color.set(2368809),L.wood.map=null,L.wood.envMapIntensity=1.05,L.wood.roughness=.6,L.wood.clearcoat=.2,L.wood.clearcoatRoughness=.3,L.reed.color.set(15390376),L.reed.envMapIntensity=1.35;let on=T(c(ct([[139,13.9],[118.4,13.9],[118,14.3],[118,18.8],[118.2,19.4],[118.7,19.85],[119.4,20],[538.8,20],[539,19.85],[539,13]],2),{segs:96,crease:40}));on.userData.tube=!0,V("upper","wood",on);let Bi=T(c(ct([[539,13],[539,19.85],[539.2,20],[965.7,20.3],[966,20],[966,17.2],[983.6,17.2],[984,16.8],[984,12]],2),{segs:96,crease:40}));if(Bi.userData.tube=!0,V("lower","wood",Bi),V("lower","cork",T(c([[969.5,17.2],[969.5,17.5],[980.5,17.5],[980.5,17.2]],{segs:48,crease:40}))),V("lower","dark",h(E(12),t(984.1,0,0),n)),V("upper","dark",h(E(13.9),t(138.5,0,0),n.clone().negate())),typeof document<"u"){let x=document.createElement("canvas"),H=768,Z=832,q=48;x.width=H,x.height=Z;let W=x.getContext("2d");W.fillStyle="#c9a552",W.textAlign="center",W.translate(H/2,Z*.47),W.scale(q,q);for(let G of["M0 -6.4C.5 -6.9 1.2 -7 1.6 -6.7L2.3 -6.4L1.6 -6.2C1.3 -5.9 1.1 -5.6 1 -5.1L.75 -3.4L0 -2.6L-.75 -3.4L-.95 -5.2C-.95 -5.8 -.6 -6.2 0 -6.4Z","M.75 -4.8C1.9 -6 3.9 -6.4 5.6 -6.4C4.9 -5.9 4.7 -5.6 4.4 -5.3C4.7 -5.3 4.9 -5.3 5.1 -5.3C4.5 -4.8 4.1 -4.5 3.7 -4.3C3.9 -4.2 4.1 -4.2 4.3 -4.2C3.5 -3.6 2.3 -3.2 1 -3.4Z","M-.75 -4.8C-1.9 -6 -3.9 -6.4 -5.6 -6.4C-4.9 -5.9 -4.7 -5.6 -4.4 -5.3C-4.7 -5.3 -4.9 -5.3 -5.1 -5.3C-4.5 -4.8 -4.1 -4.5 -3.7 -4.3C-3.9 -4.2 -4.1 -4.2 -4.3 -4.2C-3.5 -3.6 -2.3 -3.2 -1 -3.4Z"])W.fill(new Path2D(G));W.font='700 2.15px Georgia, "Times New Roman", serif',W.fillText("EAGLE VIEW",0,-.2),W.font='1.3px Georgia, "Times New Roman", serif',W.fillText("M U S I C",0,2.1),W.font='italic 700 3px Georgia, "Times New Roman", serif',W.fillText("Bass",0,6.4);let te=H/q*1.05,se=Z/q*1.05,oe=196,Re=[],Ge=[],Fe=[],Ie=[],we=24,Oe=20.04;for(let G=0;G<=1;G++)for(let fe=0;fe<=we;fe++){let We=(fe/we-.5)*te/Oe;Re.push(oe+G*se,Oe*Math.sin(We),Oe*Math.cos(We)),Ge.push(0,Math.sin(We),Math.cos(We)),Fe.push(fe/we,1-G)}for(let G=0;G<we;G++){let fe=G,We=G+1,le=fe+we+1,Le=We+we+1;Ie.push(fe,le,We,We,le,Le)}let Se=new ve;Se.setAttribute("position",new Ne(Re,3)),Se.setAttribute("normal",new Ne(Ge,3)),Se.setAttribute("uv",new Ne(Fe,2)),Se.setIndex(Ie);let Te=new e.Mesh(Se,new e.MeshStandardMaterial({map:Ce(x),transparent:!0,roughness:.55,metalness:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Te.name="stamp",Te.renderOrder=1,P.upper.add(Te)}{let x=[[533,19.9]],H=(Z,q,W)=>{for(let te=0;te<=8;te++){let se=(-90+180*te/8)*Tt;x.push([Z+q/2*Math.sin(se),20.55+W*Math.cos(se)])}};H(533.9,1.8,.75),H(537,3.9,.4),H(541,3.9,.4),H(544.1,1.8,.75),x.push([545,19.9]),V("lower","silver",b(T(c(x,{segs:96,crease:50}))))}{let x=[],H=[];for(let Ee=0;Ee<=12;Ee++)x.push(ye(972+28*Ee/12,0)),H.push(19);let W=72,te=180-Math.atan2(14,182)/Tt,se=.22,oe=[],Re=0;{let Ee=0,Ke=0,dt=0,De=K=>Math.min(1,K/se,(1-K)/se)/(1-se);for(let K=0;K<W*4;K++){let me=(K+.5)/(W*4),ee=te*Tt*De(me)/(W*4);dt+=ee/2,Ke+=Math.cos(dt)/(W*4),Ee+=Math.sin(dt)/(W*4),dt+=ee/2,K%4===3&&oe.push([Ke,Ee])}let U=Re=68/Ee;for(let K of oe)K[0]=1e3+K[0]*U,K[1]*=U}let Ge=9/182.5*Re,Fe=Ee=>19+(3*Ee*Ee-2*Ee*Ee*Ee)*(Or(0)-19)+(Ee*Ee*Ee-Ee*Ee)*Ge;oe.forEach(([Ee,Ke],dt)=>{x.push(ye(Ee,Ke)),H.push(Fe((dt+1)/W))});let Ie=oe[W-1],we=Ee=>ye(Ie[0]-182*Ee,Ie[1]+14*Ee+30*Math.pow(Ee,2.3));for(let Ee=1;Ee<=92;Ee++){let Ke=Ee/92;x.push(we(Ke)),H.push(Or(Ke))}V("bell","tube",l(x,H,{segs:128}));let Oe=[],Se=[],Te=[],G=Math.round(W*.42);for(let Ee=G;Ee<W;Ee++)Oe.push(ye(...oe[Ee])),Se.push(Fe((Ee+1)/W)-1.1),Te.push((Ee-W)/(W-G));for(let Ee=1;Ee<=92;Ee++){let Ke=Ee/92;Oe.push(we(Ke)),Se.push(Or(Ke)-1.1),Te.push(Ke)}let fe=l(Oe,Se,{segs:128,inside:!0});{let Ke=new Float32Array(fe.attributes.position.count*3);for(let dt=0;dt<fe.attributes.position.count;dt++){let De=Te[Math.floor(dt/129)],U=De<=0?.05*(1+De)*(1+De):.05+.95*Math.pow(a(0,.97,De),1.9),K=1-a(.62,1,De);Ke[dt*3]=U,Ke[dt*3+1]=U*(1-.12*K),Ke[dt*3+2]=U*(1-.34*K)}fe.setAttribute("color",new e.BufferAttribute(Ke,3))}V("bell","tube",fe),V("bell","dark",h(E(Se[0]),Oe[0],Oe[1].clone().sub(Oe[0]).normalize()));let We=we(1),le=we(1).sub(we(.985)).normalize(),Le=Or(1),$e=[];for(let Ee=0;Ee<=32;Ee++){let Ke=(-205+320*Ee/32)*Tt;$e.push([.4+2.6*Math.sin(Ke),Le-.6+2.6*Math.cos(Ke)])}V("bell","tube",h(c($e,{segs:160,crease:80}),We,le));let Xe=[];for(let Ee=0;Ee<=92;Ee++)Xe.push(we(Ee/92));{let{p:Ke,T:dt}=fn(Xe,12),De=K=>Or(o((Ie[0]-fn(Xe,12+K).p.x)/182,0,1)),U=[[-7.4,De(-7.4)-.8],[-7.4,De(-7.4)+.55]];for(let K of[-5.6,0,5.6])for(let me=0;me<=10;me++){let ee=(-90+180*me/10)*Tt,Me=K+1.35*Math.sin(ee);U.push([Me,De(Me)+.55+1.05*Math.cos(ee)])}U.push([7.4,De(7.4)+.55],[7.4,De(7.4)-.8]),V("bell","silver",b(h(c(U,{segs:112,crease:50}),Ke,dt)))}V("bell","silver",b(T(c([[957.6,20.4],[957.6,21.3],[958,21.75],[960,21.75],[960.2,21.4],[960.5,21.6],[961.5,21.6],[961.7,21.4],[962,21.85],[977.4,21.85],[978,21.3],[978,20.6]],{segs:96,crease:30})))),V("bell","dark",T(c([[957.7,20.4],[957.7,17.6],[985,17.6],[985,12]],{segs:40,crease:40})));{let dt=(()=>{let ee=(Ie[0]-967)/182;return we(ee).z-Or(ee)+.3})(),De=(21.6+dt)/2,U=5.2,K=new e.TorusGeometry(U,1,14,48);K.rotateX(Math.PI/2),K.translate(967,0,De);let me=(ee,Me)=>c([[-.4,0],[-.4,3],[.3,2.8],[.9,1.5],[1.6,1.05],[Math.abs(De-ee)-U+.3,1.05],[Math.abs(De-ee)-U+.3,0]],{segs:24,crease:50});V("bell","silver",b(K),b(h(me(21.6),ye(967,21.6),s)),b(h(me(dt),ye(967,dt),s.clone().negate())))}let st=-30.6,Be=959.5,Je=l([ye(Be,st),ye(Be+.35,st),ye(Be+1.1,st),ye(Be+23.9,st),ye(Be+24.65,st),ye(Be+25,st)],(Ee,Ke,dt)=>[.88,.95,1,1,.95,.88][dt],{up:s,scaleN:8.6,scaleB:8.4,sq:6,segs:72,capA:!0,capB:!0}),ht=c([[0,0],[0,2.4],[1.6,2.4],[2,1.7],[3.4,1.7],[3.7,5.4],[4.3,6],[9.4,6],[10.1,5.3],[10.3,3.4],[10.1,0]],{segs:108,crease:40});{let Ee=ht.attributes.position;for(let Ke=0;Ke<Ee.count;Ke++){let dt=Ee.getX(Ke),De=Ee.getY(Ke),U=Ee.getZ(Ke);if(Math.hypot(dt,U)>5.6&&De>4&&De<9.6){let K=1+.03*Math.cos(36*Math.atan2(U,dt));Ee.setX(Ke,dt*K),Ee.setZ(Ke,U*K)}}ht.computeVertexNormals()}V("bell","silver",b(Je),b(l([ye(Be+3,-20.6),ye(Be+22,-20.6)],1,{up:s,scaleN:2.6,scaleB:6.4,sq:5,segs:24,capA:!0,capB:!0})),b(h(c([[0,0],[0,3.4],[.4,3.8],[162,3.8],[162,0]],{segs:36,crease:40}),ye(Be-10,st),n)),b(h(c([[-.6,4.6],[.5,4.6],[.9,4.2],[.9,3.7]],{segs:36,crease:40}),ye(Be+25,st),n)),b(h(ht,ye(Be+12.5,st,8.2),r.clone())));{let Ee=new e.BoxGeometry(22.4,.7,4);Ee.translate(Be+12.5,0,st-6.72),V("bell","dark",Ee)}V("bell","ebonite",h(c([[0,0],[0,4.9],[.8,5.6],[2.2,6.2],[12.5,7.7],[15.2,7.8],[16.6,7],[17.2,5.4],[17.2,0]],{segs:48,crease:40}),ye(1109.8,st),n))}{Y("rest",y([[-4.8,584],[4.8,584],[5.2,597],[-5.2,597]],[0,590.5],(H=>(Z,q,W)=>t(q,-Z,-(en(q)+(typeof H=="function"?H(Z,q):H)+W)))(.5),{thick:1.6,dome:.1,edge:.2}));{let H=[];for(let q=594.6;q<=609.6;q+=.75)H.push(t(q,0,-(en(q)+1.5+12*Math.pow(a(594,611,q),1.5))));let Z=jt(H);Y("ebonite",wt(Kt(H,un(Z,.01,.6)),f(180),q=>{let W=Math.min(1,q/2.2),te=Math.min(1,(Z-q)/3.4),se=Math.sqrt(Math.max(0,1-(1-W)*(1-W)))*Math.sqrt(Math.max(0,1-(1-te)*(1-te)));return{hw:q<.02||q>Z-.02?0:Math.max(.1,(5.4+4.8*a(1,11,q))*se),hf:1.5*Math.pow(se,.5),hb:1.5*Math.pow(se,.5),ridge:-.3*se,sq:3.2}},{segs:44}))}for(let H of[587.4,592.6])Y("silver",h(c([[0,0],[0,1.3],[.5,1.3],[.75,1],[.75,0]],{segs:16,crease:40}),p(H,180,en(H)+1),f(180)));for(let H of[578,470]){let Z=new e.TorusGeometry(4,1.05,14,40);Z.rotateX(Math.PI/2),Z.translate(H,0,-(en(H)+5.4)),Y("silver",Z,h(c([[0,0],[0,3.2],[.5,3],[.9,2],[2.2,1.5],[2.2,0]],{segs:20,crease:40}),p(H,180,en(H)-.2),f(180)))}}let ft=F({LU:{th:-72,R:25.6,s0:304,s1:498,r:1.7},LL:{th:-72,R:25.9,s0:552,s1:690,r:1.7},Th:{th:222,R:24.2,s0:351,s1:375,r:1.3},Gs:{th:44,R:24.6,s0:288,s1:344,r:1.5},Eb:{th:66,R:24,s0:389,s1:437,r:1.3},Cs:{th:-58,R:23.8,s0:468,s1:490,r:1.3},Cp:{th:-58,R:23.8,s0:490,s1:521,r:1.3},Rg:{th:30,lift:3.4,s0:699,s1:723,r:1.2},Pd:{th:42,lift:5,s0:729,s1:950,r:1.7},Lk0:{th:66,lift:4.6,s0:604,s1:722,r:1.5},Lk:{th:80,lift:4.2,s0:609,s1:727,r:1.5},Lk2:{th:94,lift:4,s0:614,s1:944,r:1.5},BF_:{th:-60,lift:3.4,s0:742,s1:850,r:1.1},BEb:{th:-73,lift:3.4,s0:737,s1:946,r:1.1},BE:{th:-86,lift:3.4,s0:722,s1:926,r:1.1},BFs:{th:-100,lift:3.4,s0:708,s1:776,r:1.1}});He(ft.LU,[304,364,430,498]),He(ft.LL,[552,608,629,690]),He(ft.Th,[351,375],{ball:2}),He(ft.Gs,[288,344]),He(ft.Eb,[389,437],{ball:2}),He(ft.Cs,[468,490],{ball:2}),He(ft.Cp,[521],{ball:2}),He(ft.Rg,[699,723],{ball:1.9}),He(ft.Pd,[729,809,884,950]),He(ft.Lk0,[604,660,722]),He(ft.Lk,[609,665,727]),He(ft.Lk2,[614,700,820,944]),He(ft.BFs,[708,776]),He(ft.BE,[722,815,926]),He(ft.BF_,[742,850]),He(ft.BEb,[737,835,946]);let C=4.4,ue=.32,_e=(x,H)=>{let q=x-.8-1,W=H?1.8:0,te=nt(C,x,.8);te.push([C,q+.5]);for(let se=0;se<=12;se++){let oe=W+(q-W)*(1-se/12);te.push([C-ue*Math.pow(1-Math.pow(oe/q,2),1),oe])}return H&&te.push([C-ue-.32,1.15],[C-ue-.4,1.1],[C-2.8,1.1]),c(te,{segs:72,crease:28})},Pe=(x,H,Z,q,W,te={})=>{let se=It(pn(H,Z,q));se.top=se.seat.clone().addScaledVector(se.n,C-ue),an(se.seat,se.n,q);let oe=S(x,W,Z,{angle:te.angle||3,out:se.n,anchor:se.top.clone(),size:q,restUp:!0});A(oe,"key",h(te.oval?_e(q).scale(te.oval,1,1):_e(q,te.vent),se.seat.clone(),se.n)),A(oe,"pad",h(Q(q),se.seat.clone(),se.n)),Y("wood",h(ne(q),se.seat.clone(),se.n)),Y("dark",h(E(q*.5),se.seat.clone().addScaledVector(se.n,-1.55),se.n)),oe.cups.push(se),N.push({p:oe,c:se});let Re=W.at(Z),Ge=Math.hypot(Re.y,Re.z);if(A(oe,"key",...te.fork||te.flare?Tn(se,W.th,Ge,C,te.flare):[tn(se,W.th,Ge,te.w||4.8,{rise:-ue,pow:2,k0:te.k0||(te.vent?.34:0)})],R(W,...te.tube||[Z-5.6,Z+5.6])),te.vent){A(oe,"dark",h(E(1.1),se.seat.clone().addScaledVector(se.n,C-2.7),se.n));let Fe=w(h(c([[0,3.3],[.5,3.2],[.85,2.2],[1,0]],{segs:32}),se.seat.clone().addScaledVector(se.n,C-ue-.1),se.n));Fe.translate(-oe.pivot.x,-oe.pivot.y,-oe.pivot.z);let Ie=new e.Mesh(Fe,new e.MeshStandardMaterial({color:16777215,roughness:.55,metalness:0,transparent:!0,opacity:0,depthWrite:!1}));Ie.visible=!1,Ie.name="finger:"+x,Ie.renderOrder=1,oe.group.add(Ie),M.push({id:x,mesh:Ie,mat:Ie.material,s:Z,a:0,to:0,show:we=>we.has(x)&&!we.has("HH")})}return D(oe,se.seat,se.n),oe};Pe("L1",0,378,9.5,ft.LU,{flare:!0,vent:!0,tube:[366.8,386.4]}),Pe("L2",0,418,9.6,ft.LU,{fork:!0,tube:[406.9,427.2]}),Pe("L3",0,452,10.2,ft.LU,{fork:!0,tube:[432.8,495.2]}),Pe("R1",0,596,10.2,ft.LL,{flare:!0,tube:[581,605.2]}),Pe("R2",0,641,10.2,ft.LL,{flare:!0,tube:[631.8,651.5]}),Pe("R3",0,678,10.4,ft.LL,{flare:!0,tube:[665.5,687.2]}),Pe("T",180,364,8.2,ft.Th,{w:4.6,k0:.8,oval:1.2,tube:[353.6,372.4]});{let x=Wt(0,394,7.7);x.geo=H=>_e(H),x.top=x.seat.clone().addScaledVector(x.n,C-ue),kn("Ev",x,ft.LU,{angle:3.2,w:4.4,tube:[386.9,406.4],arm:{rise:-ue,pow:2}})}kn("Bv",Wt(0,622.8,8.1),ft.LL,{angle:3.2,w:4.4,tube:[610.8,626.2]}),kn("C",Wt(3,566,9),ft.LL,{angle:6,w:4.4,tube:[554.8,580.5]}),kn("P",Wt(5,329,7),ft.LU,{angle:3.4,w:4.4,tube:[306.8,361.2]});{let q=m(-8.6,308,4.8),W=m(14.6,308,4.8);Y("silver",z(q,W,1.25),...Ye(308,g(-8.6,308,4.8),Math.hypot(q.y,q.z),{axis:W.clone().sub(q)}),...Ye(308,g(14.6,308,4.8),Math.hypot(W.y,W.z),{axis:W.clone().sub(q)}));let te=7.7,se=he(3.4,279.5,te),oe=u([[364.6,9.2],[357,9.6],[348,9.6],[340,9.4],[331,9.1],[320,8.4],[308+3.5,7],[305,6.4],[293,6.5],[287.5,se.sh+vt(te)+.1],[283,se.sh+vt(te)+.3],[279.8,se.sh+vt(te)+.25]].map(([we,Oe])=>m(3.4,we,Oe)),240),Re=jt(oe),Ge=9,Fe=wt(Kt(oe,un(Re,Ge,1)),f(g(3.4,355,9)),we=>{if(we<=Ge){let Te=Math.sqrt(Math.max(0,1-Math.pow((Ge-we)/Ge,2.1))),G=Math.pow(Te,.7);return{hw:5.8*Te,hf:1.2*G,hb:1*G,ridge:.5*Te,sq:3.2}}let Oe=(1+Math.cos(Math.PI*Math.pow(o((we-Ge)/19,0,1),1.15)))/2,Se=a(0,9,Re-we);return{hw:.35+1.55*Se+3.9*Oe,hf:.35+.6*Se+.25*Oe,hb:.95,ridge:.25*Se+.25*Oe,sq:3.6}},{segs:44,cap:!0}),Ie=ce("A",{pivot:m(3.4,308,4.8),axis:r.clone(),angle:3.5,s:308,size:5},[Fe,z(q.clone().lerp(W,.13),q.clone().lerp(W,.87),1.95)],m(3.4,355,9.8),f(0));O(Ie,se),A(Ie,"key",h(c([[0,0],[0,1.8],[.9,1.8],[1.2,1.4],[1.2,0]],{segs:18,crease:40}),m(3.4,295,6.4),f(g(3.4,295,6))))}{let x=ft.Gs,H=6.7,Z=he(-10.2,295,H),q=en(294),W=46,te=Math.tan(W*Tt),se=l(u([p(295,Z.th,q+Z.sh+vt(H)+.25),p(294.6,Z.th+12,q+7),p(294,8,q+9),p(294,30,q+7.4),p(294,x.th,x.R)],30),(We,le)=>.3+.7*a(0,.35,We/le),{up:n,scaleN:2.2,scaleB:.8,sq:3,segs:14,capA:!0,capB:!0}),oe=be([27.4,383],[20.6,337],11.8,4,.3),Re=oe.centre,Ge=11.6,Fe=We=>Ge-te*(We-Re[0]),Ie=(We,le,Le=0)=>t(le,We,Fe(We)).addScaledVector(f(W),Le),we=x.at(339.4),Oe=u([Ie(27.4,383),Ie(26.5,376.5,.4),Ie(25.2,367.5,.6),Ie(24,359,.6),Ie(22.9,351.5,.4),Ie(21.7,346,0),t(342,19.7,16.3),t(339.4,we.y+.4,we.z+.2),t(336.4,we.y,we.z)],240),Se=jt(Oe),Te=13.5,G=wt(Kt(Oe,un(Se,Te,.9)),f(W),We=>{if(We<=Te){let Le=Math.sqrt(Math.max(0,1-Math.pow((Te-We)/Te,2.1))),$e=Math.pow(Le,.7);return{hw:5.8*Le,hf:1.15*$e,hb:1*$e,ridge:.6*Le,sq:3}}let le=(1+Math.cos(Math.PI*Math.pow(o((We-Te)/(Se-Te-7),0,1),1.2)))/2;return{hw:1.8+4*le,hf:1.1+.05*le,hb:1,ridge:.6*le,sq:3}},{segs:44,cap:!0}),fe=ce("Gs",{pivot:x.at(294),angle:5.5,s:294,size:5},[se,G,R(x,x.s0+1.6,x.s1-1.6)],t(Re[1],Re[0],Ge).addScaledVector(f(W),1.9),f(W));O(fe,Z)}{let x=ft.Eb,H=Wt(92,413,5.2),Z=u([x.at(434.8),m(19.4,435.1,4.4),m(14,435.2,4.9),m(7,435,5.2),m(0,434.6,5.3),m(-5.5,434.2,5.2)],120),q=jt(Z),W=wt(Kt(Z,un(q,.01,.5)),f(x.th),se=>{let oe=se/q,Re=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(oe,.86)/.86*.8,.8))),.7),Ge=oe>.86?Math.sqrt(Math.max(0,1-Math.pow((oe-.86)/.14,2))):1;return{hw:Math.max(se>q-.02?0:.2,Math.max(1.45*(1-a(.2,.5,oe)),2.75*Re)*Ge),hf:.9*Math.pow(Ge,.3),hb:.8*Math.pow(Ge,.3),ridge:.3*Re,sq:3.6}},{segs:32}),te=ce("Eb",{pivot:x.at(H.s),angle:5,s:H.s,size:3},[W,R(x,x.s0+1.6,x.s1-1.6),tn(H,x.th,x.R,3.6)],m(3,434.6,6.4),f(g(3,434.6,5)));O(te,H)}{let x=ft.LL,H=u([x.at(659.2),m(-15.5,659.4,3.7),m(-10,659.7,4.5),m(-3,660.1,5),m(4,660.6,5.1),m(9,661,4.9)],120),Z=jt(H),q=19,W=wt(Kt(H,un(Z,.01,.4)),f(x.th),te=>{let se=o((te-(Z-q))/q,0,1),oe=se<.68?Math.pow(Math.sin(Math.PI/2*se/.68),1.3):Math.sqrt(Math.max(0,1-Math.pow((se-.68)/.32,2)));return{hw:te>Z-.02?0:Math.max(.03,1.3*(se<.68?1:oe)+1.3*oe*(se<.68?1:0)+(se>=.68?1.3*oe:0)),hf:.75*(se<.68?1:Math.pow(oe,.4)),hb:.75*(se<.68?1:Math.pow(oe,.4)),ridge:.45*oe,sq:3}},{segs:32});ce("BF",{pivot:x.at(659),angle:4,s:659,size:2.6},[W,R(x,652,665)],m(2,660.4,6.4),f(g(2,660.4,5)))}{let x=(W,te,se,oe)=>{let Re=p(W,te,oe),Ge=p(W,se,oe),Fe=Ge.clone().sub(Re).normalize(),Ie=(te+se)/2,we=oe*Math.cos((se-te)/2*Tt);Y("silver",z(Re,Ge,1),...Ye(W,te,oe,{r:2.4}),...Ye(W,se,oe,{r:2.4}),...et(Re.clone().addScaledVector(Fe,-2.45),Fe.clone().negate(),1.3),...et(Ge.clone().addScaledVector(Fe,2.45),Fe,1.3));let Oe=Se=>p(W,Se,we/Math.cos((Se-Ie)*Tt));return{ax:Fe,at:Oe,tube:(Se,Te,G=2.2)=>{let fe=Oe(Se),We=Oe(Te),le=fe.distanceTo(We);return h(c([[0,1],[0,G-.3],[.3,G],[le-.3,G],[le,G-.3],[le,1]],{segs:28,crease:40}),fe,We.clone().sub(fe).normalize())}}},H=(W,te,se)=>Y("silver",...Ye(W,te,se-2.2,{r:2})),Z=(W,te,se,oe,Re,Ge,Fe,Ie)=>{let we=te.n,Oe=p(se[0][2],se[0][0],se[0][1]),Se=Oe.clone().sub(te.top);Se.addScaledVector(we,-Se.dot(we)).normalize();let Te=te.top,G=p(oe.s0,oe.th,oe.R),fe=p(oe.s1,oe.th,oe.R+1.1),We=oe.hw||2.3,le=[Te.clone().addScaledVector(we,.3),Te.clone().addScaledVector(Se,te.r*.5).addScaledVector(we,.3),Te.clone().addScaledVector(Se,te.r*.9).addScaledVector(we,0),Te.clone().addScaledVector(Se,te.r*1.15).addScaledVector(we,-.6),...se.map(([me,ee,Me])=>p(Me,me,ee)),G,G.clone().lerp(fe,.5),fe],Le=u(le,500),$e=jt(Le),Xe=0;{let me=1e9,ee=0;for(let Me=1;Me<Le.length;Me++){ee+=Le[Me].distanceTo(Le[Me-1]);let J=Le[Me].distanceTo(G);J<me&&(me=J,Xe=ee)}}let st=$e-.5*oe.w,Be=te.r*1.5,Je=[];for(let me=0;me<=12;me++)Je.push(Be*Math.pow(me/12,1.7));for(let me=Be+.8;me<$e-4.6;me+=me>$e-34?.7:1.3)Je.push(me);for(let me=0;me<=16;me++)Je.push($e-4*Math.pow(1-me/16,1.6));let ht=f(oe.face),Ke=[wt(Kt(Le,Je),we,me=>{let ee=a(Xe-5,Xe+5,me),Me=me>st?Math.sqrt(Math.max(0,1-Math.pow((me-st)/($e-st),2))):1,J=We*(.12+.88*a(-.6*te.r,3.6*te.r,me)),ge=Math.max(.12,(J+(oe.w/2-We)*ee)*Me),xe=Math.max(.15,Math.pow(Me,.2));return{hw:ge,hf:(.9+.75*ee)*xe,hb:(.9+.5*ee)*xe,sq:5.5-2.9*ee,ridge:.45*ee*Me,aim:ht,aw:.7*a(Xe-40,Xe-4,me)}},{segs:40}),Re.tube(Ie[0],Ie[1])],dt=Re.at(Fe),De=G.clone().lerp(fe,.45),U=Math.min(5,3.2/Math.max(1,De.distanceTo(dt))/Tt),K=ce(W,{pivot:dt,axis:Re.ax.clone(),angle:U,s:Ge,joint:"upper",size:4},Ke,De.clone().addScaledVector(ht,1.6),ht);return O(K,te),K};Z("S1",Wt(-64,198,5.6),[[-74,24.8,207],[-82,24.5,220],[-86,24.4,236],[-86,24.4,288],[-86,24.4,400],[-86,24.4,470],[-85,25.4,485],[-82.5,26.5,500],[-79.5,27.6,514],[-76.3,28.7,526],[-73,29.7,538]],{th:-70,R:30.5,s0:547.5,s1:558,w:8.2,face:-62,hw:2.5},x(286,-71,-101,24),286,-86,[-78,-94]),Z("S2",Wt(-104,242,5.4),[[-110,24.7,250],[-115,24.5,262],[-116,24.4,276],[-116,24.4,332],[-116,24.4,400],[-116,24.4,448],[-113.5,24.8,462],[-107,25.6,476],[-100,26.5,489],[-96,27.2,501],[-93.5,27.8,513],[-91.3,28.5,525],[-88.3,29.5,537],[-84.5,30.7,548],[-81.3,31.7,556]],{th:-79,R:32.2,s0:562,s1:573,w:7.6,face:-70,hw:2.4},x(388,-101,-134,23.8),388,-116,[-107.2,-127.8]);for(let[W,te]of[[242,-86],[300,-116],[340,-86],[400,-86],[460,-86],[330,-116],[434,-116]])H(W,te,23.4);let q=x(548,-95,-139,24.2);Z("S3",Wt(-108,527,4.6),[[-108,24.4,535],[-108,24.4,549],[-105.5,25,556],[-100,26.6,563],[-93,29,569.5],[-88,31.2,574]],{th:-85,R:33,s0:578.5,s1:588,w:7.2,face:-77,hw:2.3},q,548,-108,[-101,-115.3]),Z("S4",Wt(-133,522,4.6),[[-130.5,24.6,530],[-126.5,24.6,540],[-124.5,24.6,553],[-121.5,25,562],[-115,26.4,570.5],[-107,28.8,578.5],[-99.5,31.6,585.5],[-94.5,33.6,590.5]],{th:-92,R:34.8,s0:595,s1:604,w:6.8,face:-84,hw:2.3},q,548,-124,[-116.7,-132.5])}{let Z=p(322,180,en(322)+3.6),q=t(322,5.2,-(en(322)+3.6)),W=t(322,-11.4,-(en(322)+3.6-2.6));Y("silver",z(q,W,1.2),...Ye(322,180-Math.atan2(5.2,en(322)+3.6)/Tt,Math.hypot(q.y,q.z),{axis:W.clone().sub(q)}),...Ye(322,180+Math.atan2(11.4,en(322)+3.6-2.6)/Tt,Math.hypot(W.y,W.z),{axis:W.clone().sub(q)}));let te=(J,ge,xe)=>t(J,ge,-(en(J)+xe)),se=(J,ge,xe)=>{let tt=[];for(let qe=ge;Math.abs(qe-xe)>.3;qe+=Math.sign(xe-ge)*.6)tt.push(J(qe));return tt.push(J(xe)),tt},oe=se(J=>te(J,0,3.4+2.6*a(326,349,J)),321.6,351),Re=jt(oe),Ge=wt(oe,f(180),J=>{let ge=J/Re,xe=ge<.7?a(.1,.7,ge):Math.sqrt(Math.max(0,1-Math.pow((ge-.7)/.3,2))),tt=ge<.7?1:Math.pow(xe,.35);return{hw:J>Re-.02?0:Math.max(.05,ge<.7?2.5+2.75*xe:5.25*xe),hf:1*tt,hb:1*tt,ridge:.2+.7*(ge<.7,xe),sq:4}},{segs:32});ce("R",{pivot:Z,axis:r.clone(),angle:5,s:322,size:4.5},[Ge,z(t(322,2.9,Z.z),t(322,-6.6,Z.z),1.9)],p(344,180,en(344)+6.6),f(180));let Fe=Wt(180,284,5.6),Ie=Fe.sh+vt(5.6),we=se(J=>te(J,0,J>290?3.5+(Ie-.1-3.5)*a(312,291,J):Ie-.1-Ze(5.6)*Math.min(.9,(J-284)/5.6)),322.6,284),Oe=jt(we),Se=wt(we,f(180),J=>{let ge=Oe-J,xe=Math.min(1,ge/5.6);return{hw:ge<.02?0:.75*a(0,1.4,ge)+1*xe+.75*a(6,Oe,ge),hf:.25+.75*a(0,5,ge),hb:.3+.7*a(0,4,ge),ridge:.3*a(.5,5,ge),sq:4.5}},{segs:24}),Te=I("RV",{pivot:Z,axis:r.clone(),angle:5,s:322,joint:"upper",out:f(180),anchor:Fe.top.clone(),size:5});A(Te,"key",Se,z(t(322,2.4,Z.z),t(322,-6,Z.z),1.75)),O(Te,Fe),D(Te,Fe.seat,Fe.n),Y("silver",h(c([[-2,2.2],[1.4,2.2],[1.55,2],[1.55,1.4]],{segs:20,crease:40}),p(Fe.s,180,en(Fe.s)),f(180)));let G=-142,fe=22.9;Y("silver",h(c([[0,0],[.1,.9],[.7,1.7],[1.4,2],[8,2],[8.4,1.6],[8.4,1]],{segs:28,crease:50}),p(325,G,fe),n.clone().negate()),z(p(321,G,fe),p(131,G,fe),1.1),...Ye(300,G,fe,{r:2.3}),...Ye(258,G,fe,{r:2.3}),...Ye(215,G,fe,{r:2.3}),...Ye(173,G,fe,{r:2.3}),...Ye(131,G,fe,{r:2.3}),l(u([p(321,G,fe),p(322,-150,fe+.2),W.clone()],12),1,{up:n,scaleN:1.7,scaleB:.8,sq:4,segs:14,capA:!0,capB:!0}));{let J=[[-142,22.9],[-149,22.7],[-157,21.9],[-165,20.8],[-173,19.9],[-180,19.5],[-187,19.4]].map(([tt,qe])=>p(107.6,tt,qe)),ge=u(J,80),xe=jt(ge);V("upper","silver",z(p(131,G,fe),p(105.6,G,fe),1.1),h(c([[0,0],[0,1.9],[.3,2.2],[4.6,2.2],[5.2,1.8],[5.6,.9],[5.7,0]],{segs:28,crease:40}),p(110.2,G,fe),n.clone().negate()),wt(Kt(ge,un(xe,.01,.5)).reverse(),f(-187),tt=>{let qe=tt<2.2?Math.sqrt(Math.max(0,1-Math.pow((2.2-tt)/2.2,2))):1;return{hw:tt<.02?0:Math.max(.1,2.2*qe),hf:.85*Math.pow(qe,.3),hb:.85*Math.pow(qe,.3),sq:4.5}},{segs:32,cap:!0}))}let We=Pn-54,le=We-27,Le=5.8,$e=J=>yn(fn(An,J).T).negate(),Xe=(J,ge)=>{let xe=fn(An,J);return xe.p.addScaledVector(yn(xe.T).negate(),Hn(J)+ge)},st=fn(An,We),Be=$e(We),Je=Hn(We),ht=st.p.clone().addScaledVector(Be,Je+1.7),Ee=ht.clone().addScaledVector(Be,vt(Le));V("neck","silver",h(c([[-1.5,4.3],[1.9,4.3],[2.2,4],[2.2,3.1]],{segs:28,crease:40}),st.p.clone().addScaledVector(Be,Je),Be)),V("neck","dark",h(E(3.1),st.p.clone().addScaledVector(Be,Je+1.5),Be));let Ke=Xe(le,3.5),dt=I("NV",{pivot:Ke,axis:r.clone(),angle:3.2,s:Ke.x,joint:"neck",out:Be,anchor:Ee.clone(),size:5}),De=st.T.clone().negate(),U=[0,.4,.8].map(J=>Ee.clone().addScaledVector(De,Le*J).addScaledVector(Be,-.1-Ze(Le)*J));U.push(Ee.clone().addScaledVector(De,Le*1.15).addScaledVector(Be,-.2),Xe(We-Le-5,3.7));for(let J=We-Le-9;J>14;J-=4)U.push(Xe(J,3.5));U.push(Xe(10,3.5),Xe(5,3.6),Xe(1.5,3.7));let K=u(U,260),me=jt(K),ee=Le*1.1;A(dt,"key",wt(Kt(K,un(me,.01,.6)),Be,J=>{let ge=me-J<2.6?Math.sqrt(Math.max(0,1-Math.pow((2.6-me+J)/2.6,2))):1;return{hw:J<.02||J>me-.02?0:J<ee?.1+1.6*Math.pow(J/ee,.75):Math.max(.1,(1.7+.5*a(ee,ee+14,J)+.6*a(me-16,me-5,J))*ge),hf:(.3+.8*a(0,5,J))*Math.pow(ge,.3),hb:(.3+.8*a(0,4,J))*Math.pow(ge,.3),ridge:.35*a(1,5,J)*ge,sq:3.6}},{segs:32}),z(Ke.clone().add(t(0,-4.2,0)),Ke.clone().add(t(0,4.2,0)),1.9,18),h(yt(Le),ht.clone(),Be)),A(dt,"pad",h(Q(Le),ht.clone(),Be)),D(dt,ht,Be);let Me=(J,ge,xe)=>h(c([[0,0],[0,xe],[.25,xe],[.5,xe*.85],[.8,xe*.5],[.9,0]],{segs:20,crease:50}),J,ge);{let J=fn(An,le),ge=$e(le);V("neck","silver",z(Ke.clone().add(t(0,-6,0)),Ke.clone().add(t(0,6,0)),1,12));for(let xe of[-1,1]){let tt=Ke.clone().add(t(0,xe*5.6,0)),qe=tt.clone().addScaledVector(ge,-3.5-Hn(le)+Math.sqrt(Hn(le)**2-5.6**2)-.5);V("neck","silver",h(c([[0,0],[0,3.1],[1,2.9],[1.7,1.9],[3,1.65],[6.2,1.9],[7.2,1.9],[8,1.6],[8.5,.9],[8.65,0]],{segs:28,crease:60}),qe,ge),Me(tt.clone().add(t(0,xe*1.75,0)),t(0,xe,0),1.2))}}}{let H=Math.sin(42*Tt),Z=Math.cos(42*Tt),q=f(42),W=_(42),te=26.4,se=(Se,Te=te,G=42)=>(Te-Se*Math.sin(G*Tt))/Math.cos(G*Tt),oe=(Se,Te,G=te,fe=42)=>t(Te,Se,se(Se,G,fe)),Re=te-4.6,Ge=(Se,Te,G=Re)=>t(Se,0,0).addScaledVector(q,G).addScaledVector(W,Te),Fe=Se=>(Se-te*H)/Z,Ie=(Se,Te,G)=>{let fe=G.lean*Tt,We=Math.sign(fe)||1,le=Math.abs(fe),Le=G.Lh,$e=Le+G.ext,Xe=.31*Le,st=G.w,Be=2.35,Je=.9,ht=.8,Ee=G.sTop+$e*Math.cos(fe)+G.rho*Math.sin(le),Ke=[Te+We*G.rho*(1-Math.cos(le)),Ee-G.rho*Math.sin(le)],dt=Ee-G.rho*Math.sin(le)-G.ext*Math.cos(fe),De=G.th,U=G.rd.at(G.sEnd),K=mt=>te+G.dz*(1-a(dt-6,Ee+46,mt)),me=mt=>De+(42-De)*a(dt-6,Ee+46,mt),ee=(mt,Dt)=>oe(mt,Dt,K(Dt),me(Dt)),Me=[];for(let mt=$e;mt>.01;mt-=.5)Me.push(ee(Ke[0]+Math.sin(fe)*mt,Ke[1]-Math.cos(fe)*mt));for(let mt=0,Dt=Math.max(2,Math.ceil(le*G.rho/.5));mt<=Dt;mt++){let kt=le*(1-mt/Dt);Me.push(ee(Te+We*G.rho*(1-Math.cos(kt)),Ee-G.rho*Math.sin(kt)))}let J=u([Me[Me.length-1],ee(Te,Ee+10),ee(Te,Ee+22),...Ee+30<540?[ee(Te,(Ee+22+548)/2)]:[],ee(Te,548),oe(Te,G.sPin-7),oe(Te,G.sPin),oe(Te,G.sPin+6),...G.sPin<590?[oe(Te,596)]:[],t((595+G.sEnd)/2+2,(Te+U.y)/2+.6,(se(Te)+U.z)/2+.9),t(G.sEnd-1.5,U.y+.3,U.z+1.2),t(G.sEnd+2.5,U.y,U.z+.4)],300),ge=[...Me,...J.slice(1)],xe=Kt(ge,un(jt(ge),Xe,1)),tt=0;{let mt=0,Dt=1e9;for(let kt=1;kt<xe.length;kt++){mt+=xe[kt].distanceTo(xe[kt-1]);let xn=Math.abs(xe[kt].x-G.sPin)+(xe[kt].x<550?1e6:0);xn<Dt&&(Dt=xn,tt=mt)}}let qe=-(G.roll||0)*Tt,Ve=(De-42)*Tt,rt=wt(xe,f(De),mt=>{if(mt<=Xe){let ei=Math.sqrt(Math.max(0,1-Math.pow((Xe-mt)/Xe,2))),wi=Math.pow(ei,.85);return{hw:st/2*ei,hf:Be*wi,hb:Je*wi,sq:2.6,roll:qe}}let Dt=(1+Math.cos(Math.PI*o((mt-Xe)/(Le-Xe),0,1)))/2,kt=1-a(Le,$e+18,mt),xn=Math.exp(-Math.pow((mt-tt)/3.4,4));return{hw:1.9+.5*kt+(st/2-2.4)*Dt,hf:.95+.25*kt+(Be-1.2)*Dt,hb:.9+(Je-.9)*Dt+.75*xn,sq:2.6+1.6*(1-Dt),roll:qe*Dt+Ve*(1-Dt)}},{segs:40,cap:!0}),gt=Ge(G.sPin,Fe(Te)),ot=oe(Ke[0]+Math.sin(fe)*($e-Xe),Ke[1]-Math.cos(fe)*($e-Xe),te+G.dz,De);return ce(Se,{pivot:gt,axis:W.clone(),angle:.85,s:ot.x,joint:"upper",size:5},[rt,h(c([[-3.6,0],[-3.6,2.85],[-3.4,3.1],[-2.9,3.1],[-2.7,2.6],[2.7,2.6],[2.9,3.1],[3.4,3.1],[3.6,2.85],[3.6,0]],{segs:32,crease:40}),gt,W),h(c([[0,0],[0,2.4],[.4,2.9],[8.6,2.9],[9,2.4],[9,0]],{segs:32,crease:40}),G.rd.at(G.sEnd-1),G.rd.dir),R(G.rd,G.sEnd,G.sEnd+13,.75)],ot.clone().addScaledVector(f(De),2.4),f(De))},we=[[25.1,590],[29.2,580],[33.3,570]];Ie("LE",we[0][0],{sPin:we[0][1],rd:ft.Lk0,sEnd:611,sTop:466,lean:4,rho:30,Lh:33,ext:3,w:12.6,dz:5.8,th:42,roll:-4}),Ie("LFs",we[1][0],{sPin:we[1][1],rd:ft.Lk,sEnd:616,sTop:476,lean:12,rho:28,Lh:28,ext:3,w:10.8,dz:2.6,th:42,roll:6}),Ie("LF",we[2][0],{sPin:we[2][1],rd:ft.Lk2,sEnd:621,sTop:459,lean:18,rho:26,Lh:27,ext:3,w:11.6,dz:-2.4,th:42,roll:10});let Oe=27.6;for(let[Se,Te]of we){let G=Fe(Se),fe=Ge(Te,Oe),We=[[0,1.4],[0,2.1],[.25,2.4],[4.6,2.4],[4.8,2.2],[5,2.2]];for(let Le=1;Le<=10;Le++){let $e=Le/10*Math.PI/2;We.push([5+1.8*Math.sin($e),2.2*Math.cos($e)+1e-4])}let le=(Le,$e,Xe=1.9)=>h(c([[0,1],[0,Xe-.25],[.25,Xe],[$e-Le-.25,Xe],[$e-Le,Xe-.25],[$e-Le,1]],{segs:28,crease:40}),Ge(Te,Le),W);Y("silver",z(Ge(Te,-1.2),fe,1.1),le(2.7,G-4.1),le(G+4.1,Oe-.2),h(c(We,{segs:32,crease:40}),fe,W),...Ye(Te,42,Re,{r:2.5}),...et(Ge(Te,-1.25),W.clone().negate(),1.3));for(let[Le]of we)if(Le!==Se&&Fe(Le)<Oe-2){let $e=Fe(Le);Y("silver",le($e-2.3,$e+2.3,2.5))}}Y("silver",re([[8.6,562.4],[13.4,561.8],[18.4,562.6],[19.2,564.6],[15.6,574.6],[13.6,576.2],[11.6,574.6],[7.8,564.4]],.55,{thick:1.1,dome:0,edge:.14}),...et(m(13.4,565.2,1.1),f(g(13.4,565.2,1.1)),1.5));{let Se=m(13.4,565.2,1.32),Te=f(g(13.4,565.2,1.1)),G=new e.BoxGeometry(2.4,.4,.45),fe=new e.Matrix4().makeBasis(n,Te,n.clone().cross(Te));fe.setPosition(Se),G.applyMatrix4(fe),Y("dark",G)}{let Se=ft.Cs,Te=26.4,G=479.4,fe=[30.6,459.8],We=[10,470.6],le=Math.hypot(We[0]-fe[0],We[1]-fe[1]),Le=.36*le,$e=le+6,Xe=[fe[0]+(We[0]-fe[0])*.36,fe[1]+(We[1]-fe[1])*.36],st=[0,.25,.5,.75,1].map(De=>oe(fe[0]+(We[0]-fe[0])*De,fe[1]+(We[1]-fe[1])*De,Te+(26.8-Te)*De,46-18*De));st.push(m(5.2,473.3,6.2),m(.4,475.6,5.6),m(-4.6,477.4,5),m(-9.6,478.6,4.4),m(-14.4,479.3,3.9),p(G,Se.th+3.2,Se.R+.1));let Be=u(st,300),Je=wt(Kt(Be,un(jt(Be),Le,.6)),f(46),De=>{if(De<=Le){let me=Math.sqrt(Math.max(0,1-Math.pow((Le-De)/Le,2))),ee=Math.pow(me,.85);return{hw:6.75*me,hf:1.9*ee,hb:1*ee,sq:2.6}}let U=(1+Math.cos(Math.PI*o((De-Le)/($e-Le),0,1)))/2;return{hw:2+.2*a($e,$e+40,De)+4.6*U,hf:1.35+.65*U,hb:1.15,sq:2.6}},{segs:40,cap:!0}),ht=T(c([[G-4.6,0],[G-4.6,2.5],[G-4.1,3.05],[G+4.1,3.05],[G+4.6,2.5],[G+4.6,0]],{segs:28,crease:40})).translate(0,Se.at(G).y,Se.at(G).z);ce("LCs",{pivot:Se.at(G),angle:3.5,s:G,size:4.5},[Je,ht,R(Se,Se.s0+1.6,Se.s1-1.6)],oe(Xe[0],Xe[1],Te-.8,40).addScaledVector(f(40),2),f(40));let Ee=ft.Cp,Ke=Wt(0,508,12.4),dt=S("CsP",Ee,508,{angle:4.5,out:Ke.n,anchor:Ke.top.clone(),size:12});O(dt,Ke),A(dt,"key",tn(Ke,Ee.th,Ee.R,4.8),R(Ee,492.6,518.4)),D(dt,Ke.seat,Ke.n)}}{let x={Fs:[772,13,-10],F:[846,13.75,-25],E:[922,14.5,-12]},H=-40,Z=Math.sin(H*Tt),q=Math.cos(H*Tt),W=f(H),te=(Ie,we)=>(Ie-we*Z)/q,se=(Ie,we,Oe,Se=0)=>t(Oe,we,te(Ie,we)).addScaledVector(W,Se),oe=(Ie,we)=>{let[Oe,Se,Te]=x[we],G=Wt(Te,Oe,Se,!0),fe=_(Te).multiplyScalar(Math.sign(Ie.th-Te)||1),We=vt(Se),le=(ht,Ee)=>G.seat.clone().addScaledVector(fe,Se*ht).addScaledVector(G.n,Ee),Le=Ie.at(Oe-.5),$e=We-Ze(Se),Xe=2*Se*Math.sin(4.6*Tt),st=le(1.12,$e+.9+Xe),Be=u([Le,Le.clone().lerp(st,.5).addScaledVector(G.n,.6),st,le(.86,$e+1.1+Xe*.93),le(.6,We-Ze(Se)*.6+.95+Xe*.8)],60),Je=jt(Be);return wt(Kt(Be,un(Je,.01,.5)).reverse(),G.n,ht=>{let Ee=ht<2?Math.sqrt(Math.max(0,1-Math.pow((2-ht)/2,2))):1;return{hw:ht<.02?0:Math.max(.15,(1.5+.4*a(4,12,ht))*Ee),hf:.85*Math.pow(Ee,.3),hb:.85*Math.pow(Ee,.3),sq:3.2}},{segs:24,cap:!0})},Re=(Ie,we,Oe,Se,Te,G={})=>{let fe=G.L||34,We=(G.al||30)*Tt,le=G.w||11.5,Le=G.curl||0,$e=.9,Xe=(G.wf||.36)*fe,st=(Me,J=0)=>{let ge=fe-Me,xe=Me/fe;return se(Se,Oe[0]-ge*Math.cos(We)*q,Oe[1]-ge*Math.sin(We),J+$e*4*xe*(1-xe)-.4*Le*Math.pow(Math.max(0,1-xe/.45),2))},Be=[];for(let Me=0;Me<=fe*.92;Me+=fe*.115)Be.push(st(Me));let Je=we.at(Te),ht=t(0,Je.y,Je.z).normalize(),Ee=st(fe,.1),Ke=Ee.clone().sub(st(fe-3,.1)).normalize();Be.push(Ee,...G.arm||(()=>{let Me=Je.clone().addScaledVector(ht,1.4),J=Ee.distanceTo(Me),ge=Ee.clone().addScaledVector(Ke,(G.h0||.34)*J),xe=Me.clone().add(t(-(G.h1||.6)*J,0,0)),tt=[];for(let qe=1;qe<=7;qe++){let Ve=qe/7,rt=1-Ve;tt.push(Ee.clone().multiplyScalar(rt*rt*rt).addScaledVector(ge,3*Ve*rt*rt).addScaledVector(xe,3*Ve*Ve*rt).addScaledVector(Me,Ve*Ve*Ve))}return tt.push(Je.clone().addScaledVector(ht,.8).add(t(2.6,0,0)),Je.clone().addScaledVector(ht,.2).add(t(4.6,0,0))),tt})());let dt=u(Be,320),De=jt(dt),U=fe*1.04,me=[wt(Kt(dt,un(De,Xe,.85)),W,Me=>{if(Me<=Xe){let tt=Math.sqrt(Math.max(0,1-Math.pow((Xe-Me)/Xe,2.2))),qe=Math.pow(tt,.6);return{hw:le/2*tt,hf:.95*qe,hb:1*qe,ridge:1.35*tt,sq:2.7}}let J=o((Me-Xe)/(U-Xe),0,1),ge=(1+Math.cos(Math.PI*Math.pow(J,1.7)))/2;return{hw:1.95-.3*a(U,De,Me)+(le/2-1.95)*ge,hf:1.05-.1*ge,hb:1,ridge:1.35*ge,sq:2.7}},{segs:56,cap:!0}),...G.extra||[]],ee=we.s0+2.7;if(G.arm||me.push(h(c([[-4.2,0],[-4.2,2.3],[-3.8,2.75],[3.8,2.75],[4.2,2.3],[4.2,0]],{segs:32,crease:40}),we.at(Te+3.6),we.dir)),G.pad){me.push(oe(we,G.pad));let Me=G.mid;Me?me.push(R(we,ee,Me-2.8),R(we,Me+2.8,we.s1-2.6)):me.push(R(we,ee,we.s1-2.6))}return ce(Ie,{pivot:Je.clone(),axis:we.dir.clone(),angle:4.2,s:Te,size:6},me,st(Xe,1.8),W)},Ge=23.5,Fe=27;Re("RFs",ft.BFs,[-27,700],Ge,715,{pad:"Fs",L:33,w:11.4,al:34,curl:3,wf:.36}),Re("RE",ft.BE,[-27.5,715],Ge,729,{pad:"E",mid:815,L:36,w:11.8,al:30,curl:3.4,wf:.4});{let Ie=ft.BEb,we=Ie.at(944.5);Re("REb",Ie,[-28,730],Ge,744,{L:32,w:11,al:25,curl:3,wf:.34,extra:[R(Ie,739.7,832.2),R(Ie,837.8,943.4),h(c([[0,0],[0,1.2],[3.2,1.2],[3.9,1],[4.3,.55],[4.4,0]],{segs:24,crease:50}),we,t(.75,-.65,.05))]})}Re("RF",ft.BF_,[-19.2,721],Fe,750,{h0:.36,h1:.5,pad:"F",L:33,w:11.2,al:31,curl:1,wf:.38});{let Ie=ft.Rg,we=Wt(82,711,7),Oe=Ie.at(711),Se=Re("RGs",Ie,[-15,705.5],Fe,711,{L:30,w:10.8,al:36,curl:1,wf:.34,arm:[m(-10.6,708.4,6.5),m(-5,710.2,5.7),m(1.5,711,4.9),m(7,711.1,4.2),Oe.clone().add(t(0,.3,.9))],extra:[R(Ie,700.6,721.4),tn(we,Ie.th,Math.hypot(Oe.y,Oe.z),4)]});O(Se,we)}for(let[Ie,[we,Oe,Se]]of Object.entries(x))kn(Ie,Wt(Se,we,Oe),ft.Pd,{angle:4.6,w:5.6,tube:{Fs:[731.8,806.2],F:[811.8,881.2],E:[886.8,947.2]}[Ie]});{let we=11*Tt,Oe=34,Se=t(1e3+Oe*Math.sin(we),0,Oe-Oe*Math.cos(we)),Te=19.05,G=r.clone().negate(),fe=n.clone().negate(),We=Te-Math.sqrt(Te*Te-.36*14.5*14.5)+1,le=Se.clone().addScaledVector(G,Te+We),Le=le.clone().addScaledVector(G,vt(14.5));V("bell","tube",h(c([[-We-4,14.5*.74],[-1.15,14.5*.74],[-.95,14.5*.7],[-.95,14.5*.6],[-1.6,14.5*.56]],{segs:56,crease:40}),le.clone(),G)),V("bell","dark",h(E(14.5*.57),le.clone().addScaledVector(G,-1.5),G));let $e=le.x-14.5-5.4,Xe=-(Te+3.9),st=t($e,Xe,Se.z-9.5),Be=t($e,Xe,Se.z+9.5);V("bell","silver",b(z(st,Be,1.2)),...[st,Be].flatMap((De,U)=>{let K=Math.hypot(De.y,De.z),me=Math.atan2(De.y,De.z)/Tt,ee=s.clone().multiplyScalar(U?1:-1);return[...Ye($e,me,K,{r:2.4}).map(b),...et(De.clone().addScaledVector(ee,2.42),ee,1.3).map(b)]}));let Je=I("LEb",{pivot:t($e,Xe,Se.z),axis:s.clone(),angle:5.5,s:le.x,joint:"bell",out:G.clone(),anchor:Le.clone(),size:14.5,restUp:!0}),ht=l(u([Le.clone().addScaledVector(G,.3),Le.clone().addScaledVector(fe,14.5*.5).addScaledVector(G,.3),Le.clone().addScaledVector(fe,14.5*.86).addScaledVector(G,.05),Le.clone().addScaledVector(fe,14.5*1.04).addScaledVector(G,-.5),t($e+1.6,Xe-.7,Se.z),t($e,Xe-1.2,Se.z)],40),(De,U)=>.1+.9*a(0,.3,De/U),{up:G,scaleN:.95,scaleB:2.6,sq:5,segs:22,capA:!0,capB:!0}),Ee=ft.BEb.at(946),Ke=t(948.6,Ee.y-3.6,Ee.z+.2),dt=l(u([t($e,Xe-1.2,Se.z+4.6),t($e-8,Xe-1.5,Ee.z-.4),t(966,Ee.y-4.1,Ee.z+.1),t(956,Ee.y-3.9,Ee.z+.2),Ke],40),1,{up:G,scaleN:.85,scaleB:1.9,sq:5,segs:20,capA:!0,capB:!0});A(Je,"key",h(yt(14.5),le.clone(),G),ht,dt,z(t($e,Xe,Se.z-7.1),t($e,Xe,Se.z+7.1),2,18),v(Ke,1.9,18)),A(Je,"pad",h(Q(14.5),le.clone(),G)),D(Je,le,G)}}}var Qe=(i,e,t)=>new B(i,e,t),Rt=wa.clamp,Lt=(i,e,t)=>{let n=Rt((t-i)/(e-i),0,1);return n*n*(3-2*n)},Bt=Qe(1,0,0),Mi=Qe(0,1,0),Jh=Qe(0,0,1),Ut=Math.PI/180,uf=(()=>{let i="vec3 CustomToneMapping( vec3 color ) { return color; }",e=xt.tonemapping_pars_fragment||"";return e.includes("vtFilm")?!0:e.includes(i)?(xt.tonemapping_pars_fragment=e.replace(i,"vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }"),!0):!1})();function df(i,e){let t=[i[0]];for(let n=1;n<i.length;n++){let r=i[n].distanceTo(i[n-1]),s=Math.ceil(r/e);for(let o=1;o<=s;o++)t.push(i[n-1].clone().lerp(i[n],o/s))}return t}function bi(i,e){return new $i(i,!1,"centripetal").getPoints(e)}function _n(i,e,t={}){let n=i.length,r=t.segs||28,s=[0];for(let k=1;k<n;k++)s[k]=s[k-1]+i[k].distanceTo(i[k-1]);let o=s[n-1],a=[];for(let k=0;k<n;k++)a[k]=typeof e=="function"?e(s[k],o,k):Array.isArray(e)?e[k]:e;let l=[];for(let k=0;k<n;k++){let Q=i[Math.max(0,k-1)],ne=i[Math.min(n-1,k+1)];l[k]=ne.clone().sub(Q).normalize()}let c=(t.up||(Math.abs(l[0].z)<.9?Jh:Bt)).clone();c.addScaledVector(l[0],-c.dot(l[0])).normalize();let h=t.scaleN||1,u=t.scaleB||1,d=t.sq||2,p=!!t.inside,f=[],_=[],m=[],g=[],v=new vn,y=Qe(),w=Qe(),T=Qe();for(let k=0;k<n;k++){k>0&&(v.setFromUnitVectors(l[k-1],l[k]),c.applyQuaternion(v),c.addScaledVector(l[k],-c.dot(l[k])).normalize()),T.crossVectors(l[k],c);let Q=k===0?(a[1]-a[0])/(s[1]-s[0]||1):k===n-1?(a[k]-a[k-1])/(s[k]-s[k-1]||1):(a[k+1]-a[k-1])/(s[k+1]-s[k-1]||1);for(let ne=0;ne<=r;ne++){let ie=ne/r*Math.PI*2,de=Math.cos(ie),re=Math.sin(ie),Ae=de,be=re,ke=de/h,Ue=re/u;d!==2&&(Ae=Math.sign(de)*Math.pow(Math.abs(de),2/d),be=Math.sign(re)*Math.pow(Math.abs(re),2/d),ke=Math.sign(de)*Math.pow(Math.abs(de),2*(d-1)/d)/h,Ue=Math.sign(re)*Math.pow(Math.abs(re),2*(d-1)/d)/u),y.set(0,0,0).addScaledVector(c,Ae*h).addScaledVector(T,be*u),f.push(i[k].x+y.x*a[k],i[k].y+y.y*a[k],i[k].z+y.z*a[k]),w.set(0,0,0).addScaledVector(c,ke).addScaledVector(T,Ue).normalize().addScaledVector(l[k],-Q).normalize(),p&&w.negate(),_.push(w.x,w.y,w.z),m.push(ne/r,s[k]/(t.uvLen||o||1))}}let E=r+1;for(let k=0;k<n-1;k++)for(let Q=0;Q<r;Q++){let ne=k*E+Q,ie=ne+1,de=ne+E,re=de+1;p?g.push(ne,de,ie,ie,de,re):g.push(ne,ie,de,ie,re,de)}let z=(k,Q)=>{let ne=f.length/3,ie=l[k];f.push(i[k].x,i[k].y,i[k].z),_.push(ie.x*Q,ie.y*Q,ie.z*Q),m.push(.5,.5);for(let de=0;de<=r;de++){let re=(k*E+de)*3;f.push(f[re],f[re+1],f[re+2]),_.push(ie.x*Q,ie.y*Q,ie.z*Q),m.push(.5,.5)}for(let de=0;de<r;de++)Q>0?g.push(ne,ne+1+de,ne+2+de):g.push(ne,ne+2+de,ne+1+de)};t.capA&&z(0,-1),t.capB&&z(n-1,1);let j=new Ot;return j.setAttribute("position",new pt(f,3)),j.setAttribute("normal",new pt(_,3)),j.setAttribute("uv",new pt(m,2)),j.setIndex(g),j.userData.rings=n,j.userData.W=E,j}function Et(i,e={}){let t=e.segs||48,n=Math.cos((e.crease||32)*Math.PI/180),r=i.filter((f,_)=>_===0||Math.hypot(f[0]-i[_-1][0],f[1]-i[_-1][1])>1e-6),s=[];for(let f=0;f<r.length-1;f++){let _=r[f+1][0]-r[f][0],m=r[f+1][1]-r[f][1],g=Math.hypot(_,m);s.push([-m/g,_/g])}let o=[],a=0;for(let f=0;f<r.length;f++){f>0&&(a+=Math.hypot(r[f][0]-r[f-1][0],r[f][1]-r[f-1][1]));let _=s[f-1],m=s[f];if(_&&m&&_[0]*m[0]+_[1]*m[1]>=n){let g=_[0]+m[0],v=_[1]+m[1],y=Math.hypot(g,v);o.push({y:r[f][0],r:r[f][1],ny:g/y,nr:v/y,v:a,brk:!1})}else _&&o.push({y:r[f][0],r:r[f][1],ny:_[0],nr:_[1],v:a,brk:!0}),m&&o.push({y:r[f][0],r:r[f][1],ny:m[0],nr:m[1],v:a,brk:!1})}let l=[],c=[],h=[],u=[],d=t+1;for(let f of o)for(let _=0;_<=t;_++){let m=_/t*Math.PI*2,g=Math.cos(m),v=Math.sin(m);l.push(f.r*g,f.y,f.r*v),c.push(f.nr*g,f.ny,f.nr*v),h.push(_/t,f.v/(a||1))}for(let f=0;f<o.length-1;f++)if(!o[f].brk)for(let _=0;_<t;_++){let m=f*d+_,g=m+1,v=m+d,y=v+1;u.push(m,v,g,v,y,g)}let p=new Ot;return p.setAttribute("position",new pt(l,3)),p.setAttribute("normal",new pt(c,3)),p.setAttribute("uv",new pt(h,2)),p.setIndex(u),p}function qt(i,e,t=Mi){let n=new _t().makeRotationFromQuaternion(new vn().setFromUnitVectors(Mi,t.clone().normalize()));return n.setPosition(e),i.applyMatrix4(n)}function tc(i){let e=0,t=0;for(let u of i)e+=u.attributes.position.count,t+=u.index.count;let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*2),o=new Float32Array(e*3).fill(1),a=new Uint32Array(t),l=0,c=0;for(let u of i){n.set(u.attributes.position.array,l*3),r.set(u.attributes.normal.array,l*3),u.attributes.uv&&s.set(u.attributes.uv.array,l*2),u.attributes.color&&o.set(u.attributes.color.array,l*3);let d=u.index.array;for(let p=0;p<d.length;p++)a[c+p]=d[p]+l;l+=u.attributes.position.count,c+=d.length,u.dispose()}let h=new Ot;return h.setAttribute("position",new Qt(n,3)),h.setAttribute("normal",new Qt(r,3)),h.setAttribute("uv",new Qt(s,2)),h.setAttribute("color",new Qt(o,3)),h.setIndex(new Qt(a,1)),h}var Ni=Qe(),Oi=Qe(),Fr=Qe();function pf(i,e,t,n){Ni.subVectors(e,i),Oi.subVectors(n,t),Fr.subVectors(i,t);let r=Ni.dot(Ni),s=Oi.dot(Oi),o=Oi.dot(Fr),a=Ni.dot(Fr),l=Ni.dot(Oi),c=0,h=0;if(r>1e-9&&s>1e-9){let f=r*s-l*l;c=f>1e-9?Rt((l*o-a*s)/f,0,1):0,h=(l*c+o)/s,h<0?(h=0,c=Rt(-a/r,0,1)):h>1&&(h=1,c=Rt((l-a)/r,0,1))}else r>1e-9?c=Rt(-a/r,0,1):s>1e-9&&(h=Rt(o/s,0,1));let u=Fr.x+Ni.x*c-Oi.x*h,d=Fr.y+Ni.y*c-Oi.y*h,p=Fr.z+Ni.z*c-Oi.z*h;return u*u+d*d+p*p}var Br={mpEnd:71,barrelEnd:136,upperEnd:326,lowerEnd:566,end:670.4},$h=336,Qh=i=>i<326?14.45:i<566?14.3+(i-326)*1.35/240:16,At=Qh,Pt=(i,e,t)=>Qe(i,t*Math.sin(e*Ut),t*Math.cos(e*Ut)),Ft=i=>Qe(0,Math.sin(i*Ut),Math.cos(i*Ut)),Qn=i=>Qe(0,Math.cos(i*Ut),-Math.sin(i*Ut)),Gt=(i,e)=>[(i-348.5)/8.2,136+(e-228)/8.2],Zt=(i,e)=>[(i-283-(e-75)*.0045)/7.19,326+(e-75)/7.19],Ca=i=>i.map(e=>Gt(e[0],e[1])),Hh=i=>i.map(e=>Zt(e[0],e[1])),xi=(i,e,t=0,n=62)=>Rt(Math.asin(Rt(i/(At(e)+t),-1,1))/Ut,-n,n);function zn(i,e,t=0,n=62){let r=At(e)+t,s=r*Math.sin(n*Ut);if(Math.abs(i)<=s)return Pt(e,Math.asin(i/r)/Ut,r);let o=Math.sign(i),a=o*n;return Pt(e,a,r).addScaledVector(Qn(a),o*(Math.abs(i)-s)/Math.cos(n*Ut))}var eu=`
  float fsBand(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float fsUp(float r){
    const float X[13] = float[13](0.0, 12.0, 25.0, 40.0, 55.0, 72.0, 88.0, 104.0, 122.0, 136.0, 150.0, 164.0, 180.0);
    const float V[13] = float[13](0.90, 0.95, 1.06, 1.36, 1.6, 1.6, 1.3, 0.98, 0.80, 1.05, 0.85, 0.36, 0.22);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  float fsDown(float r){
    const float X[13] = float[13](0.0, 8.0, 18.0, 28.0, 36.0, 44.0, 54.0, 70.0, 95.0, 112.0, 128.0, 148.0, 180.0);
    const float V[13] = float[13](0.90, 1.0, 1.08, 0.95, 0.7, 0.46, 0.3, 0.28, 0.4, 0.55, 0.5, 0.3, 0.15);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  // Black wood and hard rubber are lit the way a photographer lights anything black and glossy: the room dark, and long
  // strip lights standing left and right of the camera. Polished black then shows as black, with a broad soft streak down
  // one side, a narrow one down the other, and a thin light edge from behind.
  float fsWood(vec3 d, float rough){
    d = normalize(d);
    float a = degrees(atan(d.x, d.z));                                    // round the upright instrument: 0 = toward the camera
    #ifdef FS_ROOMW
    a = -a;                                                               // (the bass: its softbox stands on the right, see fsRoom)
    #endif
    float e = 6.0 + 46.0 * rough;
    #ifdef FS_ROOMW
    float key = 0.8 * smoothstep(-128.0, -62.0, a) * (1.0 - smoothstep(-62.0, 26.0, a));   // (the bass's satin body: one broad sheen that dies away, no strips)
    float rim = 0.3 * fsBand(a, 60.0, 96.0, 14.0);
    #else
    float key = fsBand(a, -78.0, -24.0, e);
    float rim = fsBand(a, 51.0, 57.0, 0.5 * e);
    #endif
    float edge = smoothstep(118.0, 165.0, abs(a));
    float tall = 1.0 - 0.6 * smoothstep(0.3, 1.0, abs(d.y));            // (fades slowly: a hard end drew a line across the bell's flare)
    return 0.06 + tall * (2.9 * key + 2.2 * rim) + 0.45 * edge;
  }
  // The bass clarinet's own studio (FS_ROOM, 2026-12-28; the B\u266D never compiles it). Its neck, bow and bell are the widest
  // plated surfaces of any instrument here, and in the tent below they came out milky, like frosted glass. In every
  // product photograph of a plated bass they are the opposite: light silver grey, broken by a few near-black bands with
  // HARD edges, one thick and one thin, whichever way the tube runs. So: a light grey middle (what a flat face square to
  // the camera shows), round it a black ring - thick toward the left, a thin line toward the right - and
  // outside that a big softbox above and to the right, one tall strip light on the left, a warm grey table below, and
  // dark behind, which draws a thin dark edge down every outline. A ring round the lens is crossed twice by the
  // reflections of ANY tube, upright, level or slanting, so the bent neck keeps its bands all the way round its bends.
  #ifdef FS_ROOM
  vec3 fsRoom(vec3 d, float rough){
    d = normalize(d);
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float a = degrees(atan(d.x, d.z)), el = degrees(asin(clamp(d.y, -1.0, 1.0)));
    float e = max(0.7, 0.5 * clamp(fwidth(rho), 0.0, 8.0)) + 110.0 * max(0.0, rough - 0.0525);
    vec2 q = d.xy / max(1e-4, length(d.xy));
    // (the thick side is on the LEFT and a little up: the page looks at the finger plates from a little above and to
    // one side, so they mirror what lies below and to the right, and a black card there turned every plate black)
    float k = 0.5 + 0.5 * dot(q, vec2(-0.95, 0.31));                      // 1 toward the upper left, 0 toward the lower right
    float ri = mix(14.5, 35.0, k), ro = ri + mix(5.0, 24.0, k * k);
    float inner = mix(0.95, 0.6, smoothstep(0.0, 38.0, rho + 9.0 * dot(q, vec2(-0.6, -0.8)) * smoothstep(0.0, 10.0, rho)));
    float ur = smoothstep(-0.45, 0.5, dot(q, vec2(0.62, 0.78)));
    float table = mix(0.36, 0.98, smoothstep(-0.6, 0.8, d.x)) * mix(0.8, 1.15, smoothstep(50.0, 130.0, rho));
    float outer = mix(table, mix(1.42, 0.62, smoothstep(24.0, 135.0, rho)), ur);
    vec3 warm = mix(vec3(1.0, 0.977, 0.94), vec3(0.985, 0.995, 1.0), smoothstep(-0.7, 0.1, d.y));
    vec3 c = vec3(1.0, 0.994, 0.98) * inner;
    c = mix(c, warm * outer, smoothstep(ri - e, ri + e, rho));
    // the strip light on the left
    c = mix(c, vec3(1.9), fsBand(a, -92.0, -75.0, e + 0.8) * fsBand(el, -58.0, 52.0, e + 8.0));
    // the black ring, a faint light sliver inside its thick side (the gap between two cards)
    float ring = smoothstep(ri - e, ri + e, rho) * (1.0 - smoothstep(ro - e, ro + e, rho));
    // the softbox is two boxes with a black bar between them: the fine dark line along the top of a level tube
    float bar = ur * fsBand(rho, 62.0, 64.0 + 9.0 * ur, e + 0.6);
    // below it two tall black cards stand on the table, a wide one left and a narrow one right: what a bell leaning
    // toward the camera, or a bow seen from above, mirrors instead of the ring
    // (measured from the room's middle plane, sd, not by the compass, so they run on to straight under the camera)
    float sd = degrees(asin(clamp(d.x, -1.0, 1.0))), tc = smoothstep(20.0, 70.0, -el);
    float cards = max(fsBand(sd, mix(-54.0, -30.0, tc), mix(-32.0, -17.0, tc), e + 0.5), 0.9 * fsBand(sd, mix(19.0, 10.0, tc), mix(26.0, 14.0, tc), e + 0.5))
      * smoothstep(12.0 - e - 5.0, 12.0 + e + 5.0, -el) * (1.0 - smoothstep(118.0, 140.0, rho));
    float gap = smoothstep(0.55, 0.8, k) * fsBand(rho, mix(ri, ro, 0.70), mix(ri, ro, 0.77), e) * (1.0 - cards);
    vec3 black = vec3(0.028, 0.029, 0.033);
    #ifdef FS_BASS
    black = vec3(0.055, 0.056, 0.06);
    black += 0.17 * (1.0 - smoothstep(0.3, 0.75, k));                     // (the keys: a flat plate square to the thin side of the ring went solid black)
    #endif
    c = mix(c, black + 0.2 * gap, max(max(ring, cards), 0.93 * bar));
    c = mix(c, vec3(0.06, 0.06, 0.066), smoothstep(150.0 - e, 158.0 + e, rho));
    return mix(c, vec3(0.62, 0.615, 0.6), smoothstep(0.12, 0.6, rough));  // a rough surface sees the room's average
  }
  #endif
  vec3 fsStudio(vec3 d, float rough){
    #ifdef FS_ROOM
    return fsRoom(d, rough);
    #else
    d = normalize(d);
    float e = 1.2 + 70.0 * rough * rough + 25.0 * rough;
    float u = degrees(atan(d.y, d.z));                                   // 0 = toward the camera, 90 = up, \xB1180 = behind, -90 = down
    float s = degrees(asin(clamp(d.x, -1.0, 1.0)));                       // left / right
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float up = smoothstep(-0.4, 0.4, d.y / max(1e-4, length(d.xy)));
    float v = mix(fsDown(rho), fsUp(rho), up);
    float strip = 1.5;
    #ifdef FS_METAL
    // Plated keys are shot in a harder set than the tube's tent: the softboxes far brighter (they burn out to white, as
    // in every product photo of a clarinet), the grey between them pulled down toward black, so a cup or a spatula breaks
    // into black and white bands instead of an even satin grey. (An outside judge measured photos: about a quarter of
    // the key's pixels under 35 %, a fifth to a half over 90 %; ours had neither.)
    #ifdef FS_TUBE
    // (the bass's plated neck and bell: big polished tubes, between the tent and the keys' hard set)
    // (a mirror: the lit side of the tent burns out to white, the floor and the far side go nearly black, so every tube
    // shows a hard dark band beside its highlight, as plated tubes do in product photographs)
    // (2026-11-20 b: lifted, the floor and far side a light grey rather than near black: an outside judge read the old
    // bell and bow as pewter beside the keys; the product photographs show them mostly white with thin dark lines)
    #ifdef FS_NECK
    v = 0.3 + 2.6 * smoothstep(0.4, 1.18, v);                            // (the slim neck keeps harder dark bands: lifted like the bell it vanished into the page)
    #else
    v = 0.5 + 2.4 * smoothstep(0.36, 1.12, v);
    #endif
    strip = 2.8;
    #else
    v = 0.05 + 2.7 * pow(smoothstep(0.45, 1.5, v), 1.3);
    strip = 3.2;
    #endif
    #endif
    #if defined( FS_BASS ) && !defined( FS_TUBE )
    // (the bass's broad flat plates and spoons face the camera squarely, where this set is only mid grey: a white card
    // round the lens, so a flat face shows white, as in the product photographs)
    v = mix(v, 2.2, 0.8 * (1.0 - smoothstep(4.0, 30.0, rho)));
    #endif
    v = mix(v, 0.8, smoothstep(0.12, 0.6, rough));                        // a rough surface sees the tent's average
    vec3 white = vec3(1.0, 0.997, 0.985);
    vec3 c = white * v;
    // the floor behind and below: a little warm (the table), as the bottom edge of every photographed tube is
    c *= mix(vec3(1.0), vec3(1.0, 0.95, 0.89), (1.0 - up) * smoothstep(120.0, 165.0, rho));
    // the room's sides are dark (black flags left and right of the set), each with one tall strip light in it: a tube
    // seen at a slant, and the left and right shoulders of every cup and ball, mirror these, so they show dark with a
    // bright streak instead of the tent's even white
    float elev = degrees(asin(clamp(d.y, -1.0, 1.0)));
    float wall = smoothstep(50.0, 60.0 + e, abs(s)) * fsBand(elev, -52.0, 58.0, e + 6.0);
    #if defined( FS_TUBE ) && !defined( FS_NECK )
    wall *= 0.45;                                                        // (a big bell mirrors whole walls: only a grey there)
    #endif
    c = mix(c, vec3(0.17, 0.172, 0.18), 0.9 * wall);
    c = mix(c, white * strip, fsBand(abs(s), 65.0, 74.0, 2.0 + e) * fsBand(elev, -38.0, 46.0, e + 3.0));
    // The dark band just ABOVE the camera (the black card over the lens): on a tube it is the narrow dark stripe just
    // above the middle, hard against the bright streak of the overhead light, which is what makes polished silver read
    // as silver. Above, not below: a cup's flat face, seen from a little above as the flute usually is, mirrors what
    // lies BELOW the camera, and must stay light. Its upper edge is crisp (its own ~1\xB0 edge, widened only as far as a
    // pixel needs so it never shimmers on a small flute), its lower edge soft.
    float fw = clamp(fwidth(u), 0.0, 8.0);
    float eT = max(0.8, 0.45 * fw) + 30.0 * rough, hi = max(23.0, 5.0 + 2.6 * fw);
    float band = smoothstep(5.0 - 3.0 - eT, 5.0 + 3.0 + eT, u) * (1.0 - smoothstep(hi - eT, hi + eT, u));
    #ifdef FS_TUBE
    band *= 0.8;                                                         // (the one crisp dark line down each plated tube)
    #endif
    #ifdef FS_BASS
    // (the bass's broad flat plates and spoons face the camera squarely: a full black card there turned every one dark grey)
    band *= 0.55;
    #endif
    c = mix(c, vec3(0.045, 0.047, 0.052), 0.96 * band * (1.0 - smoothstep(30.0, 50.0, abs(s))));
    // two tall black flags a little off the camera's line, left and right: every dome, rod and rolled edge then carries a
    // dark line beside its highlight, which is what makes plated keys read as metal against black wood
    #if defined( FS_TUBE ) && !defined( FS_NECK )
    // (the plated tubes: the flags narrower, so a bell's flare carries thin dark lines instead of broad smears)
    float flag = max(fsBand(s, 19.0, 25.0, 1.0 + e), fsBand(s, -37.0, -31.0, 1.0 + e)) * fsBand(elev, -60.0, 62.0, e + 5.0);
    #else
    float flag = max(fsBand(s, 15.0, 29.0, 1.5 + e), fsBand(s, -41.0, -27.0, 1.5 + e)) * fsBand(elev, -60.0, 62.0, e + 5.0);
    #endif
    c = mix(c, vec3(0.05, 0.05, 0.055), 0.9 * flag);
    return c;
    #endif
  }`,ff=`
  #ifdef FS_TRACE
  uniform vec4 fsA[ FS_N ];
  uniform vec4 fsB[ FS_N ];
  vec3 fsRadiance( vec3 P, vec3 D, float rough ) {
    float tBest = 1e9, under = 0.0, wBest = 0.0, body = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      #if defined( FS_TUBE ) || defined( FS_ROOMW )
      if ( i >= FS_NB ) break;                                           // (the bass's bell mirrors only the body: cups showed in it as stray ovals; its satin black body mirrors no keys: they showed as scratched arcs)
      #endif
      vec3 A = fsA[ i ].xyz; float r = fsA[ i ].w; vec3 U = fsB[ i ].xyz; float L = fsB[ i ].w;
      vec3 oc = P - A; float dU = dot( D, U ), oU = dot( oc, U );
      vec3 d2 = D - dU * U, o2 = oc - oU * U;
      float a = dot( d2, d2 ), b = dot( o2, d2 ), c = dot( o2, o2 ) - r * r, h = b * b - a * c;
      if ( h > 0.0 && a > 1e-6 ) {
        float t = ( - b - sqrt( h ) ) / a, sU = oU + t * dU;
        if ( t > 0.3 && t < tBest && sU > 0.0 && sU < L ) {
          float dmin = sqrt( max( 0.0, c + r * r - b * b / a ) );                 // how close the ray passes to the axis: soft near the outline
          tBest = t; nBest = ( o2 + t * d2 ) / r; under = 0.0; body = i < FS_NB ? 1.0 : 0.0; wBest = smoothstep( r, r * 0.82 - 0.4, dmin ) * smoothstep( 0.0, 0.8, sU ) * smoothstep( L, L - 0.8, sU );
          #if defined( FS_ROOM ) && defined( FS_TUBE )
          wBest *= smoothstep( L, L - 60.0, sU );                           // (the body in the bell: its end fades out, it stopped dead in a hard-edged rectangle)
          #endif
        }
      }
      if ( L < 20.0 && abs( dU ) > 1e-4 ) {
        float t0 = - oU / dU; vec3 q0 = o2 + t0 * d2;
        if ( dU > 0.0 && t0 > 0.3 && t0 < tBest && dot( q0, q0 ) < r * r ) { tBest = t0; nBest = - U; under = 1.0; body = 0.0; wBest = smoothstep( r, r - 1.0, length( q0 ) ); }
        float t1 = ( L - oU ) / dU; vec3 q1 = o2 + t1 * d2;
        if ( dU < 0.0 && t1 > 0.3 && t1 < tBest && dot( q1, q1 ) < r * r ) { tBest = t1; nBest = U; under = 0.0; body = 0.0; wBest = smoothstep( r, r - 1.0, length( q1 ) ); }
      }
    }
    vec3 miss = fsStudio( D, rough );
    #ifdef FS_WOOD
    miss *= fsWood( D, rough );
    #endif
    if ( tBest > 1e8 ) return miss;
    vec3 col = vec3( 0.86 ) * fsStudio( reflect( D, nBest ), rough + 0.05 );
    col = mix( col, vec3( 0.2, 0.2, 0.21 ), 0.85 * under );
    col = mix( col, mix( miss, vec3( 0.02 ) + 0.09 * fsStudio( reflect( D, nBest ), 0.3 ), 0.62 ), body );
    return mix( miss, col, wBest * exp( - tBest / 160.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
  }
  #endif`;function mf(){let i=new Lr;return i.add(new $t(new Ir(60,64,32),new En({side:Gl,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 d;"+eu+" void main(){ gl_FragColor = vec4(fsStudio(d, 0.0), 1.0); }"}))),i}function gf(i,e,t,n,r,s=20){return qt(Et([[i,0],[i,r],[e,r],[e,0]],{segs:s,crease:30}),Qe(0,t,n),Bt)}function tu(i,e,t=24){let n=new Ir(e,t,Math.max(8,t>>1));return n.translate(i.x,i.y,i.z),n}function vf(i,e,t,n,r,s=10){let o=[];for(let a=0;a<=s;a++){let l=a/s;o.push(Pt(i,e+(t-e)*l,n+(r-n)*Lt(0,1,l)))}return o}function _f(i,e,t,n={}){return _n(i,1,Object.assign({up:Bt,scaleN:e/2,scaleB:t/2,sq:3.2,segs:14,capA:!0,capB:!0},n))}function yf(i,e,t,n,r,s,o={}){let l=Et([[-.25,0],[-.22,.5],[-.1,.86],[0,1],[.5,1],[.78,.95],[.9,.86],[1,.7],[1.14,.35],[1.2,0]].map(([_,m])=>[_*s,m]),{segs:48,crease:60});if(o.sq&&o.sq!==2){let _=l.attributes.position,m=o.sq;for(let g=0;g<_.count;g++){let v=_.getX(g),y=_.getZ(g),w=Math.hypot(v,y);if(w<1e-6)continue;let T=.86/Math.pow(Math.pow(Math.abs(v/w),m)+Math.pow(Math.abs(y/w),m),1/m);_.setX(g,v*T),_.setZ(g,y*T)}}let c=Ft(e),h=Qn(e),u=new _t,d=o.tilt||0,p=c.clone().applyAxisAngle(Bt,-d*Ut),f=h.clone().applyAxisAngle(Bt,-d*Ut);return u.makeBasis(Bt.clone().multiplyScalar(n/2),p,f.clone().multiplyScalar(-r/2)),u.setPosition(Pt(i,e,t)),l.applyMatrix4(u),l.computeVertexNormals(),l}function nr(i,e,t,n={}){let r=n.NT||112,s=n.NR||9,o=n.NE||7,a=n.thick||1.4,l=n.dome||0,c=n.edge||.12,h=new $i(i.map(([T,E])=>Qe(T,E,0)),!0,"centripetal").getSpacedPoints(r).slice(0,r),u=[];if(n.pillow){let T=a/2+l,E=-a/2+.3*a,z=s+5;for(let j=1;j<=z;j++){let k=j/z*Math.PI/2;u.push([Math.sin(k),E+(T-E)*Math.cos(k)])}u.push([.985,-a/2+.1*a],[.93,-a/2]);for(let j=s-1;j>=1;j--)u.push([.93*j/s,-a/2])}else{for(let T=1;T<=s;T++){let E=T/s;u.push([E*(1-c),a/2+l*(1-E*E)*(1-E*E)])}for(let T=1;T<o;T++){let E=T/o*Math.PI;u.push([1-c+c*Math.sin(E),a/2*Math.cos(E)])}for(let T=s;T>=1;T--){let E=T/s;u.push([E*(1-c),-a/2])}}let d=[],p=[],f=T=>d.push(T.x,T.y,T.z);f(t(e[0],e[1],a/2+l+(n.top?n.top(e[0],e[1],0):0)));for(let[T,E]of u)for(let z=0;z<r;z++){let j=e[0]+(h[z].x-e[0])*T,k=e[1]+(h[z].y-e[1])*T;f(t(j,k,E+(n.top&&E>0?n.top(j,k,T)*Math.min(1,E/(a/2)):0)))}f(t(e[0],e[1],-a/2));let _=T=>1+T*r,m=1+u.length*r,g=u.length;for(let T=0;T<r;T++){let E=(T+1)%r;p.push(0,_(0)+T,_(0)+E,m,_(g-1)+E,_(g-1)+T)}for(let T=0;T<g-1;T++)for(let E=0;E<r;E++){let z=(E+1)%r,j=_(T)+E,k=_(T)+z,Q=_(T+1)+E,ne=_(T+1)+z;p.push(j,Q,k,k,Q,ne)}let v=new Ot;v.setAttribute("position",new pt(d,3)),v.setIndex(p),v.computeVertexNormals();let y=t(e[0],e[1],1).sub(t(e[0],e[1],0));if(Qe().fromBufferAttribute(v.attributes.normal,0).dot(y)<0){let T=v.index.array;for(let E=0;E<T.length;E+=3){let z=T[E+1];T[E+1]=T[E+2],T[E+2]=z}v.computeVertexNormals()}return v}var zr=i=>(i.attributes.uv||i.setAttribute("uv",new pt(new Float32Array(i.attributes.position.count*2),2)),i.index||i.setIndex([...Array(i.attributes.position.count).keys()]),i),sn=i=>qt(i,Qe(0,0,0),Bt),oi=i=>Et([[0,i],[0,0]],{segs:32}),Un=(i,e,t,n=16)=>_n([i,e],t,{segs:n,capA:!0,capB:!0}),xf=(i,e)=>{if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return i[t-1][1]+(i[t][1]-i[t-1][1])*n}return i[i.length-1][1]},Pa=(i,e)=>new $i(i.map(([t,n])=>Qe(t,n,0)),!1,"centripetal").getPoints(e).map(t=>[t.x,t.y]);function ac(i,e=0,t=0){i.computeVertexNormals();let n=i.attributes.position,r=i.attributes.normal,s=0;for(let o=0;o<n.count;o+=3)s+=(n.getY(o)-e)*r.getY(o)+(n.getZ(o)-t)*r.getZ(o);if(s<0){let o=i.index.array;for(let a=0;a<o.length;a+=3){let l=o[a+1];o[a+1]=o[a+2],o[a+2]=l}i.computeVertexNormals()}return zr(i)}function nc(i){let e=i.attributes.position,t=i.attributes.normal;if(!t)return i;let n=i.attributes.color,r=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){let o=e.getY(s),a=e.getZ(s),l=Math.hypot(o,a),c=At(e.getX(s)),h=1;if(l>.001){let u=Math.max(0,-(t.getY(s)*o+t.getZ(s)*a)/l),d=1-Lt(c+.3,c+5,l);h=Math.max(.1,1-.45*d*(.4+.6*u)-.22*u*(1-Lt(c+5,c+11,l)))}n&&(h*=n.getX(s)),r[s*3]=r[s*3+1]=r[s*3+2]=h}return i.setAttribute("color",new Qt(r,3)),i}function Gh(i,e){let t=(i+e)/2;return Et([[0,e+.2],[0,i-.3],[.35,i],[1,i],[1.45,i-.3],[1.6,t+.3],[1.6,t-.3],[1.45,e+.3],[1,e],[.35,e],[0,e+.2]],{segs:56,crease:50})}function Wh(i,e,t){let n=[],r=[],a=At(i)+.1,l=(u,d)=>Pt(i+u*Math.cos(d),e+u*Math.sin(d)/a/Ut,a),c=l(0,0);n.push(c.x,c.y,c.z);for(let u=1;u<=4;u++)for(let d=0;d<36;d++){let p=l(t*u/4,d/36*Math.PI*2);n.push(p.x,p.y,p.z)}for(let u=0;u<36;u++)r.push(0,1+u,1+(u+1)%36);for(let u=0;u<3;u++)for(let d=0;d<36;d++){let p=1+u*36+d,f=1+u*36+(d+1)%36;r.push(p,p+36,f,f,p+36,f+36)}let h=new Ot;return h.setAttribute("position",new pt(n,3)),h.setIndex(r),h.computeVertexNormals(),h}var oc=i=>1.6+.05*i,Fi=i=>oc(i)+.25+.11*(i-.45);function jh(i){let e=oc(i),t=e+.25,n=[];for(let r=1;r<=8;r++){let s=1-r/8;n.push([t+(Fi(i)-t)*(1-Math.pow(s,1.5)*(1.5-.5*s)),(i-.45)*s])}return Et([[.2,i-.55],[0,i-.2],[.25,i],[e-.15,i],[e,i-.1],[e+.15,i-.28],[t,i-.45],...n],{segs:64,crease:35})}var Xh=i=>Et([[-.95,0],[-.95,i-.75],[-.75,i-.4],[.25,i-.4],[.25,0]],{segs:40,crease:50}),qh=i=>Et([[-5,i*.7],[-1.25,i*.7],[-1,i*.63],[-1,i*.52],[-1.7,i*.46]],{segs:40,crease:40}),ic=(i,e)=>Math.max(1.9,At(e)-Math.sqrt(Math.max(1,At(e)*At(e)-.49*i*i))+1.3);function li(i,e,t,n={}){let r=Ft(e),s=Pt(i,e,At(i)-.4),o=Pt(i,e,t),a=o.distanceTo(s);return[qt(Et([[0,0],[0,2.4],[.9,2.2],[1.7,1.55],[Math.max(1.8,a-.5),1.55],[a,0]],{segs:20}),s,r),tu(o,Math.max(2.5,(n.ball||2.25)*1.1),28)]}function Yh(i,e,t,n,r,s,o,a={}){for(;e-n>180;)e-=360;for(;n-e>180;)e+=360;let l=16,c=[];for(let h=0;h<=l;h++){let u=h/l;c.push(Pt(i,e+(n-e)*u,Math.max(At(i)+(a.clear||1.3),t+(r-t)*Lt(0,1,u)+(a.hump||0)*Math.sin(Math.PI*u))))}return _n(c,a.taper||1,{up:Bt,scaleN:s/2,scaleB:o/2,sq:a.sq||5,segs:22,capA:!0,capB:!0})}function rc(i,e,t,n={}){let r=n.thMax||62,s=bi(i.map(([a,l,c])=>zn(a,l,c,r)),n.n||36),o=i[0];return _n(s,n.taper||1,{up:Ft(xi(o[0],o[1],o[2],r)),scaleN:t/2,scaleB:e/2,sq:5,segs:22,capA:!0,capB:!0})}function La(i,e,t,n={}){let r=bi(i.map(([s,o,a])=>Pt(a,s,o)),n.n||40);return _n(r,n.taper||1,{up:Ft(n.face!=null?n.face:i[0][0]),scaleN:t/2,scaleB:e/2,sq:5,segs:22,capA:!0,capB:!0})}function ms(i,e,t={}){let n=0,r=0;for(let[l,c]of i)n+=l,r+=c;let s=t.c||[n/i.length,r/i.length],o=typeof e=="function"?e:()=>e,a=t.thMax||62;return nr(i,s,(l,c,h)=>zn(l,c,o(l,c)+h,a),Object.assign({thick:1.5,dome:.45,edge:.16},t))}function gs(i,e,t,n,r={}){let s=Ft(n),o=Qn(n),a=1/Math.cos(n*Ut),l=r.bow||0;return nr(i,e,(c,h,u)=>{let d=(c-e[0])*a;return Qe(h,e[0],t).addScaledVector(o,d).addScaledVector(s,u-l*d*d)},Object.assign({thick:1.7,dome:.45,edge:.3},r))}function Zh(i,e,t,n,r=.28){let s=Math.hypot(e[0]-i[0],e[1]-i[1]),o=[(e[0]-i[0])/s,(e[1]-i[1])/s],a=[-o[1],o[0]],l=r*s,c=_=>_<=l?t/2*Math.sqrt(Math.max(0,1-Math.pow((l-_)/l,2))):n/2+(t-n)/2*(1+Math.cos(Math.PI*Rt((_-l)/(s-l),0,1)))/2,h=(_,m)=>[i[0]+o[0]*_+a[0]*m,i[1]+o[1]*_+a[1]*m],u=[],d=[];for(let _=1;_<=9;_++){let m=l-l*Math.cos(_/9*Math.PI/2);u.push(h(m,c(m))),d.push(h(m,-c(m)))}for(let _=1;_<=10;_++){let m=l+(s-l)*_/10;u.push(h(m,c(m))),d.push(h(m,-c(m)))}let p=(_,m,g)=>{let v=_-i[0],y=m-i[1],w=v*o[0]+y*o[1],T=v*a[0]+y*a[1],E=Rt(Math.abs(T)/Math.max(.3,c(Rt(w,0,s))),0,1);return-g*(1-E*E)*Lt(0,l,w)*(1-Lt(l+1,s-1,w))},f=(_,m,g)=>{let v=_-i[0],y=m-i[1],w=v*o[0]+y*o[1],T=v*a[0]+y*a[1],E=Rt(Math.abs(T)/Math.max(.3,c(Rt(w,0,s))),0,1);return g*(1-E*E)*(1-.6*Lt(l,s,w))};return{pts:[h(0,0),...u,h(s+.5,0),...d.reverse()],centre:h(l,0),dish:p,crown:f}}function Mf(i,e,t,n,r,s,o){let a=.32*s,l=[[0,0],[0,.5]];for(let m=1;m<=6;m++){let g=m/6*Math.PI/2;l.push([a*(1-Math.cos(g)),.5+.5*Math.sin(g)])}for(let m=1;m<=18;m++){let g=m/18*Math.PI/2;l.push([a+(s-a)*Math.sin(g),Math.cos(g)])}let c=Et(l,{segs:72,crease:80}),h=Ft(o),u=new _t,d=Pt(i,e,t);u.makeBasis(Bt.clone().multiplyScalar(n/2),h,Qn(o).multiplyScalar(-r/2)),u.setPosition(d),c.applyMatrix4(u),c.computeVertexNormals();let p=d.clone().addScaledVector(h,s),f=c.attributes.position,_=c.attributes.normal;for(let m=0;m<f.count;m++)Math.abs(f.getX(m)-p.x)+Math.abs(f.getY(m)-p.y)+Math.abs(f.getZ(m)-p.z)<.001&&_.setXYZ(m,h.x,h.y,h.z);return c}function Kh(i,e,t,n,r){let o=[[0,0],[0,.88],[.08,.96],[.22,.995],[.4,1],[.9,1]];for(let p=1;p<=16;p++){let f=p/16*Math.PI/2;o.push([.9+(r-.9)*Math.sin(f),Math.cos(f)])}let a=Et(o,{segs:72,crease:70}),l=Ft(e),c=new _t;c.makeBasis(Bt.clone().multiplyScalar(t/2),l,Qn(e).multiplyScalar(-n/2)),c.setPosition(i),a.applyMatrix4(c),a.computeVertexNormals();let h=i.clone().addScaledVector(l,r),u=a.attributes.position,d=a.attributes.normal;for(let p=0;p<u.count;p++)Math.abs(u.getX(p)-h.x)+Math.abs(u.getY(p)-h.y)+Math.abs(u.getZ(p)-h.z)<.001&&d.setXYZ(p,l.x,l.y,l.z);return a}function sc(i,e,t,n,r={}){let s=bi(i.map(([o,a,l])=>Qe(a,o,l)),r.n||60);return _n(s,r.taper||1,{up:Ft(n),scaleN:t/2,scaleB:e/2,sq:r.sq||5,segs:22,capA:!0,capB:!0})}function bf(){let i=document.createElement("canvas");i.width=512,i.height=128;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#b6b6b6",e.fillRect(0,0,512,128),e.filter="blur(5px)";for(let s=0;s<55;s++){let o=n()*512,a=8+n()*34,l=140+Math.floor(n()*90);e.fillStyle=`rgba(${l},${l},${l},${(.12+n()*.14).toFixed(2)})`,e.fillRect(o,-10,a,148),e.fillRect(o-512,-10,a,148)}e.filter="blur(0.7px)";for(let s=0;s<520;s++){let o=n()*512,a=.6+n()*n()*2.6,l=n()<.8,c=l?70+Math.floor(n()*70):200+Math.floor(n()*40),h=n()*128,u=8+n()*n()*110;e.fillStyle=`rgba(${c},${c},${c},${(.1+n()*.24).toFixed(2)})`,e.fillRect(o,h,a,u),e.fillRect(o,h-128,a,u)}e.filter="none";let r=new as(i);return r.wrapS=r.wrapT=$r,r.repeat.set(2,1),r.anisotropy=4,r}var lt={ZT:9.4,BK:30,TIP:2.4,W0:8.6};lt.rho=i=>i<=lt.BK?12:i<=62?12+(i-lt.BK)*1.6/(62-lt.BK):13.6+(i-62)*.5/9;lt.face=i=>i<18?Math.pow((18-i)/18,2):0;lt.zfP=i=>-lt.ZT+1+lt.TIP+.45*i+.087*Math.pow(Math.max(0,i-12),2);lt.zf=lt.zfP;lt.arc=i=>{if(i>=3)return 1;let e=0,t=1;for(let n=0;n<30;n++){let r=(e+t)/2;r*r+2*Math.pow(r,12)<i?e=r:t=r}return(e+t)/2};lt.w=i=>(lt.W0+(12-lt.W0)*Rt(i/lt.BK,0,1))*lt.arc(i);lt.nose=i=>{let e=Rt(i/1.6,0,1),t=-lt.ZT+lt.face(i);return t+(lt.zf(i)-t)*Math.sqrt(e*(2-e))};function Sf(){let i=[.02,.1,.25,.45,.7,1,1.35,1.75,2.2,2.7,3.3,4],e=160,t=12;for(let a=5;a<42;a+=1.5)i.push(a);for(let a=42;a<60;a+=3)i.push(a);for(let a=60;a<68;a+=1.25)i.push(a);i.push(68,68.6,69.1,69.6,70.1,70.6,71);let n=[],r=[];for(let a of i){let l=lt.rho(a),c=a>=38?1:1-Math.pow(1-a/38,2),h=Math.max(.05,(lt.W0+(l-lt.W0)*(lt.eW?lt.eW(a,c):c))*lt.arc(a)),u=6+(l-6)*c,d=-7*(1-c),p=d+u,f=Math.min(lt.zfP(a),lt.nose(a)),_=f<p+3,m=_?Math.min(p,f):p,g=-(lt.ZT-lt.face(a)+(lt.noRamp?0:(l-lt.ZT)*Rt((a-68.6)/2,0,1))),v=(m+g)/2;for(let y=0;y<e;y++){let w=y/e*Math.PI*2,T=Math.sin(w),E=Math.cos(w),z=v-d,j=T/h*(T/h)+E/u*(E/u),k=2*z*E/(u*u),Q=z/u*(z/u)-1,ne=(-k+Math.sqrt(Math.max(0,k*k-4*j*Q)))/(2*j),ie=Math.pow(ne,-t);E<-1e-4&&(ie+=Math.pow((g-v)/E,-t));let de=Math.pow(ie,-1/t);if(E>1e-4&&_){let re=(lt.crown||0)*(T/h)*(T/h);de=Math.pow(Math.pow(de,-14)+Math.pow(re>1e-6?(-E+Math.sqrt(E*E+4*re*(f-v)))/(2*re):(f-v)/E,-14),-1/14)}n.push(a,de*T,v+de*E)}}for(let a=0;a<i.length-1;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e,u=c+e,d=h+e;r.push(c,u,h,h,u,d)}let s=n.length/3;n.push(0,0,-lt.ZT+1.02);for(let a=0;a<e;a++)r.push(s,a,(a+1)%e);let o=new Ot;return o.setAttribute("position",new pt(n,3)),o.setIndex(r),ac(o,0,-4)}function wf(){let i=lt.reedL||67.8,e=[.55,.6,.7,.85,1.05,1.3,1.6,2,2.5,3.1,3.85,5,6.5,8,10,12,14,16,18,20,22,24];for(let p=25;p<37;p+=.6)e.push(+p.toFixed(2));e.push(38,40,43,47,52,57,62,65,67.4,i);let t=44,n=[],r=[],s=[],o=p=>{if(p>=2.4)return 1;let f=0,_=1;for(let m=0;m<30;m++){let g=(f+_)/2;1*g*g+1.4*Math.pow(g,16)<p?f=g:_=g}return(f+_)/2},a=p=>{let f=Math.sin(p*127.1+311.7)*43758.5453;return 2*(f-Math.floor(f))-1},l=p=>.6*a(p)+.4*a(Math.floor(p/3)+50);for(let p of e){let f=6.5-.5*p/i,_=Math.max(.001,f*o(p-.55)),m=.12+2.9*Math.pow(Lt(.6,34,p),1.25),g=-lt.ZT+.09+(lt.sink||0)*Lt(11,19,p);for(let v=0;v<=t+2;v++){let y,w;v===0||v===t+2?(y=v===0?_:-_,w=g):(y=_*Math.cos((v-1)/t*Math.PI),w=g-m*(.3+.7*Math.sqrt(Math.max(0,1-y/_*(y/_))))),n.push(p,y,w);let T=y/f,E=27-6*T*T,z=Lt(-1,1,p-E),j=.3*Math.exp(-Math.pow((p-E-.6)/.6,2)),k=l(Math.min(t,Math.max(1,v))),Q=(1+(.05+.12*z)*k)*(1-.13*j)*(v===0||v===t+2?.8:1),ne=1-z*(a(v*31+Math.round(p*3)*7)>.86?.3:0);r.push((1.32-.38*z)*Q*ne,(1.19-.35*z)*Q*ne,(.86-.28*z)*Q*ne)}}let c=t+3;for(let p=0;p<e.length-1;p++)for(let f=0;f<c-1;f++){let _=p*c+f,m=_+1,g=_+c,v=g+1;s.push(_,g,m,m,g,v)}let h=n.length/3,u=(e.length-1)*c;n.push(i,0,-lt.ZT-1),r.push(.5,.41,.25);for(let p=0;p<c-1;p++)s.push(h,u+p,u+p+1);let d=new Ot;return d.setAttribute("position",new pt(n,3)),d.setAttribute("color",new pt(r,3)),d.setIndex(s),ac(d,0,-lt.ZT+2)}var St={U1:{th:-72,R:18.2,s0:224,s1:321.5,r:1.4},Th:{th:219,R:16.6,s0:228,s1:250.6,r:1.15},Gs:{th:35,R:16.9,s0:201.5,s1:224,r:1.6},Eb:{th:56.6,R:17,s0:274.4,s1:294,r:1.2},Cs:{th:-56,R:16.5,s0:304.2,s1:323,r:1.2},L1:{th:-68,R:16.6,s0:345,s1:419.3,r:1.6},Rg:{th:33,lift:2.7,s0:431.5,s1:481,r:1.05},Fs:{th:-6,lift:2.6,s0:449.4,s1:478,r:.95},RF:{th:2,lift:2.6,s0:449.4,s1:551,r:.85},RE:{th:16.4,lift:2.6,s0:449.4,s1:551,r:.9}};function nu(i){for(let e of Object.values(i))e.at=t=>Pt(t,e.th,e.R!=null?e.R:At(t)+e.lift),e.a=e.at(e.s0),e.b=e.at(e.s1),e.dir=e.b.clone().sub(e.a).normalize();return i}nu(St);function Ef(i){let e=i==="bass";At=e?Bn.RB:Qh;let t=new ii;t.name="clarinet",t.rotation.z=-Math.PI/2,t.position.y=e?Bn.rootY:$h;let n=bf(),r={silver:new Jn({color:15263455,metalness:1,roughness:.07,vertexColors:!0}),satin:new Jn({color:14672098,metalness:1,roughness:.22}),wood:new Jn({color:4604484,vertexColors:!0,metalness:0,roughness:.66,map:n,clearcoat:.32,clearcoatRoughness:.1,envMapIntensity:1.25}),ebonite:new Jn({color:526346,metalness:0,roughness:.2,clearcoat:.7,clearcoatRoughness:.08,envMapIntensity:1.25}),bore:new Kn({color:657415,roughness:.8,metalness:0,envMapIntensity:.25,side:xa}),dark:new Kn({color:328965,roughness:.95,metalness:0,envMapIntensity:.12,side:xa}),pad:new Kn({color:15129792,roughness:.8,metalness:0,envMapIntensity:.9}),cork:new Kn({color:12159572,roughness:.9,metalness:0,envMapIntensity:.5}),lig:new Jn({color:15132129,metalness:1,roughness:.1}),rest:new Jn({color:15263455,metalness:1,roughness:.1}),reed:new Kn({color:16777215,roughness:.82,metalness:0,envMapIntensity:1.95,vertexColors:!0}),tube:new Jn({color:15329249,metalness:1,roughness:.085,vertexColors:!0}),neck:new Jn({color:15329249,metalness:1,roughness:.085,vertexColors:!0})};r.silver.name="silver";let s=e?Bn.JOINTS:["mp","barrel","upper","lower","bell"],o=e?Bn.jointOf:F=>F<Br.mpEnd?"mp":F<Br.barrelEnd?"barrel":F<Br.upperEnd?"upper":F<Br.lowerEnd?"lower":"bell",a={},l={};for(let F of s){a[F]=new ii,a[F].name="joint:"+F,t.add(a[F]),l[F]={};for(let L of Object.keys(r))l[F][L]=[]}let c=(F,L,...P)=>{for(let $ of P)zr($),L==="silver"&&(F==="upper"||F==="lower")&&!$.userData.plain&&nc($),l[F][L].push($)},h=(F,...L)=>{for(let P of L)P.computeBoundingBox(),c(o((P.boundingBox.min.x+P.boundingBox.max.x)/2),F,P)},u=F=>(F.userData.plain=!0,F),d={TIP:lt.TIP,zfP:lt.zfP,zf:lt.zf,eW:lt.eW,crown:lt.crown,reedL:lt.reedL,noRamp:lt.noRamp,face:lt.face,sink:lt.sink};e&&(lt.TIP=.6,lt.zfP=F=>-lt.ZT+1+lt.TIP+.5*F+.012*Math.pow(Math.max(0,F-20),2),lt.zf=lt.zfP,lt.eW=F=>Math.min(1,Math.pow(F/46,.85)),lt.crown=1.2,lt.reedL=70.9,lt.noRamp=!0,lt.sink=.6,lt.face=F=>F<13?.8*Math.pow((13-F)/13,2):0),c("mp","ebonite",Sf(),sn(Et([[71,14.1],[71,10.9],[73,10.9],[73,10.6],[86,10.6],[86,10.9],[88,10.9],[88,7.5],[80,7.5]],{segs:56,crease:40}))),c("mp","cork",sn(Et([[73.2,10.6],[73.2,11.25],[85.8,11.25],[85.8,10.6]],{segs:48,crease:40}))),c("mp","dark",qt(oi(7.5),Qe(81,0,0),Bt)),c("mp","reed",wf());{let L=lt.ZT+3+.3,P=D=>(lt.rho(D)+.3+L)/2,$=D=>(lt.rho(D)+.3-L)/2,Y=163,V=1.4,b=(D,S)=>{let R=P(D)+S,O=$(D),ae=[];for(let je=0;je<=96;je++){let Ye=(-Y+2*Y*je/96)*Ut;ae.push([R*Math.sin(Ye),O+R*Math.cos(Ye)])}let X=[],[ce,pe]=ae[ae.length-1],ve=Math.atan2(-Math.sin(Y*Ut),Math.cos(Y*Ut)),Ne=-Math.PI/2,Ce=10;for(let je=1;je<=Ce;je++){let Ye=ve+(Ne-ve)*(je-.5)/Ce,et=V*Math.abs(Ne-ve)/Ce;ce+=Math.cos(Ye)*et,pe+=Math.sin(Ye)*et,X.push([ce,pe])}let ye=pe;for(let je=1;je<=5;je++)pe-=.95,X.push([ce,pe]);return{pts:[...X.map(([je,Ye])=>[-je,Ye]).reverse(),...ae,...X],nEar:X.length,yEar:ce,zF:ye}},M=(D,S)=>{let R=(D+S)/2,O=b(R,.6/2),ae=O.pts.length,X=(Ne,Ce,ye)=>{let je=Math.min(ye,ae-1-ye);return .7+.3*Lt(O.nEar-6,O.nEar+4,je)},ce=_n(O.pts.map(([Ne,Ce])=>Qe(R,Ne,Ce)),X,{up:Bt,scaleN:(S-D)/2,scaleB:.6/2,sq:6,segs:24,capA:!0,capB:!0}),pe=Ne=>{let Ce=b(R,.38);return _n(Ce.pts.slice(Ce.nEar-4,Ce.pts.length-Ce.nEar+4).map(([ye,je])=>Qe(Ne,ye,je)),.3,{segs:10,capA:!0,capB:!0})},ve=[ce,pe(D+.32),pe(S-.32)];for(let Ne of ve){let Ce=Ne.attributes.position;for(let ye=0;ye<Ce.count;ye++){let je=Ce.getX(ye),Ye=(P(je)+.6/2)/(P(R)+.6/2);Ce.setY(ye,Ce.getY(ye)*Ye),Ce.setZ(ye,$(je)+(Ce.getZ(ye)-$(R))*Ye)}}for(let Ne of[-1,1]){let Ce=Ne<0?O.pts.slice(0,O.nEar-5).reverse():O.pts.slice(ae-O.nEar+5);ve.push(_n(Ce.map(([ye,je])=>Qe(R,ye,je)),1,{up:Bt,scaleN:(S-D)/2*.72,scaleB:.9,sq:4,segs:18,capA:!0,capB:!0}))}return{gs:ve,L0:O}},N=M(37.6,44.1),I=M(55.7,62.2);c("mp","lig",...N.gs,...I.gs);let A=D=>{let S=[];for(let ye=43.6;ye<=56.21;ye+=.2)S.push(ye);let R=14,O=6,ae=[],X=[];for(let ye of S){let je=P(ye)+.06,Ye=P(ye)+.48,et=(je+Ye)/2,He=(Ye-je)/2,ut=$(ye),Ze=Math.min(5.95,Math.abs(ye-49.9))/6,vt=5.6*Math.pow(1-Math.pow(Ze,2.5),1/2.5),nt=Math.asin(vt/Ye)/Ut,at=140,yt=He/et/Ut,an=[];for(let It=0;It<=R;It++)an.push([nt+yt+(at-nt-2*yt)*It/R,Ye]);for(let It=1;It<O;It++){let zt=Math.PI/2-Math.PI*It/O;an.push([at-yt+yt*Math.cos(zt),et+He*Math.sin(zt)])}for(let It=0;It<=R;It++)an.push([at-yt-(at-nt-2*yt)*It/R,je]);for(let It=1;It<O;It++){let zt=-Math.PI/2-Math.PI*It/O;an.push([nt+yt+yt*Math.cos(zt),et+He*Math.sin(zt)])}for(let[It,zt]of an)ae.push(ye,D*zt*Math.sin(It*Ut),ut+zt*Math.cos(It*Ut))}let ce=ae.length/3/S.length;for(let ye=0;ye<S.length-1;ye++)for(let je=0;je<ce;je++){let Ye=ye*ce+je,et=ye*ce+(je+1)%ce,He=Ye+ce,ut=et+ce;X.push(Ye,He,et,et,He,ut)}let pe=new Ot;pe.setAttribute("position",new pt(ae,3)),pe.setIndex(X),pe.computeVertexNormals();let ve=Math.floor(R/2),Ne=Qe().fromBufferAttribute(pe.attributes.normal,ve),Ce=Qe().fromBufferAttribute(pe.attributes.position,ve);if(Ne.y*Ce.y+Ne.z*(Ce.z-$(S[0]))<0){let ye=pe.index.array;for(let je=0;je<ye.length;je+=3){let Ye=ye[je+1];ye[je+1]=ye[je+2],ye[je+2]=Ye}pe.computeVertexNormals()}return zr(pe)};c("mp","lig",A(1),A(-1));for(let D of[N,I]){let S=(D===N?81.7:117.9)/2,R=Math.abs(D.L0.yEar),O=D.L0.zF-2.2,ae=[[-12.4,0],[-12.4,1.05]];for(let pe=-12,ve=0;pe<R+1.6;pe+=.45,ve++)ae.push([pe,ve%2?.98:1.12]);ae.push([R+1.9,.95],[R+2.1,0]);let X=Et([[0,0],[0,1.6],[.2,1.9],[.5,2],[.7,3.3],[.9,3.55],[3.5,3.55],[3.8,3.35],[4.6,3],[5.3,2.3],[5.7,1.3],[5.85,0]],{segs:120,crease:40});{let pe=X.attributes.position;for(let ve=0;ve<pe.count;ve++){let Ne=pe.getX(ve),Ce=pe.getY(ve),ye=pe.getZ(ve);if(Math.hypot(Ne,ye)>3.3&&Ce>.85&&Ce<3.55){let Ye=1+.045*Math.cos(30*Math.atan2(ye,Ne));pe.setX(ve,Ne*Ye),pe.setZ(ve,ye*Ye)}}X.computeVertexNormals()}let ce=pe=>qt(Et([[0,0],[0,1.85],[.25,2.15],[2.15,2.15],[2.4,1.85],[2.4,0]],{segs:28,crease:40}),Qe(S,pe,O),Mi);c("mp","lig",qt(Et(ae,{segs:16,crease:60}),Qe(S,0,O),Mi),qt(X,Qe(S,-12.4,O),Mi.clone().negate()),ce(R-.7),ce(-R-1.7))}for(let D of l.mp.lig){let S=D.attributes.position;for(let R=0;R<S.count;R++){let O=S.getX(R);S.setY(R,S.getY(R)*(lt.rho(O)+.05)/P(O))}D.computeVertexNormals()}}Object.assign(lt,d);let p=(F,L)=>{let P=[F[0]];for(let $=1;$<F.length;$++){let[Y,V]=F[$-1],[b,M]=F[$],N=Math.max(1,Math.round(Math.abs(b-Y)/L));for(let I=1;I<=N;I++)P.push([Y+(b-Y)*I/N,V+(M-V)*I/N])}return P};if(!e){c("barrel","wood",sn(Et([[77.2,13.2],[77.2,13.9],...Pa([[77.4,13.9],[86,14.45],[96,15.15],[106,15.55],[118,15.62],[125,15.48],[129.6,15.2]],40),[129.8,14.6]],{segs:72,crease:40}))),c("barrel","silver",u(sn(Et([[71,11.4],[71,14],[71.3,14.25],[72.2,14.25],[72.35,14],[72.5,14.2],[73.3,14.2],[73.45,14],[73.6,14.3],[77,14.3],[77.4,14],[77.4,13.5]],{segs:72,crease:30}))),u(sn(Et([[129.6,14.8],[129.6,15.1],[129.9,15.35],[132.8,15.35],[132.95,15.1],[133.1,15.25],[133.9,15.25],[134.05,15.1],[134.2,15.35],[135.7,15.35],[136,15.05],[136,11.3]],{segs:72,crease:30})))),c("barrel","dark",sn(Et([[71.05,11.4],[89,11.4],[89,7.4]],{segs:40,crease:40})),sn(Et([[135.95,11.3],[118,11.3],[118,7.4]],{segs:40,crease:40})),qt(oi(7.4),Qe(100,0,0),Bt));let F=sn(Et(p([[118.5,7.5],[118.5,10.7],[118.9,11],[136,11],[136,14.2],[136.3,14.45],[325.7,14.45],[326,14.2],[326,11],[343.6,11],[344,10.7],[344,7.5]],1.5),{segs:120,crease:40}));F.userData.tube=!0,c("upper","wood",F),c("upper","cork",sn(Et([[121.5,11],[121.5,11.28],[132.5,11.28],[132.5,11]],{segs:48,crease:40})),sn(Et([[329.5,11],[329.5,11.28],[340.5,11.28],[340.5,11]],{segs:48,crease:40}))),c("upper","dark",qt(oi(7.5),Qe(118.4,0,0),Bt),qt(oi(7.5),Qe(344.1,0,0),Bt));let L=sn(Et(p([[333.8,14],[333.8,14.35],[566,15.65],[566,11.6],[583.6,11.6],[584,11.3],[584,7.6]],1.5),{segs:120,crease:40}));L.userData.tube=!0,c("lower","wood",L),c("lower","cork",sn(Et([[569.5,11.6],[569.5,11.88],[580.5,11.88],[580.5,11.6]],{segs:48,crease:40}))),c("lower","silver",u(sn(Et([[326,11.4],[326,14.55],[326.3,14.8],[329.2,14.8],[329.35,14.55],[329.5,14.9],[330.4,14.9],[330.55,14.65],[330.7,15.05],[333.6,15.05],[334,14.7],[334,14.3]],{segs:72,crease:30})))),c("lower","dark",sn(Et([[326.05,11.4],[344.5,11.4],[344.5,7.5]],{segs:40,crease:40})),qt(oi(7.5),Qe(352,0,0),Bt),qt(oi(7.6),Qe(584.1,0,0),Bt));let P=Br.lowerEnd;c("bell","wood",sn(Et([[P+6.3,15],[P+6.3,15.45],...Pa([[P+6.5,15.45],[P+22,16.4],[P+40,18.3],[P+58,20.7],[P+71,22.9],[P+78,24.7],[P+86,27.6],[P+90,29.7],[P+93,31.8],[P+96,34.9],[P+98.2,37],[P+100.5,37.7],[P+103.4,37.75],[P+104.2,37],[P+104.4,35.6]],90),...Pa([[P+104.4,35.6],[P+104.1,34.2],[P+102,32.2],[P+97,29],[P+91,25.8],[P+84,22.9],[P+76,20.3],[P+64,17.7],[P+46,15.2],[P+28,13.2],[P+19,12.3]],60)],{segs:96,crease:40}))),c("bell","bore",sn(Et([[P+19,12.3],[P+19,11.8],[P+.05,11.8]],{segs:72,crease:40}))),c("bell","dark",qt(oi(12.2),Qe(P+22,0,0),Bt)),c("bell","silver",u(sn(Et([[P+100.2,37.25],[P+100.2,37.9],[P+100.4,38.15],[P+100.9,38.2],[P+101.05,38.05],[P+101.2,38.22],[P+103.6,38.5],[P+104.3,38.3],[P+104.7,37.8],[P+104.85,37],[P+104.85,35.25],[P+104.62,34.85],[P+103.8,34.8]],{segs:128,crease:35})))),c("bell","silver",u(sn(Et([[P,11.8],[P,15.8],[P+.3,16.05],[P+1.1,16.05],[P+1.25,15.8],[P+1.4,15.95],[P+2.2,15.95],[P+2.35,15.8],[P+2.5,16.15],[P+6.1,16.15],[P+6.5,15.8],[P+6.5,15.4]],{segs:72,crease:30}))));{let $=Y=>(V,b,M)=>Qe(b,-V,-(At(b)+(typeof Y=="function"?Y(V,b):Y)+M));h("rest",nr([[-4,338],[4,338],[4.4,349],[-4.4,349]],[0,343.5],$(.5),{thick:1.6,dome:.1,edge:.2})),h("rest",nr([[-4.4,347.6],[4.4,347.6],[6.8,350.6],[8.6,354.8],[8,357.6],[0,359],[-8,357.6],[-8.6,354.8],[-6.8,350.6]],[0,353],$((Y,V)=>1+9.5*Math.pow(Lt(347.6,360,V),1.4)+.025*Y*Y),{thick:2.2,dome:0,edge:.3}));for(let Y of[341,345.6])h("silver",qt(Et([[0,0],[0,1.15],[.5,1.15],[.7,.9],[.7,0]],{segs:16,crease:40}),Pt(Y,180,At(Y)+1),Ft(180)))}}let f={},_=[],m=[],g=(F,L)=>{let P=new ii;P.name=F,P.position.copy(L.pivot);let $=a[L.joint||o(L.s)];$.add(P);let Y=r.silver.clone();Y.name="key:"+F,Y.clearcoat=.001,Y.roughness=.07,Y.color.set(15263455),Y.vertexColors=!0;let V={id:F,group:P,pivot:L.pivot.clone(),sign:1,angle:(L.angle||4)*Ut,mat:Y,meshes:[],x:0,v:0,to:0,paint:0,paintTo:0,colTo:new Mt(15790321),out:L.out||Ft(0),anchor:L.anchor||L.pivot.clone(),xMid:L.s,joint:$,axis:L.axis||null,rot:0,size:L.size||4,restUp:!!L.restUp,cups:[]};return f[F]=V,V},v=(F,L,...P)=>{for(let $ of P){let Y=zr($);L==="key"&&nc(Y),Y.translate(-F.pivot.x,-F.pivot.y,-F.pivot.z);let V=new $t(Y,L==="key"?F.mat:r[L]);V.name=F.id+":"+L,F.group.add(V),F.meshes.push(V)}},y=(F,L,P)=>{let $=L.clone().sub(F.pivot),Y=$.clone().applyAxisAngle(F.axis||Bt,.01).sub($);F.sign=Y.dot(P)>=0?1:-1},w=(F,L,P,$)=>g(F,Object.assign({pivot:L.at(P),axis:L.R!=null?null:L.dir,s:P},$)),T=(F,L,P,$=.6)=>F.R==null?Un(F.at(L),F.at(P),F.r+$,18):sn(Et([[L,0],[L,F.r+$-.25],[L+.3,F.r+$],[P-.3,F.r+$],[P,F.r+$-.25],[P,0]],{segs:18,crease:40})).translate(0,F.at(L).y,F.at(L).z),E=(F,L,P,$=80)=>{let Y=ic(P,L),V=xi(F,L,Y+1,$);return{th:V,s:L,r:P,sh:Y,n:Ft(V),seat:Pt(L,V,At(L)+Y),top:Pt(L,V,At(L)+Y+Fi(P))}},z=(F,L,P)=>{let $=ic(P,L);return{th:F,s:L,r:P,sh:$,n:Ft(F),seat:Pt(L,F,At(L)+$),top:Pt(L,F,At(L)+$+Fi(P))}},j=(F,L)=>{v(F,"key",qt((L.geo||jh)(L.r),L.seat.clone(),L.n)),v(F,"pad",qt(Xh(L.r),L.seat.clone(),L.n)),h("wood",qt(qh(L.r),L.seat.clone(),L.n)),h("dark",qt(oi(L.r*.5),L.seat.clone().addScaledVector(L.n,-1.55),L.n)),F.cups.push(L),m.push({p:F,c:L})},k=(F,L)=>.3+.7*Lt(0,.4,F/L),Q=(F,L,P,$=3.2,Y=1.5)=>{let V=L-F.th;for(;V>180;)V-=360;for(;V<-180;)V+=360;let b=Qn(F.th).multiplyScalar(Math.sign(V)||1),M=F.top,N=M.clone().addScaledVector(b,F.r*1.04).addScaledVector(F.n,-.5),I=Math.atan2(N.y,N.z)/Ut,A=Math.hypot(N.y,N.z),D=F.th+V-I;for(;D>180;)D-=360;for(;D<-180;)D+=360;let S=[M.clone().addScaledVector(F.n,.3),M.clone().addScaledVector(b,F.r*.5).addScaledVector(F.n,.3),M.clone().addScaledVector(b,F.r*.86).addScaledVector(F.n,.05),N];for(let R=1;R<=6;R++){let O=R/6;S.push(Pt(F.s,I+D*O,Math.max(At(F.s)+1.5,A+(P-A)*Lt(0,1,O))))}return _n(bi(S,40),(R,O)=>.1+.9*Lt(0,.3,R/O),{up:Bt,scaleN:$/2,scaleB:Y/2,sq:5,segs:22,capA:!0,capB:!0})},ne=(F,L,P,$={})=>{let Y=w(F,P,L.s,{angle:$.angle||6,out:L.n,anchor:L.top.clone(),size:L.r,restUp:!0});j(Y,L);let V=P.at(L.s),b=Math.hypot(V.y,V.z)+($.lug||0);return v(Y,"key",Q(L,P.th,b,$.w||3.2),T(P,L.s-3.2,L.s+3.2)),$.lug&&v(Y,"key",Un(V,Pt(L.s,P.th,b),1.1,12)),y(Y,L.seat,L.n),Y},ie=(F,L,P,$,Y,V,b,M={})=>{let N=M.th!=null?M.th:xi(L,P,0),I=Ft(N),A=Pt(P,N,At(P));b?(h("wood",qt(Et([[-3,Y-.4],[.9,Y-.4],[1.2,Y-.7],[1.2,V+.4],[.8,V],[-.3,V]],{segs:40,crease:40}),A.clone(),I)),h("dark",qt(oi(V+.05),A.clone().addScaledVector(I,.28),I))):h("dark",Wh(P,N,V));let D=new $t(zr(qt(Et([[0,Y-.6],[.5,Y-.75],[.9,Y*.6],[1.05,0]],{segs:32}),A.clone().addScaledVector(I,b?1.2:.75),I)),new Kn({color:16777215,roughness:.55,metalness:0,transparent:!0,opacity:0,depthWrite:!1}));if(D.visible=!1,D.name="finger:"+F,D.renderOrder=1,a[o(P)].add(D),_.push({id:F,mesh:D,mat:D.material,s:P,a:0,to:0}),!b)return g(F,{pivot:A.clone(),s:P,out:I,anchor:A.clone().addScaledVector(I,1.4),size:Y,angle:0});let S=w(F,b,P,{angle:M.angle||3.4,out:I,anchor:A.clone().addScaledVector(I,1.6),size:$,restUp:!0});v(S,"key",qt(Gh($,Y),A.clone().addScaledVector(I,-.3),I));let R=b.at(P),O=R.clone().sub(A);O.addScaledVector(I,-O.dot(I)).normalize();let ae=A.clone().addScaledVector(O,$-.5).addScaledVector(I,.5),X=_n(bi([A.clone().addScaledVector(O,Y+.15).addScaledVector(I,1.45),A.clone().addScaledVector(O,(Y+$)/2+.6).addScaledVector(I,1.55),ae.clone().addScaledVector(I,.25)],16),(ce,pe)=>.2+.8*Lt(0,pe*.85,ce),{up:I,scaleN:.85,scaleB:1.3,sq:2.6,segs:16,capA:!0,capB:!0});return v(S,"key",Yh(P,Math.atan2(ae.y,ae.z)/Ut,Math.hypot(ae.y,ae.z),b.th,Math.hypot(R.y,R.z),2.6,1.9,{clear:1.2,sq:2.6,taper:(ce,pe)=>.85+.4*Lt(.3*pe,pe,ce)}),X,T(b,P-4,P+4)),y(S,A,I),S},de=(F,L,P,$,Y)=>{let V=g(F,Object.assign({out:Y,anchor:$},L));return v(V,"key",...P),y(V,$,Y.clone().negate()),V},re=(F,L,P={})=>{h("silver",Un(F.a,F.b,F.r));for(let $ of L){let Y=F.at($),V=Math.max(2.5,(P.ball||F.r+.95)*1.1);if(h("silver",...li($,F.th,Math.hypot(Y.y,Y.z),{ball:P.ball||F.r+.95})),Math.abs($-F.s0)<.01||Math.abs($-F.s1)<.01){let b=F.dir.clone().multiplyScalar(Math.abs($-F.s0)<.01?-1:1),M=Ft(F.th),N=b.clone().cross(M).normalize(),I=new yi(.55,.5,V*1.5),A=new _t().makeBasis(N,b,M);A.setPosition(Y.clone().addScaledVector(b,V*Math.sqrt(1-.16)-.05)),I.applyMatrix4(A),h("dark",I)}}};if(e)Vh({THREE:{Matrix4:_t,Mesh:$t,MeshStandardMaterial:Kn,TorusGeometry:ds,BufferAttribute:Qt,BoxGeometry:yi},V3:Qe,RAD:Ut,AX:Bt,AY:Mi,AZ:Jh,clamp:Rt,smooth:Lt,sweep:_n,lathe:Et,place:qt,spline:bi,densify:df,merge:tc,rad:Pt,nrm:Ft,tan:Qn,wrap:zn,wrapTh:xi,cylX:gf,ball:tu,arcPts:vf,strap:_f,touchPad:yf,plateGeo:nr,withUV:zr,X:sn,disc:oi,rodSeg:Un,interp:xf,smoothProf:Pa,faceAway:ac,contactShade:nc,ringGeo:Gh,holePatch:Wh,cupWall:oc,cupH:Fi,cupGeo:jh,padGeo:Xh,seatGeo:qh,seatH:ic,post:li,armArc:Yh,lever:rc,leverP:La,plate:ms,flat:gs,tearXY:Zh,domePad:Mf,capPad:Kh,leverZ:sc,dense:p,initRods:nu,M:r,root:t,joints:a,statics:l,add:h,addTo:c,plain:u,parts:f,fingers:_,reflCups:m,mkPart:g,partAdd:v,chooseSign:y,onRod:w,sleeve:T,cupAt:E,cupTh:z,cupOn:j,pointed:k,cupArm:Q,openCup:ne,ringKey:ie,rocker:de,rodStatic:re,MP:lt,Geo:Ot,F32:pt,canvasTex:F=>{let L=new as(F);return L.colorSpace=Sn,L.anisotropy=8,L}});else{re(St.U1,[225.3,257.5,280.5,322.6]),re(St.Th,[228,250.6],{ball:2}),re(St.Gs,[201.5,224]),re(St.Eb,[274.4,294]),re(St.Cs,[304.2,323]);{let[F,L]=Gt(340.5,1175);ie("L1",F,L,6.2,4.7,2.75,St.U1)}{let[F,L]=Gt(329.2,1447.5);ie("L2",F,L,7.1,5.4,3.3,St.U1)}{let[F,L]=Gt(361.7,1639.3);ie("L3",F,L,0,4.9,4,null)}ie("T",0,239.5,7.7,5.9,3.5,St.Th,{th:180});{let[F,L]=Gt(351,987);ne("P",E(F,L,4.5),St.U1)}{let[F,L]=Gt(334,1329),P=ne("Ev",E(F,L,5.2),St.U1);v(P,"key",La([[-72,18.2,316],[-72,19.5,322.5],[-72,19.75,335.5]],4.4,1.2),T(St.U1,312,320))}{let F=Gt(0,910)[1],L=4.3,P=Pt(F,0,At(F)+L),$=zn(Gt(289,910)[0],F,L),Y=zn(Gt(392,910)[0],F,L);h("silver",Un($,Y,1.15),...li(F,xi(Gt(289,910)[0],F,L),$.length()>0?Math.hypot($.y,$.z):18,{ball:2.3}),...li(F,xi(Gt(392,910)[0],F,L),Math.hypot(Y.y,Y.z),{ball:2.3}));let[V,b]=Gt(341.5,759),M=E(V,b,5.2),N=ms(Ca([[356,925],[358,945],[372,985],[381,1020],[382,1045],[373,1070],[358,1085],[343,1090],[325,1085],[310,1070],[301,1045],[301,1020],[310,985],[322,945],[328,925]]),7.2,{thick:1.9,dome:.28,edge:.22,NE:10}),I=rc([[V,b+.5,M.sh+Fi(5.2)-.3],[V,b+8,5.4],[V,F-3,4.6],[V,F+3,4.9],[V,F+9,7]],3.4,1.5),A=zn(Gt(342,1040)[0],Gt(342,1040)[1],8.1),D=de("A",{pivot:P,axis:Mi.clone(),angle:7.5,s:F,size:5},[N,I,Un(zn(V-4.4,F,L),zn(V+4.4,F,L),1.8)],A,Ft(0));j(D,M),v(D,"key",qt(Et([[0,0],[0,1.7],[.9,1.7],[1.15,1.35],[1.15,0]],{segs:18,crease:40}),zn(V,Gt(0,822)[1],5.9),Ft(0)))}{let F=St.Gs,[L,P]=Gt(266,845),$=E(L,P,4.9),Y=At(P),V=_n(bi([Pt(P,$.th,Y+$.sh+Fi(4.9)-.3),Pt(P,$.th+16,Y+5.6),Pt(P,-4,Y+7.4),Pt(P,15,Y+6.2),Pt(P,F.th,F.R)],30),k,{up:Bt,scaleN:1.5,scaleB:.65,sq:3,segs:14,capA:!0,capB:!0}),b=Ca([[441,846],[454,846],[463,905],[483,955],[503,995],[516,1035],[521,1085],[517,1135],[505,1168],[490,1177],[470,1165],[455,1140],[448,1100],[449,1050],[451,1010],[450,965],[445,900]]),M=gs(b,Gt(478,1050),10.5,38,{thick:2,dome:.3,edge:.2,NE:10}),N=Ft(38),I=Qe(Gt(486,1080)[1],Gt(486,1080)[0],10).addScaledVector(N,1.2),A=de("Gs",{pivot:F.at(P),angle:6.5,s:P,size:5},[V,M,T(F,F.s0+1.6,F.s1-1.6)],I,N);j(A,$)}{let F=St.Eb,L=z(86,Gt(0,1460)[1],4.4),P=ms(Ca([[303,1555],[318,1545],[357,1530],[400,1517],[428,1503],[446,1488],[462,1492],[448,1512],[433,1520],[395,1540],[357,1556],[317,1563]]),3.3,{c:Gt(385,1532),thick:1.3,dome:.3}),$=zn(Gt(330,1550)[0],Gt(330,1550)[1],4.1),Y=de("Eb",{pivot:F.at(L.s),angle:6,s:L.s,size:3},[P,T(F,F.s0+1.5,F.s1-1.5),Q(L,F.th,F.R,2.8,1.3)],$,Ft(xi(Gt(330,1550)[0],Gt(330,1550)[1],3.3)));j(Y,L)}{let F=St.Cs,L=z(-122,311,4.6),P=rc([[-13.6,309.5,2.3],[-13.2,315.5,2.6],[-11.4,319.4,3],[-7.5,321.2,3.3],[0,321.7,3.5],[8,320.7,3.8],[13.5,319.2,4.2]],3.3,2),$=ms(Ca([[430,1700],[455,1692],[480,1690],[500,1696],[513,1708],[514,1726],[503,1748],[485,1762],[455,1764],[430,1750],[420,1728]]),4.3,{thick:1.9,dome:.28,edge:.22,NE:10}),[Y,V]=Gt(478,1727),b=zn(Y,V,5.2),M=de("LCs",{pivot:F.at(313),angle:5.5,s:313,size:4.5},[P,$,T(F,F.s0+1.5,F.s1-1.5),Q(L,F.th,F.R,2.8,1.3)],b,Ft(xi(Y,V,4.3)));j(M,L)}{let F=(P,$,Y,V,b,M,N,I,A=4.4,D=null,S=null)=>{let R=La([[$.th,At($.s)+$.sh+Fi($.r)-.3,$.s],...Y],A,1.4,{taper:(Ce,ye)=>.55+.45*Lt(0,.1,Ce/ye),face:D}),O=Y[Y.length-1],ae=Pt(O[2],O[0],O[1]),X=[R],ce=(Ce,ye)=>_n(bi([ae,ae.clone().lerp(Ce,.5).add(Qe(0,-.5,.5)),Ce],24),(je,Ye)=>.85+.3*Lt(.45*Ye,Ye,je),{up:Ft(-45),scaleN:.8,scaleB:ye/2,sq:4,segs:18,capA:!0,capB:!0}),pe,ve;if(V.block){let Ce=Qe(...V.block);ve=Ft(V.face),X.push(ce(Ce,4)),X.push(_n([Ce.clone().add(Qe(-1.8,0,0)),Ce.clone().add(Qe(1.8,0,0))],1,{up:ve,scaleN:1.5,scaleB:2.2,sq:4,segs:20,capA:!0,capB:!0}));let ye=Ce.clone().addScaledVector(ve,2.9);X.push(Un(Ce,ye.clone().addScaledVector(ve,.2),1.25,16),Kh(ye,V.face,V.len,V.wid,V.H)),pe=ye.clone().addScaledVector(ve,V.H)}else{let Ce=V.face,ye=Qn(Ce),je=1/Math.cos(Ce*Ut),Ye=V.c[0],et=(ut,Ze)=>Qe(Ze,Ye,V.z0).addScaledVector(ye,(ut-Ye)*je);ve=Ft(Ce);let He=[];for(let ut=0;ut<40;ut++){let Ze=ut/40*Math.PI*2,vt=Math.cos(Ze),nt=Math.sin(Ze);He.push([V.c[0]+V.wid/2*Math.sign(vt)*Math.pow(Math.abs(vt),.85),V.c[1]+V.len/2*Math.sign(nt)*Math.pow(Math.abs(nt),.85)])}X.push(gs(He,V.c,V.z0,Ce,{thick:2,dome:0,edge:.2,NT:112,NR:12,NE:8,top:(ut,Ze,vt)=>-.35*(1-vt*vt)})),X.push(ce(et(V.at[0],V.at[1]).addScaledVector(ve,-1),3.6)),pe=et(V.c[0],V.c[1]).addScaledVector(ve,1)}let Ne=de(P,{pivot:Pt(b,M,N),axis:Qn(S??D??M),angle:I,s:b,joint:"upper",size:3.6},X,pe,ve);return j(Ne,$),h("silver",li(b,M,N-.5)[0]),Ne};F("S1",z(-75,Gt(0,467)[1],5),[[-80,14.45+4.6,172],[-85.2,19.8,198],[-85.2,19.8,300],[-85.2,20.4,306]],{block:[319.4,-26.6,2.6],face:-50,len:7,wid:6.6,H:2.6},256,-85.2,19.8,1.7,4.5,-45),F("S2",z(-112,Gt(0,791)[1],4.6),[[-104,14.45+5.2,211],[-94.1,23.1,222],[-94.1,23.1,300],[-94,23.4,309]],{block:[326.4,-27,1.4],face:-50,len:7,wid:6.6,H:2.6},262,-94.1,23.1,2.2,4.5,-45),F("S3",z(-100,262,4.3),[[-100,17.7,269],[-100,17.5,316],[-96,19.4,322]],{c:[-27.6,332.9],len:9,wid:7,z0:2.2,face:-45,at:[-26.4,330.2]},300,-100,17.5,3.4,4,-45,-100),F("S4",z(-84,288.7,4.3),[[-84,17.4,295.5],[-84,17.2,318],[-84,18.3,328]],{c:[-25.8,341.8],len:9,wid:7.4,z0:2.8,face:-45,at:[-24.8,339]},316,-84,17.2,4.4,4,-45,-84)}{let P=Pt(197,180,At(197)+3.3),$=I=>(A,D,S)=>Qe(D,-A,-(At(D)+I(D)+S)),Y=z(180,155.6,5),V=nr([[-1.7,159],[.5,159],[.6,201],[2.6,212],[3.3,222],[1.6,229],[-.7,230.4],[-3,229],[-4.3,222],[-3.2,212],[-1.6,201]],[-.5,204],$(I=>3+2.2*Lt(200,228,I)),{thick:1.5,dome:.35,edge:.2}),b=Qe(197,3.8,-(At(197)+3.3)),M=Qe(197,-9.6,-(At(197)+3.3-2.2));h("silver",Un(b,M,1.1),...li(197,180-Math.atan2(3.8,At(197)+3.3)/Ut,Math.hypot(b.y,b.z),{ball:2}),...li(197,180+Math.atan2(9.6,At(197)+3.3-2.2)/Ut,Math.hypot(M.y,M.z),{ball:2.1}));let N=de("R",{pivot:P,axis:Mi.clone(),angle:5.5,s:197,size:4},[V,Un(Qe(197,2.4,P.z),Qe(197,-2.6,P.z),1.7)],Pt(222,180,At(222)+6.2),Ft(180));j(N,Y),h("silver",qt(Et([[-2,2],[1.3,2],[1.45,1.8],[1.45,1.3]],{segs:20,crease:40}),Pt(Y.s,180,At(Y.s)),Ft(180)))}re(St.L1,[345,419.3]);{let[F,L]=Zt(295.7,236.7),P=ne("C",E(F,L,6.4),St.L1);v(P,"key",La([[-68,16.6,351],[-70,17.5,343],[-72,18.3,337],[-72,18.35,330.5]],4.4,1.2))}{let[F,L]=Zt(293.7,351.7);ie("R1",F,L,7.86,6.1,4.2,St.L1)}{let[F,L]=Zt(295.7,545.7);ie("R2",F,L,7.7,6,3.96,St.L1)}{let[F,L]=Zt(295,715);ie("R3",F,L,8.5,6.6,4.5,St.L1)}{let F=St.L1,L=Hh([[186,601],[205,603],[250,612],[320,624],[333,627],[338,633],[333,640],[320,642],[243,632],[205,626],[186,624]]),[P,$]=Zt(300,630),Y=Zt(0,612)[1];de("BF",{pivot:F.at(Y),angle:5,s:Y,size:2.6},[ms(L,3.3,{c:Zt(262,622),thick:1.3,dome:.3}),T(F,Y-2.6,Y+2.6)],zn(P,$,4.1),Ft(xi(P,$,3.3)))}{let F=({tip:Y,wide:V,neck:b,w:M,wn:N},I)=>I<=V?M/2*Math.sqrt(Math.max(0,1-Math.pow((V-I)/(V-Y),2))):N/2+(M-N)/2*(1+Math.cos(Math.PI*Rt((I-V)/(b-V),0,1)))/2,L=({tip:Y,wide:V,neck:b,cT:M,cN:N,w:I,wn:A})=>{let D=O=>M+(N-M)*Rt((O-Y)/(b-Y),0,1),S=[],R=[];for(let O=1;O<=9;O++){let ae=O/9*Math.PI/2,X=V-(V-Y)*Math.cos(ae),ce=I/2*Math.sin(ae);S.push([D(X)+ce,X]),R.push([D(X)-ce,X])}for(let O=1;O<=10;O++){let ae=O/10,X=V+(b-V)*ae,ce=A/2+(I-A)/2*(1+Math.cos(Math.PI*ae))/2;S.push([D(X)+ce,X]),R.push([D(X)-ce,X])}return[[D(Y),Y],...S,[D(b),b+.5],...R.reverse()]},P=(Y,V,b,M,N,I,A,D=[],S={})=>{let R=L(V),O=[V.cT+(V.cN-V.cT)*(V.wide-V.tip)/(V.neck-V.tip),V.wide],ae=O[0],X=Ft(M),ce=Qn(M),pe=1/Math.cos(M*Ut),ve=et=>2.4*Math.pow(Lt(V.neck,V.tip,et),2),Ne=(et,He,ut)=>Qe(He,ae,b).addScaledVector(ce,(et-ae)*pe).addScaledVector(X,ut+ve(He)),Ce=et=>V.cT+(V.cN-V.cT)*Rt((et-V.tip)/(V.neck-V.tip),0,1),ye=(et,He)=>{let ut=Rt(Math.abs(et-Ce(He))/Math.max(.3,F(V,He)),0,1);return 1.1*(1-ut*ut)*(1-.6*Lt(V.wide,V.neck,He))},je=nr(R,O,Ne,{thick:2,dome:0,edge:.18,NE:8,NT:128,NR:14,top:(et,He)=>ye(et,He)}),Ye=N.map(([et,He,ut])=>{let Ze=Zt(et,He);return[Ze[0],Ze[1],ut]});return de(Y,{pivot:Qe(I,A[0],A[1]),axis:Qn(55),angle:2.6,s:I,joint:"lower",size:4},[je,sc(Ye,4.4,1.8,60,Object.assign({sq:4},S)),...D],Ne(O[0],O[1],1.6),X)},$=(Y,V,b)=>{let M=Math.atan2(V,b)/Ut,N=Math.atan2(9.9,14.3)/Ut,I=Math.hypot(V,b),A=Math.hypot(9.9,14.3),D=[];for(let S=0;S<=16;S++){let R=S/16,O=Lt(0,1,R);D.push(Pt(Y-17*(1-R)*(1-.35*R),M+(N-M)*O,I+(A-I)*O+.9*Math.sin(Math.PI*R)))}return _n(bi(D,40),1,{up:Ft(60),scaleN:.9,scaleB:2.2,sq:4,segs:20,capA:!0,capB:!0})};P("LF",{tip:324.6,wide:328.6,neck:333.6,cT:24.6,cN:23.6,w:8,wn:3},3,35,[[452,112,3.2],[454,200,1.4],[448,300,.4],[434,400,.6],[421,519,2.4]],Zt(0,400)[1],[20.6,.6],[],{taper:(Y,V)=>1-.6*Lt(.7,1,Y/V)}),P("LFs",{tip:334.4,wide:340.2,neck:357.6,cT:26.4,cN:25.9,w:6.6,wn:3},2.5,40,[[470,285,2.8],[462,360,3],[450,440,3.4],[438,510,3.8],[425,590,4],[417,700,4],[417,752,4]],Zt(0,571)[1],[20.1,3.9],[$(Zt(0,870)[1],18.4,4)]),P("LE",{tip:327,wide:333.4,neck:351.2,cT:17.6,cN:20.6,w:7,wn:3},10.3,40,[[432,238,8.2],[436,300,7.4],[430,380,7],[420,470,6.6],[408,560,6.2],[402,640,6],[402,733,6]],Zt(0,519)[1],[18.1,6.4],[$(Zt(0,847)[1],16.4,6)]);for(let[Y,V]of[[519,6.4],[571,3.9]]){let b=Zt(0,Y)[1];h("silver",...li(b,80,At(b)+4.6,{ball:2.4}),Un(Pt(b,80,At(b)+4.4),Qe(b,17.6,V),1,12))}}{let F=P=>P.map(([$,Y,V])=>{let b=Zt($,Y);return[b[0],b[1],V]}),L=(P,$,Y,V,b,M,N,I,A=[],D={})=>{let S=N.map(([ae,X,ce])=>{let pe=Zt(ae,X);return[pe[0],pe[1],ce]}),R,O;if(Array.isArray(Y))O=Zt(V[0],V[1]),R=gs(Hh(Y),O,b,M,{thick:2.2,dome:.3,edge:.2,bow:.006,NT:144,NR:12,NE:10});else{let ae=Zh(Zt(...Y.tip),Zt(...Y.neck),Y.w,Y.wn);O=ae.centre,R=gs(ae.pts,O,b,M,{thick:2.3,dome:0,edge:.13,bow:.006,NT:144,NR:14,NE:8,top:(X,ce)=>ae.crown(X,ce,.32)})}return de(P,{pivot:$.at(I),axis:$.dir.clone(),angle:D.angle||4.5,s:I,size:5},[R,sc(S,3.4,2.4,M,{sq:3.2}),...A],Qe(O[1],O[0],b).addScaledVector(Ft(M),1.2),Ft(M))};re(St.Rg,[431.5,469.7,481],{ball:1.9}),h("silver",Un(St.Fs.a,St.Fs.b,St.Fs.r),Un(St.RF.a,St.RF.b,St.RF.r),Un(St.RE.a,St.RE.b,St.RE.r));for(let P of[449.4,510.5,551])h("silver",...li(P,8.8,At(P)+2.6,{ball:2.5}));for(let P of[449.4,478])h("silver",...li(P,-6,At(P)+2.6,{ball:1.9}));L("RFs",St.Fs,{tip:[88,789],neck:[251,844],w:10.2,wn:5},null,14.6,-25,[[226,834,17.2],[244,838,17.7],[262,880,18],[270,930,18],[270,962,17.7]],462,[T(St.Fs,450.5,476.8,.35)]),L("RE",St.RE,{tip:[49,864],neck:[230,921],w:10.2,wn:5},null,14.8,-25,[[206,925,17.4],[224,932,17.4],[262,958,17.4],[296,970,17.6],[309.7,994,17.4]],500,[T(St.RE,451,550,.7)]);{let P=St.Rg,$=Zt(409,953)[1],Y=z(80,$,6.4),V=P.at($),b=L("RGs",P,{tip:[172,807],neck:[344,862],w:10,wn:5},null,21.1,-12,[[318,848,21.6],[334,852,21.8],[346,890,20.6],[347,930,18.4],[347,953,16.2]],$,[T(P,441.5,452),Q(Y,P.th,Math.hypot(V.y,V.z),3,1.4)]);j(b,Y)}L("RF",St.RF,{tip:[158,879],neck:[346,943],w:10,wn:5},null,22.4,-12,[[320,939,22.6],[334,948,21.4],[322,985,18.6],[295,1003,17.4]],500,[T(St.RF,451,550,.7)]);{let[P,$]=Zt(174,1155);ne("Fs",E(P,$,8.6),St.Fs,{angle:7.5,w:3.4})}{let[P,$]=Zt(400,1387);ne("F",E(P,$,8.6),St.RF,{angle:7.5,w:3.4,lug:1.9})}{let[P,$]=Zt(168,1670);ne("E",E(P,$,8.6),St.RE,{angle:7.5,w:3.4,lug:1.9})}}}{let F=performance.now(),L=3,P=40,$=new Map,Y=[],V=e?[112,984]:[128,572],b=(I,A,D)=>(I*64+A+P)*64+D+P,M=(I,A)=>{let D=I.attributes.position;for(let S=0;S<D.count;S+=1){let R=D.getX(S)+A.x,O=D.getY(S)+A.y,ae=D.getZ(S)+A.z;if(R<V[0]||R>V[1]||Math.hypot(O,ae)>At(R)+7)continue;let X=b(Math.floor(R/L),Math.floor(O/L),Math.floor(ae/L)),ce=$.get(X);ce||$.set(X,ce=[]),ce.push(Y.length),Y.push(R,O,ae)}},N=Qe(0,0,0);for(let I of["upper","lower"])for(let A of[...l[I].silver,...l[I].satin])M(A,N);for(let I of Object.values(f))for(let A of I.meshes)M(A.geometry,I.pivot);for(let I of["upper","lower"])for(let A of l[I].wood){let D=A.attributes.position,S=new Float32Array(D.count*3);for(let R=0;R<D.count;R++){let O=D.getX(R),ae=D.getY(R),X=D.getZ(R),ce=Math.floor(O/L),pe=Math.floor(ae/L),ve=Math.floor(X/L),Ne=36;for(let je=-2;je<=2;je++)for(let Ye=-2;Ye<=2;Ye++)for(let et=-2;et<=2;et++){let He=$.get(b(ce+je,pe+Ye,ve+et));if(He)for(let ut of He){let Ze=Y[ut]-O,vt=Y[ut+1]-ae,nt=Y[ut+2]-X,at=Ze*Ze+vt*vt+nt*nt;at<Ne&&(Ne=at)}}let Ce=Math.sqrt(Ne),ye=e?1-.38*Math.pow(1-Lt(.2,3,Ce),1.3)-.07*(1-Lt(1,6,Ce)):1-.45*Math.pow(1-Lt(.2,4.5,Ce),1.2)-.15*(1-Lt(1,8,Ce));S[R*3]=S[R*3+1]=S[R*3+2]=ye}A.setAttribute("color",new Qt(S,3))}t.userData.aoMs=Math.round(performance.now()-F)}let Ae=[];for(let[F,L]of Object.entries(l))for(let[P,$]of Object.entries(L)){if(!$.length)continue;let Y=new $t(tc($),r[P]);Y.name=F+":"+P,a[F].add(Y),Ae.push(Y)}for(let F of Object.values(f)){let L=new Map;for(let $ of F.meshes)L.has($.material)||L.set($.material,[]),L.get($.material).push($);let P=[];for(let[$,Y]of L){let V=tc(Y.map(M=>M.geometry)),b=new $t(V,$);b.name=Y[0].name;for(let M of Y)F.group.remove(M);F.group.add(b),P.push(b)}F.meshes=P,Ae.push(...P)}t.updateMatrixWorld(!0);let be=(F,L=0,P=0)=>Qe(F,L,P).applyMatrix4(t.matrix),ke=e?Bn.capsules(be):[{id:"mp",a:be(30),b:be(70),r:12.5},{id:"body",a:be(72),b:be(640),r:14.2},{id:"bell",a:be(645),b:be(668),r:25}],Ue=e?Bn.refl(a,Qe):[{obj:a.mp,a:Qe(34,0,0),u:Bt.clone(),r:12.8,L:37},{obj:a.barrel,a:Qe(71,0,0),u:Bt.clone(),r:14.8,L:65},{obj:a.upper,a:Qe(136,0,0),u:Bt.clone(),r:14.45,L:190},{obj:a.lower,a:Qe(326,0,0),u:Bt.clone(),r:14.9,L:240},{obj:a.bell,a:Qe(566,0,0),u:Bt.clone(),r:17,L:74}],ct=Ue.length;for(let{p:F,c:L}of m)Ue.push({obj:F.group,a:L.seat.clone().sub(F.pivot),u:L.n,r:L.r,L:Fi(L.r)});return{root:t,M:r,parts:f,meshes:Ae,capsules:ke,joints:a,jointOf:o,refl:Ue,nBody:ct,fingers:_}}function Tf(i){let e=l=>i.has(l),t=new Set,n=new Set,r=e("LE")||e("RE"),s=e("LF")||e("RF"),o=e("LFs")||e("RFs"),a=(e("R1")||e("R2"))&&!e("BF");return(e("T")||e("L1"))&&t.add("P"),a&&t.add("C"),(e("L2")||a)&&t.add("Ev"),(r||s||o)&&t.add("Fs"),(r||s)&&t.add("F"),r&&t.add("E"),e("A")&&n.add("Gs"),{closed:t,moved:n}}var Af=[["T","LT","Thumb ring"],["R","LT","Register",!0],["A","L1","A",!0],["Gs","L1","G\u266F",!0],["L1","L1","E"],["L2","L2","D"],["Eb","L2","E\u266D / B\u266D",!0],["L3","L3","C"],["LCs","L4","C\u266F / G\u266F",!0],["LF","L4","F / C",!0],["LFs","L4","F\u266F / C\u266F",!0],["LE","L4","E / B",!0],["S1","R1","Side 1",!0],["S2","R1","Side 2",!0],["S3","R1","Side 3",!0],["S4","R1","Side 4",!0],["R1","R1","B\u266D"],["R2","R2","A"],["BF","R2","B / F\u266F",!0],["R3","R3","G"],["RFs","R4","F\u266F / C\u266F",!0],["RE","R4","E / B",!0],["RGs","R4","G\u266F / D\u266F",!0],["RF","R4","F / C",!0]],Rf={T:["Thumb ring","LT"],R:["Register key","LT"],A:["A key","L1"],Gs:["G\u266F key","L1"],L1:["First finger ring (E)","L1"],L2:["Second finger ring (D)","L2"],Eb:["E\u266D / B\u266D key","L2"],LCs:["C\u266F / G\u266F key","L4"],LF:["F / C lever","L4"],LFs:["F\u266F / C\u266F lever","L4"],LE:["E / B lever","L4"],S1:["Side key 1","R1"],S2:["Side key 2","R1"],S3:["Side key 3","R1"],S4:["Side key 4","R1"],R1:["First finger ring (B\u266D)","R1"],R2:["Second finger ring (A)","R2"],BF:["B / F\u266F key","R2"],R3:["Third finger ring (G)","R3"],RFs:["F\u266F / C\u266F key","R4"],RE:["E / B key","R4"],RGs:["G\u266F / D\u266F key","R4"],RF:["F / C key","R4"],P:["G cup (closed by the thumb ring or the first finger)",""],Ev:["E cup (closed by the second finger, or by the right hand through the bridge)",""],C:["B\u266D cup (closed by the right hand's first or second finger)",""],Fs:["F\u266F / C\u266F cup",""],F:["F / C cup",""],E:["E / B cup",""]};function Cf(i,e,t,n){return i==="mp"?e==="reed"?"Reed":e==="silver"?"Ligature":e==="cork"?"Tenon cork":"Mouthpiece":i==="barrel"?e==="silver"?"Barrel ring":"Barrel":i==="bell"?e==="silver"?"Bell ring":"Bell":e==="cork"?"Tenon cork":e==="silver"?i==="lower"&&t<335?"Lower joint ring":i==="lower"&&n<-8&&t<362?"Thumb rest":"Rod and posts":i==="upper"?"Upper joint":"Lower joint"}var Pf=`
.vc3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.vc3d-canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;outline:none;cursor:grab;touch-action:none}
.vc3d-canvas.vc3d-drag{cursor:grabbing}
.vc3d-canvas:focus-visible{outline:2px solid #3b6ea8;outline-offset:-2px;border-radius:12px}
.vc3d-over{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.vc3d-over svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.vc3d-over line{stroke:#1f2937;stroke-width:1;stroke-opacity:.7;transition:opacity .16s}
.vc3d-over circle{fill:#1f2937;transition:opacity .16s}
.vc3d-tag{position:absolute;left:0;top:0;font:600 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;background:#fff;border:1px solid rgba(31,41,55,.28);border-radius:7px;padding:3px 7px 4px;white-space:nowrap;box-shadow:0 1px 3px rgba(31,41,55,.16);will-change:transform,opacity;transition:opacity .16s}
.vc3d-chip{position:absolute;left:0;top:0;min-width:22px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;font:700 12px/18px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;color:#1f2937;background:rgba(255,255,255,.94);border:1.5px solid #4b5563;box-shadow:0 1px 3px rgba(31,41,55,.22);white-space:nowrap;will-change:transform,opacity;transition:opacity .14s}
.vc3d-chip.on{background:#1f2937;color:#fff;border-color:#1f2937}
.vc3d-chip.behind{border-style:dashed;box-shadow:none}
.vc3d-pick{z-index:2;font-weight:600;padding:0 9px;transition:none}
.vc3d-chip.on.behind{background:#4b5563;border-color:#1f2937}
`,Lf={front:{az:0,el:5},left:{az:90,el:5},back:{az:180,el:5},right:{az:-90,el:5},keys:{az:0,el:5,x:[128,472],zoom:!0},mouth:{az:-128,el:8,x:[-4,142],zoom:!0},lh:{az:-16,el:6,x:[132,334],zoom:!0},rh:{az:14,el:4,x:[322,486],zoom:!0},bell:{az:-22,el:-18,x:[436,676],zoom:!0}},If={rootY:$h,floorS:Br.end,VIEWS:Lf,linkage:Tf,CHIP_LIST:Af,PICK_LIST:Rf,staticName:Cf,APART:{mp:-84,barrel:-56,upper:-28,lower:0,bell:28},reach:[84,28],mix:[150,420],shadow:{half:95,cz:0},label:"3D clarinet"};function Df(i,e={}){let t=Object.assign({labels:"off",view:"front",shot:!1},e),n=t.model==="bass"?Bn:If,r=n.VIEWS,s=n.linkage,o=n.CHIP_LIST,a=n.PICK_LIST,l=n.staticName,c=n.rootY;if(!document.getElementById("vc3d-style")){let U=document.createElement("style");U.id="vc3d-style",U.textContent=Pf,document.head.appendChild(U)}i.classList.add("vc3d-root"),getComputedStyle(i).position==="static"&&(i.style.position="relative");let h=new oa({antialias:!0,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!!t.shot,powerPreference:"high-performance"});h.setClearColor(0,0),h.outputColorSpace=Sn,h.toneMapping=uf?mh:gh,h.toneMappingExposure=.9;let u=h.domElement;u.className="vc3d-canvas",u.setAttribute("aria-label",n.label+": drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back"),i.appendChild(u);let d=document.createElement("div");d.className="vc3d-over",i.appendChild(d);let p=document.createElementNS("http://www.w3.org/2000/svg","svg");d.appendChild(p);let f=new Lr,_=new Pr(h),m=_.fromScene(mf(),.01,.1,200);f.environment=m.texture,_.dispose();let g=Ef(t.model);f.add(g.root);let v=Object.values(g.parts);for(let U of v)U.out=U.out.clone().applyQuaternion(g.root.quaternion);let y=g.parts,w=[g.M.silver,g.M.satin,g.M.lig,g.M.rest,g.M.tube,g.M.neck,g.M.wood,g.M.ebonite,...v.map(U=>U.mat)],T=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;`,E=xt.envmap_physical_pars_fragment||"",z=E.includes(T),j="plain",k=g.refl.length,Q={fsA:{value:g.refl.map(()=>new Xt)},fsB:{value:g.refl.map(()=>new Xt)}},ne=Qe(),ie=Qe();function de(){let U=M.matrixWorldInverse;g.refl.forEach((K,me)=>{ne.copy(K.a).applyMatrix4(K.obj.matrixWorld).applyMatrix4(U),ie.copy(K.u).transformDirection(K.obj.matrixWorld).transformDirection(U),Q.fsA.value[me].set(ne.x,ne.y,ne.z,K.r),Q.fsB.value[me].set(ie.x,ie.y,ie.z,K.L)})}function re(U){if(U=z&&(U==="high"||U==="low")?U:"plain",U!==j){j=U;for(let K of w){delete K.defines.FS_TRACE,delete K.defines.FS_N,delete K.defines.FS_NB;let me=K===g.M.wood||K===g.M.ebonite,ee=K===g.M.neck,Me=K===g.M.tube||ee;me?K.defines.FS_WOOD=1:K.defines.FS_METAL=1,Me&&(K.defines.FS_TUBE=1),ee&&(K.defines.FS_NECK=1),n===Bn&&!me&&!Me&&(K.defines.FS_BASS=1),n===Bn&&(K.defines[me?"FS_ROOMW":"FS_ROOM"]=1);let J=/^key:/.test(K.name);J&&(K.defines.FS_KEYS=1),U==="plain"?(K.onBeforeCompile=()=>{},K.customProgramCacheKey=()=>"vc-plain"):(U==="high"&&(K.defines.FS_TRACE=1,K.defines.FS_N=k,K.defines.FS_NB=g.nBody),K.customProgramCacheKey=()=>"vc-"+U+(J?"-k":"")+(me?"-w":"")+(Me?"-t":"")+(ee?"-n":"")+(n===Bn?"-b":""),K.onBeforeCompile=ge=>{Object.assign(ge.uniforms,Q),ge.fragmentShader=ge.fragmentShader.replace("#include <envmap_physical_pars_fragment>",eu+ff+`
#if defined( FS_WOOD ) && defined( USE_COLOR )
#define FS_OCC ( vColor.r * vColor.r )
#else
#define FS_OCC 1.0
#endif
`+E.replace(T,`vec3 fsV = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz );
			#ifdef FS_TRACE
			return fsRadiance( - vViewPosition + normal * 0.05, fsV, roughness ) * envMapIntensity * FS_OCC;
			#else
			#ifdef FS_WOOD
			return fsStudio( fsV, roughness ) * fsWood( fsV, roughness ) * envMapIntensity * FS_OCC;
			#else
			return fsStudio( fsV, roughness ) * envMapIntensity;
			#endif
			#endif`))}),K.needsUpdate=!0}}}let Ae=!1;h.debug.onShaderError=(U,K,me,ee)=>{Ae||(Ae=!0,console.warn("Virtual Clarinet: the studio shader did not compile here; using plain reflections. "+(U.getProgramInfoLog(K)||"")+" "+(U.getShaderInfoLog(ee)||"").slice(0,600)))},re(t.reflections==="plain"?"plain":t.reflections==="low"?"low":"high");let be=[],ke=new Rn;g.root.updateMatrixWorld(!0);for(let U of g.meshes){let K=U.parent;for(;K&&!/^joint:/.test(K.name);)K=K.parent;let me=U.geometry.attributes.position,ee=Math.max(1,Math.floor(me.count/1500));for(let J=0;J<me.count;J+=ee){let ge=Qe().fromBufferAttribute(me,J).applyMatrix4(U.matrixWorld);ge.j=K,ge.s=c-ge.y,be.push(ge),ke.expandByPoint(ge)}U.geometry.computeBoundingBox();let Me=U.geometry.boundingBox;for(let J of[Me.min.x,Me.max.x])for(let ge of[Me.min.y,Me.max.y])for(let xe of[Me.min.z,Me.max.z]){let tt=Qe(J,ge,xe).applyMatrix4(U.matrixWorld);tt.j=K,tt.s=c-tt.y,be.push(tt)}}let Ue=ke.getCenter(Qe()),ct=n.APART,F={},L={};for(let[U,K]of Object.entries(ct))F[U]=typeof K=="number"?Qe(K,0,0):Qe(...K),L[U]=Qe(F[U].y,-F[U].x,F[U].z);let P=0,$=0,Y=U=>{let K=g.joints[g.jointOf(U.x)];return K.updateMatrix(),U.applyMatrix4(K.matrix).applyMatrix4(g.root.matrix)};ke.max.y+=n.reach[0],ke.min.y-=n.reach[1];let V=c-n.floorS-2.5,b=(()=>{let me=n.shadow.half,ee=n.shadow.half,Me=0,J=n.shadow.cz,ge=new On(256,256,{depthBuffer:!1}),xe=new On(256,256,{depthBuffer:!1}),tt=new ss(-me,me,ee,-ee,1,1200);tt.position.set(Me,V+900,J),tt.up.set(0,0,-1),tt.lookAt(Me,0,J);let qe=new En({uniforms:{y0:{value:V}},depthTest:!1,depthWrite:!1,blending:dh,blendEquation:ph,blendSrc:Ma,blendDst:Ma,vertexShader:"varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 150.0, h); gl_FragColor = vec4(k, k, k, 1.0); }"}),Ve=new $t(new Ui(2,2),new En({uniforms:{tex:{value:null},dir:{value:new ze}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D tex; uniform vec2 dir;
        void main(){ float s = 0.0, w = 0.0; for (int i = -8; i <= 8; i++){ float f = float(i); float g = exp(-f*f/18.0); s += texture2D(tex, u + dir * f).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.0); }`})),rt=new Lr;rt.add(Ve);let gt=new Ji,ot=new $t(new Ui(me*2,ee*2),new En({uniforms:{tex:{value:ge.texture},k:{value:.3}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.1, u) * smoothstep(0.0, 0.1, 1.0 - u); gl_FragColor = vec4(0.05, 0.05, 0.06, a * k * e.x * e.y); }"}));return ot.rotation.x=-Math.PI/2,ot.position.set(Me,V,J),ot.renderOrder=-1,ot.name="shadow",f.add(ot),{plane:ot,bake:()=>{let Dt=h.toneMapping;h.toneMapping=fh,ot.visible=!1,f.overrideMaterial=qe,h.setRenderTarget(ge),h.setClearColor(0,1),h.clear(),h.render(f,tt),f.overrideMaterial=null,ot.visible=!0;let kt=Ve.material.uniforms;for(let xn of[4,2,1])kt.tex.value=ge.texture,kt.dir.value.set(xn/256,0),h.setRenderTarget(xe),h.render(rt,gt),kt.tex.value=xe.texture,kt.dir.value.set(0,xn/256),h.setRenderTarget(ge),h.render(rt,gt);h.setRenderTarget(null),h.setClearColor(0,0),h.toneMapping=Dt},dispose(){ge.dispose(),xe.dispose(),qe.dispose(),Ve.geometry.dispose(),Ve.material.dispose(),ot.geometry.dispose(),ot.material.dispose()}}})();b.bake();let M=new wn(20,2,20,8e3),N=new Ra(M,u);N.enableDamping=!0,N.dampingFactor=.09,N.minPolarAngle=.03,N.maxPolarAngle=Math.PI-.03,N.zoomSpeed=.9,N.screenSpacePanning=!0,N.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},N.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},N.target.copy(Ue),N.zoomToCursor=!0;let I=2,A=2,D=1,S=!1,R=0,O=null,ae="off",X=!1,ce=0,pe=0,ve=0,Ne=[],Ce=()=>t.insets||{l:10,r:10,t:26,b:66},ye=Qe(),je=Qe(),Ye=Qe(),et=Qe();function He(U,K,me){let ee=U*Math.PI/180,Me=K*Math.PI/180;Ye.set(-Math.sin(ee)*Math.cos(Me),-Math.sin(Me),-Math.cos(ee)*Math.cos(Me)),ye.crossVectors(Ye,Mi).normalize(),je.crossVectors(ye,Ye).normalize();let J=Ce(),ge=Math.max(40,I-J.l-J.r),xe=Math.max(40,A-J.t-J.b),tt=Math.tan(M.fov*Math.PI/360)*(xe/A),qe=Math.tan(M.fov*Math.PI/360)*(ge/A),Ve=(me?be.filter(mt=>mt.s>=me[0]&&mt.s<=me[1]):be).map(mt=>{let Dt=mt.clone();return Dt.addScaledVector(L[mt.j.name.slice(6)],$),Dt}),rt=new Rn;for(let mt of Ve)rt.expandByPoint(mt);let gt=rt.getCenter(Qe()),ot=1e3;for(let mt=0;mt<6;mt++){let Dt=0,kt=1/0,xn=-1/0,ei=1/0,wi=-1/0;for(let Ia of Ve){et.subVectors(Ia,gt);let Da=et.dot(ye),Ua=et.dot(je),Na=et.dot(Ye);Dt=Math.max(Dt,Math.abs(Da)/qe-Na,Math.abs(Ua)/tt-Na);let vs=1/(ot+Na);kt=Math.min(kt,Da*vs),xn=Math.max(xn,Da*vs),ei=Math.min(ei,Ua*vs),wi=Math.max(wi,Ua*vs)}gt.addScaledVector(ye,(kt+xn)/2*ot).addScaledVector(je,(ei+wi)/2*ot),ot=Dt}return{dist:ot*1.04,target:gt}}function ut(){let U=Ce();M.setViewOffset(I,A,-(U.l-U.r)/2,-(U.t-U.b)/2,I,A)}let Ze={az:0,el:0,dist:1e3,target:Ue.clone()};function vt(){let U=Ze.az*Math.PI/180,K=Ze.el*Math.PI/180;M.position.set(Ze.target.x+Ze.dist*Math.sin(U)*Math.cos(K),Ze.target.y+Ze.dist*Math.sin(K),Ze.target.z+Ze.dist*Math.cos(U)*Math.cos(K)),N.target.copy(Ze.target),M.lookAt(Ze.target)}function nt(){let U=M.position.clone().sub(N.target);Ze.dist=U.length(),Ze.el=Math.asin(Rt(U.y/Ze.dist,-1,1))*180/Math.PI,Ze.az=Math.atan2(U.x,U.z)*180/Math.PI,Ze.target.copy(N.target)}let at=null,yt=new Rn;function an(){return yt.copy(ke),yt.max.y+=n.reach[0]*P,yt.min.y-=n.reach[1]*P,yt}let It=0,zt=0;function pn(){O=null;for(let U of Ne)try{U()}catch(K){console.error(K)}}function Wt(){N.enableDamping=!1,N.update(),N.enableDamping=!0}function he(U,K,me,ee,Me=650){Wt(),nt();let J=(U-Ze.az+540)%360-180;if(!Me){Ze.az=U,Ze.el=K,Ze.dist=me,Ze.target.copy(ee),vt(),N.update(),at=null,q();return}at={t0:performance.now(),ms:Me,az0:Ze.az,daz:J,el0:Ze.el,el1:K,d0:Ze.dist,d1:me,tg0:Ze.target.clone(),tg1:ee.clone()},q()}function Si(){let U=He(r.front.az,r.front.el);N.minDistance=U.dist*.06,N.maxDistance=U.dist*2.2}let kr=new Mt(15263455),wt=(U,K)=>{U.rot=K,U.axis?U.group.quaternion.setFromAxisAngle(U.axis,K):U.group.rotation.x=K},Kt=0;function un(U){let K=Math.min(.05,Kt?(U-Kt)/1e3:.016);Kt=U;let me=!1;for(let ee of v){if(Math.abs(ee.to-ee.x)>1e-4||Math.abs(ee.v)>.001){let tt=K;for(;tt>0;){let qe=Math.min(tt,.004);ee.v+=(3364*(ee.to-ee.x)-2*.78*58*ee.v)*qe,ee.x+=ee.v*qe,tt-=qe}Math.abs(ee.to-ee.x)<5e-4&&Math.abs(ee.v)<.02&&(ee.x=ee.to,ee.v=0),wt(ee,ee.sign*ee.angle*Rt(ee.x,-.06,1.06)),me=!0}Math.abs(ee.paintTo-ee.paint)>.001&&(ee.paint+=(ee.paintTo-ee.paint)*Math.min(1,K*20),Math.abs(ee.paintTo-ee.paint)<.004&&(ee.paint=ee.paintTo),me=!0);let Me=ee.paint,J=ee.mat;J.color.copy(kr).lerp(ee.colTo,Me),J.metalness=1-.62*Me,J.roughness=.07+.2*Me,J.clearcoat=Math.max(.001,Me),J.clearcoatRoughness=.06,J.emissive.copy(ee.colTo).multiplyScalar(.3*Me),ee===Se&&J.emissive.addScalar(.1)}for(let ee of g.fingers)Math.abs(ee.to-ee.a)>.001&&(ee.a+=(ee.to-ee.a)*Math.min(1,K*18),Math.abs(ee.to-ee.a)<.01&&(ee.a=ee.to),me=!0),ee.mat.opacity=.93*ee.a,ee.mesh.visible=ee.a>.01;if(P!==$){let ee=$-P,Me=K*2.2;P=Math.abs(ee)<=Me?$:P+Math.sign(ee)*Me;let J=P*P*(3-2*P);for(let[ge,xe]of Object.entries(g.joints))xe.position.copy(F[ge]).multiplyScalar(J),xe.updateMatrix();b.plane.position.y=V+L.bell.y*J,P===$&&b.bake(),me=!0}if(at){let ee=Rt((U-at.t0)/at.ms,0,1),Me=ee<.5?4*ee*ee*ee:1-Math.pow(-2*ee+2,3)/2;Ze.az=at.az0+at.daz*Me,Ze.el=at.el0+(at.el1-at.el0)*Me,Ze.dist=at.d0+(at.d1-at.d0)*Me,Ze.target.lerpVectors(at.tg0,at.tg1,Me),vt(),ee>=1&&(at=null,Wt(),vt()),me=!0}return me}for(let U of v)U.to=U.x=U.restUp?1:0,wt(U,U.sign*U.angle*U.x);let tn=[],Tn=[];function kn(){for(let U of tn)U.el.remove(),U.line.remove(),U.dot.remove();tn.length=0;for(let U of Tn)U.el.remove();Tn.length=0}let fn=o,jt=new Set,ir=a,yn=new _a,Vn=new ze,Nt=null;function An(U,K){let me=u.getBoundingClientRect();if(!me.width)return;Vn.set((U-me.left)/me.width*2-1,-(K-me.top)/me.height*2+1),yn.setFromCamera(Vn,M);let ee=yn.intersectObjects(g.meshes,!1)[0];if(Nt&&(Nt.el.remove(),Nt=null),!ee){q();return}let[Me,J]=ee.object.name.split(":"),ge;if(ir[Me]){let[Ve,rt]=ir[Me];ge=rt?`${Ve} \xB7 ${rt}`:Ve}else{let Ve=g.root.worldToLocal(ee.point.clone());ge=l(Me,J,Ve.x,Ve.z)}let xe=document.createElement("div");xe.className="vc3d-chip on vc3d-pick",xe.textContent=ge,d.appendChild(xe);let tt=ee.point.clone(),qe=ee.object.parent;for(;qe&&!/^joint:/.test(qe.name);)qe=qe.parent;qe&&(qe.updateMatrixWorld(),qe.worldToLocal(tt)),Nt={el:xe,local:tt,joint:qe,until:performance.now()+2600,w:xe.offsetWidth,h:xe.offsetHeight},q()}function Pn(U){if(!Nt)return!1;if(U>Nt.until)return Nt.el.remove(),Nt=null,!1;let K=ue(Nt.joint?ft.copy(Nt.local).applyMatrix4(Nt.joint.matrixWorld):ft.copy(Nt.local));return Nt.el.style.transform=`translate(${(K.x-Nt.w/2).toFixed(1)}px,${(K.y-Nt.h-16).toFixed(1)}px)`,Nt.el.style.opacity=Math.min(1,(Nt.until-U)/400).toFixed(2),!0}function Hn(){if(kn(),ae==="parts"){for(let[U,K,me]of PARTS){let ee=document.createElement("div");ee.className="vc3d-tag",ee.textContent=U,d.appendChild(ee);let Me=document.createElementNS("http://www.w3.org/2000/svg","line"),J=document.createElementNS("http://www.w3.org/2000/svg","circle");J.setAttribute("r",2.4),p.appendChild(Me),p.appendChild(J),tn.push({el:ee,line:Me,dot:J,pos:Qe(...K),out:me?Qe(...me).normalize():null,w:0,h:0,side:0,x:0,y:0,a:1})}for(let U of tn)U.w=U.el.offsetWidth,U.h=U.el.offsetHeight}else if(ae==="fingers"||ae==="names"){for(let[U,K,me,ee]of fn){let Me=ae==="fingers"?K:me;if(!Me)continue;let J=U==="trD"||U==="trDs"?U+":t":U,ge=y[J]||y[U];if(!ge||!ge.anchor)continue;let xe=document.createElement("div");xe.className="vc3d-chip",xe.textContent=Me,d.appendChild(xe),Tn.push({el:xe,p:ge,pid:J,only:ae==="fingers"&&!!ee,prio:K?0:1,w:0,h:0})}for(let U of Tn)U.w=U.el.offsetWidth,U.h=U.el.offsetHeight}}let on=Qe(),Bi=Qe(),ft=Qe(),C=Qe();function ue(U){on.copy(U);let K=on.clone().sub(M.position).dot(M.getWorldDirection(Bi))<0;return on.project(M),{x:(on.x*.5+.5)*I,y:(-on.y*.5+.5)*A,behind:K}}let _e=Qe();function Pe(U,K){_e.subVectors(U,M.position);let me=_e.length();if(me<10)return!1;_e.multiplyScalar((me-3)/me).add(M.position);for(let ee of g.capsules){if(ee.id===K)continue;let Me=ee.r*.92;if(pf(M.position,_e,ee.a,ee.b)<Me*Me)return!0}return!1}function x(U,K){return U.group.updateMatrixWorld(),K.copy(U.anchor).sub(U.pivot).applyAxisAngle(U.axis||Bt,U.rot).add(U.pivot),U.joint.updateMatrix(),K.applyMatrix4(U.joint.matrix).applyMatrix4(g.root.matrix)}let H=!1;function Z(){if(Tn.length){let J=[];for(let xe of Tn){let tt=xe.p,qe=jt.has(xe.pid)||jt.has(tt.id),Ve=1;xe.only&&!qe&&(Ve=0),ae==="fingers"&&xe.pid==="Th"&&jt.has("Tb")&&(Ve=0),x(tt,ft);let rt=ue(ft),gt=ue(ft.clone().addScaledVector(tt.out,6));on.copy(M.position).sub(ft).normalize();let ot=Rt(on.dot(tt.out),0,1);Ve*=Lt(-.15,.2,on.dot(tt.out)),Ve>0&&Pe(ft,null)&&(Ve=0);let mt=!1;Ve<.5&&ae==="fingers"&&xe.prio===0&&!xe.only&&(Ve=.62,mt=!0),ae==="fingers"&&xe.pid==="Th"&&jt.has("Tb")&&(Ve=0,mt=!1),rt.behind&&(Ve=0),C.setFromMatrixColumn(M.matrixWorld,0);let Dt=ue(ft.clone().addScaledVector(C,tt.size||4)),kt=Math.hypot(Dt.x-rt.x,Dt.y-rt.y),xn,ei;if(ot>.5&&kt>1.15*xe.w)xn=rt.x-xe.w/2,ei=rt.y-xe.h/2;else{let wi=ue(on.set(g.root.position.x,ft.y,g.root.position.z)),Ia=rt.x>=wi.x-3?1:-1;xn=rt.x+Ia*(kt*(.35+.65*ot)+7+xe.w/2)-xe.w/2,ei=rt.y-xe.h/2}Object.assign(xe,{lx:xn,ly:ei,la:Ve,down:qe,behindNow:mt})}let ge=Tn.slice().sort((xe,tt)=>xe.behindNow-tt.behindNow||xe.prio-tt.prio);for(let xe of ge){let tt=xe.la,qe=xe.lx,Ve=xe.ly;if(tt>.05){for(let rt of J)if(qe<rt.x+rt.w+2&&qe+xe.w+2>rt.x&&Ve<rt.y+rt.h+1&&Ve+xe.h+1>rt.y){tt=0;break}}tt>.05&&J.push({x:qe,y:Ve,w:xe.w,h:xe.h}),xe.el.style.transform=`translate(${qe.toFixed(1)}px,${Ve.toFixed(1)}px)`,xe.el.style.opacity=tt.toFixed(2),xe.el.classList.toggle("on",xe.down&&ae==="fingers"),xe.el.classList.toggle("behind",xe.behindNow)}return}if(ae!=="parts"||!tn.length)return;let U=0;for(let J of tn){let ge=ue(Y(ft.copy(J.pos)));J.ax=ge.x,J.ay=ge.y;let xe=ge.behind?0:1;J.out&&(on.copy(M.position).sub(J.pos).normalize(),xe*=Lt(-.25,.12,on.dot(J.out))),(ge.x<-20||ge.x>I+20||ge.y<-20||ge.y>A+20)&&(xe=0),xe>0&&Pe(Y(ft.copy(J.pos)),"plate")&&(xe=0),J.a=xe}U=ue(Ue).y;let me=tn.filter(J=>J.a>.01),ee=1/0,Me=-1/0;for(let J of me)ee=Math.min(ee,J.ax),Me=Math.max(Me,J.ax);if(me.length){let J=Me-ee;J<.4*I?H=!0:J>.5*I&&(H=!1)}if(H){let J=(ee+Me)/2;for(let ge of me){let xe=ge.ax-J;ge.col?xe*ge.col<-24&&(ge.col=-ge.col):ge.col=xe<0?-1:1}for(let ge of[-1,1]){let xe=me.filter(Ve=>Ve.col===ge).sort((Ve,rt)=>Ve.ay-rt.ay);if(!xe.length)continue;let tt=ge<0?Math.max(6,ee-70):Math.min(I-6,Me+70);for(let Ve of xe)Ve.x=ge<0?Math.max(6,tt-Ve.w):Math.min(I-Ve.w-6,tt),Ve.y=Ve.ay-Ve.h/2;let qe=8;for(let Ve of xe)Ve.y=Math.max(Ve.y,qe),qe=Ve.y+Ve.h+5;qe=A-40;for(let Ve=xe.length-1;Ve>=0;Ve--){let rt=xe[Ve];rt.y=Math.min(rt.y,qe-rt.h),qe=rt.y-5}for(let Ve of xe)Ve.lx=ge<0?Ve.x+Ve.w:Ve.x,Ve.ly=Ve.y+Ve.h/2}}else{for(let J of tn){let ge=J.ay-U;J.side?ge*J.side<-16&&(J.side=-J.side):J.side=ge<0?-1:1}for(let J of[-1,1]){let ge=me.filter(Ve=>Ve.side===J).sort((Ve,rt)=>Ve.ax-rt.ax);if(!ge.length)continue;let xe=ge.reduce((Ve,rt)=>Ve+rt.w+8,0),tt=xe>I-20||ge.length>6?2:1,qe=J<0?8:A-40;for(let Ve=0;Ve<tt;Ve++){let rt=ge.filter((gt,ot)=>ot%tt===Ve);for(let gt of rt)gt.x=Rt(gt.ax-gt.w/2,6,I-gt.w-6),gt.y=J<0?qe+Ve*(gt.h+6):qe-gt.h-Ve*(gt.h+6);for(let gt=0;gt<8;gt++){for(let ot=1;ot<rt.length;ot++){let mt=rt[ot-1],Dt=rt[ot],kt=mt.x+mt.w+8-Dt.x;kt>0&&(mt.x-=kt/2,Dt.x+=kt/2)}for(let ot of rt)ot.x=Rt(ot.x,6,I-ot.w-6)}}}for(let J of me)J.lx=Rt(J.ax,J.x+8,J.x+J.w-8),J.ly=J.side<0?J.y+J.h:J.y}for(let J of tn)J.el.style.transform=`translate(${(J.x||0).toFixed(1)}px,${(J.y||0).toFixed(1)}px)`,J.el.style.opacity=J.a.toFixed(2),J.line.setAttribute("x1",(J.lx||0).toFixed(1)),J.line.setAttribute("y1",(J.ly||0).toFixed(1)),J.line.setAttribute("x2",J.ax.toFixed(1)),J.line.setAttribute("y2",J.ay.toFixed(1)),J.dot.setAttribute("cx",J.ax.toFixed(1)),J.dot.setAttribute("cy",J.ay.toFixed(1)),J.line.style.opacity=J.dot.style.opacity=J.a.toFixed(2)}function q(){!R&&!S&&(R=requestAnimationFrame(W))}function W(U){if(R=0,S)return;let K=un(U);if(It&&!at){let J=zt?Math.min(.05,(U-zt)/1e3):.016;zt=U;let ge=2*M.position.distanceTo(N.target)*Math.tan(M.fov*Math.PI/360),xe=It*.4*ge*J;N.target.y+=xe,M.position.y+=xe,K=!0}else zt=0;!at&&N.update()&&(K=!0),N.autoRotate&&(K=!0);let me=N.target,ee=an();if(!ee.containsPoint(me)){let J=ee.clampPoint(me,Qe()),ge=J.sub(me);me.add(ge),M.position.add(ge)}let Me=Math.asin(Rt((M.position.y-V)/M.position.distanceTo(Qe(me.x,V,me.z)),-1,1));if(b.plane.material.uniforms.k.value=.3*Lt(.02,.22,Me),b.plane.visible=Me>.02,f.environmentRotation.y=-Math.atan2(M.position.x-me.x,M.position.z-me.z),j==="high"&&(f.updateMatrixWorld(),M.updateMatrixWorld(),de()),h.render(f,M),Ae&&j!=="plain"&&(re("plain"),K=!0),K&&!t.shot&&(!X||j==="high")){let J=U-pe;J<400&&(ve=ve?ve*.85+J*.15:J,ce=ve>42?ce+1:Math.max(0,ce-1),ce>20&&(X?j==="high"&&re("low"):(X=!0,Ke()),ce=0,ve=0))}pe=U,Z(),Pn(U)&&(K=!0),K?q():Kt=0}N.addEventListener("change",q),N.addEventListener("start",()=>{at=null,O=null,u.classList.add("vc3d-drag");for(let U of Ne)try{U()}catch(K){console.error(K)}}),N.addEventListener("end",()=>u.classList.remove("vc3d-drag"));let te=0,se=0,oe=0,Re=0,Ge=0,Fe=0,Ie=0,we=U=>{U.preventDefault(),clearTimeout(Ie),Nt&&(Nt.el.remove(),Nt=null),De.resetView()},Oe=U=>{Re=U.clientX,Ge=U.clientY,Fe=performance.now()},Se=null,Te=0,G=0,fe=0,We=new Map;for(let U of v)for(let K of U.meshes)We.set(K,U);let le=[...We.keys()],Le=U=>{if(U.pointerType!=="mouse"||U.buttons){Se&&(Se=null,u.style.cursor="",q());return}G=U.clientX,fe=U.clientY,!Te&&(Te=requestAnimationFrame(()=>{Te=0;let K=u.getBoundingClientRect();if(!K.width)return;Vn.set((G-K.left)/K.width*2-1,-(fe-K.top)/K.height*2+1),yn.setFromCamera(Vn,M);let me=yn.intersectObjects(le,!1)[0],ee=me?We.get(me.object):null;ee!==Se&&(Se=ee,u.style.cursor=ee?"pointer":"",q())}))},$e=()=>{Se&&(Se=null,u.style.cursor="",q())},Xe=U=>{let K=performance.now();if(K-Fe>260||Math.hypot(U.clientX-Re,U.clientY-Ge)>12)return;clearTimeout(Ie);let me=U.clientX,ee=U.clientY;Ie=setTimeout(()=>An(me,ee),260),U.pointerType==="touch"&&(K-te<330&&Math.hypot(U.clientX-se,U.clientY-oe)<40?(te=0,clearTimeout(Ie),De.resetView()):(te=K,se=U.clientX,oe=U.clientY))},st=U=>U.preventDefault();u.addEventListener("dblclick",we),u.addEventListener("pointerdown",Oe),u.addEventListener("pointerup",Xe),u.addEventListener("contextmenu",st),u.addEventListener("pointermove",Le),u.addEventListener("pointerleave",$e),u.tabIndex=0;let Be=U=>{if(U.shiftKey&&(U.key==="ArrowUp"||U.key==="ArrowDown")){U.preventDefault(),De.moveAlong(U.key==="ArrowUp"?1:-1);return}let K={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[U.key];if(K){U.preventDefault(),nt(),O=null;for(let me of Ne)try{me()}catch(ee){console.error(ee)}he(Ze.az+K[0],Rt(Ze.el+K[1],-85,85),Ze.dist,Ze.target,260);return}if(U.key==="PageUp"||U.key==="PageDown"){U.preventDefault(),nt(),he(Ze.az,Ze.el,Rt(Ze.dist*(U.key==="PageUp"?.8:1.25),N.minDistance,N.maxDistance),Ze.target,220);return}U.key==="Home"&&(U.preventDefault(),De.resetView())};u.addEventListener("keydown",Be);let Je=U=>{U.preventDefault()},ht=()=>{b.bake(),q()};u.addEventListener("webglcontextlost",Je),u.addEventListener("webglcontextrestored",ht);function Ee(U,K){let me=r[U]||r.front,ee=He(me.az,me.el,me.x);he(me.az,me.el,ee.dist,ee.target,K)}function Ke(){if(S)return;let U=Math.max(2,i.clientWidth),K=Math.max(2,i.clientHeight),me=i.getBoundingClientRect();D=me.width>0&&U>0?me.width/U:1;let ee=Math.min((window.devicePixelRatio||1)*D,X?1:2.5);ee=Math.max(ee,X?.6:.75);let Me=U*K*ee*ee;Me>4e6&&(ee*=Math.sqrt(4e6/Me));let J=U!==I||K!==A;if((J||Math.abs(ee-h.getPixelRatio())>.01)&&(h.setPixelRatio(ee),h.setSize(U,K,!1)),I=U,A=K,M.aspect=U/K,ut(),M.updateProjectionMatrix(),N.rotateSpeed=.9/D,N.panSpeed=1/D,Si(),J&&O&&Ee(O,0),tn.length)for(let ge of tn)ge.w=ge.el.offsetWidth,ge.h=ge.el.offsetHeight;if(Tn.length)for(let ge of Tn)ge.w=ge.el.offsetWidth,ge.h=ge.el.offsetHeight;q()}let dt=typeof ResizeObserver<"u"?new ResizeObserver(()=>Ke()):null;dt&&dt.observe(i);let De={setKeys(U,K,me){let ee=U instanceof Set?U:new Set(U||[]),{closed:Me,moved:J}=s(ee),ge=K?new Mt(K):null,xe=me?new Mt(me):ge,tt=(qe,Ve)=>qe.copy(ge).lerp(xe,Rt((Ve-n.mix[0])/n.mix[1],0,1));jt=new Set([...ee,...Me]);for(let qe of v){let Ve=ee.has(qe.id)||Me.has(qe.id);qe.to=qe.restUp?Ve?0:1:Ve||J.has(qe.id)?1:0,Ve&&ge?(tt(qe.colTo,qe.xMid),qe.paintTo=1):qe.paintTo=0}for(let qe of g.fingers)qe.to=(qe.show?qe.show(ee):ee.has(qe.id))&&ge?1:0,qe.to&&tt(qe.mat.color,qe.s);q()},setLabels(U){if(U=U==="fingers"||U==="names"||U==="parts"?U:"off",U===ae)return;let K=ae;ae=U,Hn(),K==="parts"!=(U==="parts")&&(ut(),M.updateProjectionMatrix(),O&&Ee(O,350)),q()},setView(U,K){O=r[U]?U:"front",ut(),M.updateProjectionMatrix(),Ee(O,K??700)},resetView(){De.setView("front")},moveAlong(U,K=.3,me=300){Wt(),nt(),pn();let ee=2*Ze.dist*Math.tan(M.fov*Math.PI/360),Me=an(),J=Ze.target.clone();return J.y=Rt(J.y+Math.sign(U)*K*ee,Me.min.y,Me.max.y),Math.abs(J.y-Ze.target.y)<.5?!1:(he(Ze.az,Ze.el,Ze.dist,J,me),!0)},glide(U){It=Math.sign(U||0),It&&(pn(),q())},get along(){let U=an();return Rt((N.target.y-U.min.y)/Math.max(1,U.max.y-U.min.y),0,1)},setCamera(U,K,me,ee=0){O=null;let Me=He(U,K);he(U,K,Me.dist*(me||1),Me.target,ee)},lookAt(U,K,me,ee,Me,J,ge=0){O=null,he(ee,Me,J,Qe(U,K,me),ge)},setApart(U){$=U?1:0,O&&Ee(O,800),q()},get apart(){return $===1},setQuality(U){re(U),ce=0,q()},get quality(){return j},setAutoRotate(U){N.autoRotate=!!U,N.autoRotateSpeed=1.6,q()},onViewChange(U){return typeof U=="function"&&Ne.push(U),()=>{let K=Ne.indexOf(U);K>=0&&Ne.splice(K,1)}},resize:Ke,render:q,views:Object.keys(r),get view(){return O},get labels(){return ae},model:n===Bn?"bass":"bb",rootY:c,scene:f,camera:M,renderer:h,controls:N,clarinet:g.root,materials:g.M,parts:g.parts,info(){let U=0;for(let K of g.meshes)U+=K.geometry.index.count/3;return{triangles:U,meshes:g.meshes.length,calls:h.info.render.calls,pixelRatio:h.getPixelRatio(),size:[I,A],cssScale:D,reflections:j,parts:v.length,lowRes:X}},dispose(){if(!S){S=!0,R&&cancelAnimationFrame(R),clearTimeout(Ie),Nt&&Nt.el.remove(),dt&&dt.disconnect(),u.removeEventListener("dblclick",we),u.removeEventListener("pointerdown",Oe),u.removeEventListener("pointerup",Xe),u.removeEventListener("contextmenu",st),u.removeEventListener("pointermove",Le),u.removeEventListener("pointerleave",$e),Te&&cancelAnimationFrame(Te),u.removeEventListener("keydown",Be),u.removeEventListener("webglcontextlost",Je),u.removeEventListener("webglcontextrestored",ht),N.dispose(),kn(),b.dispose();for(let U of g.meshes)U.geometry.dispose();for(let U of Object.values(g.M))U.dispose();for(let U of v)U.mat.dispose();m.dispose(),h.dispose();try{h.forceContextLoss()}catch{}u.remove(),d.remove(),i.classList.remove("vc3d-root"),Ne.length=0}}};return Ke(),ae="off",De.setLabels(t.labels),O=r[t.view]?t.view:"front",ut(),M.updateProjectionMatrix(),Ee(O,0),q(),De}return lu(Uf);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
Clarinet3D.builtFrom=156791;
