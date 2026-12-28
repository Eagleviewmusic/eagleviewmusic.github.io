var Bassoon3D=(()=>{var Da=Object.defineProperty;var ou=Object.getOwnPropertyDescriptor;var lu=Object.getOwnPropertyNames;var cu=Object.prototype.hasOwnProperty;var hu=(i,e)=>{for(var t in e)Da(i,t,{get:e[t],enumerable:!0})},uu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of lu(e))!cu.call(i,r)&&r!==t&&Da(i,r,{get:()=>e[r],enumerable:!(n=ou(e,r))||n.enumerable});return i};var du=i=>uu(Da({},"__esModule",{value:!0}),i);var Xf={};hu(Xf,{createBassoon:()=>jf});var On={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var pu=0,Hl=1,pa=2;var ph=5,Ni=100,fu=101,mu=102;var fh=104,gu=200,fa=201,_u=202,vu=203,fo=204,mo=205,xu=206,yu=207,bu=208,Mu=209,Su=210,wu=211,Tu=212,Eu=213,Au=214,Ru=0,Cu=1,Pu=2,Lu=3,Iu=4,Du=5,Uu=6,Nu=7;var mh=0;var gh=5;var _h=7;var vh=300,_r=301,vr=302,go=303,_o=304,ma=306,xr=1e3,Yr=1001,vo=1002,In=1003,Ou=1004;var ds=1005;var ti=1006,Ua=1007;var dr=1008;var _i=1009,xh=1010,yh=1011,Zr=1012,Vl=1013,Fi=1014,ni=1015,ls=1016,Gl=1017,Wl=1018,yr=1020,bh=35902,Mh=1021,Sh=1022,zn=1023,wh=1024,Th=1025,Kr=1026,br=1027,Eh=1028,jl=1029,Ah=1030,Xl=1031;var ql=1033,zs=33776,Hs=33777,Vs=33778,Gs=33779,xo=35840,yo=35841,bo=35842,Mo=35843,So=36196,wo=37492,To=37496,Eo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Lo=37813,Io=37814,Do=37815,Uo=37816,No=37817,Oo=37818,Bo=37819,Fo=37820,ko=37821,Ws=36492,zo=36494,Ho=36495,Rh=36283,Vo=36284,Go=36285,Wo=36286;var js=2300,jo=2301,Na=2302,cc=2400,hc=2401,uc=2402;var hr="",an="srgb",Cr="srgb-linear",ga="linear",At="srgb";var Ji=7680;var Bu=512,Fu=513,ku=514,zu=515,Hu=516,Vu=517,Gu=518,Wu=519,dc=35044;var pc="300 es",Mr=2e3,Xs=2001,ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=1234567,fr=Math.PI/180,Jr=180/Math.PI;function Wi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(rn[255&i]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[255&e]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[63&t|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[255&n]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function Xo(i,e){return(i%e+e)%e}function Wr(i,e,t){return(1-t)*i+t*e}function ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var _a={DEG2RAD:fr,RAD2DEG:Jr,generateUUID:Wi,clamp:qt,euclideanModulo:Xo,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Wr,damp:function(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(Xo(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(fc=i);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*fr},radToDeg:function(i){return i*Jr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:cn,denormalize:ur},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],_=r[0],m=r[3],g=r[6],x=r[1],v=r[4],b=r[7],I=r[2],R=r[5],F=r[8];return s[0]=a*_+o*x+l*I,s[3]=a*m+o*v+l*R,s[6]=a*g+o*b+l*F,s[1]=c*_+h*x+u*I,s[4]=c*m+h*v+u*R,s[7]=c*g+h*b+u*F,s[2]=d*_+p*x+f*I,s[5]=d*m+p*v+f*R,s[8]=d*g+p*b+f*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new ht;function Ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=qs("canvas");return i.style.display="block",i}var mc={};function Gr(i){i in mc||(mc[i]=!0,console.warn(i))}var mt={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===At&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hr?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function mr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var gc=[.64,.33,.3,.6,.15,.06],_c=[.2126,.7152,.0722],vc=[.3127,.329],xc=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),$i;mt.define({[Cr]:{primaries:gc,whitePoint:vc,transfer:ga,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:_c,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:gc,whitePoint:vc,transfer:At,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:_c,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var qo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=qs("canvas")),$i.width=e.width,$i.height=e.height;let n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*ii(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ii(t[n]/255)):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xu=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ba(r[a].image)):s.push(Ba(r[a]))}else s=Ba(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qu=0,Sn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Wi(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=vh,Sn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,I=(g+1)/2,R=(h+d)/4,F=(u+_)/4,z=(f+m)/4;return v>b&&v>I?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=R/n,s=F/n):b>I?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=R/r,s=z/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=F/s,r=z/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Sn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ys(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*_,x=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let I=Math.sqrt(v),R=Math.atan2(I,g*x);m=Math.sin(m*R)/I,o=Math.sin(o*R)/I}let b=o*x;if(l=l*m+d*b,c=c*m+p*b,h=h*m+f*b,u=u*m+_*b,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new L,bc=new on,mn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),fs.subVectors(this.max,Br),Qi.subVectors(e.a,Br),er.subVectors(e.b,Br),tr.subVectors(e.c,Br),hi.subVectors(er,Qi),ui.subVectors(tr,er),Ri.subVectors(Qi,tr);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ri.z,Ri.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ri.z,0,-Ri.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ri.y,Ri.x,0];return!!ka(t,Qi,er,tr,fs)&&(t=[1,0,0,0,1,0,0,0,1],!!ka(t,Qi,er,tr,fs)&&(ms.crossVectors(hi,ui),t=[ms.x,ms.y,ms.z],ka(t,Qi,er,tr,fs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Rn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new L,new L,new L,new L,new L,new L,new L,new L],Rn=new L,ps=new mn,Qi=new L,er=new L,tr=new L,hi=new L,ui=new L,Ri=new L,Br=new L,fs=new L,ms=new L,Ci=new L;function ka(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ci.fromArray(i,s);let o=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yu=new mn,Fr=new L,za=new L,Vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(za)),this.expandByPoint(Fr.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new L,Ha=new L,gs=new L,di=new L,Va=new L,_s=new L,Ga=new L,si=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ha.copy(e).add(t).multiplyScalar(.5),gs.copy(t).sub(e).normalize(),di.copy(this.origin).sub(Ha);let s=.5*e.distanceTo(t),a=-this.direction.dot(gs),o=di.dot(this.direction),l=-di.dot(gs),c=di.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ha).addScaledVector(gs,d),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,r,s){Va.subVectors(t,e),_s.subVectors(n,e),Ga.crossVectors(Va,_s);let a,o=this.direction.dot(Ga);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}di.subVectors(this.origin,e);let l=a*this.direction.dot(_s.crossVectors(di,_s));if(l<0)return null;let c=a*this.direction.dot(Va.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(Ga);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,_,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d+_*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,_=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ku)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),pi.crossVectors(n,bn),pi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),pi.crossVectors(n,bn)),pi.normalize(),vs.crossVectors(bn,pi),r[0]=pi.x,r[4]=vs.x,r[8]=bn.x,r[1]=pi.y,r[5]=vs.y,r[9]=bn.y,r[2]=pi.z,r[6]=vs.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],_=n[6],m=n[10],g=n[14],x=n[3],v=n[7],b=n[11],I=n[15],R=r[0],F=r[4],z=r[8],C=r[12],q=r[1],$=r[5],j=r[9],W=r[13],K=r[2],de=r[6],fe=r[10],Me=r[14],he=r[3],Oe=r[7],Xe=r[11],Ee=r[15];return s[0]=a*R+o*q+l*K+c*he,s[4]=a*F+o*$+l*de+c*Oe,s[8]=a*z+o*j+l*fe+c*Xe,s[12]=a*C+o*W+l*Me+c*Ee,s[1]=h*R+u*q+d*K+p*he,s[5]=h*F+u*$+d*de+p*Oe,s[9]=h*z+u*j+d*fe+p*Xe,s[13]=h*C+u*W+d*Me+p*Ee,s[2]=f*R+_*q+m*K+g*he,s[6]=f*F+_*$+m*de+g*Oe,s[10]=f*z+_*j+m*fe+g*Xe,s[14]=f*C+_*W+m*Me+g*Ee,s[3]=x*R+v*q+b*K+I*he,s[7]=x*F+v*$+b*de+I*Oe,s[11]=x*z+v*j+b*fe+I*Xe,s[15]=x*C+v*W+b*Me+I*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],m=e[14],g=e[15],x=u*m*c-_*d*c+_*l*p-o*m*p-u*l*g+o*d*g,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,b=h*_*c-f*u*c+f*o*p-a*_*p-h*o*g+a*u*g,I=f*u*l-h*_*l-f*o*d+a*_*d+h*o*m-a*u*m,R=t*x+n*v+r*b+s*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=x*F,e[1]=(_*d*s-u*m*s-_*r*p+n*m*p+u*r*g-n*d*g)*F,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*g+n*l*g)*F,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*F,e[4]=v*F,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*g+t*d*g)*F,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*g-t*l*g)*F,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*F,e[8]=b*F,e[9]=(f*u*s-h*_*s-f*n*p+t*_*p+h*n*g-t*u*g)*F,e[10]=(a*_*s-f*o*s+f*n*c-t*_*c-a*n*g+t*o*g)*F,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*F,e[12]=I*F,e[13]=(h*_*r-f*u*r+f*n*d-t*_*d-h*n*m+t*u*m)*F,e[14]=(f*o*r-a*_*r-f*n*l+t*_*l+a*n*m-t*o*m)*F,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,_=a*h,m=a*u,g=o*u,x=l*c,v=l*h,b=l*u,I=n.x,R=n.y,F=n.z;return r[0]=(1-(_+g))*I,r[1]=(p+b)*I,r[2]=(f-v)*I,r[3]=0,r[4]=(p-b)*R,r[5]=(1-(d+g))*R,r[6]=(m+x)*R,r[7]=0,r[8]=(f+v)*F,r[9]=(m-x)*F,r[10]=(1-(d+_))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=nr.set(r[0],r[1],r[2]).length(),a=nr.set(r[4],r[5],r[6]).length(),o=nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);let l=1/s,c=1/a,h=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===Mr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Xs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,_;if(o===Mr)f=(a+s)*u,_=-2*u;else{if(o!==Xs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,_=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new L,Cn=new rt,Zu=new L(0,0,0),Ku=new L(1,1,1),pi=new L,vs=new L,bn=new L,Mc=new rt,Sc=new on,Gn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Ju=0,wc=new L,ir=new on,$n=new rt,xs=new L,kr=new L,$u=new L,Qu=new on,Tc=new L(1,0,0),Ec=new L(0,1,0),Ac=new L(0,0,1),Rc={type:"added"},ed={type:"removed"},rr={type:"childadded",child:null},Wa={type:"childremoved",child:null},Dn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Gn,n=new on,r=new L(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new ht}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xs.copy(e):xs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(kr,xs,this.up):$n.lookAt(xs,kr,this.up),this.quaternion.setFromRotationMatrix($n),r&&($n.extractRotation(r.matrixWorld),ir.setFromRotationMatrix($n),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Dn.DEFAULT_UP=new L(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new L,Qn=new L,ja=new L,ei=new L,sr=new L,ar=new L,Cc=new L,Xa=new L,qa=new L,Ya=new L,Za=new It,Ka=new It,Ja=new It,gi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pn.subVectors(r,t),Qn.subVectors(n,t),ja.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Qn),l=Pn.dot(ja),c=Qn.dot(Qn),h=Qn.dot(ja),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ei)!==null&&ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Za.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Za,s.x),a.addScaledVector(Ka,s.y),a.addScaledVector(Ja,s.z),a}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),Qn.subVectors(e,t),Pn.cross(Qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),.5*Pn.cross(Qn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;sr.subVectors(r,n),ar.subVectors(s,n),Xa.subVectors(e,n);let l=sr.dot(Xa),c=ar.dot(Xa);if(l<=0&&c<=0)return t.copy(n);qa.subVectors(e,r);let h=sr.dot(qa),u=ar.dot(qa);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(sr,a);Ya.subVectors(e,s);let p=sr.dot(Ya),f=ar.dot(Ya);if(f>=0&&p<=f)return t.copy(s);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ar,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Cc.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Cc,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(sr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ys={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=Xo(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$a(a,s,e+1/3),this.g=$a(a,s,e),this.b=$a(a,s,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return mt.fromWorkingColorSpace(sn.copy(this),e),65536*Math.round(qt(255*sn.r,0,255))+256*Math.round(qt(255*sn.g,0,255))+Math.round(qt(255*sn.b,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=an){mt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(ys);let n=Wr(fi.h,ys.h,t),r=Wr(fi.s,ys.s,t),s=Wr(fi.l,ys.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new tt;tt.NAMES=Ph;var td=0,ki=class extends ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Wi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=mo,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sr=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=nd();function nd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Xt=new L,bs=new Ae,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var Ks=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=0,wn=new rt,Qa=new Dn,or=new L,Mn=new mn,zr=new mn,tn=new L,bt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ch(e)?Js:Ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Mn.min,zr.min),Mn.expandByPoint(tn),tn.addVectors(Mn.max,zr.max),Mn.expandByPoint(tn)):(Mn.expandByPoint(zr.min),Mn.expandByPoint(zr.max))}Mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),tn.add(or)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new L,l[z]=new L;let c=new L,h=new L,u=new L,d=new Ae,p=new Ae,f=new Ae,_=new L,m=new L;function g(z,C,q){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,q),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,C),f.fromBufferAttribute(s,q),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let $=1/(p.x*f.y-f.x*p.y);isFinite($)&&(_.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar($),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar($),o[z].add(_),o[C].add(_),o[q].add(_),l[z].add(m),l[C].add(m),l[q].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let z=0,C=x.length;z<C;++z){let q=x[z],$=q.start;for(let j=$,W=$+q.count;j<W;j+=3)g(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let v=new L,b=new L,I=new L,R=new L;function F(z){I.fromBufferAttribute(r,z),R.copy(I);let C=o[z];v.copy(C),v.sub(I.multiplyScalar(I.dot(C))).normalize(),b.crossVectors(R,C);let q=b.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,q)}for(let z=0,C=x.length;z<C;++z){let q=x[z],$=q.start;for(let j=$,W=$+q.count;j<W;j+=3)F(e.getX(j+0)),F(e.getX(j+1)),F(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let _=0,m=l.length;_<m;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new rt,Pi=new si,Ms=new Vn,Lc=new L,Ss=new L,ws=new L,Ts=new L,eo=new L,Es=new L,Ic=new L,As=new L,Gt=class extends Dn{constructor(e=new bt,t=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(eo.fromBufferAttribute(u,e),a?Es.addScaledVector(eo,h):Es.addScaledVector(eo.sub(t),h))}t.add(Es)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),Ms.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ms,Lc)===null||Pi.origin.distanceToSquared(Lc)>(e.far-e.near)**2))return;Pc.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(Pc),n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Pi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=Rs(this,g,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);f<_;f+=3)r=Rs(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=Rs(this,g,e,n,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);f<_;f+=3)r=Rs(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Rs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ss),i.getVertexPosition(l,ws),i.getVertexPosition(c,Ts);let h=(function(u,d,p,f,_,m,g,x){let v;if(v=d.side===1?f.intersectTriangle(g,m,_,!0,x):f.intersectTriangle(_,m,g,d.side===0,x),v===null)return null;As.copy(x),As.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(As);return b<p.near||b>p.far?null:{distance:b,point:As.clone(),object:u}})(i,e,t,n,Ss,ws,Ts,Ic);if(h){let u=new L;gi.getBarycoord(Ic,Ss,ws,Ts,u),r&&(h.uv=gi.getInterpolatedAttribute(r,o,l,c,u,new Ae)),s&&(h.uv1=gi.getInterpolatedAttribute(s,o,l,c,u,new Ae)),a&&(h.normal=gi.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};gi.getNormal(Ss,ws,Ts,d.normal),h.face=d,h.barycoord=u}return h}var vi=class i extends bt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(_,m,g,x,v,b,I,R,F,z,C){let q=b/F,$=I/z,j=b/2,W=I/2,K=R/2,de=F+1,fe=z+1,Me=0,he=0,Oe=new L;for(let Xe=0;Xe<fe;Xe++){let Ee=Xe*$-W;for(let se=0;se<de;se++){let te=se*q-j;Oe[_]=te*x,Oe[m]=Ee*v,Oe[g]=K,c.push(Oe.x,Oe.y,Oe.z),Oe[_]=0,Oe[m]=0,Oe[g]=R>0?1:-1,h.push(Oe.x,Oe.y,Oe.z),u.push(se/F),u.push(1-Xe/z),Me+=1}}for(let Xe=0;Xe<z;Xe++)for(let Ee=0;Ee<F;Ee++){let se=d+Ee+de*Xe,te=d+Ee+de*(Xe+1),ie=d+(Ee+1)+de*(Xe+1),le=d+(Ee+1)+de*Xe;l.push(se,te,le),l.push(te,ie,le),he+=6}o.addGroup(p,he,C),p+=he,d+=Me}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let r in n)e[r]=n[r]}return e}function Lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var rd={clone:wr,merge:hn},dn=class extends ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zi=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Mr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,Dc=new Ae,Uc=new Ae,un=class extends zi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Jr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*fr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Jr*Math.atan(Math.tan(.5*fr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Uc),t.subVectors(Uc,Dc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*fr*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,Ko=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(lr,1,e,t);r.layers=this.layers,this.add(r);let s=new un(lr,1,e,t);s.layers=this.layers,this.add(s);let a=new un(lr,1,e,t);a.layers=this.layers,this.add(a);let o=new un(lr,1,e,t);o.layers=this.layers,this.add(o);let l=new un(lr,1,e,t);l.layers=this.layers,this.add(l);let c=new un(lr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Xs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},$s=class extends Sn{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:_r,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $s(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vi(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Gt(r,s),o=t.minFilter;return t.minFilter===dr&&(t.minFilter=ti),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},to=new L,sd=new L,ad=new ht,Ln=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=to.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(to),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),r=this.coplanarPoint(to).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Vn,Cs=new L,Qr=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,s=new Ln,a=new Ln){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],_=r[10],m=r[11],g=r[12],x=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,m-p,b-g).normalize(),n[1].setComponents(l+s,d+c,m+p,b+g).normalize(),n[2].setComponents(l+a,d+h,m+f,b+x).normalize(),n[3].setComponents(l-a,d-h,m-f,b-x).normalize(),n[4].setComponents(l-o,d-u,m-_,b-v).normalize(),t===Mr)n[5].setComponents(l+o,d+u,m+_,b+v).normalize();else{if(t!==Xs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cs.x=r.normal.x>0?e.max.x:e.min.x,Cs.y=r.normal.y>0?e.max.y:e.min.y,Cs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ih(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function od(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var xi=class i extends bt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let v=0;v<c;v++){let b=v*u-s;f.push(b,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,b=x+c*(g+1),I=x+1+c*(g+1),R=x+1+c*g;p.push(v,b,R),p.push(b,I,R)}this.setIndex(p),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},it={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ke={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},kn={basic:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:hn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:hn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:hn([ke.points,ke.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:hn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:hn([ke.common,ke.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:hn([ke.sprite,ke.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:hn([ke.common,ke.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:hn([ke.lights,ke.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};kn.physical={uniforms:hn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ps={r:0,b:0,g:0},Ii=new Gn,ld=new rt;function cd(i,e,t,n,r,s,a){let o=new tt(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function _(m,g){m.getRGB(Ps,Lh(i)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,_(o,h)},render:function(m){let g=!1,x=f(m);x===null?_(o,h):x&&x.isColor&&(_(x,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===ma)?(c===void 0&&(c=new Gt(new vi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:wr(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ii.copy(g.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ld.makeRotationFromEuler(Ii)),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==At,u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Gt(new xi(2,2),new dn({name:"BackgroundMaterial",uniforms:wr(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function hd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let x=[],v=[],b=[];for(let I=0;I<t;I++)x[I]=0,v[I]=0,b[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,v=g.length;x<v;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let v=s.newAttributes,b=s.enabledAttributes,I=s.attributeDivisors;v[g]=1,b[g]===0&&(i.enableVertexAttribArray(g),b[g]=1),I[g]!==x&&(i.vertexAttribDivisor(g,x),I[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let v=0,b=x.length;v<b;v++)x[v]!==g[v]&&(i.disableVertexAttribArray(v),x[v]=0)}function f(g,x,v,b,I,R,F){F===!0?i.vertexAttribIPointer(g,x,v,I,R):i.vertexAttribPointer(g,x,v,b,I,R)}function _(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,v,b,I){let R=!1,F=(function(z,C,q){let $=q.wireframe===!0,j=n[z.id];j===void 0&&(j={},n[z.id]=j);let W=j[C.id];W===void 0&&(W={},j[C.id]=W);let K=W[$];return K===void 0&&(K=c(i.createVertexArray()),W[$]=K),K})(b,v,x);s!==F&&(s=F,o(s.object)),R=(function(z,C,q,$){let j=s.attributes,W=C.attributes,K=0,de=q.getAttributes();for(let fe in de)if(de[fe].location>=0){let Me=j[fe],he=W[fe];if(he===void 0&&(fe==="instanceMatrix"&&z.instanceMatrix&&(he=z.instanceMatrix),fe==="instanceColor"&&z.instanceColor&&(he=z.instanceColor)),Me===void 0||Me.attribute!==he||he&&Me.data!==he.data)return!0;K++}return s.attributesNum!==K||s.index!==$})(g,b,v,I),R&&(function(z,C,q,$){let j={},W=C.attributes,K=0,de=q.getAttributes();for(let fe in de)if(de[fe].location>=0){let Me=W[fe];Me===void 0&&(fe==="instanceMatrix"&&z.instanceMatrix&&(Me=z.instanceMatrix),fe==="instanceColor"&&z.instanceColor&&(Me=z.instanceColor));let he={};he.attribute=Me,Me&&Me.data&&(he.data=Me.data),j[fe]=he,K++}s.attributes=j,s.attributesNum=K,s.index=$})(g,b,v,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,(function(z,C,q,$){h();let j=$.attributes,W=q.getAttributes(),K=C.defaultAttributeValues;for(let de in W){let fe=W[de];if(fe.location>=0){let Me=j[de];if(Me===void 0&&(de==="instanceMatrix"&&z.instanceMatrix&&(Me=z.instanceMatrix),de==="instanceColor"&&z.instanceColor&&(Me=z.instanceColor)),Me!==void 0){let he=Me.normalized,Oe=Me.itemSize,Xe=e.get(Me);if(Xe===void 0)continue;let Ee=Xe.buffer,se=Xe.type,te=Xe.bytesPerElement,ie=se===i.INT||se===i.UNSIGNED_INT||Me.gpuType===Vl;if(Me.isInterleavedBufferAttribute){let le=Me.data,M=le.stride,S=Me.offset;if(le.isInstancedInterleavedBuffer){for(let k=0;k<fe.locationSize;k++)d(fe.location+k,le.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let k=0;k<fe.locationSize;k++)u(fe.location+k);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let k=0;k<fe.locationSize;k++)f(fe.location+k,Oe/fe.locationSize,se,he,M*te,(S+Oe/fe.locationSize*k)*te,ie)}else{if(Me.isInstancedBufferAttribute){for(let le=0;le<fe.locationSize;le++)d(fe.location+le,Me.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let le=0;le<fe.locationSize;le++)u(fe.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let le=0;le<fe.locationSize;le++)f(fe.location+le,Oe/fe.locationSize,se,he,Oe*te,Oe/fe.locationSize*le*te,ie)}}else if(K!==void 0){let he=K[de];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(fe.location,he);break;case 3:i.vertexAttrib3fv(fe.location,he);break;case 4:i.vertexAttrib4fv(fe.location,he);break;default:i.vertexAttrib1fv(fe.location,he)}}}}p()})(g,x,v,b),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let g in n){let x=n[g];for(let v in x){let b=x[v];for(let I in b)l(b[I].object),delete b[I];delete x[v]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let v in x){let b=x[v];for(let I in b)l(b[I].object),delete b[I];delete x[v]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let v=n[x];if(v[g.id]===void 0)continue;let b=v[g.id];for(let I in b)l(b[I].object),delete b[I];delete v[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function ud(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function dd(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===zn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==_i&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ni&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function pd(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ln,o=new ht,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=l.value,p!==!0||_===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<m)&&(_=new Float32Array(m));for(let x=0,v=d;x!==f;++x,v+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,v=m.clippingState||null;l.value=v,v=c(p,u,x,d);for(let b=0;b!==x;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function fd(i){let e=new WeakMap;function t(r,s){return s===go?r.mapping=_r:s===_o&&(r.mapping=vr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===go||s===_o){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Jo(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var es=class extends zi{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nc=[.125,.215,.35,.446,.526,.582],Hr=20,no=new es,Oc=new tt,io=null,ro=0,so=0,ao=!1,Ui=(1+Math.sqrt(5))/2,cr=1/Ui,Bc=[new L(-Ui,cr,0),new L(Ui,cr,0),new L(-cr,0,Ui),new L(cr,0,Ui),new L(0,Ui,-cr),new L(0,Ui,cr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(io,ro,so),this._renderer.xr.enabled=ao,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:ls,format:zn,colorSpace:Cr,depthBuffer:!1},r=Fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Nc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Nc[d-a+4-1]:d===0&&(f=0),c.push(f);let _=1/(p-2),m=-_,g=1+_,x=[m,m,g,m,g,g,m,m,g,g,m,g],v=6,b=6,I=3,R=2,F=1,z=new Float32Array(I*b*v),C=new Float32Array(R*b*v),q=new Float32Array(F*b*v);for(let j=0;j<v;j++){let W=j%3*2/3-1,K=j>2?0:-1,de=[W,K,0,W+2/3,K,0,W+2/3,K+1,0,W,K,0,W+2/3,K+1,0,W,K+1,0];z.set(de,I*b*j),C.set(x,R*b*j);let fe=[j,j,j,j,j,j];q.set(fe,F*b*j)}let $=new bt;$.setAttribute("position",new Bt(z,I)),$.setAttribute("uv",new Bt(C,R)),$.setAttribute("faceIndex",new Bt(q,F)),o.push($),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Hr),h=new L(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,r){let s=new un(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Oc),l.toneMapping=0,l.autoClear=!1;let u=new Sr({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Gt(new vi,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Oc),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):m===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let g=this._cubeSize;Ls(r,m*g,_>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===_r||e.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ls(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,no)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bc[(r-s-1)%Bc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Gt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,_=isFinite(s)?1+Math.floor(3*f):Hr;_>Hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],g=0;for(let b=0;b<Hr;++b){let I=b/f,R=Math.exp(-I*I/2);m.push(R),b===0?g+=R:b<_&&(g+=2*R)}for(let b=0;b<m.length;b++)m[b]=m[b]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let v=this._sizeLods[r];Ls(t,3*v*(r>x-4?r-x+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,no)}};function Fc(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function kc(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function md(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===go||s===_o,o=s===_r||s===vr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Tr(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Tr(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function gd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function _d(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let m=0,g=_.length;m<g;m+=3){let x=_[m+0],v=_[m+1],b=_[m+2];c.push(x,v,v,b,b,x)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let m=0,g=_.length/3-1;m<g;m+=3){let x=m+0,v=m+1,b=m+2;c.push(x,v,v,b,b,x)}}}let p=new(Ch(c)?Js:Ks)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function vd(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function xd(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function yd(i,e,t){let n=new WeakMap,r=new It;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let z=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let v=a.attributes.position.count*x,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*b*4*h),R=new Zs(I,v,b,h);R.type=ni,R.needsUpdate=!0;let F=4*x;for(let C=0;C<h;C++){let q=_[C],$=m[C],j=g[C],W=v*b*4*C;for(let K=0;K<q.count;K++){let de=K*F;d===!0&&(r.fromBufferAttribute(q,K),I[W+de+0]=r.x,I[W+de+1]=r.y,I[W+de+2]=r.z,I[W+de+3]=0),p===!0&&(r.fromBufferAttribute($,K),I[W+de+4]=r.x,I[W+de+5]=r.y,I[W+de+6]=r.z,I[W+de+7]=0),f===!0&&(r.fromBufferAttribute(j,K),I[W+de+8]=r.x,I[W+de+9]=r.y,I[W+de+10]=r.z,I[W+de+11]=j.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new Ae(v,b)},n.set(a,u),a.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function bd(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Qs=class extends Sn{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==Kr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Kr&&(n=Fi),n===void 0&&h===br&&(n=yr),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dh=new Sn,Hc=new Qs(1,1),Uh=new Zs,Nh=new Zo,Oh=new $s,Vc=[],Gc=[],Wc=new Float32Array(16),jc=new Float32Array(9),Xc=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vc[r];if(s===void 0&&(s=new Float32Array(r),Vc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Md(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function wd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Td(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Ed(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),$t(t,n)}}function Ad(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),$t(t,n)}}function Rd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),$t(t,n)}}function Cd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Ld(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Id(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Dd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ud(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Nd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Od(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Bd(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Hc.compareFunction=515,s=Hc):s=Dh,t.setTexture2D(e||s,r)}function Fd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nh,r)}function kd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Oh,r)}function zd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Uh,r)}function Hd(i,e){i.uniform1fv(this.addr,e)}function Vd(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gd(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wd(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function jd(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xd(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qd(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yd(i,e){i.uniform1iv(this.addr,e)}function Zd(i,e){i.uniform2iv(this.addr,e)}function Kd(i,e){i.uniform3iv(this.addr,e)}function Jd(i,e){i.uniform4iv(this.addr,e)}function $d(i,e){i.uniform1uiv(this.addr,e)}function Qd(i,e){i.uniform2uiv(this.addr,e)}function ep(i,e){i.uniform3uiv(this.addr,e)}function tp(i,e){i.uniform4uiv(this.addr,e)}function np(i,e,t){let n=this.cache,r=e.length,s=va(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Dh,s[a])}function ip(i,e,t){let n=this.cache,r=e.length,s=va(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nh,s[a])}function rp(i,e,t){let n=this.cache,r=e.length,s=va(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Oh,s[a])}function sp(i,e,t){let n=this.cache,r=e.length,s=va(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Uh,s[a])}var $o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Md;case 35664:return Sd;case 35665:return wd;case 35666:return Td;case 35674:return Ed;case 35675:return Ad;case 35676:return Rd;case 5124:case 35670:return Cd;case 35667:case 35671:return Pd;case 35668:case 35672:return Ld;case 35669:case 35673:return Id;case 5125:return Dd;case 36294:return Ud;case 36295:return Nd;case 36296:return Od;case 35678:case 36198:case 36298:case 36306:case 35682:return Bd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return kd;case 36289:case 36303:case 36311:case 36292:return zd}})(t.type)}},Qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Hd;case 35664:return Vd;case 35665:return Gd;case 35666:return Wd;case 35674:return jd;case 35675:return Xd;case 35676:return qd;case 5124:case 35670:return Yd;case 35667:case 35671:return Zd;case 35668:case 35672:return Kd;case 35669:case 35673:return Jd;case 5125:return $d;case 36294:return Qd;case 36295:return ep;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return rp;case 36289:case 36303:case 36311:case 36292:return sp}})(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},oo=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function ap(i,e,t){let n=i.name,r=n.length;for(oo.lastIndex=0;;){let s=oo.exec(n),a=oo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){qc(t,c===void 0?new $o(o,i,e):new Qo(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new el(o),qc(t,h)),t=h}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);ap(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var op=0,Zc=new ht;function Kc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function lp(i,e){let t=(function(n){mt._getMatrix(Zc,mt.workingColorSpace,n);let r=`mat3( ${Zc.elements.map((s=>s.toFixed(4)))} )`;switch(mt.getTransfer(n)){case ga:return[r,"LinearTransferOETF"];case At:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cp(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Is=new L;function hp(){return mt.getLuminanceCoefficients(Is),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Is.x.toFixed(4)}, ${Is.y.toFixed(4)}, ${Is.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vr(i){return i!==""}function Jc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $c(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var up=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(up,pp)}var dp=new Map;function pp(i,e){let t=it[e];if(t===void 0){let n=dp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return tl(t)}var fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(fp,mp)}function mp(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gp(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function($){let j="SHADOWMAP_TYPE_BASIC";return $.shadowMapType===1?j="SHADOWMAP_TYPE_PCF":$.shadowMapType===2?j="SHADOWMAP_TYPE_PCF_SOFT":$.shadowMapType===3&&(j="SHADOWMAP_TYPE_VSM"),j})(t),c=(function($){let j="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case _r:case vr:j="ENVMAP_TYPE_CUBE";break;case ma:j="ENVMAP_TYPE_CUBE_UV"}return j})(t),h=(function($){let j="ENVMAP_MODE_REFLECTION";return $.envMap&&$.envMapMode===vr&&(j="ENVMAP_MODE_REFRACTION"),j})(t),u=(function($){let j="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:j="ENVMAP_BLENDING_MULTIPLY";break;case 1:j="ENVMAP_BLENDING_MIX";break;case 2:j="ENVMAP_BLENDING_ADD"}return j})(t),d=(function($){let j=$.envMapCubeUVHeight;if(j===null)return null;let W=Math.log2(j)-2,K=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:K,maxMip:W}})(t),p=(function($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)})(t),f=(function($){let j=[];for(let W in $){let K=$[W];K!==!1&&j.push("#define "+W+" "+K)}return j.join(`
`)})(s),_=r.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),g.length>0&&(g+=`
`)):(m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),g=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?it.tonemapping_pars_fragment:"",t.toneMapping!==0?cp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,lp("linearToOutputTexel",t.outputColorSpace),hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=tl(a),a=Jc(a,t),a=$c(a,t),o=tl(o),o=Jc(o,t),o=$c(o,t),a=Qc(a),o=Qc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+m+a,b=x+g+o,I=Yc(r,r.VERTEX_SHADER,v),R=Yc(r,r.FRAGMENT_SHADER,b);function F($){if(i.debug.checkShaderErrors){let j=r.getProgramInfoLog(_).trim(),W=r.getShaderInfoLog(I).trim(),K=r.getShaderInfoLog(R).trim(),de=!0,fe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,I,R);else{let Me=Kc(r,I,"vertex"),he=Kc(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+j+`
`+Me+`
`+he)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):W!==""&&K!==""||(fe=!1);fe&&($.diagnostics={runnable:de,programLog:j,vertexShader:{log:W,prefix:m},fragmentShader:{log:K,prefix:g}})}r.deleteShader(I),r.deleteShader(R),z=new gr(r,_),C=(function(j,W){let K={},de=j.getProgramParameter(W,j.ACTIVE_ATTRIBUTES);for(let fe=0;fe<de;fe++){let Me=j.getActiveAttrib(W,fe),he=Me.name,Oe=1;Me.type===j.FLOAT_MAT2&&(Oe=2),Me.type===j.FLOAT_MAT3&&(Oe=3),Me.type===j.FLOAT_MAT4&&(Oe=4),K[he]={type:Me.type,location:j.getAttribLocation(W,he),locationSize:Oe}}return K})(r,_)}let z,C;r.attachShader(_,I),r.attachShader(_,R),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),this.getUniforms=function(){return z===void 0&&F(this),z},this.getAttributes=function(){return C===void 0&&F(this),C};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=r.getProgramParameter(_,37297)),q},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=op++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}var _p=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new il(e),t.set(e,n)),n}},il=class{constructor(e){this.id=_p++,this.code=e,this.usedTimes=0}};function vp(i,e,t,n,r,s,a){let o=new $r,l=new nl,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,v,b){let I=v.fog,R=b.geometry,F=m.isMeshStandardMaterial?v.environment:null,z=(m.isMeshStandardMaterial?t:e).get(m.envMap||F),C=z&&z.mapping===ma?z.image.height:null,q=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=$!==void 0?$.length:0,W,K,de,fe,Me=0;if(R.morphAttributes.position!==void 0&&(Me=1),R.morphAttributes.normal!==void 0&&(Me=2),R.morphAttributes.color!==void 0&&(Me=3),q){let ze=kn[q];W=ze.vertexShader,K=ze.fragmentShader}else W=m.vertexShader,K=m.fragmentShader,l.update(m),de=l.getVertexShaderID(m),fe=l.getFragmentShaderID(m);let he=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),Xe=b.isInstancedMesh===!0,Ee=b.isBatchedMesh===!0,se=!!m.map,te=!!m.matcap,ie=!!z,le=!!m.aoMap,M=!!m.lightMap,S=!!m.bumpMap,k=!!m.normalMap,H=!!m.displacementMap,E=!!m.emissiveMap,D=!!m.metalnessMap,T=!!m.roughnessMap,O=m.anisotropy>0,J=m.clearcoat>0,Se=m.dispersion>0,X=m.iridescence>0,y=m.sheen>0,w=m.transmission>0,P=O&&!!m.anisotropyMap,Z=J&&!!m.clearcoatMap,re=J&&!!m.clearcoatNormalMap,ne=J&&!!m.clearcoatRoughnessMap,ue=X&&!!m.iridescenceMap,oe=X&&!!m.iridescenceThicknessMap,Ce=y&&!!m.sheenColorMap,U=y&&!!m.sheenRoughnessMap,G=!!m.specularMap,ee=!!m.specularColorMap,me=!!m.specularIntensityMap,V=w&&!!m.transmissionMap,Q=w&&!!m.thicknessMap,Y=!!m.gradientMap,xe=!!m.alphaMap,Te=m.alphaTest>0,Ne=!!m.alphaHash,_e=!!m.extensions,ye=0;m.toneMapped&&(he!==null&&he.isXRRenderTarget!==!0||(ye=i.toneMapping));let B={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:K,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:fe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&b._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&b.instanceColor!==null,instancingMorph:Xe&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Cr,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:te,envMap:ie,envMapMode:ie&&z.mapping,envMapCubeUVHeight:C,aoMap:le,lightMap:M,bumpMap:S,normalMap:k,displacementMap:d&&H,emissiveMap:E,normalMapObjectSpace:k&&m.normalMapType===1,normalMapTangentSpace:k&&m.normalMapType===0,metalnessMap:D,roughnessMap:T,anisotropy:O,anisotropyMap:P,clearcoat:J,clearcoatMap:Z,clearcoatNormalMap:re,clearcoatRoughnessMap:ne,dispersion:Se,iridescence:X,iridescenceMap:ue,iridescenceThicknessMap:oe,sheen:y,sheenColorMap:Ce,sheenRoughnessMap:U,specularMap:G,specularColorMap:ee,specularIntensityMap:me,transmission:w,transmissionMap:V,thicknessMap:Q,gradientMap:Y,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:xe,alphaTest:Te,alphaHash:Ne,combine:m.combine,mapUv:se&&_(m.map.channel),aoMapUv:le&&_(m.aoMap.channel),lightMapUv:M&&_(m.lightMap.channel),bumpMapUv:S&&_(m.bumpMap.channel),normalMapUv:k&&_(m.normalMap.channel),displacementMapUv:H&&_(m.displacementMap.channel),emissiveMapUv:E&&_(m.emissiveMap.channel),metalnessMapUv:D&&_(m.metalnessMap.channel),roughnessMapUv:T&&_(m.roughnessMap.channel),anisotropyMapUv:P&&_(m.anisotropyMap.channel),clearcoatMapUv:Z&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:U&&_(m.sheenRoughnessMap.channel),specularMapUv:G&&_(m.specularMap.channel),specularColorMapUv:ee&&_(m.specularColorMap.channel),specularIntensityMapUv:me&&_(m.specularIntensityMap.channel),transmissionMapUv:V&&_(m.transmissionMap.channel),thicknessMapUv:Q&&_(m.thicknessMap.channel),alphaMapUv:xe&&_(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(k||O),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!R.attributes.uv&&(se||xe),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:b.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Me,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:E&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:_e&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&m.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)})(g,m),(function(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let v=kn[g];x=rd.clone(v.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let v=0,b=h.length;v<b;v++){let I=h[v];if(I.cacheKey===g){x=I,++x.usedTimes;break}}return x===void 0&&(x=new gp(i,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function xp(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nh(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||yp),n.length>1&&n.sort(o||th),r.length>1&&r.sort(o||th)}}}function bp(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new nh,i.set(e,[r])):t>=n.length?(r=new nh,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Mp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L}}return i[e.id]=t,t}}}var Sp=0;function wp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tp(i){let e=new Mp,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new L);let r=new L,s=new rt,a=new rt;return{setup:function(o){let l=0,c=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,d=0,p=0,f=0,_=0,m=0,g=0,x=0,v=0,b=0,I=0;o.sort(wp);for(let F=0,z=o.length;F<z;F++){let C=o[F],q=C.color,$=C.intensity,j=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=q.r*$,c+=q.g*$,h+=q.b*$;else if(C.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(C.sh.coefficients[K],$);I++}else if(C.isDirectionalLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let de=C.shadow,fe=t.get(C);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,n.directionalShadow[u]=fe,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=C.shadow.matrix,m++}n.directional[u]=K,u++}else if(C.isSpotLight){let K=e.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(q).multiplyScalar($),K.distance=j,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,n.spot[p]=K;let de=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,de.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[p]=de.matrix,C.castShadow){let fe=t.get(C);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,n.spotShadow[p]=fe,n.spotShadowMap[p]=W,x++}p++}else if(C.isRectAreaLight){let K=e.get(C);K.color.copy(q).multiplyScalar($),K.halfWidth.set(.5*C.width,0,0),K.halfHeight.set(0,.5*C.height,0),n.rectArea[f]=K,f++}else if(C.isPointLight){let K=e.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let de=C.shadow,fe=t.get(C);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,fe.shadowCameraNear=de.camera.near,fe.shadowCameraFar=de.camera.far,n.pointShadow[d]=fe,n.pointShadowMap[d]=W,n.pointShadowMatrix[d]=C.shadow.matrix,g++}n.point[d]=K,d++}else if(C.isHemisphereLight){let K=e.get(C);K.skyColor.copy(C.color).multiplyScalar($),K.groundColor.copy(C.groundColor).multiplyScalar($),n.hemi[_]=K,_++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let R=n.hash;R.directionalLength===u&&R.pointLength===d&&R.spotLength===p&&R.rectAreaLength===f&&R.hemiLength===_&&R.numDirectionalShadows===m&&R.numPointShadows===g&&R.numSpotShadows===x&&R.numSpotMaps===v&&R.numLightProbes===I||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,R.directionalLength=u,R.pointLength=d,R.spotLength=p,R.rectAreaLength=f,R.hemiLength=_,R.numDirectionalShadows=m,R.numPointShadows=g,R.numSpotShadows=x,R.numSpotMaps=v,R.numLightProbes=I,n.version=Sp++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let _=0,m=o.length;_<m;_++){let g=o[_];if(g.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function ih(i){let e=new Tp(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Ep(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new ih(i),e.set(t,[s])):n>=r.length?(s=new ih(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var rl=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ap(i,e,t){let n=new Qr,r=new Ae,s=new Ae,a=new It,o=new rl({depthPacking:3201}),l=new sl,c={},h=t.maxTextureSize,u={[pu]:1,[Hl]:0,[pa]:2},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new bt;f.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Gt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(R,F){let z=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(F,null,z,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(F,null,z,p,_,null)}function v(R,F,z,C){let q=null,$=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if($!==void 0)q=$;else if(q=z.isPointLight===!0?l:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let j=q.uuid,W=F.uuid,K=c[j];K===void 0&&(K={},c[j]=K);let de=K[W];de===void 0&&(de=q.clone(),K[W]=de,F.addEventListener("dispose",I)),q=de}return q.visible=F.visible,q.wireframe=F.wireframe,q.side=C===3?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:u[F.side],q.alphaMap=F.alphaMap,q.alphaTest=F.alphaTest,q.map=F.map,q.clipShadows=F.clipShadows,q.clippingPlanes=F.clippingPlanes,q.clipIntersection=F.clipIntersection,q.displacementMap=F.displacementMap,q.displacementScale=F.displacementScale,q.displacementBias=F.displacementBias,q.wireframeLinewidth=F.wireframeLinewidth,q.linewidth=F.linewidth,z.isPointLight===!0&&q.isMeshDistanceMaterial===!0&&(i.properties.get(q).light=z),q}function b(R,F,z,C,q){if(R.visible===!1)return;if(R.layers.test(F.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&q===3)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let j=e.update(R),W=R.material;if(Array.isArray(W)){let K=j.groups;for(let de=0,fe=K.length;de<fe;de++){let Me=K[de],he=W[Me.materialIndex];if(he&&he.visible){let Oe=v(R,he,C,q);R.onBeforeShadow(i,R,F,z,j,Oe,Me),i.renderBufferDirect(z,null,j,Oe,R,Me),R.onAfterShadow(i,R,F,z,j,Oe,Me)}}}else if(W.visible){let K=v(R,W,C,q);R.onBeforeShadow(i,R,F,z,j,K,null),i.renderBufferDirect(z,null,j,K,R,null),R.onAfterShadow(i,R,F,z,j,K,null)}}let $=R.children;for(let j=0,W=$.length;j<W;j++)b($[j],F,z,C,q)}function I(R){R.target.removeEventListener("dispose",I);for(let F in c){let z=c[F],C=R.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}this.render=function(R,F,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let C=i.getRenderTarget(),q=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),j=i.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let W=g!==3&&this.type===3,K=g===3&&this.type!==3;for(let de=0,fe=R.length;de<fe;de++){let Me=R[de],he=Me.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let Oe=he.getFrameExtents();if(r.multiply(Oe),s.copy(he.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Oe.x),r.x=s.x*Oe.x,he.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Oe.y),r.y=s.y*Oe.y,he.mapSize.y=s.y)),he.map===null||W===!0||K===!0){let Ee=this.type!==3?{minFilter:In,magFilter:In}:{};he.map!==null&&he.map.dispose(),he.map=new Tn(r.x,r.y,Ee),he.map.texture.name=Me.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let Xe=he.getViewportCount();for(let Ee=0;Ee<Xe;Ee++){let se=he.getViewport(Ee);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),j.viewport(a),he.updateMatrices(Me,Ee),n=he.getFrustum(),b(F,z,he.camera,Me,this.type)}he.isPointLightShadow!==!0&&this.type===3&&x(he,z),he.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,q,$)}}var Rp={[Ru]:1,[Pu]:6,[Iu]:7,[Lu]:5,[Cu]:0,[Uu]:2,[Nu]:4,[Du]:3};function Cp(i,e){let t=new function(){let T=!1,O=new It,J=null,Se=new It(0,0,0,0);return{setMask:function(X){J===X||T||(i.colorMask(X,X,X,X),J=X)},setLocked:function(X){T=X},setClear:function(X,y,w,P,Z){Z===!0&&(X*=P,y*=P,w*=P),O.set(X,y,w,P),Se.equals(O)===!1&&(i.clearColor(X,y,w,P),Se.copy(O))},reset:function(){T=!1,J=null,Se.set(-1,0,0,0)}}},n=new function(){let T=!1,O=!1,J=null,Se=null,X=null;return{setReversed:function(y){if(O!==y){let w=e.get("EXT_clip_control");O?w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT):w.clipControlEXT(w.LOWER_LEFT_EXT,w.NEGATIVE_ONE_TO_ONE_EXT);let P=X;X=null,this.setClear(P)}O=y},getReversed:function(){return O},setTest:function(y){y?ie(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(y){J===y||T||(i.depthMask(y),J=y)},setFunc:function(y){if(O&&(y=Rp[y]),Se!==y){switch(y){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}Se=y}},setLocked:function(y){T=y},setClear:function(y){X!==y&&(O&&(y=1-y),i.clearDepth(y),X=y)},reset:function(){T=!1,J=null,Se=null,X=null,O=!1}}},r=new function(){let T=!1,O=null,J=null,Se=null,X=null,y=null,w=null,P=null,Z=null;return{setTest:function(re){T||(re?ie(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(re){O===re||T||(i.stencilMask(re),O=re)},setFunc:function(re,ne,ue){J===re&&Se===ne&&X===ue||(i.stencilFunc(re,ne,ue),J=re,Se=ne,X=ue)},setOp:function(re,ne,ue){y===re&&w===ne&&P===ue||(i.stencilOp(re,ne,ue),y=re,w=ne,P=ue)},setLocked:function(re){T=re},setClear:function(re){Z!==re&&(i.clearStencil(re),Z=re)},reset:function(){T=!1,O=null,J=null,Se=null,X=null,y=null,w=null,P=null,Z=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,_=null,m=null,g=null,x=null,v=null,b=new tt(0,0,0),I=0,R=!1,F=null,z=null,C=null,q=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(de)[1]),W=K>=1):de.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),W=K>=2);let fe=null,Me={},he=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Xe=new It().fromArray(he),Ee=new It().fromArray(Oe);function se(T,O,J,Se){let X=new Uint8Array(4),y=i.createTexture();i.bindTexture(T,y),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let w=0;w<J;w++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(O+w,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return y}let te={};function ie(T){o[T]!==!0&&(i.enable(T),o[T]=!0)}function le(T){o[T]!==!1&&(i.disable(T),o[T]=!1)}te[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ie(i.DEPTH_TEST),n.setFunc(3),H(!1),E(1),ie(i.CULL_FACE),k(0);let M={[Ni]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[mu]:i.FUNC_REVERSE_SUBTRACT};M[103]=i.MIN,M[104]=i.MAX;let S={[gu]:i.ZERO,[fa]:i.ONE,[_u]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[wu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function k(T,O,J,Se,X,y,w,P,Z,re){if(T!==0){if(d===!1&&(ie(i.BLEND),d=!0),T===5)X=X||O,y=y||J,w=w||Se,O===f&&X===g||(i.blendEquationSeparate(M[O],M[X]),f=O,g=X),J===_&&Se===m&&y===x&&w===v||(i.blendFuncSeparate(S[J],S[Se],S[y],S[w]),_=J,m=Se,x=y,v=w),P.equals(b)!==!1&&Z===I||(i.blendColor(P.r,P.g,P.b,Z),b.copy(P),I=Z),p=T,R=!1;else if(T!==p||re!==R){if(f===Ni&&g===Ni||(i.blendEquation(i.FUNC_ADD),f=Ni,g=Ni),re)switch(T){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}_=null,m=null,x=null,v=null,b.set(0,0,0),I=0,p=T,R=re}}else d===!0&&(le(i.BLEND),d=!1)}function H(T){F!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),F=T)}function E(T){T!==0?(ie(i.CULL_FACE),T!==z&&(T===1?i.cullFace(i.BACK):T===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),z=T}function D(T,O,J){T?(ie(i.POLYGON_OFFSET_FILL),q===O&&$===J||(i.polygonOffset(O,J),q=O,$=J)):le(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ie,disable:le,bindFramebuffer:function(T,O){return l[T]!==O&&(i.bindFramebuffer(T,O),l[T]=O,T===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=O),T===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(T,O){let J=h,Se=!1;if(T){J=c.get(O),J===void 0&&(J=[],c.set(O,J));let X=T.textures;if(J.length!==X.length||J[0]!==i.COLOR_ATTACHMENT0){for(let y=0,w=X.length;y<w;y++)J[y]=i.COLOR_ATTACHMENT0+y;J.length=X.length,Se=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Se=!0);Se&&i.drawBuffers(J)},useProgram:function(T){return u!==T&&(i.useProgram(T),u=T,!0)},setBlending:k,setMaterial:function(T,O){T.side===2?le(i.CULL_FACE):ie(i.CULL_FACE);let J=T.side===1;O&&(J=!J),H(J),T.blending===1&&T.transparent===!1?k(0):k(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),n.setFunc(T.depthFunc),n.setTest(T.depthTest),n.setMask(T.depthWrite),t.setMask(T.colorWrite);let Se=T.stencilWrite;r.setTest(Se),Se&&(r.setMask(T.stencilWriteMask),r.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),r.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),D(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:E,setLineWidth:function(T){T!==C&&(W&&i.lineWidth(T),C=T)},setPolygonOffset:D,setScissorTest:function(T){T?ie(i.SCISSOR_TEST):le(i.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=i.TEXTURE0+j-1),fe!==T&&(i.activeTexture(T),fe=T)},bindTexture:function(T,O,J){J===void 0&&(J=fe===null?i.TEXTURE0+j-1:fe);let Se=Me[J];Se===void 0&&(Se={type:void 0,texture:void 0},Me[J]=Se),Se.type===T&&Se.texture===O||(fe!==J&&(i.activeTexture(J),fe=J),i.bindTexture(T,O||te[T]),Se.type=T,Se.texture=O)},unbindTexture:function(){let T=Me[fe];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,O){let J=a.get(O);J===void 0&&(J=new WeakMap,a.set(O,J));let Se=J.get(T);Se===void 0&&(Se=i.getUniformBlockIndex(O,T.name),J.set(T,Se))},uniformBlockBinding:function(T,O){let J=a.get(O).get(T);s.get(O)!==J&&(i.uniformBlockBinding(O,J,T.__bindingPointIndex),s.set(O,J))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){Xe.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Xe.copy(T))},viewport:function(T){Ee.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Ee.copy(T))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},fe=null,Me={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,_=null,m=null,g=null,x=null,v=null,b=new tt(0,0,0),I=0,R=!1,F=null,z=null,C=null,q=null,$=null,Xe.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function rh(i,e,t,n){let r=(function(s){switch(s){case _i:case xh:return{byteLength:1,components:1};case Zr:case yh:case ls:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Fi:case Vl:case ni:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Mh:case wh:return i*e;case Th:return i*e*2;case Eh:case jl:return i*e/r.components*r.byteLength;case Ah:case Xl:return i*e*2/r.components*r.byteLength;case Sh:return i*e*3/r.components*r.byteLength;case zn:case ql:return i*e*4/r.components*r.byteLength;case zs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case xo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ws:case zo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rh:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,S){return p?new OffscreenCanvas(M,S):qs("canvas")}function _(M,S,k){let H=1,E=le(M);if((E.width>k||E.height>k)&&(H=k/Math.max(E.width,E.height)),H<1){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let D=Math.floor(H*E.width),T=Math.floor(H*E.height);u===void 0&&(u=f(D,T));let O=S?f(D,T):u;return O.width=D,O.height=T,O.getContext("2d").drawImage(M,0,0,D,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+D+"x"+T+")."),O}return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),M}return M}function m(M){return M.generateMipmaps}function g(M){i.generateMipmap(M)}function x(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(M,S,k,H,E=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let D=S;if(S===i.RED&&(k===i.FLOAT&&(D=i.R32F),k===i.HALF_FLOAT&&(D=i.R16F),k===i.UNSIGNED_BYTE&&(D=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(D=i.R8UI),k===i.UNSIGNED_SHORT&&(D=i.R16UI),k===i.UNSIGNED_INT&&(D=i.R32UI),k===i.BYTE&&(D=i.R8I),k===i.SHORT&&(D=i.R16I),k===i.INT&&(D=i.R32I)),S===i.RG&&(k===i.FLOAT&&(D=i.RG32F),k===i.HALF_FLOAT&&(D=i.RG16F),k===i.UNSIGNED_BYTE&&(D=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(D=i.RG8UI),k===i.UNSIGNED_SHORT&&(D=i.RG16UI),k===i.UNSIGNED_INT&&(D=i.RG32UI),k===i.BYTE&&(D=i.RG8I),k===i.SHORT&&(D=i.RG16I),k===i.INT&&(D=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(D=i.RGB8UI),k===i.UNSIGNED_SHORT&&(D=i.RGB16UI),k===i.UNSIGNED_INT&&(D=i.RGB32UI),k===i.BYTE&&(D=i.RGB8I),k===i.SHORT&&(D=i.RGB16I),k===i.INT&&(D=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),k===i.UNSIGNED_INT&&(D=i.RGBA32UI),k===i.BYTE&&(D=i.RGBA8I),k===i.SHORT&&(D=i.RGBA16I),k===i.INT&&(D=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),S===i.RGBA){let T=E?ga:mt.getTransfer(H);k===i.FLOAT&&(D=i.RGBA32F),k===i.HALF_FLOAT&&(D=i.RGBA16F),k===i.UNSIGNED_BYTE&&(D=T===At?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return D!==i.R16F&&D!==i.R32F&&D!==i.RG16F&&D!==i.RG32F&&D!==i.RGBA16F&&D!==i.RGBA32F||e.get("EXT_color_buffer_float"),D}function b(M,S){let k;return M?S===null||S===Fi||S===yr?k=i.DEPTH24_STENCIL8:S===ni?k=i.DEPTH32F_STENCIL8:S===Zr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fi||S===yr?k=i.DEPTH_COMPONENT24:S===ni?k=i.DEPTH_COMPONENT32F:S===Zr&&(k=i.DEPTH_COMPONENT16),k}function I(M,S){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==In&&M.minFilter!==ti?Math.log2(Math.max(S.width,S.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?S.mipmaps.length:1}function R(M){let S=M.target;S.removeEventListener("dispose",R),(function(k){let H=n.get(k);if(H.__webglInit===void 0)return;let E=k.source,D=d.get(E);if(D){let T=D[H.__cacheKey];T.usedTimes--,T.usedTimes===0&&z(k),Object.keys(D).length===0&&d.delete(E)}n.remove(k)})(S),S.isVideoTexture&&h.delete(S)}function F(M){let S=M.target;S.removeEventListener("dispose",F),(function(k){let H=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(H.__webglFramebuffer[D]))for(let T=0;T<H.__webglFramebuffer[D].length;T++)i.deleteFramebuffer(H.__webglFramebuffer[D][T]);else i.deleteFramebuffer(H.__webglFramebuffer[D]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[D])}else{if(Array.isArray(H.__webglFramebuffer))for(let D=0;D<H.__webglFramebuffer.length;D++)i.deleteFramebuffer(H.__webglFramebuffer[D]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let D=0;D<H.__webglColorRenderbuffer.length;D++)H.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[D]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let E=k.textures;for(let D=0,T=E.length;D<T;D++){let O=n.get(E[D]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(E[D])}n.remove(k)})(S)}function z(M){let S=n.get(M);i.deleteTexture(S.__webglTexture);let k=M.source;delete d.get(k)[S.__cacheKey],a.memory.textures--}let C=0;function q(M,S){let k=n.get(M);if(M.isVideoTexture&&(function(H){let E=a.render.frame;h.get(H)!==E&&(h.set(H,E),H.update())})(M),M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){let H=M.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void fe(k,M,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}let $={[xr]:i.REPEAT,[Yr]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},j={[In]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[ds]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[dr]:i.LINEAR_MIPMAP_LINEAR},W={[Bu]:i.NEVER,[Wu]:i.ALWAYS,[Fu]:i.LESS,[zu]:i.LEQUAL,[ku]:i.EQUAL,[Gu]:i.GEQUAL,[Hu]:i.GREATER,[Vu]:i.NOTEQUAL};function K(M,S){if(S.type!==ni||e.has("OES_texture_float_linear")!==!1||S.magFilter!==ti&&S.magFilter!==Ua&&S.magFilter!==ds&&S.magFilter!==dr&&S.minFilter!==ti&&S.minFilter!==Ua&&S.minFilter!==ds&&S.minFilter!==dr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,$[S.wrapT]),M!==i.TEXTURE_3D&&M!==i.TEXTURE_2D_ARRAY||i.texParameteri(M,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,j[S.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==ds&&S.minFilter!==dr||S.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function de(M,S){let k=!1;M.__webglInit===void 0&&(M.__webglInit=!0,S.addEventListener("dispose",R));let H=S.source,E=d.get(H);E===void 0&&(E={},d.set(H,E));let D=(function(T){let O=[];return O.push(T.wrapS),O.push(T.wrapT),O.push(T.wrapR||0),O.push(T.magFilter),O.push(T.minFilter),O.push(T.anisotropy),O.push(T.internalFormat),O.push(T.format),O.push(T.type),O.push(T.generateMipmaps),O.push(T.premultiplyAlpha),O.push(T.flipY),O.push(T.unpackAlignment),O.push(T.colorSpace),O.join()})(S);if(D!==M.__cacheKey){E[D]===void 0&&(E[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),E[D].usedTimes++;let T=E[M.__cacheKey];T!==void 0&&(E[M.__cacheKey].usedTimes--,T.usedTimes===0&&z(S)),M.__cacheKey=D,M.__webglTexture=E[D].texture}return k}function fe(M,S,k){let H=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(H=i.TEXTURE_3D);let E=de(M,S),D=S.source;t.bindTexture(H,M.__webglTexture,i.TEXTURE0+k);let T=n.get(D);if(D.version!==T.__version||E===!0){t.activeTexture(i.TEXTURE0+k);let O=mt.getPrimaries(mt.workingColorSpace),J=S.colorSpace===hr?null:mt.getPrimaries(S.colorSpace),Se=S.colorSpace===hr||O===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let X=_(S.image,!1,r.maxTextureSize);X=ie(S,X);let y=s.convert(S.format,S.colorSpace),w=s.convert(S.type),P,Z=v(S.internalFormat,y,w,S.colorSpace,S.isVideoTexture);K(H,S);let re=S.mipmaps,ne=S.isVideoTexture!==!0,ue=T.__version===void 0||E===!0,oe=D.dataReady,Ce=I(S,X);if(S.isDepthTexture)Z=b(S.format===br,S.type),ue&&(ne?t.texStorage2D(i.TEXTURE_2D,1,Z,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Z,X.width,X.height,0,y,w,null));else if(S.isDataTexture)if(re.length>0){ne&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Z,re[0].width,re[0].height);for(let U=0,G=re.length;U<G;U++)P=re[U],ne?oe&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,P.width,P.height,y,w,P.data):t.texImage2D(i.TEXTURE_2D,U,Z,P.width,P.height,0,y,w,P.data);S.generateMipmaps=!1}else ne?(ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Z,X.width,X.height),oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X.width,X.height,y,w,X.data)):t.texImage2D(i.TEXTURE_2D,0,Z,X.width,X.height,0,y,w,X.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Z,re[0].width,re[0].height,X.depth);for(let U=0,G=re.length;U<G;U++)if(P=re[U],S.format!==zn)if(y!==null)if(ne){if(oe)if(S.layerUpdates.size>0){let ee=rh(P.width,P.height,S.format,S.type);for(let me of S.layerUpdates){let V=P.data.subarray(me*ee/P.data.BYTES_PER_ELEMENT,(me+1)*ee/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,me,P.width,P.height,1,y,V)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,P.width,P.height,X.depth,y,P.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,Z,P.width,P.height,X.depth,0,P.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,P.width,P.height,X.depth,y,w,P.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,Z,P.width,P.height,X.depth,0,y,w,P.data)}else{ne&&ue&&t.texStorage2D(i.TEXTURE_2D,Ce,Z,re[0].width,re[0].height);for(let U=0,G=re.length;U<G;U++)P=re[U],S.format!==zn?y!==null?ne?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,P.width,P.height,y,P.data):t.compressedTexImage2D(i.TEXTURE_2D,U,Z,P.width,P.height,0,P.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?oe&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,P.width,P.height,y,w,P.data):t.texImage2D(i.TEXTURE_2D,U,Z,P.width,P.height,0,y,w,P.data)}else if(S.isDataArrayTexture)if(ne){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Z,X.width,X.height,X.depth),oe)if(S.layerUpdates.size>0){let U=rh(X.width,X.height,S.format,S.type);for(let G of S.layerUpdates){let ee=X.data.subarray(G*U/X.data.BYTES_PER_ELEMENT,(G+1)*U/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,X.width,X.height,1,y,w,ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,y,w,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,X.width,X.height,X.depth,0,y,w,X.data);else if(S.isData3DTexture)ne?(ue&&t.texStorage3D(i.TEXTURE_3D,Ce,Z,X.width,X.height,X.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,y,w,X.data)):t.texImage3D(i.TEXTURE_3D,0,Z,X.width,X.height,X.depth,0,y,w,X.data);else if(S.isFramebufferTexture){if(ue)if(ne)t.texStorage2D(i.TEXTURE_2D,Ce,Z,X.width,X.height);else{let U=X.width,G=X.height;for(let ee=0;ee<Ce;ee++)t.texImage2D(i.TEXTURE_2D,ee,Z,U,G,0,y,w,null),U>>=1,G>>=1}}else if(re.length>0){if(ne&&ue){let U=le(re[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Z,U.width,U.height)}for(let U=0,G=re.length;U<G;U++)P=re[U],ne?oe&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,y,w,P):t.texImage2D(i.TEXTURE_2D,U,Z,y,w,P);S.generateMipmaps=!1}else if(ne){if(ue){let U=le(X);t.texStorage2D(i.TEXTURE_2D,Ce,Z,U.width,U.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,y,w,X)}else t.texImage2D(i.TEXTURE_2D,0,Z,y,w,X);m(S)&&g(H),T.__version=D.version,S.onUpdate&&S.onUpdate(S)}M.__version=S.version}function Me(M,S,k,H,E,D){let T=s.convert(k.format,k.colorSpace),O=s.convert(k.type),J=v(k.internalFormat,T,O,k.colorSpace),Se=n.get(S),X=n.get(k);if(X.__renderTarget=S,!Se.__hasExternalTextures){let y=Math.max(1,S.width>>D),w=Math.max(1,S.height>>D);E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?t.texImage3D(E,D,J,y,w,S.depth,0,T,O,null):t.texImage2D(E,D,J,y,w,0,T,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,E,X.__webglTexture,0,se(S)):(E===i.TEXTURE_2D||E>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,E,X.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(M,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,M),S.depthBuffer){let H=S.depthTexture,E=H&&H.isDepthTexture?H.type:null,D=b(S.stencilBuffer,E),T=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=se(S);te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,D,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,D,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,D,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,T,i.RENDERBUFFER,M)}else{let H=S.textures;for(let E=0;E<H.length;E++){let D=H[E],T=s.convert(D.format,D.colorSpace),O=s.convert(D.type),J=v(D.internalFormat,T,O,D.colorSpace),Se=se(S);k&&te(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,J,S.width,S.height):te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(M){let S=n.get(M),k=M.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==M.depthTexture){let H=M.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),H){let E=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,H.removeEventListener("dispose",E)};H.addEventListener("dispose",E),S.__depthDisposeCallback=E}S.__boundDepthTexture=H}if(M.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");(function(H,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(E.depthTexture);D.__renderTarget=E,D.__webglTexture&&E.depthTexture.image.width===E.width&&E.depthTexture.image.height===E.height||(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);let T=D.__webglTexture,O=se(E);if(E.depthTexture.format===Kr)te(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,T,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,T,0);else{if(E.depthTexture.format!==br)throw new Error("Unknown depthTexture format");te(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,T,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,T,0)}})(S.__webglFramebuffer,M)}else if(k){S.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[H]),S.__webglDepthbuffer[H]===void 0)S.__webglDepthbuffer[H]=i.createRenderbuffer(),he(S.__webglDepthbuffer[H],M,!1);else{let E=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=S.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,D)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),he(S.__webglDepthbuffer,M,!1);else{let H=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,E),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,E)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Xe=[],Ee=[];function se(M){return Math.min(r.maxSamples,M.samples)}function te(M){let S=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ie(M,S){let k=M.colorSpace,H=M.format,E=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||k!==Cr&&k!==hr&&(mt.getTransfer(k)===At?H===zn&&E===_i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function le(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=function(){let M=C;return M>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+r.maxTextures),C+=1,M},this.resetTextureUnits=function(){C=0},this.setTexture2D=q,this.setTexture2DArray=function(M,S){let k=n.get(M);M.version>0&&k.__version!==M.version?fe(k,M,S):t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)},this.setTexture3D=function(M,S){let k=n.get(M);M.version>0&&k.__version!==M.version?fe(k,M,S):t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)},this.setTextureCube=function(M,S){let k=n.get(M);M.version>0&&k.__version!==M.version?(function(H,E,D){if(E.image.length!==6)return;let T=de(H,E),O=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+D);let J=n.get(O);if(O.version!==J.__version||T===!0){t.activeTexture(i.TEXTURE0+D);let Se=mt.getPrimaries(mt.workingColorSpace),X=E.colorSpace===hr?null:mt.getPrimaries(E.colorSpace),y=E.colorSpace===hr||Se===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,y);let w=E.isCompressedTexture||E.image[0].isCompressedTexture,P=E.image[0]&&E.image[0].isDataTexture,Z=[];for(let V=0;V<6;V++)Z[V]=w||P?P?E.image[V].image:E.image[V]:_(E.image[V],!0,r.maxCubemapSize),Z[V]=ie(E,Z[V]);let re=Z[0],ne=s.convert(E.format,E.colorSpace),ue=s.convert(E.type),oe=v(E.internalFormat,ne,ue,E.colorSpace),Ce=E.isVideoTexture!==!0,U=J.__version===void 0||T===!0,G=O.dataReady,ee,me=I(E,re);if(K(i.TEXTURE_CUBE_MAP,E),w){Ce&&U&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,oe,re.width,re.height);for(let V=0;V<6;V++){ee=Z[V].mipmaps;for(let Q=0;Q<ee.length;Q++){let Y=ee[Q];E.format!==zn?ne!==null?Ce?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q,0,0,Y.width,Y.height,ne,Y.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q,oe,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q,0,0,Y.width,Y.height,ne,ue,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q,oe,Y.width,Y.height,0,ne,ue,Y.data)}}}else{if(ee=E.mipmaps,Ce&&U){ee.length>0&&me++;let V=le(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,oe,V.width,V.height)}for(let V=0;V<6;V++)if(P){Ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Z[V].width,Z[V].height,ne,ue,Z[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,oe,Z[V].width,Z[V].height,0,ne,ue,Z[V].data);for(let Q=0;Q<ee.length;Q++){let Y=ee[Q].image[V].image;Ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q+1,0,0,Y.width,Y.height,ne,ue,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q+1,oe,Y.width,Y.height,0,ne,ue,Y.data)}}else{Ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ne,ue,Z[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,oe,ne,ue,Z[V]);for(let Q=0;Q<ee.length;Q++){let Y=ee[Q];Ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q+1,0,0,ne,ue,Y.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q+1,oe,ne,ue,Y.image[V])}}}m(E)&&g(i.TEXTURE_CUBE_MAP),J.__version=O.version,E.onUpdate&&E.onUpdate(E)}H.__version=E.version})(k,M,S):t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)},this.rebindTextures=function(M,S,k){let H=n.get(M);S!==void 0&&Me(H.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Oe(M)},this.setupRenderTarget=function(M){let S=M.texture,k=n.get(M),H=n.get(S);M.addEventListener("dispose",F);let E=M.textures,D=M.isWebGLCubeRenderTarget===!0,T=E.length>1;if(T||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=S.version,a.memory.textures++),D){k.__webglFramebuffer=[];for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[O]=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[O][J]=i.createFramebuffer()}else k.__webglFramebuffer[O]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let O=0;O<S.mipmaps.length;O++)k.__webglFramebuffer[O]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(T)for(let O=0,J=E.length;O<J;O++){let Se=n.get(E[O]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&te(M)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let O=0;O<E.length;O++){let J=E[O];k.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[O]);let Se=s.convert(J.format,J.colorSpace),X=s.convert(J.type),y=v(J.internalFormat,Se,X,J.colorSpace,M.isXRRenderTarget===!0),w=se(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,w,y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,k.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),he(k.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),K(i.TEXTURE_CUBE_MAP,S);for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Me(k.__webglFramebuffer[O][J],M,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J);else Me(k.__webglFramebuffer[O],M,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let O=0,J=E.length;O<J;O++){let Se=E[O],X=n.get(Se);t.bindTexture(i.TEXTURE_2D,X.__webglTexture),K(i.TEXTURE_2D,Se),Me(k.__webglFramebuffer,M,Se,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),m(Se)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(O=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,H.__webglTexture),K(O,S),S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Me(k.__webglFramebuffer[J],M,S,i.COLOR_ATTACHMENT0,O,J);else Me(k.__webglFramebuffer,M,S,i.COLOR_ATTACHMENT0,O,0);m(S)&&g(O),t.unbindTexture()}M.depthBuffer&&Oe(M)},this.updateRenderTargetMipmap=function(M){let S=M.textures;for(let k=0,H=S.length;k<H;k++){let E=S[k];if(m(E)){let D=x(M),T=n.get(E).__webglTexture;t.bindTexture(D,T),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(M){if(M.samples>0){if(te(M)===!1){let S=M.textures,k=M.width,H=M.height,E=i.COLOR_BUFFER_BIT,D=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,T=n.get(M),O=S.length>1;if(O)for(let J=0;J<S.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let J=0;J<S.length;J++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(E|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(E|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,T.__webglColorRenderbuffer[J]);let Se=n.get(S[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,k,H,0,0,k,H,E,i.NEAREST),l===!0&&(Xe.length=0,Ee.length=0,Xe.push(i.COLOR_ATTACHMENT0+J),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Xe.push(D),Ee.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let J=0;J<S.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,T.__webglColorRenderbuffer[J]);let Se=n.get(S[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let S=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=te}function Lp(i,e){return{convert:function(t,n=""){let r,s=mt.getTransfer(n);if(t===_i)return i.UNSIGNED_BYTE;if(t===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(t===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===xh)return i.BYTE;if(t===yh)return i.SHORT;if(t===Zr)return i.UNSIGNED_SHORT;if(t===Vl)return i.INT;if(t===Fi)return i.UNSIGNED_INT;if(t===ni)return i.FLOAT;if(t===ls)return i.HALF_FLOAT;if(t===Mh)return i.ALPHA;if(t===Sh)return i.RGB;if(t===zn)return i.RGBA;if(t===wh)return i.LUMINANCE;if(t===Th)return i.LUMINANCE_ALPHA;if(t===Kr)return i.DEPTH_COMPONENT;if(t===br)return i.DEPTH_STENCIL;if(t===Eh)return i.RED;if(t===jl)return i.RED_INTEGER;if(t===Ah)return i.RG;if(t===Xl)return i.RG_INTEGER;if(t===ql)return i.RGBA_INTEGER;if(t===zs||t===Hs||t===Vs||t===Gs)if(s===At){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===xo||t===yo||t===bo||t===Mo){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===So||t===wo||t===To){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===So||t===wo)return s===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===To)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Eo||t===Ao||t===Ro||t===Co||t===Po||t===Lo||t===Io||t===Do||t===Uo||t===No||t===Oo||t===Bo||t===Fo||t===ko){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Eo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ao)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ro)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Co)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Po)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Lo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Io)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Do)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Uo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===No)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Oo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Bo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Fo)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ko)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ws||t===zo||t===Ho){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ws)return s===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Rh||t===Vo||t===Go||t===Wo){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ws)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===yr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var al=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Hn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Sn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends ri{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,_=new ol,m=t.getContextAttributes(),g=null,x=null,v=[],b=[],I=new Ae,R=null,F=new un;F.viewport=new It;let z=new un;z.viewport=new It;let C=[F,z],q=new al,$=null,j=null;function W(Ee){let se=b.indexOf(Ee.inputSource);if(se===-1)return;let te=v[se];te!==void 0&&(te.update(Ee.inputSource,Ee.frame,c||a),te.dispatchEvent({type:Ee.type,data:Ee.inputSource}))}function K(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",de);for(let Ee=0;Ee<v.length;Ee++){let se=b[Ee];se!==null&&(b[Ee]=null,v[Ee].disconnect(se))}$=null,j=null,_.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,x=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function de(Ee){for(let se=0;se<Ee.removed.length;se++){let te=Ee.removed[se],ie=b.indexOf(te);ie>=0&&(b[ie]=null,v[ie].disconnect(te))}for(let se=0;se<Ee.added.length;se++){let te=Ee.added[se],ie=b.indexOf(te);if(ie===-1){for(let M=0;M<v.length;M++){if(M>=b.length){b.push(te),ie=M;break}if(b[M]===null){b[M]=te,ie=M;break}}if(ie===-1)break}let le=v[ie];le&&le.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ee){let se=v[Ee];return se===void 0&&(se=new jr,v[Ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Ee){let se=v[Ee];return se===void 0&&(se=new jr,v[Ee]=se),se.getGripSpace()},this.getHand=function(Ee){let se=v[Ee];return se===void 0&&(se=new jr,v[Ee]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(Ee){s=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ee){o=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Ee){c=Ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Ee){if(r=Ee,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",K),r.addEventListener("inputsourceschange",de),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Tn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,te=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?br:Kr,te=m.stencil?yr:Fi);let le={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Tn(d.textureWidth,d.textureHeight,{format:zn,type:_i,depthTexture:new Qs(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let fe=new L,Me=new L;function he(Ee,se){se===null?Ee.matrixWorld.copy(Ee.matrix):Ee.matrixWorld.multiplyMatrices(se.matrixWorld,Ee.matrix),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert()}this.updateCamera=function(Ee){if(r===null)return;let se=Ee.near,te=Ee.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(te=_.depthFar)),q.near=z.near=F.near=se,q.far=z.far=F.far=te,$===q.near&&j===q.far||(r.updateRenderState({depthNear:q.near,depthFar:q.far}),$=q.near,j=q.far),F.layers.mask=2|Ee.layers.mask,z.layers.mask=4|Ee.layers.mask,q.layers.mask=F.layers.mask|z.layers.mask;let ie=Ee.parent,le=q.cameras;he(q,ie);for(let M=0;M<le.length;M++)he(le[M],ie);le.length===2?(function(M,S,k){fe.setFromMatrixPosition(S.matrixWorld),Me.setFromMatrixPosition(k.matrixWorld);let H=fe.distanceTo(Me),E=S.projectionMatrix.elements,D=k.projectionMatrix.elements,T=E[14]/(E[10]-1),O=E[14]/(E[10]+1),J=(E[9]+1)/E[5],Se=(E[9]-1)/E[5],X=(E[8]-1)/E[0],y=(D[8]+1)/D[0],w=T*X,P=T*y,Z=H/(-X+y),re=Z*-X;if(S.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(re),M.translateZ(Z),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert(),E[10]===-1)M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let ne=T+Z,ue=O+Z,oe=w-re,Ce=P+(H-re),U=J*O/ue*ne,G=Se*O/ue*ne;M.projectionMatrix.makePerspective(oe,Ce,U,G,ne,ue),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()}})(q,F,z):q.projectionMatrix.copy(F.projectionMatrix),(function(M,S,k){k===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(k.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=2*Jr*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)})(Ee,q,ie)},this.getCamera=function(){return q},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Ee){l=Ee,d!==null&&(d.fixedFoveation=Ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(q)};let Oe=null,Xe=new Ih;Xe.setAnimationLoop((function(Ee,se){if(h=se.getViewerPose(c||a),f=se,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ie=!1;te.length!==q.cameras.length&&(q.cameras.length=0,ie=!0);for(let M=0;M<te.length;M++){let S=te[M],k=null;if(p!==null)k=p.getViewport(S);else{let E=u.getViewSubImage(d,S);k=E.viewport,M===0&&(e.setRenderTargetTextures(x,E.colorTexture,d.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(x))}let H=C[M];H===void 0&&(H=new un,H.layers.enable(M),H.viewport=new It,C[M]=H),H.matrix.fromArray(S.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(S.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(k.x,k.y,k.width,k.height),M===0&&(q.matrix.copy(H.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ie===!0&&q.cameras.push(H)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let M=u.getDepthInformation(te[0]);M&&M.isValid&&M.texture&&_.init(e,M,r.renderState)}}for(let te=0;te<v.length;te++){let ie=b[te],le=v[te];ie!==null&&le!==void 0&&le.update(ie,se,c||a)}Oe&&Oe(Ee,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),f=null})),this.setAnimationLoop=function(Ee){Oe=Ee},this.dispose=function(){}}},Di=new Gn,Dp=new rt;function Up(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Di.copy(l),Di.x*=-1,Di.y*=-1,Di.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),r.envMapRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(Di)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Lh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Np(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let _=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=f[m];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return f[m]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let g=m.uniforms,x=0,v=16;for(let I=0,R=g.length;I<R;I++){let F=Array.isArray(g[I])?g[I]:[g[I]];for(let z=0,C=F.length;z<C;z++){let q=F[z],$=Array.isArray(q.value)?q.value:[q.value];for(let j=0,W=$.length;j<W;j++){let K=c($[j]),de=x%v,fe=de%K.boundary,Me=de+fe;x+=fe,Me!==0&&v-Me<K.storage&&(x+=v-Me),q.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=x,x+=K.storage}}}let b=x%v;b>0&&(x+=v-b),m.__size=x,m.__cache={}})(u),p=(function(m){let g=(function(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=i.createBuffer(),v=m.__size,b=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let _=e.render.frame;s[u.id]!==_&&((function(m){let g=r[m.id],x=m.uniforms,v=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let b=0,I=x.length;b<I;b++){let R=Array.isArray(x[b])?x[b]:[x[b]];for(let F=0,z=R.length;F<z;F++){let C=R[F];if(l(C,b,F,v)===!0){let q=C.__offset,$=Array.isArray(C.value)?C.value:[C.value],j=0;for(let W=0;W<$.length;W++){let K=$[W],de=c(K);typeof K=="number"||typeof K=="boolean"?(C.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,q+j,C.__data)):K.isMatrix3?(C.__data[0]=K.elements[0],C.__data[1]=K.elements[1],C.__data[2]=K.elements[2],C.__data[3]=0,C.__data[4]=K.elements[3],C.__data[5]=K.elements[4],C.__data[6]=K.elements[5],C.__data[7]=0,C.__data[8]=K.elements[6],C.__data[9]=K.elements[7],C.__data[10]=K.elements[8],C.__data[11]=0):(K.toArray(C.__data,j),j+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var ea=class{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=0,this.toneMappingExposure=1;let b=this,I=!1,R=0,F=0,z=null,C=-1,q=null,$=new It,j=new It,W=null,K=new tt(0),de=0,fe=t.width,Me=t.height,he=1,Oe=null,Xe=null,Ee=new It(0,0,fe,Me),se=new It(0,0,fe,Me),te=!1,ie=new Qr,le=!1,M=!1,S=new rt,k=new rt,H=new L,E=new It,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function O(){return z===null?he:1}let J,Se,X,y,w,P,Z,re,ne,ue,oe,Ce,U,G,ee,me,V,Q,Y,xe,Te,Ne,_e,ye,B=n;function ze(A,ce){return t.getContext(A,ce)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),B===null){let ce="webgl2";if(B=ze(ce,A),B===null)throw ze(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Ue(){J=new gd(B),J.init(),Ne=new Lp(B,J),Se=new dd(B,J,e,Ne),X=new Cp(B,J),Se.reverseDepthBuffer&&d&&X.buffers.depth.setReversed(!0),y=new xd(B),w=new xp,P=new Pp(B,J,X,w,Se,Ne,y),Z=new fd(b),re=new md(b),ne=new od(B),_e=new hd(B,ne),ue=new _d(B,ne,y,_e),oe=new bd(B,ue,ne,y),Y=new yd(B,Se,P),me=new pd(w),Ce=new vp(b,Z,re,J,Se,_e,me),U=new Up(b,w),G=new bp,ee=new Ep(J),Q=new cd(b,Z,re,X,oe,p,l),V=new Ap(b,oe,Se),ye=new Np(B,y,Se,X),xe=new ud(B,J,y),Te=new vd(B,J,y),y.programs=Ce.programs,b.capabilities=Se,b.extensions=J,b.properties=w,b.renderLists=G,b.shadowMap=V,b.state=X,b.info=y}Ue();let Ie=new ll(b,B);function Ge(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=y.autoReset,ce=V.enabled,be=V.autoUpdate,we=V.needsUpdate,pe=V.type;Ue(),y.autoReset=A,V.enabled=ce,V.autoUpdate=be,V.needsUpdate=we,V.type=pe}function Qe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ct(A){let ce=A.target;ce.removeEventListener("dispose",Ct),(function(be){(function(we){let pe=w.get(we).programs;pe!==void 0&&(pe.forEach((function(Le){Ce.releaseProgram(Le)})),we.isShaderMaterial&&Ce.releaseShaderCache(we))})(be),w.remove(be)})(ce)}function Mt(A,ce,be){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,xt(A,ce,be),A.side=0,A.needsUpdate=!0,xt(A,ce,be),A.side=2):xt(A,ce,be)}this.xr=Ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(fe,Me,!1))},this.getSize=function(A){return A.set(fe,Me)},this.setSize=function(A,ce,be=!0){Ie.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(fe=A,Me=ce,t.width=Math.floor(A*he),t.height=Math.floor(ce*he),be===!0&&(t.style.width=A+"px",t.style.height=ce+"px"),this.setViewport(0,0,A,ce))},this.getDrawingBufferSize=function(A){return A.set(fe*he,Me*he).floor()},this.setDrawingBufferSize=function(A,ce,be){fe=A,Me=ce,he=be,t.width=Math.floor(A*be),t.height=Math.floor(ce*be),this.setViewport(0,0,A,ce)},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,ce,be,we){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,ce,be,we),X.viewport($.copy(Ee).multiplyScalar(he).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,ce,be,we){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,ce,be,we),X.scissor(j.copy(se).multiplyScalar(he).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){X.setScissorTest(te=A)},this.setOpaqueSort=function(A){Oe=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor.apply(Q,arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha.apply(Q,arguments)},this.clear=function(A=!0,ce=!0,be=!0){let we=0;if(A){let pe=!1;if(z!==null){let Le=z.texture.format;pe=Le===ql||Le===Xl||Le===jl}if(pe){let Le=z.texture.type,je=Le===_i||Le===Fi||Le===Zr||Le===yr||Le===Gl||Le===Wl,Ye=Q.getClearColor(),Ke=Q.getClearAlpha(),nt=Ye.r,st=Ye.g,Ze=Ye.b;je?(f[0]=nt,f[1]=st,f[2]=Ze,f[3]=Ke,B.clearBufferuiv(B.COLOR,0,f)):(_[0]=nt,_[1]=st,_[2]=Ze,_[3]=Ke,B.clearBufferiv(B.COLOR,0,_))}else we|=B.COLOR_BUFFER_BIT}ce&&(we|=B.DEPTH_BUFFER_BIT),be&&(we|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(we)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),G.dispose(),ee.dispose(),w.dispose(),Z.dispose(),re.dispose(),oe.dispose(),_e.dispose(),ye.dispose(),Ce.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",lt),Ie.removeEventListener("sessionend",Vt),Dt.stop()},this.renderBufferDirect=function(A,ce,be,we,pe,Le){ce===null&&(ce=D);let je=pe.isMesh&&pe.matrixWorld.determinant()<0,Ye=(function(dt,Zt,Kt,ot,et){Zt.isScene!==!0&&(Zt=D),P.resetTextureUnits();let fn=Zt.fog,Zi=ot.isMeshStandardMaterial?Zt.environment:null,li=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Cr,qn=(ot.isMeshStandardMaterial?re:Z).get(ot.envMap||Zi),Ki=ot.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,Yn=!!Kt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ci=!!Kt.morphAttributes.position,yn=!!Kt.morphAttributes.normal,Zn=!!Kt.morphAttributes.color,N=0;ot.toneMapped&&(z!==null&&z.isXRRenderTarget!==!0||(N=b.toneMapping));let ve=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,De=ve!==void 0?ve.length:0,ae=w.get(ot),He=g.state.lights;if(le===!0&&(M===!0||dt!==q)){let Pt=dt===q&&ot.id===C;me.setState(ot,dt,Pt)}let ge=!1;ot.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==He.state.version||ae.outputColorSpace!==li||et.isBatchedMesh&&ae.batching===!1?ge=!0:et.isBatchedMesh||ae.batching!==!0?et.isBatchedMesh&&ae.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ae.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ae.instancing===!1?ge=!0:et.isInstancedMesh||ae.instancing!==!0?et.isSkinnedMesh&&ae.skinning===!1?ge=!0:et.isSkinnedMesh||ae.skinning!==!0?et.isInstancedMesh&&ae.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ae.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ae.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ae.instancingMorph===!1&&et.morphTexture!==null||ae.envMap!==qn||ot.fog===!0&&ae.fog!==fn?ge=!0:ae.numClippingPlanes===void 0||ae.numClippingPlanes===me.numPlanes&&ae.numIntersection===me.numIntersection?(ae.vertexAlphas!==Ki||ae.vertexTangents!==Yn||ae.morphTargets!==ci||ae.morphNormals!==yn||ae.morphColors!==Zn||ae.toneMapping!==N||ae.morphTargetsCount!==De)&&(ge=!0):ge=!0:ge=!0:ge=!0:ge=!0:(ge=!0,ae.__version=ot.version);let Be=ae.currentProgram;ge===!0&&(Be=xt(ot,Zt,et));let Fe=!1,Ve=!1,at=!1,Pe=Be.getUniforms(),Je=ae.uniforms;if(X.useProgram(Be.program)&&(Fe=!0,Ve=!0,at=!0),ot.id!==C&&(C=ot.id,Ve=!0),Fe||q!==dt){X.buffers.depth.getReversed()?(S.copy(dt.projectionMatrix),(function(zt){let pt=zt.elements;pt[2]=.5*pt[2]+.5*pt[3],pt[6]=.5*pt[6]+.5*pt[7],pt[10]=.5*pt[10]+.5*pt[11],pt[14]=.5*pt[14]+.5*pt[15]})(S),(function(zt){let pt=zt.elements;pt[11]===-1?(pt[10]=-pt[10]-1,pt[14]=-pt[14]):(pt[10]=-pt[10],pt[14]=1-pt[14])})(S),Pe.setValue(B,"projectionMatrix",S)):Pe.setValue(B,"projectionMatrix",dt.projectionMatrix),Pe.setValue(B,"viewMatrix",dt.matrixWorldInverse);let Pt=Pe.map.cameraPosition;Pt!==void 0&&Pt.setValue(B,H.setFromMatrixPosition(dt.matrixWorld)),Se.logarithmicDepthBuffer&&Pe.setValue(B,"logDepthBufFC",2/(Math.log(dt.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Pe.setValue(B,"isOrthographic",dt.isOrthographicCamera===!0),q!==dt&&(q=dt,Ve=!0,at=!0)}if(et.isSkinnedMesh){Pe.setOptional(B,et,"bindMatrix"),Pe.setOptional(B,et,"bindMatrixInverse");let Pt=et.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Pe.setValue(B,"boneTexture",Pt.boneTexture,P))}et.isBatchedMesh&&(Pe.setOptional(B,et,"batchingTexture"),Pe.setValue(B,"batchingTexture",et._matricesTexture,P),Pe.setOptional(B,et,"batchingIdTexture"),Pe.setValue(B,"batchingIdTexture",et._indirectTexture,P),Pe.setOptional(B,et,"batchingColorTexture"),et._colorsTexture!==null&&Pe.setValue(B,"batchingColorTexture",et._colorsTexture,P));let Lt=Kt.morphAttributes;Lt.position===void 0&&Lt.normal===void 0&&Lt.color===void 0||Y.update(et,Kt,Be),(Ve||ae.receiveShadow!==et.receiveShadow)&&(ae.receiveShadow=et.receiveShadow,Pe.setValue(B,"receiveShadow",et.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Je.envMap.value=qn,Je.flipEnvMap.value=qn.isCubeTexture&&qn.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Zt.environment!==null&&(Je.envMapIntensity.value=Zt.environmentIntensity),Ve&&(Pe.setValue(B,"toneMappingExposure",b.toneMappingExposure),ae.needsLights&&(yt=at,(ct=Je).ambientLightColor.needsUpdate=yt,ct.lightProbe.needsUpdate=yt,ct.directionalLights.needsUpdate=yt,ct.directionalLightShadows.needsUpdate=yt,ct.pointLights.needsUpdate=yt,ct.pointLightShadows.needsUpdate=yt,ct.spotLights.needsUpdate=yt,ct.spotLightShadows.needsUpdate=yt,ct.rectAreaLights.needsUpdate=yt,ct.hemisphereLights.needsUpdate=yt),fn&&ot.fog===!0&&U.refreshFogUniforms(Je,fn),U.refreshMaterialUniforms(Je,ot,he,Me,g.state.transmissionRenderTarget[dt.id]),gr.upload(B,Yt(ae),Je,P));var ct,yt;if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(gr.upload(B,Yt(ae),Je,P),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Pe.setValue(B,"center",et.center),Pe.setValue(B,"modelViewMatrix",et.modelViewMatrix),Pe.setValue(B,"normalMatrix",et.normalMatrix),Pe.setValue(B,"modelMatrix",et.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Pt=ot.uniformsGroups;for(let zt=0,pt=Pt.length;zt<pt;zt++){let Fn=Pt[zt];ye.update(Fn,Be),ye.bind(Fn,Be)}}return Be})(A,ce,be,we,pe);X.setMaterial(we,je);let Ke=be.index,nt=1;if(we.wireframe===!0){if(Ke=ue.getWireframeAttribute(be),Ke===void 0)return;nt=2}let st=be.drawRange,Ze=be.attributes.position,ut=st.start*nt,Ut=(st.start+st.count)*nt;Le!==null&&(ut=Math.max(ut,Le.start*nt),Ut=Math.min(Ut,(Le.start+Le.count)*nt)),Ke!==null?(ut=Math.max(ut,0),Ut=Math.min(Ut,Ke.count)):Ze!=null&&(ut=Math.max(ut,0),Ut=Math.min(Ut,Ze.count));let ft=Ut-ut;if(ft<0||ft===1/0)return;let Nt;_e.setup(pe,we,Ye,be,Ke);let Et=xe;if(Ke!==null&&(Nt=ne.get(Ke),Et=Te,Et.setIndex(Nt)),pe.isMesh)we.wireframe===!0?(X.setLineWidth(we.wireframeLinewidth*O()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(pe.isLine){let dt=we.linewidth;dt===void 0&&(dt=1),X.setLineWidth(dt*O()),pe.isLineSegments?Et.setMode(B.LINES):pe.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else pe.isPoints?Et.setMode(B.POINTS):pe.isSprite&&Et.setMode(B.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)Et.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Et.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let dt=pe._multiDrawStarts,Zt=pe._multiDrawCounts,Kt=pe._multiDrawCount,ot=Ke?ne.get(Ke).bytesPerElement:1,et=w.get(we).currentProgram.getUniforms();for(let fn=0;fn<Kt;fn++)et.setValue(B,"_gl_DrawID",fn),Et.render(dt[fn]/ot,Zt[fn])}else if(pe.isInstancedMesh)Et.renderInstances(ut,ft,pe.count);else if(be.isInstancedBufferGeometry){let dt=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Zt=Math.min(be.instanceCount,dt);Et.renderInstances(ut,ft,Zt)}else Et.render(ut,ft)},this.compile=function(A,ce,be=null){be===null&&(be=A),g=ee.get(be),g.init(ce),v.push(g),be.traverseVisible((function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(g.pushLight(pe),pe.castShadow&&g.pushShadow(pe))})),A!==be&&A.traverseVisible((function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(g.pushLight(pe),pe.castShadow&&g.pushShadow(pe))})),g.setupLights();let we=new Set;return A.traverse((function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Le=pe.material;if(Le)if(Array.isArray(Le))for(let je=0;je<Le.length;je++){let Ye=Le[je];Mt(Ye,be,pe),we.add(Ye)}else Mt(Le,be,pe),we.add(Le)})),v.pop(),g=null,we},this.compileAsync=function(A,ce,be=null){let we=this.compile(A,ce,be);return new Promise((pe=>{function Le(){we.forEach((function(je){w.get(je).currentProgram.isReady()&&we.delete(je)})),we.size!==0?setTimeout(Le,10):pe(A)}J.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)}))};let gt=null;function lt(){Dt.stop()}function Vt(){Dt.start()}let Dt=new Ih;function St(A,ce,be,we){if(A.visible===!1)return;if(A.layers.test(ce.layers)){if(A.isGroup)be=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(ce);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ie.intersectsSprite(A)){we&&E.setFromMatrixPosition(A.matrixWorld).applyMatrix4(k);let Le=oe.update(A),je=A.material;je.visible&&m.push(A,Le,je,be,E.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ie.intersectsObject(A))){let Le=oe.update(A),je=A.material;if(we&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),E.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),E.copy(Le.boundingSphere.center)),E.applyMatrix4(A.matrixWorld).applyMatrix4(k)),Array.isArray(je)){let Ye=Le.groups;for(let Ke=0,nt=Ye.length;Ke<nt;Ke++){let st=Ye[Ke],Ze=je[st.materialIndex];Ze&&Ze.visible&&m.push(A,Le,Ze,be,E.z,st)}}else je.visible&&m.push(A,Le,je,be,E.z,null)}}let pe=A.children;for(let Le=0,je=pe.length;Le<je;Le++)St(pe[Le],ce,be,we)}function Tt(A,ce,be,we){let pe=A.opaque,Le=A.transmissive,je=A.transparent;g.setupLightsView(be),le===!0&&me.setGlobalState(b.clippingPlanes,be),we&&X.viewport($.copy(we)),pe.length>0&&_t(pe,ce,be),Le.length>0&&_t(Le,ce,be),je.length>0&&_t(je,ce,be),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Wt(A,ce,be,we){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[we.id]===void 0&&(g.state.transmissionRenderTarget[we.id]=new Tn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ls:_i,minFilter:dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let pe=g.state.transmissionRenderTarget[we.id],Le=we.viewport||$;pe.setSize(Le.z,Le.w);let je=b.getRenderTarget();b.setRenderTarget(pe),b.getClearColor(K),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),T&&Q.render(be);let Ye=b.toneMapping;b.toneMapping=0;let Ke=we.viewport;if(we.viewport!==void 0&&(we.viewport=void 0),g.setupLightsView(we),le===!0&&me.setGlobalState(b.clippingPlanes,we),_t(A,be,we),P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe),J.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let st=0,Ze=ce.length;st<Ze;st++){let ut=ce[st],Ut=ut.object,ft=ut.geometry,Nt=ut.material,Et=ut.group;if(Nt.side===2&&Ut.layers.test(we.layers)){let dt=Nt.side;Nt.side=1,Nt.needsUpdate=!0,jt(Ut,be,we,ft,Nt,Et),Nt.side=dt,Nt.needsUpdate=!0,nt=!0}}nt===!0&&(P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe))}b.setRenderTarget(je),b.setClearColor(K,de),Ke!==void 0&&(we.viewport=Ke),b.toneMapping=Ye}function _t(A,ce,be){let we=ce.isScene===!0?ce.overrideMaterial:null;for(let pe=0,Le=A.length;pe<Le;pe++){let je=A[pe],Ye=je.object,Ke=je.geometry,nt=we===null?je.material:we,st=je.group;Ye.layers.test(be.layers)&&jt(Ye,ce,be,Ke,nt,st)}}function jt(A,ce,be,we,pe,Le){A.onBeforeRender(b,ce,be,we,pe,Le),A.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),pe.onBeforeRender(b,ce,be,we,A,Le),pe.transparent===!0&&pe.side===2&&pe.forceSinglePass===!1?(pe.side=1,pe.needsUpdate=!0,b.renderBufferDirect(be,ce,we,pe,A,Le),pe.side=0,pe.needsUpdate=!0,b.renderBufferDirect(be,ce,we,pe,A,Le),pe.side=2):b.renderBufferDirect(be,ce,we,pe,A,Le),A.onAfterRender(b,ce,be,we,pe,Le)}function xt(A,ce,be){ce.isScene!==!0&&(ce=D);let we=w.get(A),pe=g.state.lights,Le=g.state.shadowsArray,je=pe.state.version,Ye=Ce.getParameters(A,pe.state,Le,ce,be),Ke=Ce.getProgramCacheKey(Ye),nt=we.programs;we.environment=A.isMeshStandardMaterial?ce.environment:null,we.fog=ce.fog,we.envMap=(A.isMeshStandardMaterial?re:Z).get(A.envMap||we.environment),we.envMapRotation=we.environment!==null&&A.envMap===null?ce.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",Ct),nt=new Map,we.programs=nt);let st=nt.get(Ke);if(st!==void 0){if(we.currentProgram===st&&we.lightsStateVersion===je)return Ai(A,Ye),st}else Ye.uniforms=Ce.getUniforms(A),A.onBeforeCompile(Ye,b),st=Ce.acquireProgram(Ye,Ke),nt.set(Ke,st),we.uniforms=Ye.uniforms;let Ze=we.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ze.clippingPlanes=me.uniform),Ai(A,Ye),we.needsLights=(function(ut){return ut.isMeshLambertMaterial||ut.isMeshToonMaterial||ut.isMeshPhongMaterial||ut.isMeshStandardMaterial||ut.isShadowMaterial||ut.isShaderMaterial&&ut.lights===!0})(A),we.lightsStateVersion=je,we.needsLights&&(Ze.ambientLightColor.value=pe.state.ambient,Ze.lightProbe.value=pe.state.probe,Ze.directionalLights.value=pe.state.directional,Ze.directionalLightShadows.value=pe.state.directionalShadow,Ze.spotLights.value=pe.state.spot,Ze.spotLightShadows.value=pe.state.spotShadow,Ze.rectAreaLights.value=pe.state.rectArea,Ze.ltc_1.value=pe.state.rectAreaLTC1,Ze.ltc_2.value=pe.state.rectAreaLTC2,Ze.pointLights.value=pe.state.point,Ze.pointLightShadows.value=pe.state.pointShadow,Ze.hemisphereLights.value=pe.state.hemi,Ze.directionalShadowMap.value=pe.state.directionalShadowMap,Ze.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ze.spotShadowMap.value=pe.state.spotShadowMap,Ze.spotLightMatrix.value=pe.state.spotLightMatrix,Ze.spotLightMap.value=pe.state.spotLightMap,Ze.pointShadowMap.value=pe.state.pointShadowMap,Ze.pointShadowMatrix.value=pe.state.pointShadowMatrix),we.currentProgram=st,we.uniformsList=null,st}function Yt(A){if(A.uniformsList===null){let ce=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(ce.seq,A.uniforms)}return A.uniformsList}function Ai(A,ce){let be=w.get(A);be.outputColorSpace=ce.outputColorSpace,be.batching=ce.batching,be.batchingColor=ce.batchingColor,be.instancing=ce.instancing,be.instancingColor=ce.instancingColor,be.instancingMorph=ce.instancingMorph,be.skinning=ce.skinning,be.morphTargets=ce.morphTargets,be.morphNormals=ce.morphNormals,be.morphColors=ce.morphColors,be.morphTargetsCount=ce.morphTargetsCount,be.numClippingPlanes=ce.numClippingPlanes,be.numIntersection=ce.numClipIntersection,be.vertexAlphas=ce.vertexAlphas,be.vertexTangents=ce.vertexTangents,be.toneMapping=ce.toneMapping}Dt.setAnimationLoop((function(A){gt&&gt(A)})),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(A){gt=A,Ie.setAnimationLoop(A),A===null?Dt.stop():Dt.start()},Ie.addEventListener("sessionstart",lt),Ie.addEventListener("sessionend",Vt),this.render=function(A,ce){if(ce!==void 0&&ce.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(ce),ce=Ie.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,ce,z),g=ee.get(A,v.length),g.init(ce),v.push(g),k.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ie.setFromProjectionMatrix(k),M=this.localClippingEnabled,le=me.init(this.clippingPlanes,M),m=G.get(A,x.length),m.init(),x.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let Le=b.xr.getDepthSensingMesh();Le!==null&&St(Le,ce,-1/0,b.sortObjects)}St(A,ce,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Oe,Xe),T=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,T&&Q.addToRenderList(m,A),this.info.render.frame++,le===!0&&me.beginShadows();let be=g.state.shadowsArray;V.render(be,A,ce),le===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let we=m.opaque,pe=m.transmissive;if(g.setupLights(),ce.isArrayCamera){let Le=ce.cameras;if(pe.length>0)for(let je=0,Ye=Le.length;je<Ye;je++)Wt(we,pe,A,Le[je]);T&&Q.render(A);for(let je=0,Ye=Le.length;je<Ye;je++){let Ke=Le[je];Tt(m,A,Ke,Ke.viewport)}}else pe.length>0&&Wt(we,pe,A,ce),T&&Q.render(A),Tt(m,A,ce);z!==null&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),A.isScene===!0&&A.onAfterRender(b,A,ce),_e.resetDefaultState(),C=-1,q=null,v.pop(),v.length>0?(g=v[v.length-1],le===!0&&me.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,ce,be){w.get(A.texture).__webglTexture=ce,w.get(A.depthTexture).__webglTexture=be;let we=w.get(A);we.__hasExternalTextures=!0,we.__autoAllocateDepthBuffer=be===void 0,we.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),we.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,ce){let be=w.get(A);be.__webglFramebuffer=ce,be.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(A,ce=0,be=0){z=A,R=ce,F=be;let we=!0,pe=null,Le=!1,je=!1;if(A){let Ye=w.get(A);if(Ye.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(B.FRAMEBUFFER,null),we=!1;else if(Ye.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ye.__hasExternalTextures)P.rebindTextures(A,w.get(A.texture).__webglTexture,w.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Ye.__boundDepthTexture!==st){if(st!==null&&w.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(je=!0);let nt=w.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(pe=Array.isArray(nt[ce])?nt[ce][be]:nt[ce],Le=!0):pe=A.samples>0&&P.useMultisampledRTT(A)===!1?w.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?nt[be]:nt,$.copy(A.viewport),j.copy(A.scissor),W=A.scissorTest}else $.copy(Ee).multiplyScalar(he).floor(),j.copy(se).multiplyScalar(he).floor(),W=te;if(X.bindFramebuffer(B.FRAMEBUFFER,pe)&&we&&X.drawBuffers(A,pe),X.viewport($),X.scissor(j),X.setScissorTest(W),Le){let Ye=w.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye.__webglTexture,be)}else if(je){let Ye=w.get(A.texture),Ke=ce||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,be||0,Ke)}C=-1},this.readRenderTargetPixels=function(A,ce,be,we,pe,Le,je){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(Ye=Ye[je]),Ye){X.bindFramebuffer(B.FRAMEBUFFER,Ye);try{let Ke=A.texture,nt=Ke.format,st=Ke.type;if(!Se.textureFormatReadable(nt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(st))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ce>=0&&ce<=A.width-we&&be>=0&&be<=A.height-pe&&B.readPixels(ce,be,we,pe,Ne.convert(nt),Ne.convert(st),Le)}finally{let Ke=z!==null?w.get(z).__webglFramebuffer:null;X.bindFramebuffer(B.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,ce,be,we,pe,Le,je){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(Ye=Ye[je]),Ye){let Ke=A.texture,nt=Ke.format,st=Ke.type;if(!Se.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=A.width-we&&be>=0&&be<=A.height-pe){X.bindFramebuffer(B.FRAMEBUFFER,Ye);let Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,Le.byteLength,B.STREAM_READ),B.readPixels(ce,be,we,pe,Ne.convert(nt),Ne.convert(st),0);let ut=z!==null?w.get(z).__webglFramebuffer:null;X.bindFramebuffer(B.FRAMEBUFFER,ut);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await(function(ft,Nt,Et){return new Promise((function(dt,Zt){setTimeout((function Kt(){switch(ft.clientWaitSync(Nt,ft.SYNC_FLUSH_COMMANDS_BIT,0)){case ft.WAIT_FAILED:Zt();break;case ft.TIMEOUT_EXPIRED:setTimeout(Kt,Et);break;default:dt()}}),Et)}))})(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Le),B.deleteBuffer(Ze),B.deleteSync(Ut),Le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,ce=null,be=0){A.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,A=arguments[1]);let we=Math.pow(2,-be),pe=Math.floor(A.image.width*we),Le=Math.floor(A.image.height*we),je=ce!==null?ce.x:0,Ye=ce!==null?ce.y:0;P.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,be,0,0,je,Ye,pe,Le),X.unbindTexture()},this.copyTextureToTexture=function(A,ce,be=null,we=null,pe=0){let Le,je,Ye,Ke,nt,st,Ze,ut,Ut;A.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),we=arguments[0]||null,A=arguments[1],ce=arguments[2],pe=arguments[3]||0,be=null);let ft=A.isCompressedTexture?A.mipmaps[pe]:A.image;be!==null?(Le=be.max.x-be.min.x,je=be.max.y-be.min.y,Ye=be.isBox3?be.max.z-be.min.z:1,Ke=be.min.x,nt=be.min.y,st=be.isBox3?be.min.z:0):(Le=ft.width,je=ft.height,Ye=ft.depth||1,Ke=0,nt=0,st=0),we!==null?(Ze=we.x,ut=we.y,Ut=we.z):(Ze=0,ut=0,Ut=0);let Nt=Ne.convert(ce.format),Et=Ne.convert(ce.type),dt;ce.isData3DTexture?(P.setTexture3D(ce,0),dt=B.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(P.setTexture2DArray(ce,0),dt=B.TEXTURE_2D_ARRAY):(P.setTexture2D(ce,0),dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ce.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ce.unpackAlignment);let Zt=B.getParameter(B.UNPACK_ROW_LENGTH),Kt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ot=B.getParameter(B.UNPACK_SKIP_PIXELS),et=B.getParameter(B.UNPACK_SKIP_ROWS),fn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ft.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,st);let Zi=A.isDataArrayTexture||A.isData3DTexture,li=ce.isDataArrayTexture||ce.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let qn=w.get(A),Ki=w.get(ce),Yn=w.get(qn.__renderTarget),ci=w.get(Ki.__renderTarget);X.bindFramebuffer(B.READ_FRAMEBUFFER,Yn.__webglFramebuffer),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let yn=0;yn<Ye;yn++)Zi&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,w.get(A).__webglTexture,pe,st+yn),A.isDepthTexture?(li&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,w.get(ce).__webglTexture,pe,Ut+yn),B.blitFramebuffer(Ke,nt,Le,je,Ze,ut,Le,je,B.DEPTH_BUFFER_BIT,B.NEAREST)):li?B.copyTexSubImage3D(dt,pe,Ze,ut,Ut+yn,Ke,nt,Le,je):B.copyTexSubImage2D(dt,pe,Ze,ut,Ut+yn,Ke,nt,Le,je);X.bindFramebuffer(B.READ_FRAMEBUFFER,null),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else li?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(dt,pe,Ze,ut,Ut,Le,je,Ye,Nt,Et,ft.data):ce.isCompressedArrayTexture?B.compressedTexSubImage3D(dt,pe,Ze,ut,Ut,Le,je,Ye,Nt,ft.data):B.texSubImage3D(dt,pe,Ze,ut,Ut,Le,je,Ye,Nt,Et,ft):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pe,Ze,ut,Le,je,Nt,Et,ft.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pe,Ze,ut,ft.width,ft.height,Nt,ft.data):B.texSubImage2D(B.TEXTURE_2D,pe,Ze,ut,Le,je,Nt,Et,ft);B.pixelStorei(B.UNPACK_ROW_LENGTH,Zt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Kt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ot),B.pixelStorei(B.UNPACK_SKIP_ROWS,et),B.pixelStorei(B.UNPACK_SKIP_IMAGES,fn),pe===0&&ce.generateMipmaps&&B.generateMipmap(dt),X.unbindTexture()},this.copyTextureToTexture3D=function(A,ce,be=null,we=null,pe=0){return A.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,we=arguments[1]||null,A=arguments[2],ce=arguments[3],pe=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,ce,be,we,pe)},this.initRenderTarget=function(A){w.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){R=0,F=0,z=null,X.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Er=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zf=new L;var Kf=new L,Jf=new L,$f=new L,Qf=new Ae,em=new Ae,tm=new rt,nm=new L,im=new L,rm=new L,sm=new Ae,am=new Ae,om=new Ae;var lm=new L,cm=new L;var hm=new L,um=new It,dm=new It,pm=new L,fm=new rt,mm=new L,gm=new Vn,_m=new rt,vm=new si;var xm=new rt,ym=new rt;var bm=new rt,Mm=new rt;var Sm=new mn,wm=new rt,Tm=new Gt,Em=new Vn;var cl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Am=new rt,Rm=new tt(1,1,1),Cm=new Qr,Pm=new mn,Lm=new Vn,Im=new L,Dm=new L,Um=new L,Nm=new cl,Om=new Gt;var Bm=new L,Fm=new L,km=new rt,zm=new si,Hm=new Vn,Vm=new L,Gm=new L;var Wm=new L,jm=new L;var Xm=new rt,qm=new si,Ym=new Vn,Zm=new L;var ts=class extends Sn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],a=[],o=new L,l=new rt;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(qt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ns=class extends En{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends ns{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Ds=new L,lo=new Zl,co=new Zl,ho=new Zl,Hi=class extends En{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ds.subVectors(r[0],r[1]).add(r[0]),o=Ds);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ds.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ds),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),lo.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,_,m),co.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,_,m),ho.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,_,m)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),co.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),ho.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(lo.calc(h),co.calc(h),ho.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sh(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Xr(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function qr(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ta=class extends En{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends En{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y),qr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends En{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends En{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends En{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends En{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y),Xr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(sh(o,l.x,c.x,h.x,u.x),sh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Hi,CubicBezierCurve:ta,CubicBezierCurve3:ul,EllipseCurve:ns,LineCurve:na,LineCurve3:dl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:ra,SplineCurve:sa}),pl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new aa[r.type]().fromJSON(r))}return this}},is=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ia(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ta(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r),new Ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new ns(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oa=class i extends bt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=qt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,d=new Ae,p=new L,f=new L,_=new L,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(f)}for(let x=0;x<=t;x++){let v=n+x*h*r,b=Math.sin(v),I=Math.cos(v);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*b,u.y=e[R].y,u.z=e[R].x*I,a.push(u.x,u.y,u.z),d.x=x/t,d.y=R/(e.length-1),o.push(d.x,d.y);let F=l[3*R+0]*b,z=l[3*R+1],C=l[3*R+0]*I;c.push(F,z,C)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let b=v+x*e.length,I=b,R=b+e.length,F=b+e.length+1,z=b+1;s.push(I,R,z),s.push(F,z,R)}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fl=class i extends oa{constructor(e=1,t=1,n=4,r=8){let s=new is;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ml=class i extends bt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new L,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},la=class i extends bt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,_=[],m=n/2,g=0;function x(v){let b=f,I=new Ae,R=new L,F=0,z=v===!0?e:t,C=v===!0?1:-1;for(let $=1;$<=r;$++)u.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),f++;let q=f;for(let $=0;$<=r;$++){let j=$/r*l+o,W=Math.cos(j),K=Math.sin(j);R.x=z*K,R.y=m*C,R.z=z*W,u.push(R.x,R.y,R.z),d.push(0,C,0),I.x=.5*W+.5,I.y=.5*K*C+.5,p.push(I.x,I.y),f++}for(let $=0;$<r;$++){let j=b+$,W=q+$;v===!0?h.push(W,W+1,j):h.push(W+1,W,j),F+=3}c.addGroup(g,F,v===!0?1:2),g+=F}(function(){let v=new L,b=new L,I=0,R=(t-e)/n;for(let F=0;F<=s;F++){let z=[],C=F/s,q=C*(t-e)+e;for(let $=0;$<=r;$++){let j=$/r,W=j*l+o,K=Math.sin(W),de=Math.cos(W);b.x=q*K,b.y=-C*n+m,b.z=q*de,u.push(b.x,b.y,b.z),v.set(K,R,de).normalize(),d.push(v.x,v.y,v.z),p.push(j,1-C),z.push(f++)}_.push(z)}for(let F=0;F<r;F++)for(let z=0;z<s;z++){let C=_[z][F],q=_[z+1][F],$=_[z+1][F+1],j=_[z][F+1];(e>0||z!==0)&&(h.push(C,q,j),I+=3),(t>0||z!==s-1)&&(h.push(q,$,j),I+=3)}c.addGroup(g,I,0),g+=I})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gl=class i extends la{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class i extends bt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,_){let m=_+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let v=d.clone().lerp(f,x/m),b=p.clone().lerp(f,x/m),I=m-x;for(let R=0;R<=I;R++)g[x][R]=R===0&&x===m?v:v.clone().lerp(b,R/I)}for(let x=0;x<m;x++)for(let v=0;v<2*(m-x)-1;v++){let b=Math.floor(v/2);v%2==0?(l(g[x][b+1]),l(g[x+1][b]),l(g[x][b])):(l(g[x][b+1]),l(g[x+1][b+1]),l(g[x+1][b]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,_){_<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=_/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new L,f=new L,_=new L;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],_),o(p,f,_,d)})(r),(function(d){let p=new L;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new L;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let _=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-m)}var p;(function(){let f=new L,_=new L,m=new L,g=new L,x=new Ae,v=new Ae,b=new Ae;for(let I=0,R=0;I<s.length;I+=9,R+=6){f.set(s[I+0],s[I+1],s[I+2]),_.set(s[I+3],s[I+4],s[I+5]),m.set(s[I+6],s[I+7],s[I+8]),x.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),g.copy(f).add(_).add(m).divideScalar(3);let F=u(g);h(x,R+0,f,F),h(v,R+2,_,F),h(b,R+4,m,F)}})(),(function(){for(let f=0;f<a.length;f+=6){let _=a[f+0],m=a[f+2],g=a[f+4],x=Math.max(_,m,g),v=Math.min(_,m,g);x>.9&&v<.1&&(_<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},_l=class i extends Vi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Us=new L,Ns=new L,uo=new L,Os=new gi,vl=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(fr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:m,c:g}=Os;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Os.getNormal(uo),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let v=(x+1)%3,b=u[x],I=u[v],R=Os[h[x]],F=Os[h[v]],z=`${b}_${I}`,C=`${I}_${b}`;C in d&&d[C]?(uo.dot(d[C].normal)<=s&&(p.push(R.x,R.y,R.z),p.push(F.x,F.y,F.z)),d[C]=null):z in d||(d[z]={index0:c[x],index1:c[v],normal:uo.clone()})}}for(let f in d)if(d[f]){let{index0:_,index1:m}=d[f];Us.fromBufferAttribute(o,_),Ns.fromBufferAttribute(o,m),p.push(Us.x,Us.y,Us.z),p.push(Ns.x,Ns.y,Ns.z)}this.setAttribute("position",new qe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ca=class extends is{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new is().fromJSON(r))}return this}},Op=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ah(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,_,m,g){let x=[],v,b,I,R,F;for(v=0,b=_.length;v<b;v++)I=_[v]*g,R=v<b-1?_[v+1]*g:f.length,F=ah(f,I,R,g,!1),F===F.next&&(F.steiner=!0),x.push(Wp(F));for(x.sort(Hp),v=0;v<x.length;v++)m=Vp(x[v],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return rs(s,a,t,o,l,p,0),a};function ah(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=oh(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=oh(s,i[s],i[s+1],a);return a&&xa(a,a.next)&&(as(a),a=a.next),a}function Gi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!xa(n,n.next)&&Ht(n.prev,n,n.next)!==0)n=n.next;else{if(as(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function rs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=xl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(_){let m,g,x,v,b,I,R,F,z=1;do{for(g=_,_=null,b=null,I=0;g;){for(I++,x=g,R=0,m=0;m<z&&(R++,x=x.nextZ,x);m++);for(F=z;R>0||F>0&&x;)R!==0&&(F===0||!x||g.z<=x.z)?(v=g,g=g.nextZ,R--):(v=x,x=x.nextZ,F--),b?b.nextZ=v:_=v,v.prevZ=b,b=v;g=x}b.nextZ=null,z*=2}while(I>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?Fp(i,n,r,s):Bp(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),as(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?rs(i=kp(Gi(i),e,t),e,t,n,r,s,2):a===2&&zp(i,e,t,n,r,s):rs(Gi(i),e,t,n,r,s,1);break}}function Bp(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&pr(r,o,s,l,a,c,f.x,f.y)&&Ht(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Fp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ht(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=xl(p,f,e,t,n),x=xl(_,m,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=g&&b&&b.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&pr(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=_&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&pr(o,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&pr(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=_&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&pr(o,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kp(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!xa(r,s)&&Bh(r,n,n.next,s)&&ss(r,s)&&ss(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),as(n),as(n.next),n=i=s),n=n.next}while(n!==i);return Gi(n)}function zp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let l=Fh(a,o);return a=Gi(a,a.next),l=Gi(l,l.next),rs(a,e,t,n,r,s,0),void rs(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Hp(i,e){return i.x-e.x}function Vp(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,_=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&pr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),ss(o,r)&&(f<_||f===_&&(o.x>a.x||o.x===a.x&&Gp(a,o)))&&(a=o,_=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=Fh(t,i);return Gi(n,n.next),Gi(t,t.next)}function Gp(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function xl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Bh(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(ss(i,e)&&ss(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||xa(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xa(i,e){return i.x===e.x&&i.y===e.y}function Bh(i,e,t,n){let r=Fs(Ht(i,e,t)),s=Fs(Ht(i,e,n)),a=Fs(Ht(t,n,i)),o=Fs(Ht(t,n,e));return r!==s&&a!==o||!(r!==0||!Bs(i,t,e))||!(s!==0||!Bs(i,n,e))||!(a!==0||!Bs(t,i,n))||!(o!==0||!Bs(t,e,n))}function Bs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fs(i){return i>0?1:i<0?-1:0}function ss(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Fh(i,e){let t=new yl(i.i,i.x,i.y),n=new yl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function oh(i,e,t,n){let r=new yl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function as(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Un=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];lh(e),ch(n,e);let a=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,ch(n,t[l]);let o=Op(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bl=class i extends bt{constructor(e=new ca([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Xp,v,b,I,R,F,z=!1;g&&(v=g.getSpacedPoints(h),z=!0,d=!1,b=g.computeFrenetFrames(h,!1),I=new L,R=new L,F=new L),d||(m=0,p=0,f=0,_=0);let C=o.extractPoints(c),q=C.shape,$=C.holes;if(!Un.isClockWise(q)){q=q.reverse();for(let H=0,E=$.length;H<E;H++){let D=$[H];Un.isClockWise(D)&&($[H]=D.reverse())}}let j=Un.triangulateShape(q,$),W=q;for(let H=0,E=$.length;H<E;H++){let D=$[H];q=q.concat(D)}function K(H,E,D){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(E,D)}let de=q.length,fe=j.length;function Me(H,E,D){let T,O,J,Se=H.x-E.x,X=H.y-E.y,y=D.x-H.x,w=D.y-H.y,P=Se*Se+X*X,Z=Se*w-X*y;if(Math.abs(Z)>Number.EPSILON){let re=Math.sqrt(P),ne=Math.sqrt(y*y+w*w),ue=E.x-X/re,oe=E.y+Se/re,Ce=((D.x-w/ne-ue)*w-(D.y+y/ne-oe)*y)/(Se*w-X*y);T=ue+Se*Ce-H.x,O=oe+X*Ce-H.y;let U=T*T+O*O;if(U<=2)return new Ae(T,O);J=Math.sqrt(U/2)}else{let re=!1;Se>Number.EPSILON?y>Number.EPSILON&&(re=!0):Se<-Number.EPSILON?y<-Number.EPSILON&&(re=!0):Math.sign(X)===Math.sign(w)&&(re=!0),re?(T=-X,O=Se,J=Math.sqrt(P)):(T=Se,O=X,J=Math.sqrt(P/2))}return new Ae(T/J,O/J)}let he=[];for(let H=0,E=W.length,D=E-1,T=H+1;H<E;H++,D++,T++)D===E&&(D=0),T===E&&(T=0),he[H]=Me(W[H],W[D],W[T]);let Oe=[],Xe,Ee=he.concat();for(let H=0,E=$.length;H<E;H++){let D=$[H];Xe=[];for(let T=0,O=D.length,J=O-1,Se=T+1;T<O;T++,J++,Se++)J===O&&(J=0),Se===O&&(Se=0),Xe[T]=Me(D[T],D[J],D[Se]);Oe.push(Xe),Ee=Ee.concat(Xe)}for(let H=0;H<m;H++){let E=H/m,D=p*Math.cos(E*Math.PI/2),T=f*Math.sin(E*Math.PI/2)+_;for(let O=0,J=W.length;O<J;O++){let Se=K(W[O],he[O],T);ie(Se.x,Se.y,-D)}for(let O=0,J=$.length;O<J;O++){let Se=$[O];Xe=Oe[O];for(let X=0,y=Se.length;X<y;X++){let w=K(Se[X],Xe[X],T);ie(w.x,w.y,-D)}}}let se=f+_;for(let H=0;H<de;H++){let E=d?K(q[H],Ee[H],se):q[H];z?(R.copy(b.normals[0]).multiplyScalar(E.x),I.copy(b.binormals[0]).multiplyScalar(E.y),F.copy(v[0]).add(R).add(I),ie(F.x,F.y,F.z)):ie(E.x,E.y,0)}for(let H=1;H<=h;H++)for(let E=0;E<de;E++){let D=d?K(q[E],Ee[E],se):q[E];z?(R.copy(b.normals[H]).multiplyScalar(D.x),I.copy(b.binormals[H]).multiplyScalar(D.y),F.copy(v[H]).add(R).add(I),ie(F.x,F.y,F.z)):ie(D.x,D.y,u/h*H)}for(let H=m-1;H>=0;H--){let E=H/m,D=p*Math.cos(E*Math.PI/2),T=f*Math.sin(E*Math.PI/2)+_;for(let O=0,J=W.length;O<J;O++){let Se=K(W[O],he[O],T);ie(Se.x,Se.y,u+D)}for(let O=0,J=$.length;O<J;O++){let Se=$[O];Xe=Oe[O];for(let X=0,y=Se.length;X<y;X++){let w=K(Se[X],Xe[X],T);z?ie(w.x,w.y+v[h-1].y,v[h-1].x+D):ie(w.x,w.y,u+D)}}}function te(H,E){let D=H.length;for(;--D>=0;){let T=D,O=D-1;O<0&&(O=H.length-1);for(let J=0,Se=h+2*m;J<Se;J++){let X=de*J,y=de*(J+1);M(E+T+X,E+O+X,E+O+y,E+T+y)}}}function ie(H,E,D){l.push(H),l.push(E),l.push(D)}function le(H,E,D){S(H),S(E),S(D);let T=r.length/3,O=x.generateTopUV(n,r,T-3,T-2,T-1);k(O[0]),k(O[1]),k(O[2])}function M(H,E,D,T){S(H),S(E),S(T),S(E),S(D),S(T);let O=r.length/3,J=x.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);k(J[0]),k(J[1]),k(J[3]),k(J[1]),k(J[2]),k(J[3])}function S(H){r.push(l[3*H+0]),r.push(l[3*H+1]),r.push(l[3*H+2])}function k(H){s.push(H.x),s.push(H.y)}(function(){let H=r.length/3;if(d){let E=0,D=de*E;for(let T=0;T<fe;T++){let O=j[T];le(O[2]+D,O[1]+D,O[0]+D)}E=h+2*m,D=de*E;for(let T=0;T<fe;T++){let O=j[T];le(O[0]+D,O[1]+D,O[2]+D)}}else{for(let E=0;E<fe;E++){let D=j[E];le(D[2],D[1],D[0])}for(let E=0;E<fe;E++){let D=j[E];le(D[0]+de*h,D[1]+de*h,D[2]+de*h)}}n.addGroup(H,r.length/3-H,0)})(),(function(){let H=r.length/3,E=0;te(W,E),E+=W.length;for(let D=0,T=$.length;D<T;D++){let O=$[D];te(O,E),E+=O.length}n.addGroup(H,r.length/3-H,1)})()}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new aa[r.type]().fromJSON(r)),new i(n,e.options)}},Xp={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new Ae(s,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],_=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-u),new Ae(d,1-f),new Ae(_,1-g)]:[new Ae(o,1-l),new Ae(h,1-u),new Ae(p,1-f),new Ae(m,1-g)]}},Ml=class i extends Vi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sl=class i extends Vi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wl=class i extends bt{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new L,f=new Ae;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){let g=s+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<r;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,v=x,b=x+n+1,I=x+n+2,R=x+1;o.push(v,b,R),o.push(b,I,R)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Tl=class i extends bt{constructor(e=new ca([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Un.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];Un.isClockWise(x)===!0&&(f[m]=x.reverse())}let _=Un.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=_.length;m<g;m++){let x=_[m],v=x[0]+u,b=x[1]+u,I=x[2]+u;n.push(v,b,I),l+=3}}this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Ar=class i extends bt{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],f=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],v=g/n,b=0;g===0&&a===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let R=I/t;u.x=-e*Math.cos(r+R*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(r+R*s)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+b,1-v),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let v=h[g][x+1],b=h[g][x],I=h[g+1][x],R=h[g+1][x+1];(g!==0||a>0)&&p.push(v,b,R),(g!==n-1||l<Math.PI)&&p.push(b,I,R)}this.setIndex(p),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},El=class i extends Vi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Al=class i extends bt{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let _=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let _=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(_,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Rl=class i extends bt{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new L,d=new L,p=new L,f=new L,_=new L,m=new L,g=new L;for(let v=0;v<=n;++v){let b=v/n*s*Math.PI*2;x(b,s,a,e,p),x(b+.01,s,a,e,f),m.subVectors(f,p),g.addVectors(f,p),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let I=0;I<=r;++I){let R=I/r*Math.PI*2,F=-t*Math.cos(R),z=t*Math.sin(R);u.x=p.x+(F*g.x+z*_.x),u.y=p.y+(F*g.y+z*_.y),u.z=p.z+(F*g.z+z*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(I/r)}}for(let v=1;v<=n;v++)for(let b=1;b<=r;b++){let I=(r+1)*(v-1)+(b-1),R=(r+1)*v+(b-1),F=(r+1)*v+b,z=(r+1)*(v-1)+b;o.push(I,R,z),o.push(R,F,z)}function x(v,b,I,R,F){let z=Math.cos(v),C=Math.sin(v),q=I/b*v,$=Math.cos(q);F.x=R*(2+$)*.5*z,F.y=R*(2+$)*C*.5,F.z=R*Math.sin(q)*.5}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Cl=class i extends bt{constructor(e=new ra(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Ae,h=new L,u=[],d=[],p=[],f=[];function _(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let v=0;v<=r;v++){let b=v/r*Math.PI*2,I=Math.sin(b),R=-Math.cos(b);l.x=R*g.x+I*x.x,l.y=R*g.y+I*x.y,l.z=R*g.z+I*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let x=(r+1)*(m-1)+(g-1),v=(r+1)*m+(g-1),b=(r+1)*m+g,I=(r+1)*(m-1)+g;f.push(x,v,I),f.push(v,b,I)}})()})(),this.setIndex(f),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Pl=class extends bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new L,s=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let _=0;_<3;_++){let m=o.getX(p+_),g=o.getX(p+(_+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),hh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),hh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function hh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Km=Object.freeze({__proto__:null,BoxGeometry:vi,CapsuleGeometry:fl,CircleGeometry:ml,ConeGeometry:gl,CylinderGeometry:la,DodecahedronGeometry:_l,EdgesGeometry:vl,ExtrudeGeometry:bl,IcosahedronGeometry:Ml,LatheGeometry:oa,OctahedronGeometry:Sl,PlaneGeometry:xi,PolyhedronGeometry:Vi,RingGeometry:wl,ShapeGeometry:Tl,SphereGeometry:Ar,TetrahedronGeometry:El,TorusGeometry:Al,TorusKnotGeometry:Rl,TubeGeometry:Cl,WireframeGeometry:Pl});var gn=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yi=class extends gn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ks(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends Rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:s=e,o=2*t-n;break;case uc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=e,l=2*n-t;break;case uc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*_+.5*f,b=p*m-p*_;for(let I=0;I!==o;++I)s[I]=g*a[h+I]+x*a[c+I]+v*a[l+I]+b*a[u+I];return s}},Il=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Dl=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&qp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Na,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Nn.prototype.TimeBufferType=Float32Array,Nn.prototype.ValueBufferType=Float32Array,Nn.prototype.DefaultInterpolation=jo;var Oi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool",Oi.prototype.ValueBufferType=Array,Oi.prototype.DefaultInterpolation=js,Oi.prototype.InterpolantFactoryMethodLinear=void 0,Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Nn{};Ul.prototype.ValueTypeName="color";var Nl=class extends Nn{};Nl.prototype.ValueTypeName="number";var Ol=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(s,0,a,c-o,a,c,l);return s}},ha=class extends Nn{InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion",ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string",Bi.prototype.ValueBufferType=Array,Bi.prototype.DefaultInterpolation=js,Bi.prototype.InterpolantFactoryMethodLinear=void 0,Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Nn{};Bl.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Yp=new Fl,kl=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jm=new rt,$m=new L,Qm=new L;var eg=new rt,tg=new L,ng=new L;var ig=new rt,rg=new rt,sg=new rt;var ag=new L,og=new on,lg=new L,cg=new L;var hg=new L,ug=new on,dg=new L,pg=new L;var Kl="\\[\\]\\.:\\/",Zp=new RegExp("["+Kl+"]","g"),po="[^"+Kl+"]",Kp="[^"+Kl.replace("\\.","")+"]",Jp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",po)+/(WCOD+)?/.source.replace("WCOD",Kp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",po)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",po)+"$"),$p=["material","materials","bones","map"],Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);$p.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=class{constructor(i,e,t){let n=t||Ot.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray],Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var uh=new rt,ua=class{constructor(e,t,n=0,r=1/0){this.ray=new si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(e,t=!0,n=[]){return zl(e,this,n,t),n.sort(dh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)zl(e[r],this,n,t);return n.sort(dh),n}};function dh(i,e){return i.distance-e.distance}function zl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)zl(s[a],e,t,!0)}}var os=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mg=new Ae;var gg=new L,_g=new L;var vg=new L;var xg=new L,yg=new rt,bg=new rt;var Mg=new L,Sg=new tt,wg=new tt;var Tg=new L,Eg=new L,Ag=new L;var Rg=new L,Cg=new zi;var Pg=new mn;var Lg=new L;var da=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kh={type:"change"},$l={type:"start"},Hh={type:"end"},ya=new si,zh=new Ln,ef=Math.cos(70*_a.DEG2RAD),Qt=new L,_n=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jl=1e-6,ba=class extends da{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new on,this._lastTargetPosition=new L,this._quat=new on().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new os,this._sphericalDelta=new os,this._scale=1,this._panOffset=new L,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new L,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nf.bind(this),this._onPointerDown=tf.bind(this),this._onPointerUp=rf.bind(this),this._onContextMenu=uf.bind(this),this._onMouseWheel=of.bind(this),this._onKeyDown=lf.bind(this),this._onTouchStart=cf.bind(this),this._onTouchMove=hf.bind(this),this._onMouseDown=sf.bind(this),this._onMouseMove=af.bind(this),this._interceptControlDown=df.bind(this),this._interceptControlUp=pf.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kh),this.update(),this.state=Rt.NONE}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),r<-Math.PI?r+=_n:r>Math.PI&&(r-=_n),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<ef?this.object.lookAt(this.target):(zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(zh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Jl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jl||this._lastTargetPosition.distanceToSquared(this.target)>Jl?(this.dispatchEvent(kh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qt.copy(r).sub(this.target);let s=Qt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tf(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function nf(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function rf(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hh),this.state=Rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sf(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case On.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case On.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case On.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent($l)}function af(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function of(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent($l),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hh))}function lf(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function cf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case Wn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case Wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent($l)}function hf(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function uf(i){this.enabled!==!1&&i.preventDefault()}function df(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pf(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}(function(i){"use strict";let e={};e.about="Bassoon in C, Heckel system (after the Fox Model 685)",e.height=1343,e.axes={boot:0,long:-13.6,wing:23.7},e.joints={bell:[979.5,1343],long:[408,979.5],wing:[408,876.4],boot:[0,408]},e.longProfile=[[408,47.2],[979.5,47.4],[1113,47.7],[1124,48.2],[1136,49.3],[1147,50.7],[1158,52.6],[1169,54],[1180,54.5],[1190,54.3],[1197,54],[1211,52.6],[1225,50.8],[1236,49.8],[1247,49.2],[1290,49.3],[1306,49.9],[1318,51.4],[1327,54],[1333,56.6],[1336.5,58.6]],e.bellRing=[[1335.6,58],[1335.8,66],[1336.6,70.4],[1338.2,72.4],[1340.6,72.6],[1342.2,71],[1343,67],[1343,58]],e.bootProfile=[[0,59.4],[2,60],[53,60],[65,60.6],[110,64],[165,68.4],[217,69.6],[280,71.2],[333,72],[408,72]],e.wing={outer:37.5,top:876.4,ringTop:[9.7,37.7]},e.seam={front:[[408,2],[478,2],[487,1.2],[495,-.6],[503,-3.2],[512,-5.4],[522,-6.5],[560,-6.2],[600,-5.4],[640,-4.5],[650,-3.3],[660,-1.2],[670,1.7],[680,4.3],[690,6.6],[702,8.2],[730,9.2],[836,9.7]],back:[[408,0],[500,1],[600,2],[628,2.5],[640,3.6],[652,5.5],[664,7],[690,7.6],[836,8.2]]},e.ramps=[[648,694],[484,526]],e.hollows=[[3,278.4,15,5.4],[10.5,266.6,18,4.6]],e.bands=[[0,53,-30,30,"boot cap"],[370,408,-36.3,36.3,"boot ring"],[836,875.5,-37.6,10.4,"long joint band"],[836,876.4,9.5,37.9,"wing ring"]],e.bocal={path:[[23.7,868],[23.7,897.9],[24.2,913.8],[27.1,927.4],[33.9,937.6],[43,941.7],[50.9,942.1],[60,939.9],[67.9,934.9],[74.7,927.4],[81.5,916.1],[88.3,904.3],[95.1,893.9],[103,886.1],[113.2,879.8],[135.9,868],[158.6,856.4],[181.3,845.1],[193.7,839]],od:[9,4.6],nub:[28.3,886.4],cork:[868,877.6]},e.reed={on:8,tube:[[-8,8.6],[0,8.2],[10,7.6],[19,6.4]],blade:[[19,6.4],[28,4.6],[38,2.9],[46,1.7],[48.5,1.2]],wires:[1.5,11,19],wrap:[-7.5,5.5]},e.handRest={wood:[[77.5,368.7],[83.3,369.2],[87.5,365],[88.3,359.2],[85.8,354.2],[80,349.2],[76.7,341.7],[75,330],[74.2,316.7],[72.5,305],[69.2,298.7],[65.8,298.7],[64.2,303.3],[63.8,313.3],[63,326.7],[62,340],[62,350],[64.2,358.3],[69.2,365.8]],stem:[42.6,62.5,336.8,4.1],screw:{X:49.2,H0:340.6,H1:346.2,disc:[44.4,53.6,346.2,348.6]}},e.rods=[["fCs","front",38.6,328,365,1.6],["fA","front",-14.7,238,319.5,2.1],["fB","front",-23.1,111,301,2],["fE","front",-35.4,150,249,.8],["f1","front",23.7,60,232,1.5],["f2","front",15,161,230,1.5],["f3","front",18.9,62,102,.7],["fW1","front",27.6,587,663.5,2.1],["fW2","front",31.3,532,575.5,1.9],["fWe","front",41.4,440,868,1],["fWb","front",47.3,424,566,1.5],["fL1","front",-37.5,510.5,585.5,2],["fPW","front",44.7,845,888,2.3],["bBb","back",-5.2,289,351.5,2.2],["b10","back",10.6,200,309,1.6],["b5","back",5.5,265,299,1.4],["b27","back",-27.5,190,292,1.3],["bS","back",-4,166,193.5,1.7],["b19","back",19.4,143,232,1.6],["bLk","back",34.8,373,404,1.2],["bL1","back",-38.2,516,592.5,1.9],["bCs","back",-35.1,773,819,1.6],["bB","back",-28.6,889,951,1.5],["bBf","back",1.7,889,968,1.5],["bFl","back",37.6,595,873,1.7],["bW","back",30.4,550,593,1.8],["bWe","back",42.5,600,850,1.1],["bWb","back",47.1,426,567,1.8],["bV4","back",38.4,453,596,1.3],["bT","back",31.3,656,676,.7],["bPW","back",44.2,850,892,2.5]],e.axles=[["fH1","front",242.5,-.6,19.4,1.7],["fH2","front",242.5,-17.4,-1.8,1.7],["fH3","front",160,-24.6,17.5,1.7,{under:!0}],["bH1","back",221,-25.8,9.2,1.6],["bH2","back",131,-15.8,13.3,1.7],["bH3","back",104,-11.7,24.2,1.7],["bL5","back",555.2,-26.4,-4.8,1.6],["bL4","back",488.6,-18.4,-5.2,1.6],["bL6","back",593.8,-13.8,-4.6,1.6],["bG1","back",765.3,-28.2,-1,1.5],["bG2","back",748.5,-28.2,-1,1.5],["bBh","back",1042,-22.6,-2.6,1.6],["bT1","back",676.7,26,38.6,1.3],["bW1","back",723.7,11.9,28.6,1.5],["bW2","back",707.5,10.3,26.9,1.5],["bW3","back",517.5,8.8,30.2,1.6]],e.posts=[["front",38.2,362.5,2.6],["front",38.6,328,2.4],["front",-14.6,319.5,2.6],["front",-9,321,1.8],["front",-14.7,236.7,3.2],["front",-23.2,301.5,2.4],["front",-23.1,110.2,2.8],["front",-22.9,265.8,2.6],["front",15.2,247.5,3],["front",7.9,235.4,3.2],["front",8.5,205,2.8],["front",16.7,159.8,2.8],["front",-17.6,160.3,2.6],["front",-16.7,111.8,1.8],["front",16.7,101.7,2.2],["front",21.3,58.9,3],["front",27.7,663.8,3.2],["front",23.8,665.4,2.4],["front",27.6,637,2.6],["front",27.3,627.5,2.4],["front",26.9,586.5,3.3],["front",22.9,586,2.4],["front",32,575.8,2.8],["front",30.2,531.7,2.8],["front",27.4,531.5,2.2],["front",42.5,576.7,2.4],["front",40.5,443.5,2.2],["front",40,438.5,2.2],["front",47,566.4,2.4],["front",47,421,2.4],["front",47.5,416,2.2],["front",44,749,2],["front",41.7,720,1.6],["front",-37.5,585.8,3],["front",-37.3,563,2.6],["front",-37.9,524.3,2.2],["front",-37.6,510,2.8],["front",46.6,887.5,2.2],["front",45,862.5,2],["front",45.6,846,2.2],["back",-5.2,352,3.3],["back",-5.2,288,3.3],["back",10,310.4,3.3],["back",5.4,299.6,3.3],["back",-25.8,292.5,2.4],["back",-25,228,2.6],["back",9.2,217.5,2.4],["back",5,211.7,2.2],["back",6.7,212.5,2.6],["back",11.2,199,2.6],["back",-4.2,194,2.6],["back",-3.8,165.5,2.8],["back",19.2,143,2.8],["back",15.5,146,1.6],["back",-15.3,131,2.8],["back",12,133,2.6],["back",-10.3,104.2,2.8],["back",23.3,105,2.8],["back",30.5,402,2.2],["back",34,395,2],["back",31,383,2],["back",-27.5,593.8,2],["back",-4.2,593.8,2.6],["back",-26.2,556.3,2.4],["back",-4.8,554.2,2.6],["back",-18.2,489,2.4],["back",-5.2,488.3,2.6],["back",-17,517,2],["back",-39.6,592.5,2.6],["back",-39.5,526.7,2.2],["back",-39.3,516.7,2.4],["back",-35.5,574.5,2.6],["back",-32.2,697,2.6],["back",-27.9,765.3,2.8],["back",-1.2,765.3,2.8],["back",-27.9,748.5,2.8],["back",-1.2,748.5,2.8],["back",-17.7,830,1.6],["back",-9.2,830,1.6],["back",-35.1,819,2.8],["back",-31,772.5,2.4],["back",-28.3,888.7,2.8],["back",-1.1,888.7,2.8],["back",-28.3,951.7,3],["back",1.7,969,3],["back",-22.6,1042,2.8],["back",-2.6,1042,2.8],["back",-16,1084,1.6],["back",-11,1084,1.6],["back",30,593.8,3],["back",30.5,549,2.8],["back",26,676.7,2.6],["back",38.6,676.7,2.4],["back",31.3,655,1.6],["back",11.9,723.7,2.8],["back",28.6,723.7,2.8],["back",10.3,707.5,2.6],["back",26.9,707.5,2.6],["back",38.8,725,2],["back",8.8,517.5,2.8],["back",30.2,517.5,2.8],["back",47.4,567.5,2.6],["back",40,593,2],["back",17.8,440,1.5],["back",21.6,440,1.5],["back",40.6,448.5,2],["back",41.8,874,2],["back",42.6,851,2.2],["back",37.6,596,2.2],["back",42.5,600.6,1.6]];let t=(n,r,s,a,o,l,c)=>{c=c||.3;let h=Math.hypot(s-n,a-r),u=[(s-n)/h,(a-r)/h],d=[-u[1],u[0]],p=c*h,f=[],_=[],m=x=>x<=p?o/2*Math.sqrt(Math.max(0,1-Math.pow((p-x)/p,2))):l/2+(o-l)/2*(1+Math.cos(Math.PI*Math.min(1,(x-p)/(h-p))))/2,g=(x,v)=>[n+u[0]*x+d[0]*v,r+u[1]*x+d[1]*v];f.push(g(0,0));for(let x=1;x<=6;x++){let v=p-p*Math.cos(x/6*Math.PI/2);f.push(g(v,m(v))),_.push(g(v,-m(v)))}for(let x=1;x<=5;x++){let v=p+(h-p)*x/5;f.push(g(v,m(v))),_.push(g(v,-m(v)))}return f.concat(_.reverse())};e.tear=t,e.keys=[{id:"L_hiE",kind:"touch",face:"front",joint:"wing",name:"High E key",finger:"L1",at:[3,632.8],pieces:[["shape",t(-.6,632.6,26,631.4,7,3.6,.3),{}]]},{id:"L1",kind:"hole",face:"front",joint:"wing",name:"First finger hole",finger:"L1",at:[7.2,614.6],pieces:[["hole",7.2,614.6,3.4,3.7,1.9,2.2]]},{id:"L_Eb",kind:"touch",face:"front",joint:"wing",name:"E\u266D key",finger:"L2",at:[3,596.4],pieces:[["shape",t(-1,596.8,26,593.6,7.6,3.6,.3),{}]]},{id:"L_hiF",kind:"touch",face:"front",joint:"wing",name:"High F key",finger:"L1",at:[17.6,629.4],pieces:[["arm",[[27.6,653],[21.4,653],[21.4,639]],3,3,{corner:!0}],["shape",t(15.2,625.4,21.5,640.4,5.6,3.2,.36),{}]]},{id:"L2",kind:"hole",face:"front",joint:"wing",name:"Second finger hole",finger:"L2",at:[6.7,577.5],pieces:[["hole",6.7,577.5,4.6,6.1,3.1,4.5]]},{id:"L3",kind:"ring",face:"front",joint:"wing",name:"Third finger ring",finger:"L3",at:[7.5,540.4],pieces:[["arm",[[14.6,540.2],[31.3,539.8]],6,3,{}],["ring",7.5,540.4,8.3,3.6],["arm",[[31.3,571.6],[41.6,572]],2.4,2.4,{}]]},{id:"fEdge",kind:"fixed",face:"front",joint:"wing",name:"Vent cups on the wing\u2019s side",pieces:[["arm",[[29.6,660.4],[35.2,660.4]],2.6,2.6,{}],["arm",[[34.6,660],[36.4,669],[37.6,678],[37.6,684.6]],3.4,4.2,{}],["mush",37.4,686.4,4.6,6.3,{pad:-1}],["arm",[[28.6,628],[35.4,628.2]],2.6,2.6,{}],["arm",[[34.8,628.2],[37.4,638],[39.8,649],[40.7,656.4]],3.2,4,{}],["mush",41.2,658.6,3,6.6,{pad:-1}],["arm",[[28.6,606],[33.2,605.4],[36.6,606.4]],2.6,2.6,{}],["arm",[[36,606.2],[38.4,613],[40.2,622],[41,629.4]],3,3.8,{}],["mush",41.5,631.6,2.8,6.4,{pad:-1}],["box",44.2,48.2,551,557,{black:!0}]]},{id:"LP_Eb",kind:"touch",face:"front",joint:"long",name:"Low E\u266D key",finger:"L4",at:[-27,531.6],pieces:[["shape",[[-14.6,527.5],[-17.5,532.8],[-23.6,536.6],[-30,537.2],[-35.5,536.4],[-38.5,534.8],[-36.6,530.4],[-33,527.4],[-18.2,521],[-15.4,523.6]],{}],["roller",[-19.6,520.2],[-31.2,526],5.4],["stub",-38.4,-46.8,552,1.6]]},{id:"LP_Cs",kind:"touch",face:"front",joint:"long",name:"Low C\u266F key",finger:"L4",at:[-27.6,513],pieces:[["shape",[[-17.6,517.4],[-20.2,512],[-25,508],[-29.3,507.1],[-32.6,509],[-34,513.6],[-34,522.6],[-31.2,522.8],[-20.2,516.6]],{}]]},{id:"P_Cs",kind:"pad",face:"front",joint:"long",name:"Low C\u266F vent",pieces:[["mush",-37.1,806.3,4.6,11,{pad:1,nip:-43.6}]]},{id:"P_B",kind:"pad",face:"front",joint:"long",name:"Low B pad",pieces:[["mush",-42.2,936.5,5.8,12.5,{pad:1}]]},{id:"P_W",kind:"pad",face:"front",joint:"wing",name:"Whisper pad",pieces:[["arm",[[37,886.6],[46.2,888.6]],2.2,2.2,{}],["mush",34.3,885.9,3,4.8,{pad:-1}],["stub",37.9,42.6,869,1.3],["stub",37.9,42.6,847,1.3]]},{id:"R_CsTr",kind:"touch",face:"front",joint:"boot",name:"C\u266F trill key",finger:"R1",at:[16.5,357.4],pieces:[["arm",[[38,361.8],[33.6,364.8],[28.6,364.6]],3.6,4.4,{}],["shape",t(13.4,354.6,30.6,364.8,10,4.6,.36),{}]]},{id:"R1",kind:"hole",face:"front",joint:"boot",name:"First finger hole",finger:"R1",at:[5.4,342],pieces:[["hole",5.4,342,4.5,5.6,2.8,3.7]]},{id:"P_Bbv",kind:"pad",face:"front",joint:"boot",name:"B\u266D vent",pieces:[["arm",[[-14.7,313.4],[-2.4,314.2]],3,3,{}],["cup",3.3,314.7,6.5,{}]]},{id:"R2",kind:"ring",face:"front",joint:"boot",name:"Second finger ring",finger:"R2",at:[4.6,295.3],pieces:[["arm",[[-3,294.8],[-14.7,293.6]],7,3.2,{}],["ring",4.6,295.3,8.6,4]]},{id:"R_Bb",kind:"touch",face:"front",joint:"boot",name:"B\u266D key",finger:"R3",at:[9.5,273.7],pieces:[["arm",[[-16.4,272.6],[-26,272.6],[-31.4,276.4]],3.4,3,{}],["shape",t(15.6,273.9,-12.8,273.2,8.6,4,.26),{}]]},{id:"R3",kind:"touch",face:"front",joint:"boot",name:"G key",finger:"R3",at:[13,258.6],pieces:[["arm",[[-16.4,258],[-26,258],[-31.4,260.6]],4,3.2,{}],["shape",t(23.2,258.7,-12.8,257.6,14.4,5,.34),{}]]},{id:"fBridge",kind:"fixed",face:"front",joint:"boot",name:"Bridge to the back",pieces:[["arm",[[-30.2,288],[-33.6,284.6],[-36,280],[-36.2,256.4],[-33.2,251.6],[-30.4,250.2]],2.6,2.6,{}],["ball",-30.4,288,2],["ball",-30.2,250.2,2.6]]},{id:"RP_Fs",kind:"touch",face:"front",joint:"boot",name:"F\u266F key",finger:"R4",at:[22.5,242.5],pieces:[["arm",[[15.4,233],[9.6,229.4],[9.2,212],[3,206.4]],4.4,3.2,{}],["shape",[[31,253],[25,249.5],[18.5,243.5],[13.5,237],[11,232],[12,228.5],[16,227.5],[20.5,231],[26,235.5],[31.5,239],[35,242],[34.2,248]],{}]]},{id:"RP_F",kind:"touch",face:"front",joint:"boot",name:"Low F key",finger:"R4",at:[38.4,252.2],pieces:[["shape",[[42.5,261.2],[37,258.6],[30.4,253.6],[32,247.4],[35.6,242.4],[41,246.2],[45.8,250.4],[45.2,256.6]],{}]]},{id:"RP_Ab",kind:"touch",face:"front",joint:"boot",name:"A\u266D key",finger:"R4",at:[42,233.6],pieces:[["shape",[[48.6,245.6],[52,240],[52.4,233],[49.6,226.6],[43.4,223.6],[36.4,224],[31.8,227],[30.6,232],[33,236.8]],{}],["roller",[47.4,248.2],[34.4,237.3],3.6]]},{id:"FP1",kind:"pad",face:"front",joint:"boot",name:"Pad",pieces:[["arm",[[8.3,205.8],[0,204.4],[-8.4,201.8]],3.2,3.2,{}],["cup",-10.8,200.8,7.8,{}]]},{id:"FP2",kind:"pad",face:"front",joint:"boot",name:"Pad",pieces:[["arm",[[17,177.4],[2,176.8]],3.4,3.4,{tip:"b"}],["cup",-1.7,133,13.3,{pad:-100}],["arm",[[-1.7,181],[-1.7,133]],3.8,2.6,{over:!0,tip:"b"}]]},{id:"fLev",kind:"fixed",face:"front",joint:"boot",name:"Levers",pieces:[["shape",t(5.2,114.8,-22.4,115.2,6.6,3,.3),{under:!0}],["shape",t(-6.6,108.8,23.4,110.2,6.2,3,.3),{under:!0}]]},{id:"FP3",kind:"pad",face:"front",joint:"boot",name:"Pad",pieces:[["cup",-5,62.5,10.8,{pad:-80}],["arm",[[21,60.6],[-5.4,62.4]],3.2,2.2,{over:!0,tip:"b"}]]},{id:"fLock",kind:"fixed",face:"front",joint:"boot",name:"Whisper bridge",pieces:[["box",41,46.6,396,411,{black:!0}],["box",38.6,44.6,373,394,{}],["ball",41.6,391.6,2.4],["ball",41,383,2.4],["ball",41.6,375,2.4]]},{id:"P_C",kind:"pad",face:"back",joint:"long",name:"Low C pad",pieces:[["arm",[[-23.6,638.6],[-20.6,646],[-17.4,652]],5,4.4,{}],["cup",-15,657.5,11.6,{}]]},{id:"LT_C",kind:"touch",face:"back",joint:"long",name:"Low C key",finger:"LT",at:[-25.6,634],pieces:[["shape",[[-31,628.2],[-31.6,633.6],[-29.6,638.2],[-25.6,640],[-20.6,639.6],[-19.3,636.6,1],[-19.3,628,1]],{corner:!0}],["roller",[-29.6,624],[-19.2,624],7.4]]},{id:"LT_D",kind:"touch",face:"back",joint:"long",name:"Low D key",finger:"LT",at:[-25,606],pieces:[["shape",[[-30.9,620,1],[-30.6,612],[-28.6,603.5],[-26,593],[-23.6,584],[-22.4,578],[-18,578],[-18,590],[-19,604],[-19.2,620,1]],{corner:!0}],["arm",[[-20.4,581],[-18.4,572],[-16.6,558],[-16.2,500],[-16.3,470],[-15.6,459]],4.6,3,{}]]},{id:"bStrip",kind:"fixed",face:"back",joint:"long",name:"Stop plate",pieces:[["box",-17.7,-14.2,582,624,{flat:!0}]]},{id:"LT_B",kind:"touch",face:"back",joint:"long",name:"Low B key",finger:"LT",at:[-14,634],pieces:[["arm",[[-17.4,648],[-18.2,664],[-18.3,700],[-18.1,800],[-17.9,884]],3.6,3.2,{over:!0}],["arm",[[-17.9,881],[-18.2,887.6],[-19.8,892.6],[-22.6,895.4],[-26,896.4],[-29.6,896.2]],3.2,3.2,{over:!0}],["shape",[[-14.6,625],[-17.8,627],[-19.4,632],[-19.3,640],[-18.6,646],[-17.6,651.4],[-15.6,651.6],[-13.4,649.6],[-10.6,646],[-9.2,640],[-8.9,633],[-9.7,628],[-11.6,625.4]],{}]]},{id:"LT_Bb",kind:"touch",face:"back",joint:"long",name:"Low B\u266D key",finger:"LT",at:[-4.6,634],pieces:[["arm",[[-10.6,648],[-11.3,666],[-10.6,700],[-9.6,760],[-9,884]],3.4,3.2,{over:!0}],["arm",[[-9,881],[-8.7,887.6],[-7.1,892.6],[-4.3,895.4],[-.9,896.4],[2.6,896.2]],3.2,3.2,{over:!0}],["shape",[[-4.5,624.6],[-7.5,626.5],[-8.6,632],[-8.6,640],[-9.6,646],[-11.4,650.4],[-9.8,651.8],[-7.4,650.2],[-3.6,647.5],[-.8,644],[0,637],[-.4,629],[-2,625.6]],{}]]},{id:"P_D",kind:"pad",face:"back",joint:"long",name:"Low D pad",pieces:[["cup",-14.9,454.5,10.5,{}]]},{id:"bGuard",kind:"fixed",face:"back",joint:"long",name:"Low D key guard",pieces:[["shape",[[-33,496,1],[-30.6,498.4],[-22.4,498.2],[-19.6,495.4,1],[-19.4,470],[-19.5,447],[-17.6,438],[-17.4,430.4],[-20.4,427.6],[-24.4,428.6],[-25.6,434.6],[-27.6,440],[-32.4,442.4,1],[-33,462]],{flat:!0,corner:!0}],["screw",-21.4,431.8,1.4],["screw",-26.2,493.6,1.4]]},{id:"P_Eb",kind:"pad",face:"back",joint:"long",name:"Low E\u266D vent",pieces:[["arm",[[-43,580.8],[-28.2,581.2]],2.6,2.6,{}],["stub",-40,-48,558,1.3],["mush",-35.6,557.5,4.2,10.5,{pad:1}]]},{id:"P_Cs",kind:"pad",face:"back",joint:"long",name:"Low C\u266F vent",pieces:[["mush",-40.6,807,3.7,7.2,{pad:0,nip:-46}]]},{id:"P_B",kind:"pad",face:"back",joint:"long",name:"Low B pad",pieces:[["arm",[[-45,944],[-28.6,944.6]],2.6,2.6,{}],["mush",-40.8,941.7,6.8,12.5,{pad:1}]]},{id:"P_Bb",kind:"pad",face:"back",joint:"bell",name:"Low B\u266D pad",pieces:[["arm",[[9.2,962.6],[-8,963],[-12.4,966],[-13.2,975],[-13.3,997]],3.2,3.2,{}],["box",-17.2,-9.4,996,1011,{}],["cup",-13.6,1107,11.7,{pad:90}],["arm",[[-13.3,1011],[-13.6,1106]],3.4,3,{over:!0,tip:"b"}]]},{id:"LT_hiD",kind:"touch",face:"back",joint:"wing",name:"High D key",finger:"LT",at:[12.6,635],carries:"WV1",pieces:[["arm",[[15.4,638.6],[16.2,646],[16.4,684],[17.4,740],[18,786],[16.6,792.6],[12.8,796.8],[12.2,801.6],[14.6,806],[19.6,808.6],[22.8,811.4],[23.5,819],[23.6,833]],5.2,2.6,{}],["disc",12.5,635,5.7,5.8],["cup",23.6,837.5,5.9,{}]]},{id:"LT_hiC",kind:"touch",face:"back",joint:"wing",name:"High C key",finger:"LT",at:[14,624.6],carries:"WV2",pieces:[["arm",[[18.4,626.6],[21,629.4],[22,636],[22.1,660],[22.5,700],[23.1,760],[23.5,794]],4.6,3.2,{}],["disc",14.1,624.5,6,4.9],["cup",23.5,799,6.3,{}]]},{id:"LT_hiA",kind:"touch",face:"back",joint:"wing",name:"High A key",finger:"LT",at:[18,612.6],carries:"WV3",pieces:[["shape",[[6.2,612.5],[9.1,616.7],[19.1,617.9],[26.6,616.8],[32.5,616.2],[35.6,619.5],[37.2,625.6],[39.4,625.6],[40,616.7],[36.5,610.5],[29.1,607.5],[19.1,607.1],[10.8,608.3],[7,610.4]],{}],["arm",[[37.4,684],[35.6,702],[34.3,740]],2.4,3.4,{}],["box",39.4,46.4,744,756,{}],["cup",34,745.8,6.4,{}]]},{id:"LT_Cs",kind:"touch",face:"back",joint:"wing",name:"C\u266F key",finger:"LT",at:[12.5,600.8],carries:"WV5",pieces:[["arm",[[21.8,601.8],[37.2,601.8]],2.4,2.4,{}],["shape",[[2.9,593.4,1],[3,600],[5.4,603.4],[9.4,604.6],[15.6,604.6],[19.6,603.4],[22,600],[22.1,593.4,1]],{corner:!0}],["arm",[[21.5,597],[21.2,520],[20.3,450],[19.8,431]],2.4,3.4,{}],["cup",19.7,426,6.9,{}]]},{id:"LT_W",kind:"touch",face:"back",joint:"wing",name:"Whisper key",finger:"LT",at:[12.5,584.4],pieces:[["arm",[[21.8,584.4],[30.4,584.4]],2.4,2.4,{}],["shape",[[2.9,592.8,1],[22.1,592.8,1],[22,585.4],[19.8,581.6],[15.6,580],[9.4,580],[5.2,581.6],[3,585.4]],{corner:!0}],["roller",[6.2,593.1],[15.8,593.1],8.4]]},{id:"WV4",kind:"pad",face:"back",joint:"wing",name:"Pad",pieces:[["mush",34.6,448,5.4,7,{pad:-1}]]},{id:"P_W",kind:"pad",face:"back",joint:"wing",name:"Whisper pad",pieces:[["arm",[[36.2,887.4],[44,890.6]],2.2,2.2,{}],["mush",33.5,886.6,3.1,4.8,{pad:-1}],["stub",36.4,42.4,873,1.4],["stub",37.9,42.4,851,1.3]]},{id:"bWing",kind:"fixed",face:"back",joint:"wing",name:"Springs and stops",pieces:[["arm",[[41,593],[44.6,585],[46.6,572]],1.6,1.6,{}],["screw",31.6,631.2,2.4],["arm",[[23.4,626.4],[36.4,626.4]],2.4,2.4,{}]]},{id:"RT_Bb",kind:"touch",face:"back",joint:"boot",name:"B\u266D thumb key",finger:"RT",at:[22,353.8],pieces:[["arm",[[-1.8,339],[-1.8,318]],3.6,3.6,{}],["shape",[[-3.6,344],[-3,350],[0,354.8],[5,357.4],[12,358.3],[25,358.4],[32.5,358],[35.2,356],[35.6,352],[35,349.3],[30,349.1],[12,349.3],[6,348.6],[2.5,346],[.6,342],[0,336,1],[-3.6,336,1]],{corner:!0}],["arm",[[-5.2,289],[-12,293.5],[-18.3,293.3],[-19.5,287],[-19.2,279.4]],3.2,3.2,{}],["roller",[14.3,347.6],[31.8,347.6],2.9]]},{id:"RT_E",kind:"touch",face:"back",joint:"boot",name:"Low E key (pancake)",finger:"RT",at:[20,331],carries:"P_E",pieces:[["arm",[[33.4,338],[37.4,338]],3.2,3.2,{}],["arm",[[33.4,325],[37.4,325]],3.2,3.2,{}],["under",[[2.9,331],[3.6,338.6],[8,343],[14,340],[12,322],[6,320.6],[3.4,324]]],["shape",[[8,344],[14,344.6],[26,344.6],[32,344],[34.6,341.5],[35.2,336],[35.2,327],[34.4,321.6],[30,319.8],[24,317.7],[18.5,316.3],[11,316.4],[7,318.5],[5.2,323],[5,330],[5.2,338],[6,342]],{}]]},{id:"RT_Fs",kind:"touch",face:"back",joint:"boot",name:"F\u266F thumb key",finger:"RT",at:[27,310.4],pieces:[["arm",[[19.5,309.5],[14.6,308],[10.6,306.6]],4,3.4,{}],["shape",[[17.2,313.6],[20,313],[33.5,317.4],[36.2,316.3],[36.6,310],[35.8,305.8],[30,304.6],[22.5,304.2],[18.5,306],[16.8,310]],{}],["roller",[19.6,315.6],[32.9,320.2],3.6]]},{id:"RT_AbBbTr",kind:"touch",face:"back",joint:"boot",name:"A\u266D\u2013B\u266D trill key",finger:"RT",at:[22.6,296.4],pieces:[["arm",[[14.4,290],[9.8,284.6],[9.6,264]],3.6,3,{}],["shape",t(28.9,300,13,288.6,9.4,4,.34),{}]]},{id:"RT_Ab",kind:"touch",face:"back",joint:"boot",name:"A\u266D thumb key",finger:"RT",at:[37.4,300.8],pieces:[["arm",[[25.4,292.4],[22.2,287],[22,262]],4,3,{}],["arm",[[22,263],[21.4,250],[19.8,239],[19.4,229]],3,3,{}],["shape",t(44,304.2,24,291,10.6,4.4,.34),{}]]},{id:"RT_WLock",kind:"fixed",face:"back",joint:"boot",name:"Whisper key lock",finger:"RT",at:[43.4,384],pieces:[["box",42.5,48.3,396,411,{black:!0}],["box",44.6,49.6,411,426,{}],["arm",[[36.6,421],[46,423]],2.4,2.4,{}],["shape",[[38.6,394],[45,395],[48,391],[47.6,381],[45.6,373],[41,371],[38.6,376],[39.6,385]],{flat:!0}],["ball",44.4,389,2.2],["ball",43.4,377,2.2]]},{id:"bStrap",kind:"fixed",face:"back",joint:"boot",name:"Strap ring",pieces:[["disc",.4,388.8,9.3,9.2,{flat:!0}],["screw",-4,393.5,1.2],["screw",5.5,393.5,1.2],["screw",-3.5,384,1.2],["screw",5.8,384.4,1.2],["arm",[[1.5,393.2],[1.7,380.6]],2.4,2.4,{}],["ball",1.5,393.4,1.3]]},{id:"RT_guard",kind:"fixed",face:"back",joint:"boot",name:"Low E key guard",pieces:[["shape",[[36.4,354.6],[38.6,355.2],[41.2,352],[42.6,345],[42.9,325],[42,315],[40,312.6],[37.2,313],[36.6,318],[36.9,335],[36.5,348]],{flat:!0}]]},{id:"R_Bb",kind:"touch",face:"back",joint:"boot",name:"B\u266D key",part:!0,pieces:[["shape",t(2.2,276,-27,277.6,6.8,2.6,.3),{}]]},{id:"bBoot",kind:"fixed",face:"back",joint:"boot",name:"Boot keywork",pieces:[["box",-38,-34.6,270,293,{}],["arm",[[-12.5,270.5],[-12.5,264.5],[8.7,264.5]],3,3,{corner:!0}],["shape",[[-32.5,319.5],[-31,322.3],[-26,322.8],[-20.5,321.5],[-18,319],[-19,316.5],[-23,315.2],[-29,315.6]],{flat:!0}],["screw",-28.8,319.6,1.5],["screw",-20.8,318.2,1.5],["arm",[[-25.5,316],[-29.5,305],[-31.6,295],[-31.4,270],[-30.6,200],[-29.7,150],[-29,138],[-26.4,129],[-24,124.6]],4.4,3,{}],["shape",[[-30,127],[-27,129.5],[-21,126.5],[-18,122],[-19.5,119.5],[-25,119.5],[-29.5,122.5]],{flat:!0}],["screw",-25,124.2,1.2],["screw",-20.2,122,1.2],["shape",t(7.6,178.3,-3.6,178.5,8.4,3,.36),{}],["arm",[[-12,157],[21.6,157]],3.6,3.6,{}],["arm",[[10,156],[9.6,147],[6.2,138],[5.2,130]],3.2,3.2,{}],["box",-2.5,.2,105,133,{flat:!0}],["box",0,12.5,113,122.6,{flat:!0}],["dark",[[35.5,277],[38.5,277.4],[45.3,265.8],[44.5,264],[35.5,262.2]]],["dark",[[35.5,259.4],[46,262.4],[48.9,258.2],[44,254.4],[35.5,252.4]]],["under",[[35.5,253],[44,254.6],[48.9,258],[50.2,251.6],[48.6,247.4],[45.4,244.6],[35.5,242.6]]]]},{id:"BP1",kind:"pad",face:"back",joint:"boot",name:"Pad",pieces:[["cup",-8.3,236.7,13,{}],["arm",[[-26.7,238.3],[-8,236.7]],3.8,2.4,{over:!0,tip:"b"}]]},{id:"BP2",kind:"pad",face:"back",joint:"boot",name:"Pad",pieces:[["arm",[[-11.3,204],[-14.5,196],[-13.8,190],[-4,189]],3.4,3.2,{}],["cup",-11.3,209.2,8.3,{}]]},{id:"BP3",kind:"pad",face:"back",joint:"boot",name:"Pad",pieces:[["arm",[[-27.5,190],[-26.5,175],[-22,161],[-14,152],[-6.4,148]],3.2,3,{}],["cup",-3.7,146.7,7.7,{}]]},{id:"BP4",kind:"pad",face:"back",joint:"boot",name:"Pad",pieces:[["cup",11.2,75,11.2,{pad:-135}],["arm",[[11,122],[11.1,75]],3.4,2.8,{over:!0,tip:"b"}]]},{id:"bFoot",kind:"fixed",face:"back",joint:"boot",name:"Pad guard",pieces:[["arm",[[-5,72],[-4.8,64],[0,62.2],[22,62.4],[24.6,66.6],[24.7,73.6]],3,3,{corner:!0}],["shape",[[-7.6,74],[-3.4,74],[-2.6,64],[-6.9,64]],{flat:!0,corner:!0}],["screw",-5.1,71,1.2],["screw",-4.7,66.6,1.2],["ball",24.2,72.6,1.5]]}],e.key=n=>e.keys.find(r=>r.id===n),e.parts=[["front",-13.6,1215,"Bell"],["front",-13.6,760,"Long joint"],["front",28,770,"Wing joint"],["front",0,150,"Boot"],["back",51,942,"Bocal"],["back",214,829,"Reed",798],["back",80,352,"Hand rest"],["back",34,886.6,"Whisper pad"]],e.restOpen={P_Bb:!0,P_B:!0,P_C:!0,P_D:!0,P_E:!0,P_W:!0},e.pads=["P_Bb","P_B","P_Cs","P_C","P_Eb","P_D","P_E","P_W","WV1","WV2","WV3","WV5","P_Bbv"],e.touches=e.keys.filter(n=>n.finger&&!n.part&&n.kind!=="fixed").map(n=>n.id),e.linkage=function(n){let r=n instanceof Set?n:new Set(n||[]),s=c=>r.has(c),a={L1:s("L1h"),L2:s("L2h")},o={P_Bb:!s("LT_Bb"),P_B:!s("LT_B"),P_C:!(s("LT_C")||s("LT_B")),P_D:!(s("LT_D")||s("LT_C")||s("LT_B")),P_Cs:s("LP_Cs"),P_Eb:s("LP_Eb"),P_E:!s("RT_E"),P_W:!(s("LT_W")||s("RT_E")),WV1:s("LT_hiD"),WV2:s("LT_hiC"),WV3:s("LT_hiA"),WV5:s("LT_Cs"),P_Bbv:s("RT_Bb")||s("R_Bb")},l=new Set;for(let c of r)l.add(c==="L1h"?"L1":c==="L2h"?"L2":c);for(let c of e.pads)o[c]!==!!e.restOpen[c]&&l.add(c);return{open:o,down:l,half:a}},e.fingerNames={LT:"Left thumb",L1:"Left 1st finger",L2:"Left 2nd finger",L3:"Left 3rd finger",L4:"Left little finger",RT:"Right thumb",R1:"Right 1st finger",R2:"Right 2nd finger",R3:"Right 3rd finger",R4:"Right little finger"},i.BassoonShape=e})(typeof window<"u"?window:globalThis);var Re=(i,e,t)=>new L(i,e,t),vt=_a.clamp,wt=(i,e,t)=>{let n=vt((t-i)/(e-i),0,1);return n*n*(3-2*n)},Ei=Re(1,0,0),Xn=Re(0,1,0),wa=Re(0,0,1),Ta=Math.PI/180,ff=(()=>{let i="vec3 CustomToneMapping( vec3 color ) { return color; }",e=it.tonemapping_pars_fragment||"";return e.includes("vtFilm")?!0:e.includes(i)?(it.tonemapping_pars_fragment=e.replace(i,"vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }"),!0):!1})();function cs(i,e){return new Hi(i,!1,"centripetal").getPoints(e)}function Dr(i,e,t={}){let n=i.length,r=t.segs||28,s=[0];for(let C=1;C<n;C++)s[C]=s[C-1]+i[C].distanceTo(i[C-1]);let a=s[n-1],o=[];for(let C=0;C<n;C++)o[C]=typeof e=="function"?e(s[C],a,C):Array.isArray(e)?e[C]:e;let l=[];for(let C=0;C<n;C++){let q=i[Math.max(0,C-1)],$=i[Math.min(n-1,C+1)];l[C]=$.clone().sub(q).normalize()}let c=(t.up||(Math.abs(l[0].z)<.9?wa:Ei)).clone();c.addScaledVector(l[0],-c.dot(l[0])).normalize();let h=t.scaleN||1,u=t.scaleB||1,d=t.sq||2,p=!!t.inside,f=[],_=[],m=[],g=[],x=new on,v=Re(),b=Re(),I=Re();for(let C=0;C<n;C++){C>0&&(x.setFromUnitVectors(l[C-1],l[C]),c.applyQuaternion(x),c.addScaledVector(l[C],-c.dot(l[C])).normalize()),I.crossVectors(l[C],c);let q=C===0?(o[1]-o[0])/(s[1]-s[0]||1):C===n-1?(o[C]-o[C-1])/(s[C]-s[C-1]||1):(o[C+1]-o[C-1])/(s[C+1]-s[C-1]||1);for(let $=0;$<=r;$++){let j=$/r*Math.PI*2,W=Math.cos(j),K=Math.sin(j),de=W,fe=K,Me=W/h,he=K/u;d!==2&&(de=Math.sign(W)*Math.pow(Math.abs(W),2/d),fe=Math.sign(K)*Math.pow(Math.abs(K),2/d),Me=Math.sign(W)*Math.pow(Math.abs(W),2*(d-1)/d)/h,he=Math.sign(K)*Math.pow(Math.abs(K),2*(d-1)/d)/u),v.set(0,0,0).addScaledVector(c,de*h).addScaledVector(I,fe*u),f.push(i[C].x+v.x*o[C],i[C].y+v.y*o[C],i[C].z+v.z*o[C]),b.set(0,0,0).addScaledVector(c,Me).addScaledVector(I,he).normalize().addScaledVector(l[C],-q).normalize(),p&&b.negate(),_.push(b.x,b.y,b.z),m.push($/r,s[C]/(t.uvLen||a||1))}}let R=r+1;for(let C=0;C<n-1;C++)for(let q=0;q<r;q++){let $=C*R+q,j=$+1,W=$+R,K=W+1;p?g.push($,W,j,j,W,K):g.push($,j,W,j,K,W)}let F=(C,q)=>{let $=f.length/3,j=l[C];f.push(i[C].x,i[C].y,i[C].z),_.push(j.x*q,j.y*q,j.z*q),m.push(.5,.5);for(let W=0;W<=r;W++){let K=(C*R+W)*3;f.push(f[K],f[K+1],f[K+2]),_.push(j.x*q,j.y*q,j.z*q),m.push(.5,.5)}for(let W=0;W<r;W++)q>0?g.push($,$+1+W,$+2+W):g.push($,$+2+W,$+1+W)};t.capA&&F(0,-1),t.capB&&F(n-1,1);let z=new bt;return z.setAttribute("position",new qe(f,3)),z.setAttribute("normal",new qe(_,3)),z.setAttribute("uv",new qe(m,2)),z.setIndex(g),z.userData.rings=n,z.userData.W=R,z}function nn(i,e={}){let t=e.segs||48,n=Math.cos((e.crease||32)*Math.PI/180),r=i.filter((f,_)=>_===0||Math.hypot(f[0]-i[_-1][0],f[1]-i[_-1][1])>1e-6),s=[];for(let f=0;f<r.length-1;f++){let _=r[f+1][0]-r[f][0],m=r[f+1][1]-r[f][1],g=Math.hypot(_,m);s.push([-m/g,_/g])}let a=[],o=0;for(let f=0;f<r.length;f++){f>0&&(o+=Math.hypot(r[f][0]-r[f-1][0],r[f][1]-r[f-1][1]));let _=s[f-1],m=s[f];if(_&&m&&_[0]*m[0]+_[1]*m[1]>=n){let g=_[0]+m[0],x=_[1]+m[1],v=Math.hypot(g,x);a.push({y:r[f][0],r:r[f][1],ny:g/v,nr:x/v,v:o,brk:!1})}else _&&a.push({y:r[f][0],r:r[f][1],ny:_[0],nr:_[1],v:o,brk:!0}),m&&a.push({y:r[f][0],r:r[f][1],ny:m[0],nr:m[1],v:o,brk:!1})}let l=[],c=[],h=[],u=[],d=t+1;for(let f of a)for(let _=0;_<=t;_++){let m=_/t*Math.PI*2,g=Math.cos(m),x=Math.sin(m);l.push(f.r*g,f.y,f.r*x),c.push(f.nr*g,f.ny,f.nr*x),h.push(_/t,f.v/(o||1))}for(let f=0;f<a.length-1;f++)if(!a[f].brk)for(let _=0;_<t;_++){let m=f*d+_,g=m+1,x=m+d,v=x+1;u.push(m,x,g,x,v,g)}let p=new bt;return p.setAttribute("position",new qe(l,3)),p.setAttribute("normal",new qe(c,3)),p.setAttribute("uv",new qe(h,2)),p.setIndex(u),p}function Ft(i,e,t=Xn){let n=new rt().makeRotationFromQuaternion(new on().setFromUnitVectors(Xn,t.clone().normalize()));return n.setPosition(e),i.applyMatrix4(n)}function Vh(i){let e=0,t=0;for(let u of i)e+=u.attributes.position.count,t+=u.index.count;let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*2),a=new Float32Array(e*3).fill(1),o=new Uint32Array(t),l=0,c=0;for(let u of i){n.set(u.attributes.position.array,l*3),r.set(u.attributes.normal.array,l*3),u.attributes.uv&&s.set(u.attributes.uv.array,l*2),u.attributes.color&&a.set(u.attributes.color.array,l*3);let d=u.index.array;for(let p=0;p<d.length;p++)o[c+p]=d[p]+l;l+=u.attributes.position.count,c+=d.length,u.dispose()}let h=new bt;return h.setAttribute("position",new Bt(n,3)),h.setAttribute("normal",new Bt(r,3)),h.setAttribute("uv",new Bt(s,2)),h.setAttribute("color",new Bt(a,3)),h.setIndex(new Bt(o,1)),h}var bi=Re(),Mi=Re(),Lr=Re();function mf(i,e,t,n){bi.subVectors(e,i),Mi.subVectors(n,t),Lr.subVectors(i,t);let r=bi.dot(bi),s=Mi.dot(Mi),a=Mi.dot(Lr),o=bi.dot(Lr),l=bi.dot(Mi),c=0,h=0;if(r>1e-9&&s>1e-9){let f=r*s-l*l;c=f>1e-9?vt((l*a-o*s)/f,0,1):0,h=(l*c+a)/s,h<0?(h=0,c=vt(-o/r,0,1)):h>1&&(h=1,c=vt((l-o)/r,0,1))}else r>1e-9?c=vt(-o/r,0,1):s>1e-9&&(h=vt(a/s,0,1));let u=Lr.x+bi.x*c-Mi.x*h,d=Lr.y+bi.y*c-Mi.y*h,p=Lr.z+bi.z*c-Mi.z*h;return u*u+d*d+p*p}var tu=`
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
    float e = 6.0 + 46.0 * rough;
    float key = fsBand(a, -70.0, -38.0, e);
    float rim = fsBand(a, 46.0, 58.0, 0.9 * e);
    float edge = smoothstep(118.0, 165.0, abs(a));
    // (a slope - the cap's coves, the bell's flare - mirrors the streaks pinched to a point, which reads as a dent: there
    // the streaks fade out, and a slope that faces up shows a soft even light from above instead)
    float tall = 1.0 - smoothstep(0.14, 0.62, abs(d.y));
    return 0.05 + tall * (3.0 * key + 1.4 * rim + 0.4 * edge) + 0.3 * smoothstep(0.3, 0.9, d.y);
  }
  vec3 fsStudio(vec3 d, float rough){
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
    v = mix(v, 1.55, 0.78 * (1.0 - smoothstep(4.0, 30.0, rho)));
    // (and a white table under the set: a spatula tipped a little down or aside mirrored the black floor whole and went
    // gunmetal; in the product photographs those faces are light)
    v = mix(v, 1.0, 0.6 * (1.0 - up) * smoothstep(22.0, 40.0, rho) * (1.0 - smoothstep(105.0, 150.0, rho)));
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
    #if defined( FS_BASS ) && !defined( FS_TUBE )
    wall *= 0.5;                                                         // (the oboe's broad spatulas, turned a little aside, mirrored the black flags whole and went gunmetal)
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
  }`,gf=`
  #ifdef FS_TRACE
  uniform vec4 fsA[ FS_N ];
  uniform vec4 fsB[ FS_N ];
  vec3 fsRadiance( vec3 P, vec3 D, float rough ) {
    float tBest = 1e9, under = 0.0, wBest = 0.0, body = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      #ifdef FS_TUBE
      if ( i >= FS_NB ) break;                                           // (the bass's bell mirrors only the body: cups showed in it as stray ovals)
      #endif
      vec3 A = fsA[ i ].xyz; float r = fsA[ i ].w; vec3 U = fsB[ i ].xyz; float L = fsB[ i ].w;
      vec3 oc = P - A; float dU = dot( D, U ), oU = dot( oc, U );
      vec3 d2 = D - dU * U, o2 = oc - oU * U;
      float a = dot( d2, d2 ), b = dot( o2, d2 ), c = dot( o2, o2 ) - r * r, h = b * b - a * c;
      if ( h > 0.0 && a > 1e-6 ) {
        float t = ( - b - sqrt( h ) ) / a, sU = oU + t * dU;
        if ( t > 0.3 && t < tBest && sU > 0.0 && sU < L ) {
          float dmin = sqrt( max( 0.0, c + r * r - b * b / a ) );                 // how close the ray passes to the axis: soft near the outline
          tBest = t; nBest = ( o2 + t * d2 ) / r; under = 0.0; body = i < FS_NB ? 1.0 : 0.0; wBest = smoothstep( r, r * 0.82 - 0.4, dmin ) * smoothstep( 0.0, 0.8, sU ) * smoothstep( L, L - 0.8, sU ); }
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
    col = mix( col, mix( miss, vec3( 0.2, 0.03, 0.045 ) * ( 0.25 + 0.75 * fsStudio( reflect( D, nBest ), 0.3 ) ), 0.62 ), body );
    return mix( miss, col, wBest * exp( - tBest / 160.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
  }
  #endif`;function _f(){let i=new Er;return i.add(new Gt(new Ar(60,64,32),new dn({side:Hl,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 d;"+tu+" void main(){ gl_FragColor = vec4(fsStudio(d, 0.0), 1.0); }"}))),i}function Ir(i,e,t=24){let n=new Ar(e,t,Math.max(8,t>>1));return n.translate(i.x,i.y,i.z),n}var Yi=i=>(i.attributes.uv||i.setAttribute("uv",new qe(new Float32Array(i.attributes.position.count*2),2)),i.index||i.setIndex([...Array(i.attributes.position.count).keys()]),i),jn=i=>nn([[0,i],[0,0]],{segs:32}),vn=(i,e,t,n=16)=>Dr([i,e],t,{segs:n,capA:!0,capB:!0}),ai=(i,e)=>{if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let n=(e-i[t-1][0])/(i[t][0]-i[t-1][0]);return i[t-1][1]+(i[t][1]-i[t-1][1])*n}return i[i.length-1][1]},vf=(i,e)=>new Hi(i.map(([t,n])=>Re(t,n,0)),!1,"centripetal").getPoints(e).map(t=>[t.x,t.y]);function xf(i,e=0,t=0){i.computeVertexNormals();let n=i.attributes.position,r=i.attributes.normal,s=0;for(let a=0;a<n.count;a+=3)s+=(n.getY(a)-e)*r.getY(a)+(n.getZ(a)-t)*r.getZ(a);if(s<0){let a=i.index.array;for(let o=0;o<a.length;o+=3){let l=a[o+1];a[o+1]=a[o+2],a[o+2]=l}i.computeVertexNormals()}return Yi(i)}var Ea=i=>1.6+.05*i,Bn=i=>Ea(i)+.25+.11*(i-.45);function Ma(i){let e=Ea(i),t=e+.25,n=[];for(let r=1;r<=8;r++){let s=1-r/8;n.push([t+(Bn(i)-t)*(1-Math.pow(s,1.5)*(1.5-.5*s)),(i-.45)*s])}return nn([[.2,i-.55],[0,i-.2],[.25,i],[e-.15,i],[e,i-.1],[e+.15,i-.28],[t,i-.45],...n],{segs:64,crease:35})}var hs=i=>{let e=nn([[-.95,0],[-.95,i-.75],[-.75,i-.4],[.25,i-.4],[.25,0]],{segs:40,crease:50}),t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let a=n.getY(s)<-.9;r[s*3]=a?.2:1,r[s*3+1]=a?.17:1,r[s*3+2]=a?.15:1}return e.setAttribute("color",new Bt(r,3)),e},Ql=Re(.42,.5,-.76).normalize();function Gh(i){let e=i.attributes.normal;if(!e)return i;let t=i.attributes.color,n=new Float32Array(e.count*3);for(let r=0;r<e.count;r++){let s=(e.getX(r)*Ql.x+e.getY(r)*Ql.y+e.getZ(r)*Ql.z)*.5+.5,a=.5+.58*s*s;for(let o=0;o<3;o++)n[r*3+o]=a*(t?t.array[r*3+o]:1)}return i.setAttribute("color",new Bt(n,3)),i}function Wh(i,e=44,t=1.5){let n=[],r=[];for(let o of i)for(let l=0;l<e;l++){let c=l/e*Math.PI*2,h=Math.cos(c),u=Math.sin(c);n.push(o.x,o.hw*Math.sign(h)*Math.pow(Math.abs(h),.8),o.ht*Math.sign(u)*Math.pow(Math.abs(u),t))}for(let o=0;o<i.length-1;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,u=c+e,d=h+e;r.push(c,h,u,h,d,u)}let s=(o,l)=>{let c=n.length/3;n.push(i[o].x,0,0);for(let h=0;h<e;h++){let u=o*e+h,d=o*e+(h+1)%e;l?r.push(c,d,u):r.push(c,u,d)}};s(0,!0),s(i.length-1,!1);let a=new bt;return a.setAttribute("position",new qe(n,3)),a.setIndex(r),xf(a)}function ji(i,e,t,n,r=14){let s=i.length,a=[],o=[],l=Re(),c=Re(),h=Re();for(let p=0;p<s;p++){l.subVectors(i[Math.min(s-1,p+1)],i[Math.max(0,p-1)]).normalize(),c.copy(n[p]).addScaledVector(l,-n[p].dot(l)).normalize(),h.crossVectors(l,c);for(let f=0;f<r;f++){let _=f/r*Math.PI*2,m=Math.cos(_),g=Math.sin(_),x=Math.sign(m)*Math.pow(Math.abs(m),.62),v=Math.sign(g)*Math.pow(Math.abs(g),.5),b=t[p]*(x>0?1+.18*(1-v*v):1);a.push(i[p].x+c.x*x*b+h.x*v*e[p],i[p].y+c.y*x*b+h.y*v*e[p],i[p].z+c.z*x*b+h.z*v*e[p])}}for(let p=0;p<s-1;p++)for(let f=0;f<r;f++){let _=p*r+f,m=p*r+(f+1)%r,g=_+r,x=m+r;o.push(_,m,g,m,x,g)}for(let[p,f]of[[0,!0],[s-1,!1]]){let _=a.length/3;a.push(i[p].x,i[p].y,i[p].z);for(let m=0;m<r;m++){let g=p*r+m,x=p*r+(m+1)%r;f?o.push(_,x,g):o.push(_,g,x)}}let u=new bt;if(u.setAttribute("position",new qe(a,3)),u.setIndex(o),u.computeVertexNormals(),Re().fromBufferAttribute(u.attributes.normal,0).dot(n[0])<0){let p=u.index.array;for(let f=0;f<p.length;f+=3){let _=p[f+1];p[f+1]=p[f+2],p[f+2]=_}u.computeVertexNormals()}return Yi(u)}function yf(i,e={}){if(e.ring){let s=i-.55,a=e.ring+1.9,o=s-(s-a)/3,l=s-2*(s-a)/3;return nn([[0,e.ring+.5],[0,i-.25],[.25,i],[.95,i],[1.2,i-.18],[1.36,s],[1.36,o+.07],[1.26,o],[1.36,o-.07],[1.36,l+.07],[1.26,l],[1.36,l-.07],[1.36,a],[1.2,e.ring+1.55],[1.2,e.ring+.95],[1.08,e.ring+.35],[.7,e.ring],[0,e.ring]],{segs:48,crease:38})}let t=e.perf||0,n=[];for(let s=0;s<=8;s++){let a=s/8,o=i-.55+(t-(i-.55))*a;n.push([1.36+.3*(1-Math.pow(1-a,2)),Math.max(t,o)])}let r=[[.2,i-.6],[0,i-.25],[.25,i],[.95,i],[1.2,i-.18],...n];return t&&r.push([1.3,t*.92],[.5,t*.92]),nn(r,{segs:48,crease:38})}var bf=(i,e,t,n,r=28)=>{let s=[];for(let a=0;a<r;a++){let o=a/r*Math.PI*2;s.push([i+t*Math.cos(o),e+n*Math.sin(o)])}return s};function jh(i,e,t){let n=Ft(nn([[0,0],[0,t],[.55,t],[.8,t*.82],[.9,t*.5],[.9,0]],{segs:20,crease:40}),i,e),r=Math.abs(e.x)<.9?Ei:Xn,s=r.clone().addScaledVector(e,-r.dot(e)).normalize().applyAxisAngle(e,.6),a=e.clone().cross(s),o=new vi(t*1.7,.34,.3),l=new rt().makeBasis(s,a,e);return l.setPosition(i.clone().addScaledVector(e,.82)),o.applyMatrix4(l),{head:n,slot:o}}function Xh(i,e=8){let t=i.length,n=s=>i[(s+t)%t],r=[];for(let s=0;s<t;s++){let a=n(s-1),o=n(s),l=n(s+1),c=n(s+2),h=o[2]?0:1/3,u=l[2]?0:1/3,d=[o[0]+(l[0]-a[0])*h/2,o[1]+(l[1]-a[1])*h/2],p=[l[0]-(c[0]-o[0])*u/2,l[1]-(c[1]-o[1])*u/2];for(let f=0;f<e;f++){let _=f/e,m=1-_;r.push([m*m*m*o[0]+3*m*m*_*d[0]+3*m*_*_*p[0]+_*_*_*l[0],m*m*m*o[1]+3*m*m*_*d[1]+3*m*_*_*p[1]+_*_*_*l[1]])}}return r}function Mf(i,e=8){let t=[],n=i.length,r=s=>i[Math.max(0,Math.min(n-1,s))];for(let s=0;s<n-1;s++)for(let a=0;a<e;a++){let o=a/e,l=r(s-1),c=r(s),h=r(s+1),u=r(s+2),d=o*o,p=d*o;t.push([0,1].map(f=>.5*(2*c[f]+(-l[f]+h[f])*o+(2*l[f]-5*c[f]+4*h[f]-u[f])*d+(-l[f]+3*c[f]-3*h[f]+u[f])*p)))}return t.push(i[n-1].slice(0,2)),t}function Sf(i,e){let t=i.length,n=[0];for(let a=1;a<=t;a++)n[a]=n[a-1]+Math.hypot(i[a%t][0]-i[a-1][0],i[a%t][1]-i[a-1][1]);let r=[],s=0;for(let a=0;a<e;a++){let o=a/e*n[t];for(;s<t-1&&n[s+1]<o;)s++;let l=(o-n[s])/(n[s+1]-n[s]||1),c=i[s],h=i[(s+1)%t];r.push([c[0]+(h[0]-c[0])*l,c[1]+(h[1]-c[1])*l])}return r}var wf=i=>{let e=0;for(let t=0;t<i.length;t++){let n=i[t],r=i[(t+1)%i.length];e+=n[0]*r[1]-r[0]*n[1]}return e/2},Xi=(i,e,t)=>{let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){let a=i[r],o=i[s];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n},ec=(i,e,t)=>{let n=i[0],r=1e18;for(let s=0;s<i.length-1;s++){let a=i[s],o=i[s+1],l=o[0]-a[0],c=o[1]-a[1],h=vt(((e-a[0])*l+(t-a[1])*c)/(l*l+c*c||1),0,1),u=a[0]+l*h,d=a[1]+c*h,p=(e-u)*(e-u)+(t-d)*(t-d);p<r&&(r=p,n=[u,d])}return n},qi=(i,e,t)=>{let n=1e9;for(let r=0;r<i.length;r++){let s=i[r],a=i[(r+1)%i.length],o=a[0]-s[0],l=a[1]-s[1],c=vt(((e-s[0])*o+(t-s[1])*l)/(o*o+l*l||1),0,1);n=Math.min(n,Math.hypot(e-s[0]-o*c,t-s[1]-l*c))}return n};function tc(i,e,t={}){let n=t.thick||1.8,r=t.dome!=null?t.dome:.45,s=Math.min(t.edge||.75,n*.48),a=t.NT||Math.max(40,Math.min(132,Math.round(i.length*.9))),o=Sf(i,a);wf(o)<0&&o.reverse();for(let se of t.cut||[])for(let te of[[se[0],se[1]],[se[2],se[3]]]){let ie=0,le=1e9;o.forEach((M,S)=>{let k=Math.hypot(M[0]-te[0],M[1]-te[1]);k<le&&(le=k,ie=S)}),le<1.5&&(o[ie]=te)}let l=o.map((se,te)=>{let ie=o[(te-1+a)%a],le=o[(te+1)%a],M=le[0]-ie[0],S=le[1]-ie[1],k=Math.hypot(M,S)||1;return[-S/k,M/k]}),c=o.concat([o[0]]),h=se=>u(o.map((te,ie)=>{let le=[te[0]+l[ie][0]*se,te[1]+l[ie][1]*se];for(let M=0;M<10;M++){let S=ec(c,le[0],le[1]),k=Math.hypot(le[0]-S[0],le[1]-S[1]);if(k>=se-.002||k<1e-9)break;le=[S[0]+(le[0]-S[0])/k*se,S[1]+(le[1]-S[1])/k*se]}return le})),u=se=>{let te=(ie,le)=>Math.hypot(ie[0]-le[0],ie[1]-le[1])<.06;for(let ie=1;ie<se.length;ie++)te(se[ie],se[ie-1])&&(se[ie]=se[ie-1]);for(let ie=se.length-1;ie>0&&te(se[ie],se[0]);ie--)se[ie]=se[0];return se},d=[],p=[],f=[],_=[],m=(se,te,ie)=>{let le=d.length/3;for(let M of se){let S=e(M[0],M[1],ie?ie(M[0],M[1],te):te);d.push(S.x,S.y,S.z)}return f.push(le),_.push({base:le,P:se,h:te}),le},g=(se,te)=>{for(let ie=0;ie<a;ie++){let le=(ie+1)%a;p.push(se+ie,te+ie,se+le,se+le,te+ie,te+le)}},x=6,v=h(s),b=m(v,-n/2);for(let se=1;se<x;se++){let te=-Math.PI/2+se/x*Math.PI,ie=m(h(s*(1-Math.cos(te))),n/2*Math.sin(te));g(b,ie),b=ie}let I=m(v,n/2);g(b,I);let R=f[0],F=null;{let se=0,te=0;for(let E of v)se+=E[0],te+=E[1];se/=a,te/=a;let ie=1e9,le=-1e9,M=1e9,S=-1e9;for(let E of v)ie=Math.min(ie,E[0]),le=Math.max(le,E[0]),M=Math.min(M,E[1]),S=Math.max(S,E[1]);let k=[[se,te],[(ie+le)/2,(M+S)/2]],H=[];for(let E=1;E<12;E++)for(let D=1;D<12;D++)H.push([ie+(le-ie)*E/12,M+(S-M)*D/12]);H.sort((E,D)=>Math.hypot(E[0]-se,E[1]-te)-Math.hypot(D[0]-se,D[1]-te));for(let E of k.concat(H)){if(!Xi(v,E[0],E[1])||qi(v,E[0],E[1])<.6)continue;let D=!0;for(let T=0;T<a&&D;T++){let O=o[T],J=o[(T+1)%a],Se=Math.hypot(J[0]-O[0],J[1]-O[1])||1;((O[0]-E[0])*(J[1]-E[1])-(J[0]-E[0])*(O[1]-E[1]))/Se<.05&&(D=!1)}if(D){F=E;break}}}let z=se=>Un.triangulateShape(se.map(te=>new Ae(te[0],te[1])),[]),C=(se,te)=>{let ie=se[te[0]],le=se[te[1]],M=se[te[2]];return(le[0]-ie[0])*(M[1]-ie[1])-(le[1]-ie[1])*(M[0]-ie[0])>0?[te[0],te[2],te[1]]:[te[0],te[1],te[2]]},q=z(v),$=m(v,-n/2),j=new Set([$]),W=$+a;for(let se of q){let[te,ie,le]=C(v,se);p.push($+te,$+le,$+ie)}let K=t.spine||null,de=[],fe=[],Me=null;if((F||K)&&!t.flatFace){let se=t.NR||7,te=t.pillow||3.2,ie=t.crown!=null?t.crown:.45,le=v.map(G=>K?ec(K,G[0],G[1]):F),M=0,S=0;for(let G of v)M+=G[0],S+=G[1];M/=a,S/=a;let k=0,H=0,E=0;for(let G of v){let ee=G[0]-M,me=G[1]-S;k+=ee*ee,H+=ee*me,E+=me*me}let D=.5*Math.atan2(2*H,k-E),T=[Math.cos(D),Math.sin(D)],O=0,J=0;for(let G of v){let ee=G[0]-M,me=G[1]-S;O=Math.max(O,Math.abs(ee*T[0]+me*T[1])),J=Math.max(J,Math.abs(-ee*T[1]+me*T[0]))}let Se=v.map((G,ee)=>Math.min(te,.78*Math.hypot(G[0]-le[ee][0],G[1]-le[ee][1]))),X=o.map(G=>(t.cut||[]).some(ee=>{let me=ec([[ee[0],ee[1]],[ee[2],ee[3]]],G[0],G[1]);return Math.hypot(G[0]-me[0],G[1]-me[1])<.05})),y=X.some(Boolean),w=[];if(y)for(let G=0;G<a;G++){let ee=(G+1)%a;!(X[G]&&X[ee])&&v[G]!==v[ee]&&w.push(v[G],v[ee])}let P=(G,ee)=>{let me=1e9;for(let V=0;V<w.length;V+=2){let Q=w[V],Y=w[V+1],xe=Y[0]-Q[0],Te=Y[1]-Q[1],Ne=vt(((G-Q[0])*xe+(ee-Q[1])*Te)/(xe*xe+Te*Te||1),0,1);me=Math.min(me,Math.hypot(G-Q[0]-xe*Ne,ee-Q[1]-Te*Ne))}return me},Z=null;if(t.round&&!y){let G=[];v.forEach((ee,me)=>{let V=Math.max(.3,Se[me]),Q=[ee[0]+l[me][0]*V,ee[1]+l[me][1]*V];Xi(v,Q[0],Q[1])&&qi(v,Q[0],Q[1])>V-.05&&G.push(Q)}),G.length>5&&(Z=G)}let re=(G,ee,me)=>{let V=me==null?te:Math.max(.3,Se[me]);if(Z){if(Xi(Z,G,ee))return 1;let Y=qi(Z,G,ee)/V;return Y>=1?0:1-Y*Y}let Q=Math.min(1,(y?P(G,ee):qi(v,G,ee))/V);return 1-(1-Q)*(1-Q)},ne=(G,ee,me)=>{let V=G-M,Q=ee-S,Y=(V*T[0]+Q*T[1])/(O||1),xe=(-V*T[1]+Q*T[0])/(J||1);return n/2+(r+ie*Math.max(0,1-.5*Y*Y-.5*xe*xe))*re(G,ee,me)};if(y){let G=v.map((ee,me)=>ne(ee[0],ee[1],me)-n/2);for(let ee of _)ee.h>0&&ee.P.forEach((me,V)=>{if(G[V]<1e-4)return;let Q=e(me[0],me[1],ee.h+G[V]*ee.h/(n/2)),Y=(ee.base+V)*3;d[Y]=Q.x,d[Y+1]=Q.y,d[Y+2]=Q.z})}let ue=I,oe=v;Me=ne;let Ce=[];for(let G=0;G<a;G++)G&&v[G]===v[G-1]?Ce[Ce.length-1].push(G):Ce.push([G]);Ce.length>1&&v[a-1]===v[0]&&Ce[0].unshift(...Ce.pop());let U=[];for(let G=1;G<se;G++)U.push(1-Math.pow(G/se,1.6));K&&U.push(.1,.02);for(let G of U){let ee=v.map((Q,Y)=>[le[Y][0]+(Q[0]-le[Y][0])*G,le[Y][1]+(Q[1]-le[Y][1])*G]),me=ee.map((Q,Y)=>ne(Q[0],Q[1],Y));for(let Q=0;Q<(y?0:14);Q++)me=me.map((Y,xe)=>(me[(xe-1+a)%a]+2*Y+me[(xe+1)%a])/4);for(let Q of Ce)if(Q.length>1){let Y=0;for(let xe of Q)Y+=me[xe];Y/=Q.length;for(let xe of Q)me[xe]=Y}let V=d.length/3;ee.forEach((Q,Y)=>{let xe=e(Q[0],Q[1],me[Y]);d.push(xe.x,xe.y,xe.z),y?fe.push([V+Y,Q[0],Q[1],Y]):K&&G<=.1&&de.push([V+Y,Q[0],Q[1]])}),g(ue,V),ue=V,oe=ee}if(K)for(let G of z(oe)){let[ee,me,V]=C(oe,G);p.push(ue+ee,ue+me,ue+V)}else{let G=d.length/3,ee=e(F[0],F[1],ne(F[0],F[1]));d.push(ee.x,ee.y,ee.z),y&&fe.push([G,F[0],F[1],null]);for(let me=0;me<a;me++)p.push(ue+me,G,ue+(me+1)%a)}}else{let se=m(v,n/2);j.add(se),W=se+a;for(let te of q){let[ie,le,M]=C(v,te);p.push(se+ie,se+le,se+M)}}let he=new bt;he.setAttribute("position",new qe(d,3)),he.setIndex(p),he.computeVertexNormals();let Oe=v[0],Xe=e(Oe[0],Oe[1],1).sub(e(Oe[0],Oe[1],0));if(Re().fromBufferAttribute(he.attributes.normal,I).dot(Xe)<0){let se=he.index.array;for(let te=0;te<se.length;te+=3){let ie=se[te+1];se[te+1]=se[te+2],se[te+2]=ie}he.computeVertexNormals()}{let se=he.attributes.position,te=he.attributes.normal,ie=new Map;for(let le=0;le<se.count;le++){if(j.has(le-le%a)&&le<W)continue;let M=se.getX(le).toFixed(4)+","+se.getY(le).toFixed(4)+","+se.getZ(le).toFixed(4),S=ie.get(M);S||ie.set(M,S=[]),S.push(le)}for(let le of ie.values()){if(le.length<2)continue;let M=0,S=0,k=0;for(let E of le)M+=te.getX(E),S+=te.getY(E),k+=te.getZ(E);let H=Math.hypot(M,S,k)||1;for(let E of le)te.setXYZ(E,M/H,S/H,k/H)}}for(let[se,te,ie]of de){let le=e(te,ie,1).sub(e(te,ie,0)).normalize();he.attributes.normal.setXYZ(se,le.x,le.y,le.z)}for(let[se,te,ie,le]of fe){let S=Me(te,ie,le),k=(Me(te+.12,ie,le)-Me(te-.12,ie,le))/2,H=(Me(te,ie+.12,le)-Me(te,ie-.12,le))/2,E=e(te,ie,S),D=e(te+.12,ie,S+k).sub(E).cross(e(te,ie+.12,S+H).sub(E));D.dot(e(te,ie,S+1).sub(E))<0&&D.negate(),D.normalize(),he.attributes.normal.setXYZ(se,D.x,D.y,D.z)}return Yi(he)}function Sa(i,e={}){let t=i[0].pts.length,n=t+1,r=[],s=[],a=[],o=e.tile||256;for(let p of i)for(let f=0;f<=t;f++){let _=p.pts[f%t];r.push(_[0],p.y,_[1]),s.push(f/t,p.y/o)}for(let p=0;p<i.length-1;p++)for(let f=0;f<t;f++){let _=p*n+f,m=_+1,g=_+n,x=g+1;a.push(_,g,m,m,g,x)}let l=new bt;l.setAttribute("position",new qe(r,3)),l.setAttribute("uv",new qe(s,2)),l.setIndex(a),l.computeVertexNormals();let c=l.attributes.normal,h=0,u=e.cx||0,d=e.cz||0;for(let p=0;p<t;p+=7){let f=Math.floor(i.length/2)*n+p;h+=(r[f*3]-u)*c.getX(f)+(r[f*3+2]-d)*c.getZ(f)}if(h<0){let p=l.index.array;for(let f=0;f<p.length;f+=3){let _=p[f+1];p[f+1]=p[f+2],p[f+2]=_}l.computeVertexNormals()}for(let p=0;p<i.length;p++){let f=p*n,_=f+t,m=c.getX(f)+c.getX(_),g=c.getY(f)+c.getY(_),x=c.getZ(f)+c.getZ(_),v=Math.hypot(m,g,x)||1;c.setXYZ(f,m/v,g/v,x/v),c.setXYZ(_,m/v,g/v,x/v)}return l}function nc(i,e,t,n=[]){let r=_=>new Ae(_[0],_[1]),s=i.concat(...n),a=Un.triangulateShape(i.map(r),n.map(_=>_.map(r))),o=[],l=[],c=[];for(let _ of s)o.push(_[0],e,_[1]),l.push(0,t,0);let h=Re(s[a[0][0]][0],0,s[a[0][0]][1]),u=Re(s[a[0][1]][0],0,s[a[0][1]][1]),d=Re(s[a[0][2]][0],0,s[a[0][2]][1]),p=u.sub(h).cross(d.sub(h)).y*t<0;for(let[_,m,g]of a)p?c.push(_,g,m):c.push(_,m,g);let f=new bt;return f.setAttribute("position",new qe(o,3)),f.setAttribute("normal",new qe(l,3)),f.setIndex(c),Yi(f)}var qh=(i,e,t,n=40)=>{let r=[];for(let s=0;s<n;s++){let a=s/n*2*Math.PI;r.push([i+t*Math.cos(a),e+t*Math.sin(a)])}return r},xn=(i,e,t,n={})=>{let r=nn(i,Object.assign({segs:72,crease:40},n));return r.translate(e,0,t),r};function Tf(){let t=document.createElement("canvas");t.width=512,t.height=1024;let n=t.getContext("2d"),r=23,s=()=>(r=r*16807%2147483647)/2147483647;n.fillStyle="#a41a2e",n.fillRect(0,0,512,1024),n.filter="blur(28px)";for(let h=0;h<40;h++){let u=s()*512,d=s()*1024,p=60+s()*160,f=50+s()*150,_=s()<.5;n.fillStyle=_?"rgba(204,52,72,.2)":"rgba(112,10,28,.2)";for(let m of[-512,0,512])for(let g of[-1024,0,1024])n.fillRect(u+m-p/2,d+g-f/2,p,f)}let a=(h,u,d,p,f,_="66,3,13")=>{n.fillStyle=`rgba(${_},${f})`;let m=40,g=s()*6.3,x=.4+s()*1.5,v=1+Math.floor(s()*2),b=d-u>=512,I=[],R=[];for(let F=0;F<=m;F++){let z=F/m,C=u+(d-u)*z,q=h+x*Math.sin(g+z*(d-u)/512*6.283*v)+.5*Math.sin(g*3+z*(d-u)/512*6.283*5),$=p/2*(b?.72+.28*Math.sin(g*2+z*6.283):Math.pow(Math.sin(Math.PI*z),.6));I.push([C,q-$]),R.push([C,q+$])}for(let F of[-1024,0,1024])for(let z of[-512,0,512]){n.beginPath(),I.forEach((C,q)=>q?n.lineTo(C[0]+z,C[1]+F):n.moveTo(C[0]+z,C[1]+F));for(let C=m;C>=0;C--)n.lineTo(R[C][0]+z,R[C][1]+F);n.closePath(),n.fill()}},o=0,l=[];for(;o<1024;)l.push([o,s(),s(),s(),s()]),o+=13+s()*20;n.filter="blur(4px)";for(let[h,u,d,p]of l)if(u<.5){let f=d<.62,_=f?0:d*512;a(h+6,_,f?512:_+512*(.35+.5*p),12,.15,"40,2,8")}n.filter="blur(0.5px)";for(let[h,u,d,p,f]of l){let _=d<.62,m=_?0:d*512,g=_?512:m+512*(.35+.5*p),x=u<.5;a(h,m,g,x?3.4+f*2.4:1.9+f*1.5,x?.86:.62),x&&f<.3&&a(h+6+p*3,m+20,g-20,1.7,.55)}n.filter="blur(0.5px)";for(let h=0;h<30;h++){let u=s()*1024,d=s()*512;a(u,d,d+512*(.2+s()*.5),1.5,.42)}n.filter="none";let c=new ts(t);return c.wrapS=c.wrapT=xr,c.colorSpace=an,c.anisotropy=8,c}function Ef(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=91,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#7d4034",e.fillRect(0,0,256,256),e.filter="blur(1.2px)";for(let s=0;s<150;s++){let a=n()*256,o=.8+n()*n()*5,l=n()<.7;e.fillStyle=l?`rgba(48,20,14,${(.2+n()*.35).toFixed(2)})`:`rgba(176,104,82,${(.12+n()*.2).toFixed(2)})`;let c=n()*256,h=60+n()*240;e.fillRect(a,c,o,h),e.fillRect(a,c-256,o,h)}e.filter="none";let r=new ts(i);return r.wrapS=r.wrapT=xr,r.colorSpace=an,r.anisotropy=4,r}var $e=globalThis.BassoonShape,kt=$e.axes.long,en=$e.axes.wing,An=408,wi=836,oi=$e.wing.top,Ti=$e.joints.bell[0],Af=$e.longProfile.filter(i=>i[0]<1300).concat([[1321,49.5],[1328,50.3],[1332,52.4],[1334.6,55.4],[1336.5,58.4]]),Ra=i=>ai(Af,vt(i,An,1336.5))/2,Rf=62;function Yh(i,e,t,n,r){let s=e*Math.acos(vt((i-kt)/t,-1,1)),a=t+n-r,o=Math.acos(vt((t*t+a*a-n*n)/(2*t*a),-1,1)),l=s-e*o;return{x:kt+a*Math.cos(l),z:a*Math.sin(l),r:n}}var oc=(i,e)=>ai($e.seam[i],vt(e,An,wi)),Cf=[[408,23],[600,22.6],[628,21.8],[664,18.6],[690,17.4],[702,16.2],[730,14.8],[780,14.2],[836,14]],nu=i=>wt($e.ramps[1][0],$e.ramps[1][1],i)*(1-wt($e.ramps[0][0],$e.ramps[0][1],i));function Nr(i){if(i>wi)return[{x:en,z:0,r:($e.wing.ringTop[1]-$e.wing.ringTop[0])/2}];let e=ai(Cf,i),t=Ra(i),n=nu(i);return[{x:$e.wing.outer-e,z:0,r:e},Yh(oc("front",i),-1,t,3+1.6*n,1.2+.6*n),Yh(oc("back",i),1,t,3,1.2)]}function pn(i){let e=ai($e.bootProfile,vt(i,0,An)),t=.385*e,n=.335*e;return[{x:-e/2+t,z:0,r:t},{x:e/2-n,z:0,r:n}]}var Ur=(i,e)=>i==="boot"?pn(e):i==="wing"?Nr(vt(e,An,oi)):[{x:kt,z:0,r:Ra(e)}];function ln(i,e,t,n,r=0){let a=new Float32Array(360),o=new Float32Array(360),l=new Float32Array(360);for(let h=0;h<360;h++){let u=h/360*2*Math.PI;o[h]=Math.cos(u),l[h]=Math.sin(u);let d=-1e9;for(let p of i)d=Math.max(d,p.x*o[h]+p.z*l[h]+p.r+r);a[h]=d-t*o[h]-n*l[h]}let c=[];for(let h=0;h<e;h++){let u=h/e*2*Math.PI,d=Math.cos(u),p=Math.sin(u),f=1e9;for(let _=0;_<360;_++){let m=d*o[_]+p*l[_];m>.05&&(f=Math.min(f,a[_]/m))}c.push([t+d*f,n+p*f])}return c}var iu=62;function Zh(i,e,t,n,r=iu){let s=Math.sin(r*Ta),a=Math.cos(r*Ta),o=null,l=null,c=-1e9,h=-1e9;for(let f of i){let _=f.r+e,m=f.x*s+t*f.z*a+_,g=-f.x*s+t*f.z*a+_;m>c&&(c=m,o=[f.x+_*s,f.z+t*_*a]),g>h&&(h=g,l=[f.x-_*s,f.z+t*_*a])}let u=s/a;if(n>=o[0])return{z:o[1]-t*(n-o[0])*u,nx:s,nz:t*a};if(n<=l[0])return{z:l[1]-t*(l[0]-n)*u,nx:-s,nz:t*a};let d=-1e9,p=null;for(let f of i){let _=f.r+e,m=n-f.x;if(Math.abs(m)>_)continue;let g=Math.sqrt(_*_-m*m),x=t*f.z+g;x>d&&(d=x,p={z:f.z+t*g,nx:m/_,nz:t*g/_})}for(let f=0;f<i.length;f++)for(let _=f+1;_<i.length;_++){let m=i[f],g=i[_],x=g.x-m.x,v=g.z-m.z,b=Math.hypot(x,v);if(b<1e-6)continue;let I=(m.r-g.r)/b;if(Math.abs(I)>=1)continue;let R=Math.atan2(v,x),F=Math.acos(I);for(let z of[1,-1]){let C=R+z*F,q=Math.cos(C),$=Math.sin(C);if(t*$<=1e-4)continue;let j=m.x+(m.r+e)*q,W=m.z+(m.r+e)*$,K=g.x+(g.r+e)*q,de=g.z+(g.r+e)*$;if((n-j)*(n-K)>0)continue;let fe=Math.abs(K-j)<1e-9?0:(n-j)/(K-j),Me=W+(de-W)*fe;t*Me>d&&(d=t*Me,p={z:Me,nx:q,nz:$})}}return p||{z:0,nx:0,nz:t}}function Pf(i,e,t,n){let r=e.x-i.x,s=e.z-i.z,a=Math.hypot(r,s);if(a<Math.abs(i.r-e.r)+1e-6){let v=i.r>=e.r?i:e,b=Math.hypot(t-v.x,n-v.z)||1e-6;return{d:b-v.r,nx:(t-v.x)/b,nz:(n-v.z)/b}}let o=r/a,l=s/a,c=(t-i.x)*-l+(n-i.z)*o,h=(t-i.x)*o+(n-i.z)*l,u=c<0?-1:1,d=Math.abs(c),p=(i.r-e.r)/a,f=Math.sqrt(1-p*p),_=d*-p+h*f,m,g,x;if(_<0){let v=Math.hypot(d,h)||1e-6;m=v-i.r,g=d/v,x=h/v}else if(_>f*a){let v=Math.hypot(d,h-a)||1e-6;m=v-e.r,g=d/v,x=(h-a)/v}else m=d*f+h*p-i.r,g=f,x=p;return g*=u,{d:m,nx:g*-l+x*o,nz:g*o+x*l}}function Aa(i,e,t){if(i.length===1){let r=i[0],s=Math.hypot(e-r.x,t-r.z)||1e-6;return{d:s-r.r,nx:(e-r.x)/s,nz:(t-r.z)/s}}let n=null;for(let r=0;r<i.length;r++)for(let s=r+1;s<i.length;s++){let a=Pf(i[r],i[s],e,t);(!n||a.d<n.d)&&(n=a)}return n}function lc(i,e,t){let n=null,r=s=>{let a=Aa(Ur(s,e),i,t);(!n||a.d<n.d)&&(n=a)};return e<=An?r("boot"):(r("long"),e<=oi&&r("wing")),(e>1343||e<0)&&(n={d:Math.max(n.d,e>1343?e-1343:-e),nx:n.nx,nz:n.nz}),n}function Kh(i){let e=i.attributes.position,t=i.attributes.normal;if(!t)return i;let n=i.attributes.color,r=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){let a=lc(e.getX(s),e.getY(s),e.getZ(s)),o=a.d,l=1;if(o<11){let c=Math.max(0,-(t.getX(s)*a.nx+t.getZ(s)*a.nz)),h=1-wt(.3,5,o);l=Math.max(.1,1-.45*h*(.4+.6*c)-.22*c*(1-wt(5,11,o)))}n&&(l*=n.getX(s)),r[s*3]=r[s*3+1]=r[s*3+2]=l}return i.setAttribute("color",new Bt(r,3)),i}var ic={L_hiE:{rod:"fW1"},L_hiF:{rod:"fW1"},L_Eb:{rod:"fW1"},L3:{rod:"fW2"},LP_Eb:{rod:"fL1"},LP_Cs:{rod:"fL1"},R_CsTr:{rod:"fCs"},R2:{rod:"fA"},P_Bbv:{rod:"fA"},R_Bb:{rod:"fA"},R3:{rod:"fA"},RP_F:{rod:"f1"},RP_Ab:{rod:"f1"},RP_Fs:{rod:"f2"},LT_Bb:{axle:"bG1"},LT_B:{axle:"bG2"},LT_C:{axle:"bL6"},P_C:{axle:"bL6"},LT_D:{axle:"bL5"},P_D:{axle:"bL4"},P_Bb:{axle:"bBh"},"P_Bb~link":{rod:"bBf"},P_B:{rod:"bB"},P_Cs:{rod:"bCs"},LT_hiD:{axle:"bW1"},LT_hiC:{axle:"bW2"},LT_hiA:{axle:"bT1"},LT_Cs:{axle:"bW3"},LT_W:{rod:"bW"},RT_Bb:{rod:"bBb"},RT_Fs:{rod:"b10"},RT_E:{up:[36.8,312,352]},RT_Ab:{rod:"b19"},RT_AbBbTr:{rod:"b10"}},Lf={"back:LT_hiA":[["arm",[[38.3,623],[38,640],[37.6,662],[37.4,686]],3.2,2.6,{}]],"front:RP_F":[["arm",[[31.5,250],[27,244.5],[24,238],[23.7,230.5]],4,3.2,{}]],"front:RP_Ab":[["arm",[[31.8,229.5],[27.4,227],[23.7,225]],4,3.2,{}]]},Jh={LT_hiA:[[8.6,612.5],[19,612.5],[29,612],[35.4,613.4],[38,618],[38.3,624.6]],RT_Bb:[[-1.8,337],[-1.6,345],[1.6,350.6],[6,353.2],[12,353.8],[25,353.8],[33,353.4]],LT_D:[[-24.95,614.4],[-24.85,612],[-23.8,603.5],[-22.1,593],[-20.8,584],[-20.4,581]],LT_Bb:[[-4.3,628],[-4.4,633],[-4.5,640],[-5.2,644.5],[-7,647.6],[-9,649.8]],RT_Fs:[[21.5,309.2],[26,309.8],[31.5,311]],LP_Cs:[[-30,515.6],[-27.5,514.4],[-24.5,513.7],[-21.2,514.3],[-19.4,515.5]]},If=i=>{if(i.length!==23)return null;let e=i[0],t=[(i[11][0]+i[12][0])/2,(i[11][1]+i[12][1])/2],n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=[(t[0]-e[0])/n,(t[1]-e[1])/n];for(let c=1;c<=11;c++)if(Math.abs(Math.hypot(i[c][0]-e[0],i[c][1]-e[1])-Math.hypot(i[23-c][0]-e[0],i[23-c][1]-e[1]))>1e-6)return null;let s=0;for(let c of i)s=Math.max(s,Math.abs(-(c[0]-e[0])*r[1]+(c[1]-e[1])*r[0]));let a=Math.hypot(i[11][0]-i[12][0],i[11][1]-i[12][1])/2,o=Math.min(.9*s,.4*n),l=n-Math.max(1.2,1.1*a);return[0,.5,1].map(c=>[e[0]+r[0]*(o+(l-o)*c),e[1]+r[1]*(o+(l-o)*c)])},Df=new Set(["LP_Eb","LP_Cs","RP_F","RP_Fs","RP_Ab","RT_Ab"]),Uf={LT_C:["LT_B"],LT_D:["LT_C","LT_B"],"P_Bb~link":["LT_Bb"],"R_Bb~b":[]},Nf=4,rc={LT_B:8.2,LT_Bb:8.2,LT_C:4.6,LT_D:4.6,LT_hiD:4.2,LT_hiC:4.2,LT_hiA:4.2,LT_Cs:4.2,LT_W:4.2,RT_Bb:5,RT_E:5.8,RT_Fs:4.6,RT_Ab:4.4,RT_guard:4.4,bGuard:9.6,bStrip:3.2,bStrap:1.4,bFoot:2,bBoot:2.3,L_hiE:3.6,L_hiF:6.2,L_Eb:3.4,R_CsTr:3.8,R_Bb:3.4,R3:3.8,LP_Eb:4.2,LP_Cs:4.2,RP_F:5,RP_Fs:5,RP_Ab:5,fLev:2.6},$h={bFoot:5.2},Qh={RP_F:40,RP_Fs:40,RP_Ab:40,RT_Ab:45},sc={rods:new Set(["bL1","bWe","bV4","fWb","fPW","bPW"]),keys:new Set(["front:fEdge","front:fLock","front:P_Cs","front:P_B","front:P_W","back:P_W","back:RT_WLock","back:bWing"]),posts:[["back",-39.6,592.5],["back",-39.5,526.7],["back",-39.3,516.7],["back",47.4,567.5],["back",40,593],["back",40.6,448.5],["back",41.8,874],["back",42.6,851],["back",42.5,600.6],["front",46.6,887.5],["front",45,862.5],["front",45.6,846]]},Of={fWe:{z:2.5,H1:850},bWb:{z:0,H0:412},bFl:{H0:690,H1:836}},eu={P_Eb:"fL1",P_Cs:"bCs",P_B:"bB"};function Bf(){let i=new Hn;i.name="bassoon",i.rotation.y=Math.PI;let e=Tf(),t=Ef(),n={silver:new yi({color:15263455,metalness:1,roughness:.07,vertexColors:!0}),satin:new yi({color:15329508,metalness:1,roughness:.2}),wood:new yi({color:16777215,map:e,vertexColors:!0,metalness:0,roughness:.45,clearcoat:.6,clearcoatRoughness:.18,envMapIntensity:.9}),ring:new yi({color:15263455,metalness:1,roughness:.07}),bore:new Sr({color:16777215,vertexColors:!0,side:pa}),dark:new gn({color:328965,roughness:.95,metalness:0,envMapIntensity:.12,side:pa}),seat:new gn({color:4000277,roughness:.6,metalness:0,envMapIntensity:.8}),pad:new gn({color:13211998,roughness:.85,metalness:0,envMapIntensity:.8,vertexColors:!0}),cork:new gn({color:16242850,roughness:.9,metalness:0,envMapIntensity:1.5,vertexColors:!0}),cane:new gn({color:16777215,roughness:.62,metalness:0,envMapIntensity:1.5,vertexColors:!0}),thread:new gn({color:12593698,roughness:.85,metalness:0,envMapIntensity:1.2,vertexColors:!0}),cream:new yi({color:15722198,roughness:.38,metalness:0,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.9}),rose:new gn({color:16777215,map:t,roughness:.62,metalness:0,envMapIntensity:.75}),black:new gn({color:1775641,roughness:.3,metalness:0,envMapIntensity:1.1}),brass:new gn({color:14201434,roughness:.3,metalness:1,envMapIntensity:1})};n.silver.name="silver",n.ring.name="ring";let r=["boot","long","bell","wing","bocal","reed"],s={},a={};for(let y of r){s[y]=new Hn,s[y].name="joint:"+y,i.add(s[y]),a[y]={};for(let w of Object.keys(n))a[y][w]=[]}let o=(y,w,...P)=>{for(let Z of P)Yi(Z),w==="silver"&&!Z.userData.plain&&Kh(Z),(w==="cork"||w==="thread"||w==="cane")&&Gh(Z),a[y][w].push(Z)},l=y=>(y.userData.plain=!0,y),c=(y,w=0,P=0,Z=256)=>{let re=y.attributes.position,ne=y.attributes.uv;for(let ue=0;ue<re.count;ue++)ne.setXY(ue,ne.getX(ue)+w,re.getY(ue)/Z+P);return y},h=2.4,u=2.6,d=1.7,p=3.4;{let w=[];for(let ne=51;ne<=372.01;ne+=2)w.push({y:ne,pts:ln(pn(ne),144,0,0)});let P=c(Sa(w),.13,.31);P.userData.tube=!0,o("boot","wood",P);let Z=[{y:53.6,pts:ln(pn(53.6),144,0,0,.05)},{y:53.4,pts:ln(pn(53.4),144,0,0,.75)}];for(let ne=48;ne>6;ne-=6)Z.push({y:ne,pts:ln(pn(ne),144,0,0,.75)});for(let ne=0;ne<=8;ne++){let ue=ne/8*Math.PI/2;Z.push({y:6-6*Math.sin(ue),pts:ln(pn(0),144,0,0,.75-6*(1-Math.cos(ue)))})}o("boot","satin",l(Sa(Z)),l(nc(ln(pn(0),64,0,0,-5.25),0,-1)));let re=[{y:370,pts:ln(pn(370),144,0,0,.05)},{y:370.3,pts:ln(pn(370),144,0,0,.7)},{y:380,pts:ln(pn(380),144,0,0,.7)},{y:395,pts:ln(pn(395),144,0,0,.7)},{y:407.5,pts:ln(pn(408),144,0,0,.7)},{y:408.1,pts:ln(pn(408),144,0,0,.3)},{y:408.1,pts:ln(pn(408),144,0,0,-1.6)}];o("boot","satin",l(Sa(re))),o("boot","seat",nc(ln(pn(408),96,0,0,-1.6),408,1,[qh(kt,0,17.5,48),qh(en,0,11.7,40)])),o("boot","dark",xn([[408,17.5],[366,17.5],[366,0]],kt,0),xn([[408,11.7],[368,11.7],[368,0]],en,0))}let f=(y,w,P)=>{let Z=[],re=Math.ceil((w-y)/P);for(let ne=0;ne<=re;ne++){let ue=y+(w-y)*ne/re;Z.push([ue,Ra(ue)])}return Z};{let y=xn([[372,0],[372,16.4],[372.7,17.1],[407.95,17.1],...f(An,Ti,2),[Ti,17.6],[1013.3,17.6],[1014,16.9],[1014,0]],kt,0,{segs:112});y.userData.tube=!0,o("long","wood",c(y)),o("long","cork",xn([[376,17.1],[376,17.45],[404,17.45],[404,17.1]],kt,0,{segs:56}),xn([[983,17.6],[983,17.95],[1010,17.95],[1010,17.6]],kt,0,{segs:56})),o("long","dark",jn(11).translate(kt,371.95,0),jn(14).translate(kt,1014.05,0));let[w,P]=[$e.bands[2][0],$e.bands[2][1]],Z=($e.bands[2][3]-$e.bands[2][2])/2;o("long","satin",l(xn([[w,Z-.5],[w,Z],[w+.4,Z+.16],[P-.4,Z+.16],[P,Z],[P,Z-.5]],kt,0,{segs:96,crease:20})));let re=xn([[1016,17.95],[Ti+.5,17.95],[Ti+.1,18.4],...f(Ti+.1,1126,2),...f(1126,1320,4.5).slice(1),...f(1320,1336.5,1.1).slice(1),[1336.5,28.8]],kt,0,{segs:112});re.userData.tube=!0,o("bell","wood",c(re,.47,.63)),o("bell","dark",jn(17.95).translate(kt,1016,0));let ne=$e.bellRing.map(([ue,oe])=>[ue,oe/2]);o("bell","cream",xn([...ne,[1343,24.2],[1342.6,22.6],[1341.5,21.6],[1339.6,21.2],[1335.6,21.2]],kt,0,{segs:96,crease:50}));{let ue=xn(vf([[1335.7,21.1],[1322,20.9],[1300,20.6],[1250,20],[1180,19.2],[1016,17.9]],60),kt,0,{segs:72}),oe=ue.attributes.position,Ce=new Float32Array(oe.count*3);for(let U=0;U<oe.count;U++){let G=Math.pow(wt(1272,1338,oe.getY(U)),1.6);Ce[U*3]=.004+.1*G,Ce[U*3+1]=.002+.018*G,Ce[U*3+2]=.002+.025*G}ue.setAttribute("color",new Bt(Ce,3)),o("bell","bore",ue)}}{let w=[],P=en-3;for(let ne=An;ne<=wi+.3;ne+=2)w.push({y:ne,pts:ln(Nr(Math.min(ne,wi)),144,P,0)});let Z=c(Sa(w,{cx:P}),.29,.77);Z.userData.tube=!0,o("wing","wood",Z),o("wing","seat",nc(ln(Nr(An),96,P,0),An,-1)),o("wing","wood",xn([[373,0],[373,10.5],[373.7,11.2],[An+.5,11.2]],en,0,{segs:64})),o("wing","cork",xn([[377,11.2],[377,11.5],[404,11.5],[404,11.2]],en,0,{segs:48})),o("wing","dark",jn(7).translate(en,372.95,0));let re=($e.wing.ringTop[1]-$e.wing.ringTop[0])/2;o("wing","satin",l(xn([[wi,re-.6],[wi,re],[wi+.5,re+.16],[oi-1,re+.16],[oi,re-.6],[oi,5.7],[oi-.5,5.25],[866,5.25]],en,0,{segs:96,crease:30}))),o("wing","dark",jn(5.25).translate(en,866,0))}let _=Rf*Ta,m=Re(Math.cos(_),0,Math.sin(_)),g=cs($e.bocal.path.map(([y,w])=>Re(en,w,0).addScaledVector(m,y-en)),150),x=(y,w)=>$e.bocal.od[0]/2+($e.bocal.od[1]-$e.bocal.od[0])/2*(y/w),v,b;{let y=Dr(g,x,{segs:32,capB:!0,up:Ei});o("bocal","satin",l(y)),v=g[g.length-1].clone(),b=v.clone().sub(g[g.length-4]).normalize(),o("bocal","dark",Ft(jn(1.5),v.clone().addScaledVector(b,.05),b)),o("bocal","cork",xn([[$e.bocal.cork[0]-6,0],[$e.bocal.cork[0]-6,4.9],[$e.bocal.cork[1]-.5,4.9],[$e.bocal.cork[1],4.55]],en,0,{segs:40}));let w=$e.bocal.nub[1];o("bocal","ring",l(Ft(nn([[0,0],[0,2.2],[.5,2],[1.7,1.45],[2.05,1.2],[2.05,0]],{segs:20}),Re(en+4.15,w,0),Ei))),o("bocal","dark",Ft(jn(.5),Re(en+6.22,w,0),Ei))}{let y=$e.reed,w=Re(-Math.sin(_),0,Math.cos(_)),P=b.clone().cross(w).normalize(),Z=new rt().makeBasis(b,w,P);Z.setPosition(v);let re=y.tube.concat(y.blade.slice(1)),ne=[[-8,8.6],[0,8.2],[10,7.9],[19,9],[28,11.2],[38,13.4],[46,14.8],[48.5,15]],ue=[];for(let G=-8;G<=48.51;G+=.75){let ee=Math.min(G,48.5),me=1-.2*Math.pow(Math.max(0,1-(48.5-ee)/2.2),2);ue.push({x:ee,hw:ai(ne,ee)/2*me+(ee<20.6?.3:0),ht:Math.max(.3,ai(re,ee)/2)+(ee<20.6?.42:0)})}let oe=Wh(ue,48,1.3);{let G=oe.attributes.position,ee=new Float32Array(G.count*3),me=new tt(16509606),V=new tt(13211714),Q=new tt;for(let Y=0;Y<G.count;Y++){let xe=1-wt(20.2,21.6,G.getX(Y)),Te=wt(30,48.5,G.getX(Y));Q.copy(me).lerp(V,vt(.12+.88*xe-.1*Te,0,1)),ee[Y*3]=Q.r,ee[Y*3+1]=Q.g,ee[Y*3+2]=Q.b}oe.setAttribute("color",new Bt(ee,3))}oe.applyMatrix4(Z),oe.computeVertexNormals(),o("reed","cane",oe);for(let G of y.wires.slice(1)){let ee=ai(ne,G)/2+(G<20.6?.3:0),me=Math.max(.3,ai(re,G)/2)+(G<20.6?.42:0),V=Wh([{x:G-.8,hw:ee-.05,ht:me-.05},{x:G-.62,hw:ee+.36,ht:me+.36},{x:G-.3,hw:ee+.5,ht:me+.5},{x:G-.02,hw:ee+.36,ht:me+.36},{x:G+.02,hw:ee+.36,ht:me+.36},{x:G+.3,hw:ee+.5,ht:me+.5},{x:G+.62,hw:ee+.36,ht:me+.36},{x:G+.8,hw:ee-.05,ht:me-.05}],40,1.3);V.applyMatrix4(Z),V.computeVertexNormals(),o("reed","brass",V)}let Ce=[[y.wrap[0],4.3],[y.wrap[0]+1.6,5.2],[y.wrap[0]+4,5.7],[(y.wrap[0]+y.wrap[1])/2+1,5.75],[y.wrap[1]-2.6,5.3],[y.wrap[1],4.2]],U=[[y.wrap[0]-.2,0]];for(let G=y.wrap[0],ee=0;G<=y.wrap[1]+.01;G+=.35,ee++)U.push([G,ai(Ce,G)+(ee%2?.07:-.04)]);U.push([y.wrap[1]+.2,0]),o("reed","thread",Ft(nn(U,{segs:40,crease:75}),v,b))}let I=3;{let y=$e.handRest,w=[[67.4,299.2,1.3],[67.8,303,3.5],[68.7,312,5],[68.9,326,5.9],[69.2,339,7.2],[70.6,348.5,8.8],[74.4,356,9.7],[79.4,361.4,8],[83,363.9,5.9],[85.6,365.2,4.5],[87.4,365.9,3],[88.4,366.3,1.2]],P=new Hi(w.map(Y=>Re(Y[0],Y[1],Y[2])),!1,"centripetal").getPoints(64),Z=30,re=[],ne=[],ue=[];for(let Y=0;Y<P.length;Y++){let xe=P[Math.max(0,Y-1)],Te=P[Math.min(P.length-1,Y+1)],Ne=Te.x-xe.x,_e=Te.y-xe.y,ye=Math.hypot(Ne,_e)||1,B=-_e/ye,ze=Ne/ye,Ue=P[Y].z,Ie=vt(2.2+1.05*Ue,2.6,10.4);for(let Ge=0;Ge<=Z;Ge++){let We=Ge/Z*2*Math.PI,Qe=Math.cos(We),Ct=Math.sin(We),Mt=Math.sign(Qe)*Math.pow(Math.abs(Qe),.86),gt=Math.sign(Ct)*Math.pow(Math.abs(Ct),.86);re.push(P[Y].x+B*Ue*Mt,P[Y].y+ze*Ue*Mt,I+Ie*gt),ne.push(Ge/Z*1.6,Y/P.length*1.8)}}let oe=Z+1;for(let Y=0;Y<P.length-1;Y++)for(let xe=0;xe<Z;xe++){let Te=Y*oe+xe,Ne=Te+1,_e=Te+oe,ye=_e+1;ue.push(Te,_e,Ne,Ne,_e,ye)}let Ce=ue.length;for(let Y of[0,P.length-1]){let xe=re.length/3;re.push(P[Y].x,P[Y].y,I),ne.push(.5,Y?1.8:0);for(let Te=0;Te<Z;Te++)ue.push(xe,Y*oe+Te,Y*oe+Te+1)}let U=new bt;U.setAttribute("position",new qe(re,3)),U.setAttribute("uv",new qe(ne,2)),U.setIndex(ue),U.computeVertexNormals();{let Y=U.attributes.normal,xe=0;for(let _e=0;_e<Z;_e++){let ye=30*oe+_e;xe+=(re[ye*3]-P[30].x)*Y.getX(ye)+(re[ye*3+1]-P[30].y)*Y.getY(ye)+(re[ye*3+2]-I)*Y.getZ(ye)}let Te=U.index.array,Ne=_e=>Re(re[_e*3],re[_e*3+1],re[_e*3+2]);if(xe<0)for(let _e=0;_e<Ce;_e+=3){let ye=Te[_e+1];Te[_e+1]=Te[_e+2],Te[_e+2]=ye}for(let _e=Ce;_e<Te.length;_e+=3){let ye=_e<Ce+Z*3?0:P.length-1,B=P[ye].clone().sub(P[ye?ye-1:1]);if(B.z=0,ye||B.negate(),Ne(Te[_e+1]).sub(Ne(Te[_e])).cross(Ne(Te[_e+2]).sub(Ne(Te[_e]))).dot(ye?B:B.negate())<0){let Ue=Te[_e+1];Te[_e+1]=Te[_e+2],Te[_e+2]=Ue}}U.computeVertexNormals();for(let _e=0;_e<P.length;_e++){let ye=_e*oe,B=ye+Z,ze=Y.getX(ye)+Y.getX(B),Ue=Y.getY(ye)+Y.getY(B),Ie=Y.getZ(ye)+Y.getZ(B),Ge=Math.hypot(ze,Ue,Ie)||1;Y.setXYZ(ye,ze/Ge,Ue/Ge,Ie/Ge),Y.setXYZ(B,ze/Ge,Ue/Ge,Ie/Ge)}}o("boot","rose",U);let[G,ee,me,V]=y.stem,Q=y.screw;o("boot","silver",l(Ft(nn([[0,0],[0,V+.9],[1.4,V+.9],[1.8,V],[ee-G-8.5,V],[ee-G-8,V-1.9],[ee-G+3,V-1.9],[ee-G+3,0]],{segs:32,crease:35}),Re(G-1.5,me,I),Ei))),o("boot","silver",l(xn([[me+V-.4,0],[me+V-.4,1.4],[Q.disc[2],1.4],[Q.disc[2],4.2],[Q.disc[2]+.35,4.6],[Q.disc[3]-.35,4.6],[Q.disc[3],4.2],[Q.disc[3],0]],Q.X,I,{segs:36,crease:35})))}let R=y=>y==="front"?-1:1,F=(y,w,P)=>P<An?"boot":P<=oi+20&&w>(P<=wi?oc(y,P):9)?"wing":P>=Ti?"bell":"long",z=(y,w,P=iu)=>{let Z=R(y),re=w==="bell"?"long":w;return{sg:Z,face:y,joint:w,j:re,to3:(ne,ue,oe=0,Ce=oe)=>{let U=Zh(Ur(re,ue),Ce,Z,ne,P);return Re(ne+U.nx*(oe-Ce),ue,U.z+U.nz*(oe-Ce))},out:(ne,ue,oe=h)=>{let Ce=Zh(Ur(re,ue),oe,Z,ne,P);return Re(Ce.nx,0,Ce.nz)}}},C={};for(let[y,w,P,Z,re,ne]of $e.rods){if(sc.rods.has(y))continue;let ue=Of[y]||{},oe=ue.H0!=null?ue.H0:Z,Ce=ue.H1!=null?ue.H1:re,U=F(w,P,(oe+Ce)/2),G=z(w,U),ee=ue.z!=null?Re(P,oe,ue.z):G.to3(P,oe,p),me=ue.z!=null?Re(P,Ce,ue.z):G.to3(P,Ce,p);C[y]={id:y,face:w,joint:U,X:P,H0:oe,H1:Ce,r:ne,a:ee,b:me,edge:ue.z!=null,dir:me.clone().sub(ee).normalize(),at:V=>ee.clone().lerp(me,(V-oe)/(Ce-oe))},o(U,"silver",vn(ee,me,ne))}let q={};{let y=$e.axles.map(([w,P,Z,re,ne,ue])=>{let oe=F(P,(re+ne)/2,Z),Ce=z(P,oe),U=Ur(Ce.j,Z),G=p;for(let ee=0;ee<30;ee++){let me=Ce.to3(re,Z,G),V=Ce.to3(ne,Z,G),Q=!0;for(let Y=1;Y<8&&Q;Y++){let xe=me.clone().lerp(V,Y/8);Aa(U,xe.x,xe.z).d<ue+.7&&(Q=!1)}if(Q)break;G+=.4}return{id:w,face:P,joint:oe,F:Ce,H:Z,X0:re,X1:ne,r:ue,h:G}});for(let w of y)for(let P of y)w!==P&&w.face===P.face&&Math.abs(w.H-P.H)<.2&&Math.min(Math.abs(w.X0-P.X1),Math.abs(w.X1-P.X0))<3.5&&(w.h=P.h=Math.max(w.h,P.h),Math.abs(w.X0-P.X1)<3.5&&w.X0>P.X1&&(w.X0=P.X1=(w.X0+P.X1)/2));for(let w of y){let P=w.F.to3(w.X0,w.H,w.h),Z=w.F.to3(w.X1,w.H,w.h);q[w.id]={id:w.id,face:w.face,joint:w.joint,H:w.H,X0:w.X0,X1:w.X1,r:w.r,a:P,b:Z,dir:Z.clone().sub(P).normalize()},o(w.joint,"silver",vn(P,Z,w.r,14))}}let $=(y,w,P,Z)=>{let re=Aa(Ur(P==="bell"?"long":P,Z),y.x,y.z),ne=Re(re.nx,0,re.nz),ue=re.d+.5,oe=y.clone().addScaledVector(ne,-ue);ue>1&&o(P,"silver",Ft(nn([[0,0],[0,2.3],[.8,2.1],[1.5,1.45],[Math.max(1.6,ue-.4),1.45],[ue,0]],{segs:14}),oe,ne)),o(P,"silver",Ir(y,w*1.02,16))},j=$e.posts.filter((y,w)=>!$e.posts.some((P,Z)=>Z<w&&P[0]===y[0]&&Math.hypot(P[1]-y[1],P[2]-y[2])<2.2));for(let[y,w,P,Z]of j){if(sc.posts.some(oe=>oe[0]===y&&oe[1]===w&&oe[2]===P))continue;let re=null,ne=F(y,w,P),ue=2.7;for(let oe of Object.values(C)){let Ce=Math.abs(w-oe.X);(oe.face===y||oe.edge)&&Ce<ue&&P>oe.H0-7&&P<oe.H1+7&&(ue=Ce,re=oe.at(P),ne=oe.joint)}if(!re){for(let oe of Object.values(q))if(oe.face===y&&Math.abs(P-oe.H)<2.7&&w>Math.min(oe.X0,oe.X1)-3&&w<Math.max(oe.X0,oe.X1)+3){re=oe.a.clone().lerp(oe.b,vt((w-oe.X0)/(oe.X1-oe.X0),0,1)),ne=oe.joint;break}}re||(re=z(y,ne).to3(w,P,p)),$(re,Z,ne,P)}let W={},K=[],de=[],fe={},Me=(y,w)=>{let P=new Hn;P.name=y,P.position.copy(w.pivot);let Z=s[w.joint];Z.add(P);let re=n.silver.clone();re.name="key:"+y,re.clearcoat=.001,re.roughness=.07,re.color.set(15263455),re.vertexColors=!0;let ne={id:y,group:P,pivot:w.pivot.clone(),sign:1,angle:0,mat:re,meshes:[],x:0,v:0,to:0,paint:0,paintTo:0,colTo:new tt(15790321),out:w.out||wa.clone(),anchor:w.anchor||w.pivot.clone(),xMid:w.H||w.pivot.y,joint:Z,jointName:w.joint,axis:w.axis||Xn.clone(),rot:0,size:4,restUp:!1,turns:!!w.turns};return W[y]=ne,ne},he=(y,w,...P)=>{for(let Z of P){let re=Yi(Z);w==="key"&&Kh(re),w==="cork"&&Gh(re),re.translate(-y.pivot.x,-y.pivot.y,-y.pivot.z);let ne=new Gt(re,w==="key"?y.mat:n[w]);ne.name=y.id+":"+w,y.group.add(ne),y.meshes.push(ne)}},Oe=(y,w,P,Z,re=.3)=>{if(!y.turns)return;let ne=w.clone().sub(y.pivot),ue=ne.clone().applyAxisAngle(y.axis,.01).sub(ne);y.sign=ue.dot(P)>=0?1:-1;let oe=ne.addScaledVector(y.axis,-ne.dot(y.axis)).length();y.angle=Math.min(re,Z/Math.max(5,oe))},Xe=(y,w)=>{let P=ic[y];if(P&&P.rod&&C[P.rod]){let Z=C[P.rod];return{pivot:Z.a.clone(),axis:Z.dir.clone(),turns:!0,rod:Z}}if(P&&P.axle&&q[P.axle]){let Z=q[P.axle];return{pivot:Z.a.clone(),axis:Z.dir.clone(),turns:!0,axle:Z}}if(P&&P.up){let Z=z("back",w),re=Z.to3(P.up[0],P.up[1],p),ne=Z.to3(P.up[0],P.up[2],p);return{pivot:re,axis:ne.clone().sub(re).normalize(),turns:!0}}return null},Ee=(y,w)=>$e.restOpen[y]?w>=9?3.2:2.2:0,se=(y,w)=>{let P=y-.45,Z=Ea(y)+.25,re=Math.min(1,w/P);return Z+(Bn(y)-Z)*(1-Math.pow(re,1.5)*(1.5-.5*re))},te=(y,w,P,Z,re)=>{let ne=y.to3(w,P,0),ue=y.out(w,P,0),oe=0;for(let[ee,me]of[[.7*Z,0],[-.7*Z,0],[0,.7*Z],[0,-.7*Z]])oe=Math.max(oe,-y.to3(w+ee,P+me,0).sub(ne).dot(ue));let Ce=oe+1.6,U=Ee(re,Z),G=ne.clone().addScaledVector(ue,Ce+U);return{c0:ne,n:ue,sH:Ce,lift:U,seat:G,r:Z,top:G.clone().addScaledVector(ue,Bn(Z))}},ie=(y,w)=>{let P=w.sH-.95;o(y,"seat",Ft(nn([[-3,w.r*.78],[P-.25,w.r*.78],[P,w.r*.72],[P,w.r*.5]],{segs:40,crease:40}),w.c0.clone(),w.n)),o(y,"dark",Ft(jn(w.r*.5),w.c0.clone().addScaledVector(w.n,P-.3),w.n))},le=(y,w)=>y.id==="bStrip"?"LT_C":y.kind==="fixed"?null:y.id==="R_Bb"&&y.face==="back"?"R_Bb~b":y.id==="P_Bb"&&w===0?"P_Bb~link":y.id==="P_Eb"?"LP_Eb":y.id,M={"P_Bb~link":"long"},S=$e.keys.filter(y=>!sc.keys.has(y.face+":"+y.id)),k=y=>rc[y.id]!=null?rc[y.id]:Nf,H=y=>y[0]==="shape"?Xh(y[1],8):bf(y[1],y[2],y[3],y[4],36),E=new Map,D=[];for(let y of S){let w=z(y.face,y.joint,Qh[y.id]);y.pieces.forEach((P,Z)=>{if(P[0]!=="cup")return;let re=y.kind==="pad"?y.id:y.carries||y.id,ne=te(w,P[1],P[2],P[3],re);ne.id=re,ne.part=le(y,Z),E.set(P,ne),D.push({face:y.face,part:ne.part,X:P[1],H:P[2],r:P[3],hTop:ue=>ne.sH+ne.lift+se(P[3],ue)})})}function T(y,w,P,Z,re){let[,ne,ue,oe,Ce={}]=w,U=d,G=Ce.tip||"",ee=Ce.corner?ne.slice(1).map((_e,ye)=>[ne[ye],_e]):[ne.length>2?Mf(ne,8):ne],me=0;for(let _e of ee)for(let ye=1;ye<_e.length;ye++)me+=Math.hypot(_e[ye][0]-_e[ye-1][0],_e[ye][1]-_e[ye-1][1]);let V=_e=>{for(let ye of Z)if(Xi(ye.loop,_e[0],_e[1])||qi(ye.loop,_e[0],_e[1])<1.6)return ye;return null},Q=V(ne[0]),Y=V(ne[ne.length-1]),xe=(_e,ye,B)=>{let ze=re;if(Ce.over)for(let Ue of D){if(Ue.face!==y.face)continue;let Ie=Math.hypot(_e-Ue.X,ye-Ue.H);if(Ie>Ue.r+7)continue;let Ge=Ue.hTop(Math.min(Ie,Ue.r))+(Ue.part===P?.45:1)+U/2;ze=Math.max(ze,re+(Ge-re)*(1-wt(Ue.r-.5,Ue.r+7,Ie)))}return ze},Te=[],Ne=0;for(let _e of ee){let ye=[_e[0]],B=[Ne];for(let We=1;We<_e.length;We++){let Qe=Math.hypot(_e[We][0]-_e[We-1][0],_e[We][1]-_e[We-1][1]),Ct=Math.max(1,Math.ceil(Qe/.9));for(let Mt=1;Mt<=Ct;Mt++)ye.push([_e[We-1][0]+(_e[We][0]-_e[We-1][0])*Mt/Ct,_e[We-1][1]+(_e[We][1]-_e[We-1][1])*Mt/Ct]),B.push(Ne+Qe*Mt/Ct);Ne+=Qe}let ze=[],Ue=[],Ie=[],Ge=[];for(let We=0;We<ye.length;We++){let Qe=B[We],Ct=Qe/(me||1),Mt=ue+(oe-ue)*Ct,gt=1;if(G.includes("a")){let St=Math.min(1,Qe/(1.15*ue+.01));Mt*=Math.max(.1,St),gt=Math.min(gt,.45+.55*St)}if(G.includes("b")){let St=Math.min(1,(me-Qe)/(1.15*oe+.01));Mt*=Math.max(.1,St),gt=Math.min(gt,.45+.55*St)}let lt=xe(ye[We][0],ye[We][1],Qe),Vt=y.to3(ye[We][0],ye[We][1],lt),Dt=y.out(ye[We][0],ye[We][1],lt);for(let[St,Tt]of[[Q,Qe],[Y,me-Qe]])if(St){let Wt=1-wt(1.5,13,Tt);Wt>0&&(Vt.lerp(St.map(ye[We][0],ye[We][1],-(U/2+.75)),Wt),St.n&&Dt.lerp(St.n,Wt).normalize())}ze.push(Mt/2),Ue.push(U/2*gt),Ie.push(Vt),Ge.push(Dt)}Te.push(ji(Ie,ze,Ue,Ge))}if(Ce.corner)for(let _e=1;_e<ne.length-1;_e++){let ye=0;for(let Ie=1;Ie<=_e;Ie++)ye+=Math.hypot(ne[Ie][0]-ne[Ie-1][0],ne[Ie][1]-ne[Ie-1][1]);let B=ue+(oe-ue)*ye/(me||1),ze=y.to3(ne[_e][0],ne[_e][1],xe(ne[_e][0],ne[_e][1],ye)),Ue=y.out(ne[_e][0],ne[_e][1]);Te.push(Ft(nn([[-U/2,0],[-U/2,B/2-.2],[-U/2+.2,B/2],[U/2-.15,B/2],[U/2+.08,B/2-.3],[U/2+.14,0]],{segs:20,crease:40}),ze,Ue))}return Te}let O=(y,w,P,Z,re)=>{let ne=Yi(P);ne.translate(-y.pivot.x,-y.pivot.y,-y.pivot.z);let ue=new Gt(ne,new gn({color:16777215,roughness:.55,metalness:0,transparent:!0,opacity:0,depthWrite:!1}));ue.visible=!1,ue.name="finger:"+w,ue.renderOrder=1,y.group.add(ue),K.push({id:w,mesh:ue,mat:ue.material,s:Z,a:0,to:0,show:re})},J=(y,w,P,Z,re)=>{let ne=Re(-w.z,0,w.x).normalize(),ue=new rt().makeBasis(ne.multiplyScalar(P),w,Xn.clone().multiplyScalar(Z));return ue.setPosition(y),re.applyMatrix4(ue),re.computeVertexNormals(),re},Se={};for(let y of S){let w=z(y.face,y.joint,Qh[y.id]),P=k(y),Z=$h[y.id]!=null?$h[y.id]:u,re=y.pieces.filter(U=>U[0]==="shape"||U[0]==="disc").map(U=>{let G=(U[0]==="shape"?U[2]:U[5])||{},ee=H(U),me=G.under?u:P,V=(Ue,Ie,Ge)=>w.to3(Ue,Ie,me+Ge,me);if(G.flat||G.under||Df.has(y.id)||y.kind==="fixed")return{p:U,loop:ee,h:me,map:V,n:null};let Q=0,Y=0;for(let Ue of ee)Q+=Ue[0],Y+=Ue[1];Q/=ee.length,Y/=ee.length,y.at&&(Xi(ee,y.at[0],y.at[1])||qi(ee,y.at[0],y.at[1])<2)&&(Q=y.at[0],Y=y.at[1]);let xe=w.out(Q,Y,me),Te=Math.atan2(xe.x,w.sg*xe.z)*(y.face==="front"?1:.5),Ne=Re(Math.sin(Te),0,w.sg*Math.cos(Te)),_e=Re(Math.cos(Te),0,-w.sg*Math.sin(Te)),ye=w.to3(Q,Y,me,me),B=(Ue,Ie,Ge)=>ye.clone().addScaledVector(_e,(Ue-Q)/Math.cos(Te)).addScaledVector(Xn,Ie-Y).addScaledVector(Ne,Ge),ze=0;for(let Ue of ee){if(Math.hypot(Ue[0]-Q,Ue[1]-Y)>13)continue;let Ie=B(Ue[0],Ue[1],-.95),Ge=lc(Ie.x,Ie.y,Ie.z);ze=Math.max(ze,1.4-Ge.d)}return ze>0&&ye.addScaledVector(Ne,ze),{p:U,loop:ee,h:me,n:Ne,map:(Ue,Ie,Ge)=>{let We=wt(22,44,Math.hypot(Ue-Q,Ie-Y)),Qe=B(Ue,Ie,Ge);return We>0?Qe.lerp(V(Ue,Ie,Ge),We):Qe}}}),ne=y.pieces.concat(Lf[y.face+":"+y.id]||[]).map((U,G)=>({p:U,i:G})).filter(({p:U})=>!(U[0]==="dark"||U[0]==="under"||y.id==="bBoot"&&U[0]==="box"&&U[1]<-30||eu[y.id]&&U[0]!=="mush"||y.id==="WV4"&&U[0]!=="mush")),ue=(U,G)=>{let ee=le(y,U);if(!ee)return null;if(W[ee])return W[ee];let me=M[ee]||y.joint,V=Xe(ee,me);return Me(ee,V?{pivot:V.pivot,axis:V.axis,joint:me,turns:!0,H:G}:{pivot:w.to3(y.at?y.at[0]:0,G,0),joint:me,H:G})},oe=(U,G,ee,...me)=>{let V=ue(U,G);return V?he(V,ee,...me):o(y.joint,ee==="key"?"silver":ee,...me),V},Ce=U=>U[0]==="arm"||U[0]==="shape"?U[1].reduce((G,ee)=>G+ee[1],0)/U[1].length:U[0]==="roller"?(U[1][1]+U[2][1])/2:U[0]==="box"?(U[3]+U[4])/2:U[0]==="stub"?U[3]:U[2];if(ic[y.id]==="auto"&&!W[y.id]){let U=null;for(let{p:V}of ne)if(V[0]==="arm")for(let Q of[V[1][0],V[1][V[1].length-1]]){let Y=Math.hypot(Q[0]-y.at[0],Q[1]-y.at[1]);(!U||Y>U.d)&&(U={d:Y,e:Q})}let G=w.to3(U.e[0],U.e[1],u),ee=w.to3(y.at[0],y.at[1],u),me=ee.clone().sub(G).cross(w.out(U.e[0],U.e[1])).normalize();Me(y.id,{pivot:G,axis:me,joint:y.joint,turns:!0,H:y.at[1]})}for(let{p:U,i:G}of ne){let ee=U[0],me=Ce(U);if(ee==="arm"){if(y.id==="LT_D"){let Y=U[1],xe=Y.findIndex(Ue=>Ue[1]<508),Te=Y[xe-1],Ne=Y[xe],_e=(Te[1]-508)/(Te[1]-Ne[1]),ye=[Te[0]+(Ne[0]-Te[0])*_e,508],B=U[2]+(U[3]-U[2])*.62;oe(G,560,"key",...T(w,["arm",[...Y.slice(0,xe),ye],U[2],B,{}],"LT_D",re,Z));let ze=W.P_D||Me("P_D",Object.assign({joint:"long",H:470},Xe("P_D","long")));he(ze,"key",...T(w,["arm",[ye,...Y.slice(xe)],B,U[3],{}],"P_D",[],Z));continue}let V=ue(G,me);oe(G,me,"key",...T(w,U,V?V.id:null,re,Z))}else if(ee==="shape"||ee==="disc"){let V=(ee==="shape"?U[2]:U[5])||{},Q=V.under?u:P,Y=H(U),xe=V.flat?{thick:1.3,dome:.12,edge:.5,crown:0}:V.under?{thick:1.6,dome:.3,edge:.7,crown:.2}:{thick:1.9,dome:.5,edge:.85,crown:.5,spine:Jh[y.id]&&y.pieces.find(_e=>_e[0]==="shape")===U?Jh[y.id]:ee==="shape"?If(U[1]):null,round:!!V.corner,cut:ee==="shape"&&V.corner?U[1].map((_e,ye)=>[_e,U[1][(ye+1)%U[1].length]]).filter(([_e,ye])=>_e[2]&&ye[2]).map(([_e,ye])=>[_e[0],_e[1],ye[0],ye[1]]):null,NT:V.corner?Math.max(72,Math.min(132,Math.round(Y.length*1.4))):0,NR:V.corner?9:0},Te=re.find(_e=>_e.p===U),Ne=oe(G,me,"key",tc(Y,Te.map,xe));if(y.id==="RT_E"&&Ne){let ze=w.to3(14.5,331,0),Ue=w.out(14.5,331,0),Ie=Te.n||Ue;he(Ne,"pad",Ft(hs(12.5),Te.map(14.5,331,-1.4),Ie)),ie(y.joint,{c0:ze,n:Ue,sH:1.55,r:12.5}),de.push({p:Ne,c:{seat:Te.map(20,331,-.9),n:Ie,r:14}})}if(y.id==="bGuard"){for(let _e of y.pieces)if(_e[0]==="screw"){let ye=w.to3(_e[1],_e[2],Q-.6),B=w.out(_e[1],_e[2]),ze=w.to3(_e[1],_e[2],-.4);o(y.joint,"silver",vn(ze,ye,1.5,14))}}}else if(ee==="cup"){let V=E.get(U),Q=ue(G,me);he(Q,"key",Ft(Ma(V.r),V.seat.clone(),V.n)),he(Q,"pad",Ft(hs(V.r),V.seat.clone(),V.n)),ie(y.joint,V);let Y=null;for(let xe of y.pieces)if(xe[0]==="arm"&&!(xe[4]||{}).over)for(let Te of[xe[1][0],xe[1][xe[1].length-1]]){let Ne=Math.hypot(Te[0]-U[1],Te[1]-U[2]);Ne<V.r*1.9&&(!Y||Ne<Y.d)&&(Y={d:Ne,e:Te,w:Math.min(xe[2],xe[3])})}if(y.id==="P_D"&&(Y={d:4.5,e:[-15.6,459],w:3}),Y){let xe=w.to3(Y.e[0],Y.e[1],Z),Te=V.top.clone().sub(xe);Te.addScaledVector(V.n,-Te.dot(V.n)).normalize();let Ne=V.r-.45,_e=[V.top.clone().sub(xe).dot(Te)>V.r+.6?xe:V.seat.clone().addScaledVector(V.n,(Ea(V.r)+.25)*.55).addScaledVector(Te,-(V.r+.7))],ye=-(V.r-.1),B=.66*Ne;for(let Ie=0;Ie<=12;Ie++){let Ge=ye+(B-ye)*Ie/12;_e.push(V.seat.clone().addScaledVector(V.n,se(V.r,Math.abs(Ge))+.5).addScaledVector(Te,Ge))}let ze=cs(_e,34),Ue=Math.min(Y.w,V.r*.62)/2;he(Q,"key",ji(ze,ze.map((Ie,Ge)=>{let We=Ge/(ze.length-1);return Ue*(1-.5*We)*(We>.88?Math.sqrt(Math.max(.03,1-Math.pow((We-.88)/.12,2))):1)}),ze.map(()=>.5),ze.map(()=>V.n)))}y.kind==="pad"&&(Q.anchor=V.top.clone(),Q.out=V.n.clone(),Q.size=V.r,Se[Q.id]=$e.restOpen[V.id]?{probe:V.seat.clone(),want:V.n.clone().negate(),travel:V.lift}:{probe:V.seat.clone(),want:V.n.clone(),travel:V.r>6?2.6:1.9}),de.push({p:Q,c:{seat:V.seat.clone(),n:V.n,r:V.r}})}else if(ee==="mush"){let V=y.kind==="pad"?y.id:y.carries||y.id,Q=V==="P_Cs"?8:U[4],Y=Ur(w.j,U[2])[0],xe=Ee(V,Q),Te=Y.r+.6+xe+1.4,Ne=Math.acos(vt(Math.abs(U[1]-Y.x)/Te,0,1)),_e=Math.sign(U[1]-Y.x)||1,ye=Re(_e*Math.cos(Ne),0,w.sg*Math.sin(Ne)),B=Re(Y.x,U[2],Y.z).addScaledVector(ye,Y.r),ze=1.65,Ue=B.clone().addScaledVector(ye,ze+xe),Ie=Ue.clone().addScaledVector(ye,Bn(Q)),Ge=ue(G,U[2]);he(Ge,"key",Ft(Ma(Q),Ue.clone(),ye)),he(Ge,"pad",Ft(hs(Q),Ue.clone(),ye)),ie(y.joint,{c0:B,n:ye,sH:ze,r:Q}),de.push({p:Ge,c:{seat:Ue.clone(),n:ye,r:Q}});let We=C[eu[V]];if(We){let Qe=We.at(U[2]+(V==="P_B"?2.5:0)),Ct=Math.atan2(Qe.z-Y.z,Qe.x-Y.x),gt=Math.atan2(ye.z,ye.x)-Ct;for(;gt>Math.PI;)gt-=2*Math.PI;for(;gt<-Math.PI;)gt+=2*Math.PI;let lt=Math.hypot(Qe.x-Y.x,Qe.z-Y.z),Vt=Y.r+ze+xe+Bn(Q)+.55,Dt=[],St=[];for(let Tt=0;Tt<=26;Tt++){let Wt=Tt/26,_t=Ct+gt*Wt*1.12,jt=lt+(Vt-lt)*wt(0,.55,Wt);Dt.push(Re(Y.x+jt*Math.cos(_t),Qe.y+(U[2]-Qe.y)*wt(0,.6,Wt),Y.z+jt*Math.sin(_t))),St.push(Re(Math.cos(_t),0,Math.sin(_t)))}he(Ge,"key",ji(Dt,Dt.map((Tt,Wt)=>1.7-.5*Wt/26),Dt.map(()=>.75),St),vn(We.at(U[2]-3),We.at(U[2]+5),We.r+.6,18))}y.kind==="pad"&&V!=="P_Eb"&&(Ge.anchor=Ie.clone(),Ge.out=ye.clone(),Ge.size=Q,Se[Ge.id]=$e.restOpen[V]?{probe:Ue.clone(),want:ye.clone().negate(),travel:xe}:{probe:Ue.clone(),want:ye.clone(),travel:2.4})}else if(ee==="hole"){let[,V,Q,Y,xe,Te,Ne]=U,_e=w.to3(V,Q,0),ye=w.out(V,Q,0),B=(Te/Y+Ne/xe)/2,ze=Me(y.id,{pivot:_e.clone(),joint:y.joint,H:Q,anchor:_e.clone().addScaledVector(ye,1.6),out:ye.clone()});ze.size=Math.max(Y,xe),he(ze,"key",J(_e.clone(),ye,Y,xe,nn([[-.6,1.04],[.45,1.04],[.8,.96],[.9,.84],[.9,B+.06],[.6,B],[-1.6,B]],{segs:48,crease:40}))),o(y.joint,"dark",J(_e.clone().addScaledVector(ye,.22),ye,Y*(B+.03),xe*(B+.03),jn(1)));let Ue=()=>nn([[0,1],[.5,.97],[1,.62],[1.2,0]],{segs:36});O(ze,y.id,J(_e.clone().addScaledVector(ye,.9),ye,Y+1.5,xe+1.5,Ue()),Q,Ge=>Ge.has(y.id)&&!Ge.has(y.id+"h"));let Ie=[];for(let Ge=0;Ge<=20;Ge++){let We=Math.PI+Ge/20*Math.PI;Ie.push([V+(Y+1.5)*Math.cos(We),Q+(xe+1.5)*1.1*Math.sin(We)-.1*Ne])}O(ze,y.id+"h",tc(Ie,(Ge,We,Qe)=>w.to3(Ge,We,1.5+Qe,1.5),{thick:1.2,dome:.5,edge:.55}),Q,Ge=>Ge.has(y.id+"h"))}else if(ee==="ring"){let[,V,Q,Y,xe]=U,Te=w.to3(V,Q,0),Ne=w.out(V,Q,0),_e=1.2,ye=0;for(let Ue of[.6*Y,-.6*Y])ye=Math.max(ye,-w.to3(V+Ue,Q,0).sub(Te).dot(Ne));let B=Te.clone().addScaledVector(Ne,ye+.3+_e),ze=ue(G,Q);he(ze,"key",Ft(yf(Y,{ring:xe+1.5}),B.clone(),Ne)),o(y.joint,"silver",l(Ft(nn([[-.6,xe+1.25],[ye+1.3,xe+1.25],[ye+1.55,xe+1],[ye+1.55,xe+.2],[ye+1.2,xe],[-1.6,xe]],{segs:40,crease:40}),Te.clone(),Ne))),o(y.joint,"dark",Ft(jn(xe+.05),Te.clone().addScaledVector(Ne,ye+.25),Ne)),O(ze,y.id,Ft(nn([[0,Y-.9],[.5,Y-1.05],[.95,Y*.6],[1.1,0]],{segs:32}),B.clone().addScaledVector(Ne,1.5),Ne),Q,Ue=>Ue.has(y.id)),ze.anchor=B.clone().addScaledVector(Ne,2.2),ze.out=Ne.clone(),ze.size=Y,Se[ze.id]={probe:B.clone().addScaledVector(Ne,2),want:Ne.clone().negate(),travel:_e},de.push({p:ze,c:{seat:B.clone(),n:Ne,r:Y}})}else if(ee==="roller"){let V=Math.min(U[3]/2,3.2),Q=(U[1][0]+U[2][0])/2,Y=(U[1][1]+U[2][1])/2,xe=Math.max(.3,V-1.9),Te=null,Ne=6;for(let We of re){let Qe=qi(We.loop,Q,Y);Qe<Ne&&(Ne=Qe,Te=We)}let _e=(We,Qe)=>Te?Te.map(We[0],We[1],Qe):w.to3(We[0],We[1],Math.max(P,V+.9)+Qe),ye=Te&&Te.n?Te.n:w.out(Q,Y,P),B=_e(U[1],xe),ze=_e(U[2],xe),Ue=ze.clone().sub(B),Ie=Ue.length(),Ge=Ue.clone().multiplyScalar(1/Ie);if(oe(G,me,"black",Ft(nn([[0,0],[0,V-.5],[.5,V],[Ie-.5,V],[Ie,V-.5],[Ie,0]],{segs:28,crease:30}),B,Ue)),oe(G,me,"key",vn(B.clone().addScaledVector(Ge,-1.7),ze.clone().addScaledVector(Ge,1.7),.85,12)),Te){let We=U[2][0]-U[1][0],Qe=U[2][1]-U[1][1],Ct=Math.hypot(We,Qe)||1,Mt=Te.loop.reduce((lt,Vt)=>lt+Vt[0],0)/Te.loop.length,gt=Te.loop.reduce((lt,Vt)=>lt+Vt[1],0)/Te.loop.length;for(let[lt,Vt]of[[U[1],-1],[U[2],1]]){let Dt=[lt[0]+Vt*We/Ct*1.1,lt[1]+Vt*Qe/Ct*1.1],St=null,Tt=1e9;for(let xt of Te.loop){let Yt=Math.hypot(xt[0]-Dt[0],xt[1]-Dt[1]);Yt<Tt&&(Tt=Yt,St=xt)}let Wt=Math.hypot(Mt-St[0],gt-St[1])||1,_t=[St[0]+(Mt-St[0])/Wt*1.8,St[1]+(gt-St[1])/Wt*1.8],jt=[];for(let xt=0;xt<=6;xt++){let Yt=xt/6;jt.push(Te.map(_t[0]+(Dt[0]-_t[0])*Yt,_t[1]+(Dt[1]-_t[1])*Yt,xe*wt(.2,1,Yt)))}oe(G,me,"key",ji(jt,jt.map(()=>1.25),jt.map(()=>.8),jt.map(()=>ye)))}}}else if(ee==="ball")oe(G,me,"key",Ir(w.to3(U[1],U[2],p),U[3],22));else if(ee==="screw"){let V=w.out(U[1],U[2]),Q=re.find(xe=>Xi(xe.loop,U[1],U[2])),Y=jh(w.to3(U[1],U[2],Q?Q.h+.6:1.2),V,U[3]);oe(G,me,"key",Y.head),oe(G,me,"dark",Y.slot)}else if(ee==="stub"){let V=w.to3(U[1],U[3],p),Q=w.to3(U[2],U[3],p);oe(G,me,"key",vn(V,Q,U[4],16),Ir(Q,U[4]*.98,16))}else if(ee==="box"){let V=U[5]||{},Q=(U[1]+U[2])/2,Y=(U[3]+U[4])/2,xe=V.flat?rc[y.id]||2.4:3,Te=w.out(Q,Y),Ne=w.to3(Q,Y,xe),_e=U[4]-U[3],ye=Math.max(2,Math.ceil(_e/1.2)),B=[],ze=[],Ue=[],Ie=[];for(let Ge=0;Ge<=ye;Ge++){let We=Math.min(Ge,ye-Ge)/ye*_e;B.push(Ne.clone().addScaledVector(Xn,-_e/2+_e*Ge/ye)),ze.push(Math.abs(U[2]-U[1])/2*(We<.3?.9:1)),Ue.push(V.flat?.65:.9),Ie.push(Te)}oe(G,me,V.black?"black":"key",ji(B,ze,Ue,Ie))}}for(let{p:U,i:G}of ne){if(U[0]!=="arm")continue;let ee=le(y,G),me=ee&&W[ee],V=me&&ic[ee];if(!(!V||V==="auto")){if(V.rod&&C[V.rod]){let Q=C[V.rod];for(let Y of[U[1][0],U[1][U[1].length-1]])Math.abs(Y[0]-Q.X)<3.4&&Q.face===y.face&&he(me,"key",vn(Q.at(Y[1]-2.6),Q.at(Y[1]+2.6),Q.r+.6,18))}if(V.axle&&q[V.axle]){let Q=q[V.axle],Y=U[1];for(let xe=1;xe<Y.length;xe++){let Te=Y[xe-1],Ne=Y[xe];if((Te[1]-Q.H)*(Ne[1]-Q.H)>0||Te[1]===Ne[1])continue;let _e=Te[0]+(Ne[0]-Te[0])*(Q.H-Te[1])/(Ne[1]-Te[1]),ye=(_e-Q.X0)/(Q.X1-Q.X0);if(ye<-.05||ye>1.05)continue;let B=Q.a.clone().lerp(Q.b,ye),ze=Math.max(U[2],U[3])/2+.9;he(me,"key",vn(B.clone().addScaledVector(Q.dir,-ze),B.clone().addScaledVector(Q.dir,ze),Q.r+.65,18));break}}}}if(y.at&&y.kind==="touch"&&!y.part&&W[y.id]){let U=W[y.id],G=re.find(V=>Xi(V.loop,y.at[0],y.at[1]))||re[0],ee=G&&G.n?G.n.clone():w.out(y.at[0],y.at[1],P),me=G?G.map(y.at[0],y.at[1],2.2):w.to3(y.at[0],y.at[1],P+1.3);U.anchor=me,U.out=ee,U.size=4.5,U.xMid=y.at[1],Se[y.id]={probe:me,want:ee.clone().negate(),travel:y.id==="RT_E"?2.4:2,cap:.14}}}{let y=$e.bocal.nub[1],w=en+6.25,P=1.8,Z=4.8,re=Ei.clone(),ne=Re(w+.95+P,y,0),ue=44.4,oe=Re(ue,851,0),Ce=Me("P_W",{pivot:oe,axis:wa.clone(),joint:"wing",turns:!0,H:y,anchor:ne.clone().addScaledVector(re,Bn(Z)+.4),out:Re(.5,0,.87).normalize()});Ce.size=Z,he(Ce,"key",Ft(Ma(Z),ne.clone(),re),vn(Re(ue,851,0),Re(ue,892.5,0),2.4,20),Ir(Re(ue,892.5,0),2.4,18)),he(Ce,"pad",Ft(hs(Z),ne.clone(),re));let U=cs([Re(ue,890.4,0),Re(ue-4,889.6,0),Re(ne.x+Bn(Z)+.5,y+.4,0),Re(ne.x+Bn(Z)+.2,y-2.5,0)],20);he(Ce,"key",ji(U,U.map(()=>1.2),U.map(()=>.8),U.map(()=>wa))),Se.P_W={probe:ne.clone(),want:re.clone().negate(),travel:P},de.push({p:Ce,c:{seat:ne.clone(),n:re,r:Z}}),$(Re(ue,847.6,0),2.6,"wing",847.6);let G=C.fWe,ee=C.bWb;G&&ee&&(o("wing","silver",Dr(cs([G.at(850),Re(ue-.8,852,1.2),Re(ue,854,0)],12),1,{segs:12,capA:!0,capB:!0})),o("wing","silver",Dr(cs([Re(40.6,593,2.6),Re(44.4,585,1.4),Re(ee.X,571,0),Re(ee.X,566,0)],20),.8,{segs:12,capA:!0,capB:!0})),o("wing","black",vn(ee.at(551),ee.at(557),2.5,20)),o("wing","black",vn(Re(ee.X-1.4,409.5,0),Re(ee.X-1.4,412.5,0),2.9,22)),o("wing","silver",vn(ee.at(412),ee.at(426),2.5,20),Dr([Re(ee.X,422,0),Re(41,421.4,0),Re(37.2,421,0)],1.25,{segs:12,capA:!0,capB:!0})));for(let[xe,Te,Ne,_e]of[["L_hiF",661,687,32],["L_hiE",628.5,659,8],["L_Eb",606,632,8]]){let ye=C.fW1;if(!ye)continue;let B=Nr(Ne)[0],ze=6.3,Ue=-_e*Ta,Ie=Re(Math.cos(Ue),0,Math.sin(Ue)),Ge=Re(B.x,Ne,B.z).addScaledVector(Ie,B.r),We=1.65,Qe=Ge.clone().addScaledVector(Ie,We),Ct=W[xe]||Me(xe,{pivot:Qe.clone(),joint:"wing",H:Ne,anchor:Qe.clone().addScaledVector(Ie,Bn(ze)+.4),out:Ie.clone()});xe==="WV6"&&(Ct.size=ze),he(Ct,"key",Ft(Ma(ze),Qe.clone(),Ie)),he(Ct,"pad",Ft(hs(ze),Qe.clone(),Ie)),ie("wing",{c0:Ge,n:Ie,sH:We,r:ze}),de.push({p:Ct,c:{seat:Qe.clone(),n:Ie,r:ze}});let Mt=ye.at(Te),gt=Nr(Te)[0],lt=Math.atan2(Mt.z-gt.z,Mt.x-gt.x),Vt=Ue-lt;for(;Vt>Math.PI;)Vt-=2*Math.PI;for(;Vt<-Math.PI;)Vt+=2*Math.PI;let Dt=Math.hypot(Mt.x-gt.x,Mt.z-gt.z),St=B.r+We+Bn(ze)+.55,Tt=[],Wt=[],_t=30;for(let jt=0;jt<=_t;jt++){let xt=jt/_t,Yt=lt+Vt*xt*1.03,Ai=gt.x+(B.x-gt.x)*xt,A=Dt+(St-Dt)*wt(.4,1,xt);Tt.push(Re(Ai+A*Math.cos(Yt),Te+(Ne-Te)*(.45*xt+.55*wt(0,1,xt))*1.03,B.z+A*Math.sin(Yt))),Wt.push(Re(Math.cos(Yt),0,Math.sin(Yt)))}he(Ct,"key",ji(Tt,Tt.map((jt,xt)=>(2+.9*wt(.15,.85,xt/_t))*(xt>_t-5?Math.sqrt(Math.max(.08,1-Math.pow((xt-(_t-5))/5,2))):1)),Tt.map((jt,xt)=>.55+.2*(1-wt(0,.2,xt/_t))),Wt),vn(ye.at(Te-2.4),ye.at(Math.min(ye.H1,Te+2.4)),ye.r+.6,18))}let me=$e.key("bWing"),V=z("back","wing");for(let xe of me.pieces)if(xe[0]==="screw"){let Te=jh(V.to3(xe[1],xe[2],1.2),V.out(xe[1],xe[2]),xe[3]);o("wing","silver",Te.head),o("wing","dark",Te.slot)}else xe[0]==="arm"&&xe[1][0][1]===xe[1][1][1]&&xe[1][0][0]<30&&o("wing","silver",...T(V,xe,null,[],u));let Q=$e.key("RT_WLock"),Y=Q.pieces.find(xe=>xe[0]==="shape");o("boot","silver",tc(Xh(Y[1],8),(xe,Te,Ne)=>Re(xe,Te,2.2+Ne),{thick:1.5,dome:.15,edge:.5}));for(let xe of Q.pieces)xe[0]==="ball"&&o("boot","silver",Ir(Re(xe[1],xe[2],3.4),xe[3]*.8,16),Ir(Re(xe[1],xe[2],1),xe[3]*.8,16));o("boot","black",vn(Re(45.7,396,.8),Re(45.7,409,.8),2.9,22)),o("boot","silver",Dr([Re(36.2,386,4),Re(39.6,385,2.6)],1.6,{segs:12,capA:!0,capB:!0}))}for(let[y,w]of Object.entries(Se))W[y]&&Oe(W[y],w.probe,w.want,w.travel,w.cap);if(W.LT_C&&W.P_C&&(W.LT_C.angle=W.P_C.angle,W.LT_C.sign=W.P_C.sign),W["P_Bb~link"]){let y=W["P_Bb~link"],w=z("back","long"),P=w.to3(-13.3,995,u);Oe(y,P,w.out(-13.3,995),1.5)}for(let y of Object.values(W))y.turns||(y.angle=0);let X=(y,w,P,Z,re)=>{fe[y]={id:y,group:s[w],pivot:Re(0,0,0),anchor:P,out:Z,joint:s[w],axis:Xn.clone(),rot:0,size:re||10,round:!Z}};return X("@bell","bell",Re(kt,1215,0),null,27),X("@long","long",Re(kt,760,0),null,24),X("@wing","wing",Re(en,770,0),null,14),X("@boot","boot",Re(0,150,0),null,33),X("@bocal","bocal",g[62].clone(),null,4),X("@reed","reed",v.clone().addScaledVector(b,30),null,7),X("@rest","boot",Re(76,334,I),null,12),Ff({root:i,M:n,joints:s,statics:a,parts:W,fingers:K,reflCups:de,labels:fe,bocalPts:g,reedDir:b})}function Ff(i){let{root:e,M:t,joints:n,statics:r,parts:s,fingers:a,reflCups:o,labels:l}=i;{let _=performance.now(),m=3,g=-60,x=-48,v=54,b=32,I=452,R=new Int32Array(v*I*b).fill(-1),F=[],z=[],C=(j,W,K)=>{let de=Math.floor((j-g)/m),fe=Math.floor(W/m),Me=Math.floor((K-x)/m);return de<0||de>=v||fe<0||fe>=I||Me<0||Me>=b?-1:(fe*v+de)*b+Me},q=(j,W)=>{let K=j.attributes.position;for(let de=0;de<K.count;de++){let fe=K.getX(de)+W.x,Me=K.getY(de)+W.y,he=K.getZ(de)+W.z;if(Me<40||Me>1125)continue;let Oe=C(fe,Me,he);Oe<0||lc(fe,Me,he).d>7||(F.push(R[Oe]),R[Oe]=z.length/3,z.push(fe,Me,he))}},$=Re(0,0,0);for(let j of["boot","long","bell","wing"])for(let W of r[j].silver)W.userData.plain||q(W,$);for(let j of Object.values(s))for(let W of j.meshes)/:key$/.test(W.name)&&q(W.geometry,j.pivot);for(let j of["boot","long","bell","wing"])for(let W of r[j].wood){if(!W.userData.tube)continue;let K=W.attributes.position,de=new Float32Array(K.count*3).fill(1);for(let fe=0;fe<K.count;fe++){let Me=K.getX(fe),he=K.getY(fe),Oe=K.getZ(fe),Xe=Math.floor((Me-g)/m),Ee=Math.floor(he/m),se=Math.floor((Oe-x)/m),te=36,ie=1;if(Ee>=12&&Ee<=377)for(let M=-2;M<=2;M++){let S=Ee+M;if(!(S<0||S>=I))for(let k=-2;k<=2;k++){let H=Xe+k;if(!(H<0||H>=v))for(let E=-2;E<=2;E++){let D=se+E;if(!(D<0||D>=b))for(let T=R[(S*v+H)*b+D];T>=0;T=F[T]){let O=z[T*3]-Me,J=z[T*3+1]-he,Se=z[T*3+2]-Oe,X=O*O+J*J+Se*Se;X<te&&(te=X)}}}}if(te<36){let M=Math.sqrt(te);ie=1-.42*Math.pow(1-wt(.2,4.5,M),1.2)-.14*(1-wt(1,6,M))}if(he>An&&he<oi&&(j==="long"||j==="wing")){let M=j==="long"?Aa(Nr(he),Me,Oe).d:Math.hypot(Me-kt,Oe)-Ra(he);M<6.5&&(ie*=1-.74*Math.pow(1-wt(0,6.5,M),1.4))}let le=1;if(j==="wing"){let M=wt(-13,-20,Oe),S=(k,H)=>he>k&&he<H?Math.sin(Math.PI*(he-k)/(H-k)):0;le=1-.82*nu(he)*M,ie*=1-.3*Math.max(S($e.ramps[0][0]-4,$e.ramps[0][1]+6),S($e.ramps[1][0]-6,$e.ramps[1][1]+4))*M*(1-wt(8,24,Me)),ie*=1-.26*S(620,672)*wt(5,13,Oe)*(1-wt(6,17,Me))}de[fe*3]=de[fe*3+2]=ie,de[fe*3+1]=le}W.setAttribute("color",new Bt(de,3))}e.userData.aoMs=Math.round(performance.now()-_)}let c=[];for(let[_,m]of Object.entries(r))for(let[g,x]of Object.entries(m)){if(!x.length)continue;let v=new Gt(Vh(x),t[g]);v.name=_+":"+g,n[_].add(v),c.push(v)}for(let _ of Object.values(s)){let m=new Map;for(let x of _.meshes)m.has(x.material)||m.set(x.material,[]),m.get(x.material).push(x);let g=[];for(let[x,v]of m){let b=Vh(v.map(R=>R.geometry)),I=new Gt(b,x);I.name=v[0].name;for(let R of v)_.group.remove(R);_.group.add(I),g.push(I)}_.meshes=g,c.push(...g)}e.updateMatrixWorld(!0);let h=(_,m,g=0)=>Re(_,m,g).applyMatrix4(e.matrix),u=[{id:"long",a:h(kt,420),b:h(kt,1330),r:23.4},{id:"wing",a:h(en-1.5,420),b:h(en,870),r:14},{id:"wing2",a:h(15.2,420),b:h(16,640),r:21},{id:"boot",a:h(-8,8),b:h(-8,400),r:25},{id:"boot2",a:h(11,8),b:h(11,400),r:22}],d=(_,m,g,x,v)=>({obj:n[_],a:Re(m,g,0),u:Xn.clone(),r:v,L:x-g}),p=[d("boot",-7.6,0,408,25.6),d("boot",10.9,0,408,22.3),d("long",kt,408,Ti,23.7),d("bell",kt,Ti,1120,23.9),d("bell",kt,1120,1240,26.6),d("bell",kt,1240,1335,24.8),d("wing",15.4,408,640,21.9),d("wing",20.2,640,705,17.4),d("wing",en,705,oi,14.2)],f=p.length;for(let{p:_,c:m}of o)p.push({obj:_.group,a:m.seat.clone().sub(_.pivot),u:m.n,r:m.r,L:Bn(m.r)});return{root:e,M:t,parts:s,meshes:c,capsules:u,joints:n,jointOf:()=>"boot",refl:p,nBody:f,fingers:a,labels:l,reedDir:i.reedDir}}var kf=new Set(["L1","L2","L3","R1","R2","R3","LT_W"]),zf={L_hiE:"High E key",L_hiF:"High F key",L1:"1st hole",L_Eb:"E\u266D key",L2:"2nd hole",L3:"3rd finger ring",LP_Eb:"Low E\u266D key",LP_Cs:"Low C\u266F key",R_CsTr:"C\u266F trill key",R1:"1st hole",R2:"2nd finger ring",R_Bb:"B\u266D key",R3:"G key",RP_F:"Low F key",RP_Fs:"F\u266F key",RP_Ab:"A\u266D key",LT_Bb:"Low B\u266D key",LT_B:"Low B key",LT_C:"Low C key",LT_D:"Low D key",LT_hiD:"High D key",LT_hiC:"High C key",LT_hiA:"High A key",LT_Cs:"C\u266F key",LT_W:"Whisper key",RT_Bb:"B\u266D thumb key",RT_E:"Low E key",RT_Fs:"F\u266F thumb key",RT_Ab:"A\u266D thumb key",RT_AbBbTr:"A\u266D\u2013B\u266D trill"},Hf=$e.keys.filter(i=>i.at&&i.finger&&i.kind!=="fixed"&&!i.part),ru=Hf.map(i=>[i.id,i.finger,zf[i.id]||i.name,!kf.has(i.id)]).concat([["P_W","","Whisper pad"],["@bell","","Bell"],["@long","","Long joint"],["@wing","","Wing joint"],["@boot","","Boot"],["@bocal","","Bocal"],["@reed","","Reed"],["@rest","","Hand rest"]]),ac={P_Bb:"closed by the low B\u266D key, through the bridge","P_Bb~link":"the bridge: it carries the low B\u266D key up to the bell",P_B:"closed by the low B key",P_C:"closed by the low C key (and the low B key)",P_D:"closed by the low D key (and the low C and B keys)",P_Cs:"opened by the low C\u266F key",P_W:"closed by the whisper key, or by the low E key through the bridge",P_Bbv:"opened by either B\u266D key"},su=(()=>{let i={};for(let e of $e.keys)e.kind!=="fixed"&&(e.kind==="pad"?i[e.id]=[ac[e.id]?`${e.name} (${ac[e.id]})`:e.name,""]:(!i[e.id]||e.finger)&&(i[e.id]=[e.name,$e.fingerNames[e.finger]||""]));return i.WV6=["Vent pad on the wing\u2019s side",""],i.P_Bb=[`Low B\u266D pad (${ac.P_Bb})`,""],i["P_Bb~link"]=["Bell bridge (it carries the low B\u266D key up to the bell)",""],i["R_Bb~b"]=["B\u266D key: its lever, round the back",""],i})();function au(i,e,t,n){return i==="reed"?e==="cane"?"Reed: two blades of cane":e==="thread"?"Reed: its thread wrapping":"Reed: a brass wire":i==="bocal"?e==="cork"?"Bocal: its cork":"Bocal (the crook): the reed goes on its tip":e==="cream"?"Bell ring":e==="rose"?"Hand rest (the right hand leans on it)":e==="cork"?"Tenon cork":e==="ring"||e==="satin"?i==="boot"?n<60?"Boot cap (the tube turns round inside it)":"Boot ring":i==="wing"?"Ring round the bocal\u2019s socket":"Band":e==="wood"||e==="seat"||e==="bore"||e==="dark"?i==="bell"?"Bell":i==="long"?"Long joint":i==="wing"?"Wing joint":"Boot":i==="boot"&&t>40&&n>325&&n<352?"Hand rest: its stem and thumb-screw":"Rods, posts and levers"}var Vf=[],Gf=`.vc3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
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
`,Si={front:{az:0,el:4},left:{az:90,el:4},back:{az:180,el:4},right:{az:-90,el:4},keys:{az:0,el:4,x:[195,705],zoom:!0},thumbs:{az:180,el:4,x:[272,705],zoom:!0},lh:{az:14,el:5,x:[492,678],zoom:!0},rh:{az:-14,el:5,x:[212,378],zoom:!0},lt:{az:172,el:5,x:[560,684],zoom:!0},rt:{az:192,el:5,x:[284,370],zoom:!0},reed:{az:236,el:10,x:[796,962],zoom:!0},bell:{az:158,el:20,x:[1060,1350],zoom:!0}},Wf={VIEWS:Si,CHIP_LIST:ru,PICK_LIST:su,staticName:au,reach:[150,0],mix:[640,380],shadow:{half:150,cx:-24,cz:-70},label:"3D bassoon",apart:i=>({boot:{up:[0,0,0],out:[0,0,0]},long:{up:[0,62,0],out:[-24,0,0]},bell:{up:[0,150,0],out:[-24,0,0]},wing:{up:[0,62,0],out:[24,0,0]},bocal:{up:[0,132,0],out:[24,0,0]},reed:{up:[i.reedDir.x*40,132+i.reedDir.y*40,i.reedDir.z*40],out:[24,0,0]}})};function jf(i,e={}){let t=Object.assign({labels:"off",view:"front",shot:!1},e),n=Wf;if(!document.getElementById("vc3d-style")){let N=document.createElement("style");N.id="vc3d-style",N.textContent=Gf,document.head.appendChild(N)}i.classList.add("vc3d-root"),getComputedStyle(i).position==="static"&&(i.style.position="relative");let r=new ea({antialias:!0,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!!t.shot,powerPreference:"high-performance"});r.setClearColor(0,0),r.outputColorSpace=an,r.toneMapping=ff?gh:_h,r.toneMappingExposure=.9;let s=r.domElement;s.className="vc3d-canvas",s.setAttribute("aria-label",n.label+": drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back"),i.appendChild(s);let a=document.createElement("div");a.className="vc3d-over",i.appendChild(a);let o=document.createElementNS("http://www.w3.org/2000/svg","svg");a.appendChild(o);let l=new Er,c=new Tr(r),h=c.fromScene(_f(),.01,.1,200);l.environment=h.texture,c.dispose();let u=Bf();l.add(u.root);let d=Object.values(u.parts);for(let N of d)N.out=N.out.clone().applyQuaternion(u.root.quaternion);let p=Object.assign({},u.parts,u.labels),f=[u.M.silver,u.M.satin,u.M.ring,u.M.wood,...d.map(N=>N.mat)],_=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;`,m=it.envmap_physical_pars_fragment||"",g=m.includes(_),x="plain",v=u.refl.length,b={fsA:{value:u.refl.map(()=>new It)},fsB:{value:u.refl.map(()=>new It)}},I=Re(),R=Re();function F(){let N=te.matrixWorldInverse;u.refl.forEach((ve,De)=>{I.copy(ve.a).applyMatrix4(ve.obj.matrixWorld).applyMatrix4(N),R.copy(ve.u).transformDirection(ve.obj.matrixWorld).transformDirection(N),b.fsA.value[De].set(I.x,I.y,I.z,ve.r),b.fsB.value[De].set(R.x,R.y,R.z,ve.L)})}let z=N=>{N.fragmentShader=N.fragmentShader.replace("#include <color_fragment>",`#if defined( USE_COLOR )
	diffuseColor.rgb = mix( vec3( 0.34, 0.013, 0.028 ), diffuseColor.rgb, vColor.g ) * vColor.r;
#endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
	{ float fsD = max( dot( normal, normalize( vec3( - 0.3, 0.1, 0.95 ) ) ), 0.0 ); diffuseColor.rgb = diffuseColor.rgb * ( 0.60 + 0.58 * pow( fsD, 1.5 ) ) + ( vec3( 0.04, 0.02, 0.024 ) * pow( fsD, 5.0 ) + vec3( 0.14, 0.09, 0.095 ) * pow( fsD, 26.0 ) ) * vColor.r; }`)};function C(N){if(N=g&&(N==="high"||N==="low")?N:"plain",N!==x){x=N;for(let ve of f){delete ve.defines.FS_TRACE,delete ve.defines.FS_N,delete ve.defines.FS_NB;let De=ve===u.M.wood;De?ve.defines.FS_WOOD=1:ve.defines.FS_METAL=1;let ae=/^key:/.test(ve.name),He=ve===u.M.ring;ae&&(ve.defines.FS_KEYS=1),He?ve.defines.FS_TUBE=1:De||(ve.defines.FS_BASS=1),N==="plain"?(ve.onBeforeCompile=De?z:()=>{},ve.customProgramCacheKey=()=>"vbn-plain"+(De?"-w":"")):(N==="high"&&!He&&(ve.defines.FS_TRACE=1,ve.defines.FS_N=v,ve.defines.FS_NB=u.nBody),ve.customProgramCacheKey=()=>"vbn-"+N+(ae?"-k":"")+(De?"-w":"")+(He?"-t":""),ve.onBeforeCompile=ge=>{Object.assign(ge.uniforms,b),De&&z(ge),ge.fragmentShader=ge.fragmentShader.replace("#include <envmap_physical_pars_fragment>",tu+gf+`
#if defined( FS_WOOD ) && defined( USE_COLOR )
#define FS_OCC ( vColor.r * vColor.r )
#else
#define FS_OCC 1.0
#endif
`+m.replace(_,`vec3 fsV = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz );
			#ifdef FS_TRACE
			return fsRadiance( - vViewPosition + normal * 0.05, fsV, roughness ) * envMapIntensity * FS_OCC;
			#else
			#ifdef FS_WOOD
			return fsStudio( fsV, roughness ) * fsWood( fsV, roughness ) * envMapIntensity * FS_OCC;
			#else
			return fsStudio( fsV, roughness ) * envMapIntensity;
			#endif
			#endif`))}),ve.needsUpdate=!0}}}let q=!1;r.debug.onShaderError=(N,ve,De,ae)=>{q||(q=!0,console.warn("Virtual Bassoon: the studio shader did not compile here; using plain reflections. "+(N.getProgramInfoLog(ve)||"")+" "+(N.getShaderInfoLog(ae)||"").slice(0,600)))},C(t.reflections==="plain"?"plain":t.reflections==="low"?"low":"high");let $=[],j=new mn;u.root.updateMatrixWorld(!0);for(let N of u.meshes){let ve=N.parent;for(;ve&&!/^joint:/.test(ve.name);)ve=ve.parent;let De=N.geometry.attributes.position,ae=Math.max(1,Math.floor(De.count/1500));for(let ge=0;ge<De.count;ge+=ae){let Be=Re().fromBufferAttribute(De,ge).applyMatrix4(N.matrixWorld);Be.j=ve,Be.s=Be.y,$.push(Be),j.expandByPoint(Be)}N.geometry.computeBoundingBox();let He=N.geometry.boundingBox;for(let ge of[He.min.x,He.max.x])for(let Be of[He.min.y,He.max.y])for(let Fe of[He.min.z,He.max.z]){let Ve=Re(ge,Be,Fe).applyMatrix4(N.matrixWorld);Ve.j=ve,Ve.s=Ve.y,$.push(Ve)}}let W=j.getCenter(Re()),K=n.apart(u),de={},fe={},Me={};for(let[N,ve]of Object.entries(K))de[N]=Re(...ve.up),fe[N]=Re(...ve.out),Me[N]=de[N].clone().add(fe[N]).applyQuaternion(u.root.quaternion);let he=0,Oe=0,Xe=N=>{let ve=u.joints[u.jointOf(N.x)];return ve.updateMatrix(),N.applyMatrix4(ve.matrix).applyMatrix4(u.root.matrix)};j.max.y+=n.reach[0],j.min.y-=n.reach[1];let Ee=-2.5,se=(()=>{let De=n.shadow.half,ae=n.shadow.half,He=n.shadow.cx,ge=n.shadow.cz,Be=new Tn(256,256,{depthBuffer:!1}),Fe=new Tn(256,256,{depthBuffer:!1}),Ve=new es(-De,De,ae,-ae,1,1200);Ve.position.set(He,Ee+900,ge),Ve.up.set(0,0,-1),Ve.lookAt(He,0,ge);let at=new dn({uniforms:{y0:{value:Ee}},depthTest:!1,depthWrite:!1,blending:ph,blendEquation:fh,blendSrc:fa,blendDst:fa,vertexShader:"varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 150.0, h); gl_FragColor = vec4(k, k, k, 1.0); }"}),Pe=new Gt(new xi(2,2),new dn({uniforms:{tex:{value:null},dir:{value:new Ae}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D tex; uniform vec2 dir;
        void main(){ float s = 0.0, w = 0.0; for (int i = -8; i <= 8; i++){ float f = float(i); float g = exp(-f*f/18.0); s += texture2D(tex, u + dir * f).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.0); }`})),Je=new Er;Je.add(Pe);let Lt=new zi,ct=new Gt(new xi(De*2,ae*2),new dn({uniforms:{tex:{value:Be.texture},k:{value:.3}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.1, u) * smoothstep(0.0, 0.1, 1.0 - u); gl_FragColor = vec4(0.05, 0.05, 0.06, a * k * e.x * e.y); }"}));return ct.rotation.x=-Math.PI/2,ct.position.set(He,Ee,ge),ct.renderOrder=-1,ct.name="shadow",l.add(ct),{plane:ct,bake:()=>{let Pt=r.toneMapping;r.toneMapping=mh,ct.visible=!1,l.overrideMaterial=at,r.setRenderTarget(Be),r.setClearColor(0,1),r.clear(),r.render(l,Ve),l.overrideMaterial=null,ct.visible=!0;let zt=Pe.material.uniforms;for(let pt of[4,2,1])zt.tex.value=Be.texture,zt.dir.value.set(pt/256,0),r.setRenderTarget(Fe),r.render(Je,Lt),zt.tex.value=Fe.texture,zt.dir.value.set(0,pt/256),r.setRenderTarget(Be),r.render(Je,Lt);r.setRenderTarget(null),r.setClearColor(0,0),r.toneMapping=Pt},dispose(){Be.dispose(),Fe.dispose(),at.dispose(),Pe.geometry.dispose(),Pe.material.dispose(),ct.geometry.dispose(),ct.material.dispose()}}})();se.bake();let te=new un(20,2,20,4e4),ie=new ba(te,s);ie.enableDamping=!0,ie.dampingFactor=.09,ie.minPolarAngle=.03,ie.maxPolarAngle=Math.PI-.03,ie.zoomSpeed=.9,ie.screenSpacePanning=!0,ie.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},ie.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},ie.target.copy(W),ie.zoomToCursor=!0;let le=2,M=2,S=1,k=!1,H=0,E=null,D="off",T=!1,O=0,J=0,Se=0,X=[],y=()=>t.insets||{l:10,r:10,t:26,b:66},w=Re(),P=Re(),Z=Re(),re=Re();function ne(N,ve,De){let ae=N*Math.PI/180,He=ve*Math.PI/180;Z.set(-Math.sin(ae)*Math.cos(He),-Math.sin(He),-Math.cos(ae)*Math.cos(He)),w.crossVectors(Z,Xn).normalize(),P.crossVectors(w,Z).normalize();let ge=y(),Be=Math.max(40,le-ge.l-ge.r),Fe=Math.max(40,M-ge.t-ge.b),Ve=Math.tan(te.fov*Math.PI/360)*(Fe/M),at=Math.tan(te.fov*Math.PI/360)*(Be/M),Pe=(De?$.filter(yt=>yt.s>=De[0]&&yt.s<=De[1]):$).map(yt=>{let Pt=yt.clone();return Pt.addScaledVector(Me[yt.j.name.slice(6)],Oe),Pt}),Je=new mn;for(let yt of Pe)Je.expandByPoint(yt);let Lt=Je.getCenter(Re()),ct=1e3;for(let yt=0;yt<6;yt++){let Pt=0,zt=1/0,pt=-1/0,Fn=1/0,Or=-1/0;for(let Ca of Pe){re.subVectors(Ca,Lt);let Pa=re.dot(w),La=re.dot(P),Ia=re.dot(Z);Pt=Math.max(Pt,Math.abs(Pa)/at-Ia,Math.abs(La)/Ve-Ia);let us=1/(ct+Ia);zt=Math.min(zt,Pa*us),pt=Math.max(pt,Pa*us),Fn=Math.min(Fn,La*us),Or=Math.max(Or,La*us)}Lt.addScaledVector(w,(zt+pt)/2*ct).addScaledVector(P,(Fn+Or)/2*ct),ct=Pt}return{dist:ct*1.04,target:Lt}}function ue(){let N=y();te.setViewOffset(le,M,-(N.l-N.r)/2,-(N.t-N.b)/2,le,M)}let oe={az:0,el:0,dist:1e3,target:W.clone()};function Ce(){let N=oe.az*Math.PI/180,ve=oe.el*Math.PI/180;te.position.set(oe.target.x+oe.dist*Math.sin(N)*Math.cos(ve),oe.target.y+oe.dist*Math.sin(ve),oe.target.z+oe.dist*Math.cos(N)*Math.cos(ve)),ie.target.copy(oe.target),te.lookAt(oe.target)}function U(){let N=te.position.clone().sub(ie.target);oe.dist=N.length(),oe.el=Math.asin(vt(N.y/oe.dist,-1,1))*180/Math.PI,oe.az=Math.atan2(N.x,N.z)*180/Math.PI,oe.target.copy(ie.target)}let G=null,ee=new mn;function me(){return ee.copy(j),ee.max.y+=n.reach[0]*he,ee.min.y-=n.reach[1]*he,ee}let V=0,Q=0;function Y(){E=null;for(let N of X)try{N()}catch(ve){console.error(ve)}}function xe(){ie.enableDamping=!1,ie.update(),ie.enableDamping=!0}function Te(N,ve,De,ae,He=650){xe(),U();let ge=(N-oe.az+540)%360-180;if(!He){oe.az=N,oe.el=ve,oe.dist=De,oe.target.copy(ae),Ce(),ie.update(),G=null,we();return}G={t0:performance.now(),ms:He,az0:oe.az,daz:ge,el0:oe.el,el1:ve,d0:oe.dist,d1:De,tg0:oe.target.clone(),tg1:ae.clone()},we()}function Ne(){let N=ne(Si.front.az,Si.front.el);ie.minDistance=N.dist*.06,ie.maxDistance=N.dist*2.2}let _e=new tt(15263455),ye=(N,ve)=>{N.rot=ve,N.axis?N.group.quaternion.setFromAxisAngle(N.axis,ve):N.group.rotation.x=ve},B=0;function ze(N){let ve=Math.min(.05,B?(N-B)/1e3:.016);B=N;let De=!1;for(let ae of d){if(Math.abs(ae.to-ae.x)>1e-4||Math.abs(ae.v)>.001){let Ve=ve;for(;Ve>0;){let at=Math.min(Ve,.004);ae.v+=(3364*(ae.to-ae.x)-2*.78*58*ae.v)*at,ae.x+=ae.v*at,Ve-=at}Math.abs(ae.to-ae.x)<5e-4&&Math.abs(ae.v)<.02&&(ae.x=ae.to,ae.v=0),ye(ae,ae.sign*ae.angle*vt(ae.x,-.06,1.06)),De=!0}Math.abs(ae.paintTo-ae.paint)>.001&&(ae.paint+=(ae.paintTo-ae.paint)*Math.min(1,ve*20),Math.abs(ae.paintTo-ae.paint)<.004&&(ae.paint=ae.paintTo),De=!0);let He=ae.paint,ge=ae.mat;ge.color.copy(_e).lerp(ae.colTo,He),ge.metalness=1-.62*He,ge.roughness=.07+.2*He,ge.clearcoat=Math.max(.001,He),ge.clearcoatRoughness=.06,ge.emissive.copy(ae.colTo).multiplyScalar(.3*He),ae===ft&&ge.emissive.addScalar(.1)}for(let ae of u.fingers)Math.abs(ae.to-ae.a)>.001&&(ae.a+=(ae.to-ae.a)*Math.min(1,ve*18),Math.abs(ae.to-ae.a)<.01&&(ae.a=ae.to),De=!0),ae.mat.opacity=.93*ae.a,ae.mesh.visible=ae.a>.01;if(he!==Oe){let ae=Oe-he,He=ve*2.2;he=Math.abs(ae)<=He?Oe:he+Math.sign(ae)*He;let ge=wt(0,.7,he),Be=wt(.42,1,he);for(let[Fe,Ve]of Object.entries(u.joints))Ve.position.copy(de[Fe]).multiplyScalar(ge).addScaledVector(fe[Fe],Be),Ve.updateMatrix();he===Oe&&se.bake(),De=!0}if(G){let ae=vt((N-G.t0)/G.ms,0,1),He=ae<.5?4*ae*ae*ae:1-Math.pow(-2*ae+2,3)/2;oe.az=G.az0+G.daz*He,oe.el=G.el0+(G.el1-G.el0)*He,oe.dist=G.d0+(G.d1-G.d0)*He,oe.target.lerpVectors(G.tg0,G.tg1,He),Ce(),ae>=1&&(G=null,xe(),Ce()),De=!0}return De}for(let N of d)N.to=N.x=N.restUp?1:0,ye(N,N.sign*N.angle*N.x);let Ue=[],Ie=[];function Ge(){for(let N of Ue)N.el.remove(),N.line.remove(),N.dot.remove();Ue.length=0;for(let N of Ie)N.el.remove();Ie.length=0}let We=ru,Qe=new Set,Ct=su,Mt=new ua,gt=new Ae,lt=null;function Vt(N,ve){let De=s.getBoundingClientRect();if(!De.width)return;gt.set((N-De.left)/De.width*2-1,-(ve-De.top)/De.height*2+1),Mt.setFromCamera(gt,te);let ae=Mt.intersectObjects(u.meshes,!1)[0];if(lt&&(lt.el.remove(),lt=null),!ae){we();return}let[He,ge]=ae.object.name.split(":"),Be;if(Ct[He]){let[Pe,Je]=Ct[He];Be=Je?`${Pe} \xB7 ${Je}`:Pe}else{let Pe=u.root.worldToLocal(ae.point.clone());Be=au(He,ge,Pe.x,Pe.y,Pe.z)}let Fe=document.createElement("div");Fe.className="vc3d-chip on vc3d-pick",Fe.textContent=Be,a.appendChild(Fe);let Ve=ae.point.clone(),at=ae.object.parent;for(;at&&!/^joint:/.test(at.name);)at=at.parent;at&&(at.updateMatrixWorld(),at.worldToLocal(Ve)),lt={el:Fe,local:Ve,joint:at,until:performance.now()+2600,w:Fe.offsetWidth,h:Fe.offsetHeight},we()}function Dt(N){if(!lt)return!1;if(N>lt.until)return lt.el.remove(),lt=null,!1;let ve=xt(lt.joint?_t.copy(lt.local).applyMatrix4(lt.joint.matrixWorld):_t.copy(lt.local));return lt.el.style.transform=`translate(${(ve.x-lt.w/2).toFixed(1)}px,${(ve.y-lt.h-16).toFixed(1)}px)`,lt.el.style.opacity=Math.min(1,(lt.until-N)/400).toFixed(2),!0}function St(){if(Ge(),D==="parts"){for(let[N,ve,De]of Vf){let ae=document.createElement("div");ae.className="vc3d-tag",ae.textContent=N,a.appendChild(ae);let He=document.createElementNS("http://www.w3.org/2000/svg","line"),ge=document.createElementNS("http://www.w3.org/2000/svg","circle");ge.setAttribute("r",2.4),o.appendChild(He),o.appendChild(ge),Ue.push({el:ae,line:He,dot:ge,pos:Re(...ve),out:De?Re(...De).normalize():null,w:0,h:0,side:0,x:0,y:0,a:1})}for(let N of Ue)N.w=N.el.offsetWidth,N.h=N.el.offsetHeight}else if(D==="fingers"||D==="names"){for(let[N,ve,De,ae]of We){let He=D==="fingers"?ve:De;if(!He)continue;let ge=N==="trD"||N==="trDs"?N+":t":N,Be=p[ge]||p[N];if(!Be||!Be.anchor)continue;let Fe=document.createElement("div");Fe.className="vc3d-chip",Fe.textContent=He,a.appendChild(Fe),Ie.push({el:Fe,p:Be,pid:ge,only:D==="fingers"&&!!ae,prio:ve?0:1,w:0,h:0})}for(let N of Ie)N.w=N.el.offsetWidth,N.h=N.el.offsetHeight}}let Tt=Re(),Wt=Re(),_t=Re(),jt=Re();function xt(N){Tt.copy(N);let ve=Tt.clone().sub(te.position).dot(te.getWorldDirection(Wt))<0;return Tt.project(te),{x:(Tt.x*.5+.5)*le,y:(-Tt.y*.5+.5)*M,behind:ve}}let Yt=Re();function Ai(N,ve){Yt.subVectors(N,te.position);let De=Yt.length();if(De<10)return!1;Yt.multiplyScalar((De-3)/De).add(te.position);for(let ae of u.capsules){if(ae.id===ve)continue;let He=ae.r*.92;if(mf(te.position,Yt,ae.a,ae.b)<He*He)return!0}return!1}function A(N,ve){return N.group.updateMatrixWorld(),ve.copy(N.anchor).sub(N.pivot).applyAxisAngle(N.axis||Ei,N.rot).add(N.pivot),N.joint.updateMatrix(),ve.applyMatrix4(N.joint.matrix).applyMatrix4(u.root.matrix)}let ce=!1;function be(){if(Ie.length){let ge=[];for(let Fe of Ie){let Ve=Fe.p,at=Qe.has(Fe.pid)||Qe.has(Ve.id),Pe=1;Fe.only&&!at&&(Pe=0),D==="fingers"&&Fe.pid==="Th"&&Qe.has("Tb")&&(Pe=0),A(Ve,_t);let Je=xt(_t);Tt.copy(te.position).sub(_t).normalize();let Lt=Ve.round?1:Tt.dot(Ve.out),ct=vt(Lt,0,1);Pe*=wt(-.15,.2,Lt),Pe>0&&!Ve.round&&Ai(_t,null)&&(Pe=0);let yt=!1;Pe<.5&&D==="fingers"&&Fe.prio===0&&!Fe.only&&(Pe=.62,yt=!0),D==="fingers"&&Fe.pid==="Th"&&Qe.has("Tb")&&(Pe=0,yt=!1),Je.behind&&(Pe=0),jt.setFromMatrixColumn(te.matrixWorld,0);let Pt=xt(_t.clone().addScaledVector(jt,Ve.size||4)),zt=Math.hypot(Pt.x-Je.x,Pt.y-Je.y),pt,Fn;if(ct>.5&&zt>1.15*Fe.w)pt=Je.x-Fe.w/2,Fn=Je.y-Fe.h/2;else{let Or=xt(Tt.set(u.root.position.x,_t.y,u.root.position.z)),Ca=Je.x>=Or.x-3?1:-1;pt=Je.x+Ca*(zt*(.35+.65*ct)+7+Fe.w/2)-Fe.w/2,Fn=Je.y-Fe.h/2}Object.assign(Fe,{lx:pt,ly:Fn,la:Pe,down:at,behindNow:yt})}let Be=Ie.slice().sort((Fe,Ve)=>Fe.behindNow-Ve.behindNow||Fe.prio-Ve.prio);for(let Fe of Be){let Ve=Fe.la,at=Fe.lx,Pe=Fe.ly;if(Ve>.05){for(let Je of ge)if(at<Je.x+Je.w+2&&at+Fe.w+2>Je.x&&Pe<Je.y+Je.h+1&&Pe+Fe.h+1>Je.y){Ve=0;break}}Ve>.05&&ge.push({x:at,y:Pe,w:Fe.w,h:Fe.h}),Fe.el.style.transform=`translate(${at.toFixed(1)}px,${Pe.toFixed(1)}px)`,Fe.el.style.opacity=Ve.toFixed(2),Fe.el.classList.toggle("on",Fe.down&&D==="fingers"),Fe.el.classList.toggle("behind",Fe.behindNow)}return}if(D!=="parts"||!Ue.length)return;let N=0;for(let ge of Ue){let Be=xt(Xe(_t.copy(ge.pos)));ge.ax=Be.x,ge.ay=Be.y;let Fe=Be.behind?0:1;ge.out&&(Tt.copy(te.position).sub(ge.pos).normalize(),Fe*=wt(-.25,.12,Tt.dot(ge.out))),(Be.x<-20||Be.x>le+20||Be.y<-20||Be.y>M+20)&&(Fe=0),Fe>0&&Ai(Xe(_t.copy(ge.pos)),"plate")&&(Fe=0),ge.a=Fe}N=xt(W).y;let De=Ue.filter(ge=>ge.a>.01),ae=1/0,He=-1/0;for(let ge of De)ae=Math.min(ae,ge.ax),He=Math.max(He,ge.ax);if(De.length){let ge=He-ae;ge<.4*le?ce=!0:ge>.5*le&&(ce=!1)}if(ce){let ge=(ae+He)/2;for(let Be of De){let Fe=Be.ax-ge;Be.col?Fe*Be.col<-24&&(Be.col=-Be.col):Be.col=Fe<0?-1:1}for(let Be of[-1,1]){let Fe=De.filter(Pe=>Pe.col===Be).sort((Pe,Je)=>Pe.ay-Je.ay);if(!Fe.length)continue;let Ve=Be<0?Math.max(6,ae-70):Math.min(le-6,He+70);for(let Pe of Fe)Pe.x=Be<0?Math.max(6,Ve-Pe.w):Math.min(le-Pe.w-6,Ve),Pe.y=Pe.ay-Pe.h/2;let at=8;for(let Pe of Fe)Pe.y=Math.max(Pe.y,at),at=Pe.y+Pe.h+5;at=M-40;for(let Pe=Fe.length-1;Pe>=0;Pe--){let Je=Fe[Pe];Je.y=Math.min(Je.y,at-Je.h),at=Je.y-5}for(let Pe of Fe)Pe.lx=Be<0?Pe.x+Pe.w:Pe.x,Pe.ly=Pe.y+Pe.h/2}}else{for(let ge of Ue){let Be=ge.ay-N;ge.side?Be*ge.side<-16&&(ge.side=-ge.side):ge.side=Be<0?-1:1}for(let ge of[-1,1]){let Be=De.filter(Pe=>Pe.side===ge).sort((Pe,Je)=>Pe.ax-Je.ax);if(!Be.length)continue;let Fe=Be.reduce((Pe,Je)=>Pe+Je.w+8,0),Ve=Fe>le-20||Be.length>6?2:1,at=ge<0?8:M-40;for(let Pe=0;Pe<Ve;Pe++){let Je=Be.filter((Lt,ct)=>ct%Ve===Pe);for(let Lt of Je)Lt.x=vt(Lt.ax-Lt.w/2,6,le-Lt.w-6),Lt.y=ge<0?at+Pe*(Lt.h+6):at-Lt.h-Pe*(Lt.h+6);for(let Lt=0;Lt<8;Lt++){for(let ct=1;ct<Je.length;ct++){let yt=Je[ct-1],Pt=Je[ct],zt=yt.x+yt.w+8-Pt.x;zt>0&&(yt.x-=zt/2,Pt.x+=zt/2)}for(let ct of Je)ct.x=vt(ct.x,6,le-ct.w-6)}}}for(let ge of De)ge.lx=vt(ge.ax,ge.x+8,ge.x+ge.w-8),ge.ly=ge.side<0?ge.y+ge.h:ge.y}for(let ge of Ue)ge.el.style.transform=`translate(${(ge.x||0).toFixed(1)}px,${(ge.y||0).toFixed(1)}px)`,ge.el.style.opacity=ge.a.toFixed(2),ge.line.setAttribute("x1",(ge.lx||0).toFixed(1)),ge.line.setAttribute("y1",(ge.ly||0).toFixed(1)),ge.line.setAttribute("x2",ge.ax.toFixed(1)),ge.line.setAttribute("y2",ge.ay.toFixed(1)),ge.dot.setAttribute("cx",ge.ax.toFixed(1)),ge.dot.setAttribute("cy",ge.ay.toFixed(1)),ge.line.style.opacity=ge.dot.style.opacity=ge.a.toFixed(2)}function we(){!H&&!k&&(H=requestAnimationFrame(pe))}function pe(N){if(H=0,k)return;let ve=ze(N);if(V&&!G){let ge=Q?Math.min(.05,(N-Q)/1e3):.016;Q=N;let Be=2*te.position.distanceTo(ie.target)*Math.tan(te.fov*Math.PI/360),Fe=V*.4*Be*ge;ie.target.y+=Fe,te.position.y+=Fe,ve=!0}else Q=0;!G&&ie.update()&&(ve=!0),ie.autoRotate&&(ve=!0);let De=ie.target,ae=me();if(!ae.containsPoint(De)){let ge=ae.clampPoint(De,Re()),Be=ge.sub(De);De.add(Be),te.position.add(Be)}let He=Math.asin(vt((te.position.y-Ee)/te.position.distanceTo(Re(De.x,Ee,De.z)),-1,1));if(se.plane.material.uniforms.k.value=.3*wt(.02,.22,He),se.plane.visible=He>.02,l.environmentRotation.y=-Math.atan2(te.position.x-De.x,te.position.z-De.z),x==="high"&&(l.updateMatrixWorld(),te.updateMatrixWorld(),F()),r.render(l,te),q&&x!=="plain"&&(C("plain"),ve=!0),ve&&!t.shot&&(!T||x==="high")){let ge=N-J;ge<400&&(Se=Se?Se*.85+ge*.15:ge,O=Se>42?O+1:Math.max(0,O-1),O>20&&(T?x==="high"&&C("low"):(T=!0,ci()),O=0,Se=0))}J=N,be(),Dt(N)&&(ve=!0),ve?we():B=0}ie.addEventListener("change",we),ie.addEventListener("start",()=>{G=null,E=null,s.classList.add("vc3d-drag");for(let N of X)try{N()}catch(ve){console.error(ve)}}),ie.addEventListener("end",()=>s.classList.remove("vc3d-drag"));let Le=0,je=0,Ye=0,Ke=0,nt=0,st=0,Ze=0,ut=N=>{N.preventDefault(),clearTimeout(Ze),lt&&(lt.el.remove(),lt=null),Zn.resetView()},Ut=N=>{Ke=N.clientX,nt=N.clientY,st=performance.now()},ft=null,Nt=0,Et=0,dt=0,Zt=new Map;for(let N of d)for(let ve of N.meshes)Zt.set(ve,N);let Kt=[...Zt.keys()],ot=N=>{if(N.pointerType!=="mouse"||N.buttons){ft&&(ft=null,s.style.cursor="",we());return}Et=N.clientX,dt=N.clientY,!Nt&&(Nt=requestAnimationFrame(()=>{Nt=0;let ve=s.getBoundingClientRect();if(!ve.width)return;gt.set((Et-ve.left)/ve.width*2-1,-(dt-ve.top)/ve.height*2+1),Mt.setFromCamera(gt,te);let De=Mt.intersectObjects(Kt,!1)[0],ae=De?Zt.get(De.object):null;ae!==ft&&(ft=ae,s.style.cursor=ae?"pointer":"",we())}))},et=()=>{ft&&(ft=null,s.style.cursor="",we())},fn=N=>{let ve=performance.now();if(ve-st>260||Math.hypot(N.clientX-Ke,N.clientY-nt)>12)return;clearTimeout(Ze);let De=N.clientX,ae=N.clientY;Ze=setTimeout(()=>Vt(De,ae),260),N.pointerType==="touch"&&(ve-Le<330&&Math.hypot(N.clientX-je,N.clientY-Ye)<40?(Le=0,clearTimeout(Ze),Zn.resetView()):(Le=ve,je=N.clientX,Ye=N.clientY))},Zi=N=>N.preventDefault();s.addEventListener("dblclick",ut),s.addEventListener("pointerdown",Ut),s.addEventListener("pointerup",fn),s.addEventListener("contextmenu",Zi),s.addEventListener("pointermove",ot),s.addEventListener("pointerleave",et),s.tabIndex=0;let li=N=>{if(N.shiftKey&&(N.key==="ArrowUp"||N.key==="ArrowDown")){N.preventDefault(),Zn.moveAlong(N.key==="ArrowUp"?1:-1);return}let ve={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[N.key];if(ve){N.preventDefault(),U(),E=null;for(let De of X)try{De()}catch(ae){console.error(ae)}Te(oe.az+ve[0],vt(oe.el+ve[1],-85,85),oe.dist,oe.target,260);return}if(N.key==="PageUp"||N.key==="PageDown"){N.preventDefault(),U(),Te(oe.az,oe.el,vt(oe.dist*(N.key==="PageUp"?.8:1.25),ie.minDistance,ie.maxDistance),oe.target,220);return}N.key==="Home"&&(N.preventDefault(),Zn.resetView())};s.addEventListener("keydown",li);let qn=N=>{N.preventDefault()},Ki=()=>{se.bake(),we()};s.addEventListener("webglcontextlost",qn),s.addEventListener("webglcontextrestored",Ki);function Yn(N,ve){let De=Si[N]||Si.front,ae=ne(De.az,De.el,De.x);Te(De.az,De.el,ae.dist,ae.target,ve)}function ci(){if(k)return;let N=Math.max(2,i.clientWidth),ve=Math.max(2,i.clientHeight),De=i.getBoundingClientRect();S=De.width>0&&N>0?De.width/N:1;let ae=Math.min((window.devicePixelRatio||1)*S,T?1:2.5);ae=Math.max(ae,T?.6:.75);let He=N*ve*ae*ae;He>4e6&&(ae*=Math.sqrt(4e6/He));let ge=N!==le||ve!==M;if((ge||Math.abs(ae-r.getPixelRatio())>.01)&&(r.setPixelRatio(ae),r.setSize(N,ve,!1)),le=N,M=ve,te.aspect=N/ve,ue(),te.updateProjectionMatrix(),ie.rotateSpeed=.9/S,ie.panSpeed=1/S,Ne(),ge&&E&&Yn(E,0),Ue.length)for(let Be of Ue)Be.w=Be.el.offsetWidth,Be.h=Be.el.offsetHeight;if(Ie.length)for(let Be of Ie)Be.w=Be.el.offsetWidth,Be.h=Be.el.offsetHeight;we()}let yn=typeof ResizeObserver<"u"?new ResizeObserver(()=>ci()):null;yn&&yn.observe(i);let Zn={setKeys(N,ve,De){let ae=N instanceof Set?N:new Set(N||[]),He=$e.linkage(ae),ge=ve?new tt(ve):null,Be=De?new tt(De):ge,Fe=(Ve,at)=>Ve.copy(ge).lerp(Be,vt((n.mix[0]-at)/n.mix[1],0,1));Qe=new Set([...ae].map(Ve=>Ve==="L1h"?"L1":Ve==="L2h"?"L2":Ve));for(let Ve of d){let at=Ve.id==="P_Bb~link"?He.down.has("P_Bb"):Ve.id==="R_Bb~b"?ae.has("R_Bb"):He.down.has(Ve.id);Ve.to=at&&Ve.id!=="R_Bb~b"||(Uf[Ve.id]||[]).some(Pe=>ae.has(Pe))?1:0,at&&ge?(Fe(Ve.colTo,Ve.xMid),Ve.paintTo=1):Ve.paintTo=0}for(let Ve of u.fingers)Ve.to=Ve.show(ae)&&ge?1:0,Ve.to&&Fe(Ve.mat.color,Ve.s);we()},setLabels(N){if(N=N==="fingers"||N==="names"||N==="parts"?N:"off",N===D)return;let ve=D;D=N,St(),ve==="parts"!=(N==="parts")&&(ue(),te.updateProjectionMatrix(),E&&Yn(E,350)),we()},setView(N,ve){E=Si[N]?N:"front",ue(),te.updateProjectionMatrix(),Yn(E,ve??700)},resetView(){Zn.setView("front")},moveAlong(N,ve=.3,De=300){xe(),U(),Y();let ae=2*oe.dist*Math.tan(te.fov*Math.PI/360),He=me(),ge=oe.target.clone();return ge.y=vt(ge.y+Math.sign(N)*ve*ae,He.min.y,He.max.y),Math.abs(ge.y-oe.target.y)<.5?!1:(Te(oe.az,oe.el,oe.dist,ge,De),!0)},glide(N){V=Math.sign(N||0),V&&(Y(),we())},get along(){let N=me();return vt((ie.target.y-N.min.y)/Math.max(1,N.max.y-N.min.y),0,1)},setCamera(N,ve,De,ae=0){E=null;let He=ne(N,ve);Te(N,ve,He.dist*(De||1),He.target,ae)},lookAt(N,ve,De,ae,He,ge,Be=0){E=null,Te(ae,He,ge,Re(N,ve,De),Be)},setApart(N){Oe=N?1:0,E&&Yn(E,800),we()},get apart(){return Oe===1},setQuality(N){C(N),O=0,we()},get quality(){return x},setAutoRotate(N){ie.autoRotate=!!N,ie.autoRotateSpeed=1.6,we()},onViewChange(N){return typeof N=="function"&&X.push(N),()=>{let ve=X.indexOf(N);ve>=0&&X.splice(ve,1)}},resize:ci,render:we,views:Object.keys(Si),get view(){return E},get labels(){return D},scene:l,camera:te,renderer:r,controls:ie,bassoon:u.root,materials:u.M,parts:u.parts,info(){let N=0;for(let ve of u.meshes)N+=ve.geometry.index.count/3;return{triangles:N,meshes:u.meshes.length,calls:r.info.render.calls,pixelRatio:r.getPixelRatio(),size:[le,M],cssScale:S,reflections:x,parts:d.length,lowRes:T}},dispose(){if(!k){k=!0,H&&cancelAnimationFrame(H),clearTimeout(Ze),lt&&lt.el.remove(),yn&&yn.disconnect(),s.removeEventListener("dblclick",ut),s.removeEventListener("pointerdown",Ut),s.removeEventListener("pointerup",fn),s.removeEventListener("contextmenu",Zi),s.removeEventListener("pointermove",ot),s.removeEventListener("pointerleave",et),Nt&&cancelAnimationFrame(Nt),s.removeEventListener("keydown",li),s.removeEventListener("webglcontextlost",qn),s.removeEventListener("webglcontextrestored",Ki),ie.dispose(),Ge(),se.dispose();for(let N of u.meshes)N.geometry.dispose();for(let N of Object.values(u.M))N.dispose();for(let N of d)N.mat.dispose();h.dispose(),r.dispose();try{r.forceContextLoss()}catch{}s.remove(),a.remove(),i.classList.remove("vc3d-root"),X.length=0}}};return ci(),D="off",Zn.setLabels(t.labels),E=Si[t.view]?t.view:"front",ue(),te.updateProjectionMatrix(),Yn(E,0),we(),Zn}return du(Xf);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
Bassoon3D.builtFrom=184845;Bassoon3D.shapeFrom=40779;
