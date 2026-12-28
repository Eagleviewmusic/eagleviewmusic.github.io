var Oboe3D=(()=>{var _a=Object.defineProperty;var Nh=Object.getOwnPropertyDescriptor;var Oh=Object.getOwnPropertyNames;var Fh=Object.prototype.hasOwnProperty;var Bh=(r,e)=>{for(var t in e)_a(r,t,{get:e[t],enumerable:!0})},zh=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Oh(e))!Fh.call(r,i)&&i!==t&&_a(r,i,{get:()=>e[i],enumerable:!(n=Nh(e,i))||n.enumerable});return r};var kh=r=>zh(_a({},"__esModule",{value:!0}),r);var hf={};Bh(hf,{createOboe:()=>cf});var Dn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Vh=0,Tl=1,ea=2;var qc=5,Ri=100,Hh=101,Gh=102;var Yc=104,Wh=200,ta=201,jh=202,Xh=203,$a=204,Qa=205,qh=206,Yh=207,Zh=208,Kh=209,Jh=210,$h=211,Qh=212,eu=213,tu=214,nu=0,iu=1,ru=2,su=3,au=4,ou=5,lu=6,cu=7;var Zc=0;var Kc=5;var Jc=7;var $c=300,sr=301,ar=302,eo=303,to=304,na=306,Ur=1e3,Nr=1001,no=1002,Cn=1003,hu=1004;var Qr=1005;var Jn=1006,xa=1007;var er=1008;var pi=1009,Qc=1010,eh=1011,Or=1012,Al=1013,Li=1014,$n=1015,Zr=1016,Rl=1017,Cl=1018,or=1020,th=35902,nh=1021,ih=1022,On=1023,rh=1024,sh=1025,Fr=1026,lr=1027,ah=1028,Pl=1029,oh=1030,Ll=1031;var Il=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,io=35840,ro=35841,so=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,po=37810,fo=37811,mo=37812,go=37813,vo=37814,_o=37815,xo=37816,yo=37817,Mo=37818,bo=37819,So=37820,wo=37821,Ls=36492,Eo=36494,To=36495,lh=36283,Ao=36284,Ro=36285,Co=36286;var Is=2300,Po=2301,ya=2302,Gl=2400,Wl=2401,jl=2402;var $i="",mn="srgb",gr="srgb-linear",ia="linear",wt="srgb";var zi=7680;var uu=512,du=513,pu=514,fu=515,mu=516,gu=517,vu=518,_u=519,Xl=35044;var ql="300 es",cr=2e3,Ds=2001,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,nr=Math.PI/180,Br=180/Math.PI;function Fi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(nn[255&r]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]+"-"+nn[255&e]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[63&t|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[255&n]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Vt(r,e,t){return Math.max(e,Math.min(t,r))}function Lo(r,e){return(r%e+e)%e}function Pr(r,e,t){return(1-t)*r+t*e}function Qi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ra={DEG2RAD:nr,RAD2DEG:Br,generateUUID:Fi,clamp:Vt,euclideanModulo:Lo,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Pr,damp:function(r,e,t,n){return Pr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Lo(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Yl=r);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*nr},radToDeg:function(r){return r*Br},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:hn,denormalize:Qi},xe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],v=i[6],g=i[1],x=i[4],y=i[7],R=i[2],T=i[5],k=i[8];return s[0]=a*_+o*g+l*R,s[3]=a*m+o*x+l*T,s[6]=a*v+o*y+l*k,s[1]=c*_+h*g+u*R,s[4]=c*m+h*x+u*T,s[7]=c*v+h*y+u*k,s[2]=d*_+f*g+p*R,s[5]=d*m+f*x+p*T,s[8]=d*v+f*y+p*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new lt;function ch(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function xu(){let r=Us("canvas");return r.style.display="block",r}var Zl={};function Cr(r){r in Zl||(Zl[r]=!0,console.warn(r))}var mt={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===wt&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?ia:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Qn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ir(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Kl=[.64,.33,.3,.6,.15,.06],Jl=[.2126,.7152,.0722],$l=[.3127,.329],Ql=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ki;mt.define({[gr]:{primaries:Kl,whitePoint:$l,transfer:ia,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:Jl,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:Kl,whitePoint:$l,transfer:wt,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:Jl,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});var Io=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=Us("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Qn(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Qn(t[n]/255)):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,Ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ba(i[a].image)):s.push(ba(i[a]))}else s=ba(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Io.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mu=0,yn=class r extends ei{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Fi(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null,yn.DEFAULT_MAPPING=$c,yn.DEFAULT_ANISOTROPY=1;var Rt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,R=(v+1)/2,T=(h+d)/4,k=(u+_)/4,U=(p+m)/4;return x>y&&x>R?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=T/n,s=k/n):y>R?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=U/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=k/s,i=U/s),this.set(n,i,s,t),this}let g=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-p)/g,this.y=(u-_)/g,this.z=(d-h)/g,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new yn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ns(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends yn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends yn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=_);if(u!==_||l!==d||c!==f||h!==p){let m=1-o,v=l*d+c*f+h*p+u*_,g=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let R=Math.sqrt(x),T=Math.atan2(R,v*g);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let y=o*g;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+_*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new N,tc=new sn,gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(s,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),ts.subVectors(this.max,Sr),Vi.subVectors(e.a,Sr),Hi.subVectors(e.b,Sr),Gi.subVectors(e.c,Sr),ai.subVectors(Hi,Vi),oi.subVectors(Gi,Hi),Mi.subVectors(Vi,Gi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!!wa(t,Vi,Hi,Gi,ts)&&(t=[1,0,0,0,1,0,0,0,1],!!wa(t,Vi,Hi,Gi,ts)&&(ns.crossVectors(ai,oi),t=[ns.x,ns.y,ns.z],wa(t,Vi,Hi,Gi,ts)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(En).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,es=new gn,Vi=new N,Hi=new N,Gi=new N,ai=new N,oi=new N,Mi=new N,Sr=new N,ts=new N,ns=new N,bi=new N;function wa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){bi.fromArray(r,s);let o=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bu=new gn,wr=new N,Ea=new N,zn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(wr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Ea)),this.expandByPoint(wr.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new N,Ta=new N,is=new N,li=new N,Aa=new N,rs=new N,Ra=new N,ti=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ta.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Ta);let s=.5*e.distanceTo(t),a=-this.direction.dot(is),o=li.dot(this.direction),l=-li.dot(is),c=li.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ta).addScaledVector(is,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,s){Aa.subVectors(t,e),rs.subVectors(n,e),Ra.crossVectors(Aa,rs);let a,o=this.direction.dot(Ra);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}li.subVectors(this.origin,e);let l=a*this.direction.dot(rs.crossVectors(li,rs));if(l<0)return null;let c=a*this.direction.dot(Aa.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(Ra);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,p,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,_,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,p,_,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=f,v[7]=p,v[11]=_,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Wi.setFromMatrixColumn(e,0).length(),s=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Su,e,wu)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ci.crossVectors(n,_n),ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ci.crossVectors(n,_n)),ci.normalize(),ss.crossVectors(_n,ci),i[0]=ci.x,i[4]=ss.x,i[8]=_n.x,i[1]=ci.y,i[5]=ss.y,i[9]=_n.y,i[2]=ci.z,i[6]=ss.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],v=n[14],g=n[3],x=n[7],y=n[11],R=n[15],T=i[0],k=i[4],U=i[8],A=i[12],H=i[1],W=i[5],j=i[9],K=i[13],Y=i[2],oe=i[6],ce=i[10],ge=i[14],fe=i[3],Le=i[7],Oe=i[11],me=i[15];return s[0]=a*T+o*H+l*Y+c*fe,s[4]=a*k+o*W+l*oe+c*Le,s[8]=a*U+o*j+l*ce+c*Oe,s[12]=a*A+o*K+l*ge+c*me,s[1]=h*T+u*H+d*Y+f*fe,s[5]=h*k+u*W+d*oe+f*Le,s[9]=h*U+u*j+d*ce+f*Oe,s[13]=h*A+u*K+d*ge+f*me,s[2]=p*T+_*H+m*Y+v*fe,s[6]=p*k+_*W+m*oe+v*Le,s[10]=p*U+_*j+m*ce+v*Oe,s[14]=p*A+_*K+m*ge+v*me,s[3]=g*T+x*H+y*Y+R*fe,s[7]=g*k+x*W+y*oe+R*Le,s[11]=g*U+x*j+y*ce+R*Oe,s[15]=g*A+x*K+y*ge+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+e[7]*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],v=e[15],g=u*m*c-_*d*c+_*l*f-o*m*f-u*l*v+o*d*v,x=p*d*c-h*m*c-p*l*f+a*m*f+h*l*v-a*d*v,y=h*_*c-p*u*c+p*o*f-a*_*f-h*o*v+a*u*v,R=p*u*l-h*_*l-p*o*d+a*_*d+h*o*m-a*u*m,T=t*g+n*x+i*y+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/T;return e[0]=g*k,e[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*v-n*d*v)*k,e[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*v+n*l*v)*k,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*k,e[4]=x*k,e[5]=(h*m*s-p*d*s+p*i*f-t*m*f-h*i*v+t*d*v)*k,e[6]=(p*l*s-a*m*s-p*i*c+t*m*c+a*i*v-t*l*v)*k,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*k,e[8]=y*k,e[9]=(p*u*s-h*_*s-p*n*f+t*_*f+h*n*v-t*u*v)*k,e[10]=(a*_*s-p*o*s+p*n*c-t*_*c-a*n*v+t*o*v)*k,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*k,e[12]=R*k,e[13]=(h*_*i-p*u*i+p*n*d-t*_*d-h*n*m+t*u*m)*k,e[14]=(p*o*i-a*_*i-p*n*l+t*_*l+a*n*m-t*o*m)*k,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,_=a*h,m=a*u,v=o*u,g=l*c,x=l*h,y=l*u,R=n.x,T=n.y,k=n.z;return i[0]=(1-(_+v))*R,i[1]=(f+y)*R,i[2]=(p-x)*R,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+v))*T,i[6]=(m+g)*T,i[7]=0,i[8]=(p+x)*k,i[9]=(m-g)*k,i[10]=(1-(d+_))*k,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Wi.set(i[0],i[1],i[2]).length(),a=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Tn.copy(this);let l=1/s,c=1/a,h=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=c,Tn.elements[5]*=c,Tn.elements[6]*=c,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(o===cr)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==Ds)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),p=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,f=(n+i)*h,p,_;if(o===cr)p=(a+s)*u,_=-2*u;else{if(o!==Ds)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=s*u,_=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new N,Tn=new at,Su=new N(0,0,0),wu=new N(1,1,1),ci=new N,ss=new N,_n=new N,nc=new at,ic=new sn,kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Eu=0,rc=new N,ji=new sn,Yn=new at,as=new N,Er=new N,Tu=new N,Au=new sn,sc=new N(1,0,0),ac=new N(0,1,0),oc=new N(0,0,1),lc={type:"added"},Ru={type:"removed"},Xi={type:"childadded",child:null},Ca={type:"childremoved",child:null},Pn=class r extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new kn,n=new sn,i=new N(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new lt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Er,as,this.up):Yn.lookAt(as,Er,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Yn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ru),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Pn.DEFAULT_UP=new N(0,1,0),Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new N,Zn=new N,Pa=new N,Kn=new N,qi=new N,Yi=new N,cc=new N,La=new N,Ia=new N,Da=new N,Ua=new Rt,Na=new Rt,Oa=new Rt,di=class r{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){An.subVectors(i,t),Zn.subVectors(n,t),Pa.subVectors(e,t);let a=An.dot(An),o=An.dot(Zn),l=An.dot(Pa),c=Zn.dot(Zn),h=Zn.dot(Pa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)!==null&&Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ua.setScalar(0),Na.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ua,s.x),a.addScaledVector(Na,s.y),a.addScaledVector(Oa,s.z),a}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),Zn.subVectors(e,t),An.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),.5*An.cross(Zn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;qi.subVectors(i,n),Yi.subVectors(s,n),La.subVectors(e,n);let l=qi.dot(La),c=Yi.dot(La);if(l<=0&&c<=0)return t.copy(n);Ia.subVectors(e,i);let h=qi.dot(Ia),u=Yi.dot(Ia);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);Da.subVectors(e,s);let f=qi.dot(Da),p=Yi.dot(Da);if(p>=0&&f<=p)return t.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yi,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return cc.subVectors(s,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(cc,o);let v=1/(m+_+d);return a=_*v,o=d*v,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},os={h:0,s:0,l:0};function Fa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Lo(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fa(a,s,e+1/3),this.g=Fa(a,s,e),this.b=Fa(a,s,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return mt.fromWorkingColorSpace(rn.copy(this),e),65536*Math.round(Vt(255*rn.r,0,255))+256*Math.round(Vt(255*rn.g,0,255))+Math.round(Vt(255*rn.b,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,i=rn.g,s=rn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=mn){mt.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,i=rn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(os);let n=Pr(hi.h,os.h,t),i=Pr(hi.s,os.s,t),s=Pr(hi.l,os.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Xe;Xe.NAMES=hh;var Cu=0,Ii=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Fi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Qa,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hr=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=Pu();function Pu(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var kt=new N,ls=new xe,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}};var Fs=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lu=0,Mn=new at,Ba=new Pn,Zi=new N,xn=new gn,Tr=new gn,$t=new N,yt=class r extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ch(e)?Bs:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new N,1/0);if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(xn.min,Tr.min),xn.expandByPoint($t),$t.addVectors(xn.max,Tr.max),xn.expandByPoint($t)):(xn.expandByPoint(Tr.min),xn.expandByPoint(Tr.max))}xn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)$t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($t));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),$t.add(Zi)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new N,l[U]=new N;let c=new N,h=new N,u=new N,d=new xe,f=new xe,p=new xe,_=new N,m=new N;function v(U,A,H){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,H),d.fromBufferAttribute(s,U),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,H),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let W=1/(f.x*p.y-p.x*f.y);isFinite(W)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(W),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(W),o[U].add(_),o[A].add(_),o[H].add(_),l[U].add(m),l[A].add(m),l[H].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let U=0,A=g.length;U<A;++U){let H=g[U],W=H.start;for(let j=W,K=W+H.count;j<K;j+=3)v(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let x=new N,y=new N,R=new N,T=new N;function k(U){R.fromBufferAttribute(i,U),T.copy(R);let A=o[U];x.copy(A),x.sub(R.multiplyScalar(R.dot(A))).normalize(),y.crossVectors(T,A);let H=y.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,H)}for(let U=0,A=g.length;U<A;++U){let H=g[U],W=H.start;for(let j=W,K=W+H.count;j<K;j+=3)k(e.getX(j+0)),k(e.getX(j+1)),k(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){f=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let v=0;v<h;v++)d[p++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=new at,Si=new ti,cs=new zn,uc=new N,hs=new N,us=new N,ds=new N,za=new N,ps=new N,dc=new N,fs=new N,Ft=class extends Pn{constructor(e=new yt,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(za.fromBufferAttribute(u,e),a?ps.addScaledVector(za,h):ps.addScaledVector(za.sub(t),h))}t.add(ps)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(s),Si.copy(e.ray).recast(e.near),cs.containsPoint(Si.origin)===!1&&(Si.intersectSphere(cs,uc)===null||Si.origin.distanceToSquared(uc)>(e.far-e.near)**2))return;hc.copy(s).invert(),Si.copy(e.ray).applyMatrix4(hc),n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Si)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],v=a[m.materialIndex];for(let g=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));g<x;g+=3)i=ms(this,v,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);p<_;p+=3)i=ms(this,a,e,n,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),i&&(i.faceIndex=Math.floor(p/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],v=a[m.materialIndex];for(let g=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));g<x;g+=3)i=ms(this,v,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);p<_;p+=3)i=ms(this,a,e,n,c,h,u,p,p+1,p+2),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}};function ms(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,hs),r.getVertexPosition(l,us),r.getVertexPosition(c,ds);let h=(function(u,d,f,p,_,m,v,g){let x;if(x=d.side===1?p.intersectTriangle(v,m,_,!0,g):p.intersectTriangle(_,m,v,d.side===0,g),x===null)return null;fs.copy(g),fs.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(fs);return y<f.near||y>f.far?null:{distance:y,point:fs.clone(),object:u}})(r,e,t,n,hs,us,ds,dc);if(h){let u=new N;di.getBarycoord(dc,hs,us,ds,u),i&&(h.uv=di.getInterpolatedAttribute(i,o,l,c,u,new xe)),s&&(h.uv1=di.getInterpolatedAttribute(s,o,l,c,u,new xe)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};di.getNormal(hs,us,ds,d.normal),h.face=d,h.barycoord=u}return h}var fi=class r extends yt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function p(_,m,v,g,x,y,R,T,k,U,A){let H=y/k,W=R/U,j=y/2,K=R/2,Y=T/2,oe=k+1,ce=U+1,ge=0,fe=0,Le=new N;for(let Oe=0;Oe<ce;Oe++){let me=Oe*W-K;for(let he=0;he<oe;he++){let I=he*H-j;Le[_]=I*g,Le[m]=me*x,Le[v]=Y,c.push(Le.x,Le.y,Le.z),Le[_]=0,Le[m]=0,Le[v]=T>0?1:-1,h.push(Le.x,Le.y,Le.z),u.push(he/k),u.push(1-Oe/U),ge+=1}}for(let Oe=0;Oe<U;Oe++)for(let me=0;me<k;me++){let he=d+me+oe*Oe,I=d+me+oe*(Oe+1),V=d+(me+1)+oe*(Oe+1),$=d+(me+1)+oe*Oe;l.push(he,I,$),l.push(I,V,$),fe+=6}o.addGroup(f,fe,A),f+=fe,d+=ge}p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(r){let e={};for(let t=0;t<r.length;t++){let n=ur(r[t]);for(let i in n)e[i]=n[i]}return e}function uh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Iu={clone:ur,merge:un},pn=class extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Di=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new N,pc=new xe,fc=new xe,dn=class extends Di{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Br*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*nr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Br*Math.atan(Math.tan(.5*nr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,pc,fc),t.subVectors(fc,pc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*nr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,No=class extends Pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(Ki,1,e,t);i.layers=this.layers,this.add(i);let s=new dn(Ki,1,e,t);s.layers=this.layers,this.add(s);let a=new dn(Ki,1,e,t);a.layers=this.layers,this.add(a);let o=new dn(Ki,1,e,t);o.layers=this.layers,this.add(o);let l=new dn(Ki,1,e,t);l.layers=this.layers,this.add(l);let c=new dn(Ki,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===cr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ds)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zs=class extends yn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:sr,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fi(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ft(i,s),o=t.minFilter;return t.minFilter===er&&(t.minFilter=Jn),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ka=new N,Du=new N,Uu=new lt,Rn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ka.subVectors(n,t).cross(Du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ka),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Uu.getNormalMatrix(e),i=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new zn,gs=new N,kr=class{constructor(e=new Rn,t=new Rn,n=new Rn,i=new Rn,s=new Rn,a=new Rn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],_=i[10],m=i[11],v=i[12],g=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-f,y-v).normalize(),n[1].setComponents(l+s,d+c,m+f,y+v).normalize(),n[2].setComponents(l+a,d+h,m+p,y+g).normalize(),n[3].setComponents(l-a,d-h,m-p,y-g).normalize(),n[4].setComponents(l-o,d-u,m-_,y-x).normalize(),t===cr)n[5].setComponents(l+o,d+u,m+_,y+x).normalize();else{if(t!==Ds)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,_,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(gs.x=i.normal.x>0?e.max.x:e.min.x,gs.y=i.normal.y>0?e.max.y:e.min.y,gs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Nu(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];r.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var mi=class r extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],m=[];for(let v=0;v<h;v++){let g=v*d-a;for(let x=0;x<c;x++){let y=x*u-s;p.push(y,-g,0),_.push(0,0,1),m.push(x/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let g=0;g<o;g++){let x=g+c*v,y=g+c*(v+1),R=g+1+c*(v+1),T=g+1+c*v;f.push(x,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},et={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Nn={basic:{uniforms:un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:un([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:un([Pe.lights,Pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Nn.physical={uniforms:un([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var vs={r:0,b:0,g:0},Ei=new kn,Ou=new at;function Fu(r,e,t,n,i,s,a){let o=new Xe(0),l,c,h=s===!0?0:1,u=null,d=0,f=null;function p(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function _(m,v){m.getRGB(vs,uh(r)),n.buffers.color.setClear(vs.r,vs.g,vs.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,_(o,h)},render:function(m){let v=!1,g=p(m);g===null?_(o,h):g&&g.isColor&&(_(g,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let g=p(v);g&&(g.isCubeTexture||g.mapping===na)?(c===void 0&&(c=new Ft(new fi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ur(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ou.makeRotationFromEuler(Ei)),c.material.toneMapped=mt.getTransfer(g.colorSpace)!==wt,u===g&&d===g.version&&f===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,f=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ft(new mi(2,2),new pn({name:"BackgroundMaterial",uniforms:ur(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=mt.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&f===r.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,f=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Bu(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let g=[],x=[],y=[];for(let R=0;R<t;R++)g[R]=0,x[R]=0,y[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let g=0,x=v.length;g<x;g++)v[g]=0}function u(v){d(v,0)}function d(v,g){let x=s.newAttributes,y=s.enabledAttributes,R=s.attributeDivisors;x[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),R[v]!==g&&(r.vertexAttribDivisor(v,g),R[v]=g)}function f(){let v=s.newAttributes,g=s.enabledAttributes;for(let x=0,y=g.length;x<y;x++)g[x]!==v[x]&&(r.disableVertexAttribArray(x),g[x]=0)}function p(v,g,x,y,R,T,k){k===!0?r.vertexAttribIPointer(v,g,x,R,T):r.vertexAttribPointer(v,g,x,y,R,T)}function _(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,g,x,y,R){let T=!1,k=(function(U,A,H){let W=H.wireframe===!0,j=n[U.id];j===void 0&&(j={},n[U.id]=j);let K=j[A.id];K===void 0&&(K={},j[A.id]=K);let Y=K[W];return Y===void 0&&(Y=c(r.createVertexArray()),K[W]=Y),Y})(y,x,g);s!==k&&(s=k,o(s.object)),T=(function(U,A,H,W){let j=s.attributes,K=A.attributes,Y=0,oe=H.getAttributes();for(let ce in oe)if(oe[ce].location>=0){let ge=j[ce],fe=K[ce];if(fe===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor)),ge===void 0||ge.attribute!==fe||fe&&ge.data!==fe.data)return!0;Y++}return s.attributesNum!==Y||s.index!==W})(v,y,x,R),T&&(function(U,A,H,W){let j={},K=A.attributes,Y=0,oe=H.getAttributes();for(let ce in oe)if(oe[ce].location>=0){let ge=K[ce];ge===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor));let fe={};fe.attribute=ge,ge&&ge.data&&(fe.data=ge.data),j[ce]=fe,Y++}s.attributes=j,s.attributesNum=Y,s.index=W})(v,y,x,R),R!==null&&e.update(R,r.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(U,A,H,W){h();let j=W.attributes,K=H.getAttributes(),Y=A.defaultAttributeValues;for(let oe in K){let ce=K[oe];if(ce.location>=0){let ge=j[oe];if(ge===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor)),ge!==void 0){let fe=ge.normalized,Le=ge.itemSize,Oe=e.get(ge);if(Oe===void 0)continue;let me=Oe.buffer,he=Oe.type,I=Oe.bytesPerElement,V=he===r.INT||he===r.UNSIGNED_INT||ge.gpuType===Al;if(ge.isInterleavedBufferAttribute){let $=ge.data,b=$.stride,S=ge.offset;if($.isInstancedInterleavedBuffer){for(let O=0;O<ce.locationSize;O++)d(ce.location+O,$.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let O=0;O<ce.locationSize;O++)u(ce.location+O);r.bindBuffer(r.ARRAY_BUFFER,me);for(let O=0;O<ce.locationSize;O++)p(ce.location+O,Le/ce.locationSize,he,fe,b*I,(S+Le/ce.locationSize*O)*I,V)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<ce.locationSize;$++)d(ce.location+$,ge.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<ce.locationSize;$++)u(ce.location+$);r.bindBuffer(r.ARRAY_BUFFER,me);for(let $=0;$<ce.locationSize;$++)p(ce.location+$,Le/ce.locationSize,he,fe,Le*I,Le/ce.locationSize*$*I,V)}}else if(Y!==void 0){let fe=Y[oe];if(fe!==void 0)switch(fe.length){case 2:r.vertexAttrib2fv(ce.location,fe);break;case 3:r.vertexAttrib3fv(ce.location,fe);break;case 4:r.vertexAttrib4fv(ce.location,fe);break;default:r.vertexAttrib1fv(ce.location,fe)}}}}f()})(v,g,x,y),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let v in n){let g=n[v];for(let x in g){let y=g[x];for(let R in y)l(y[R].object),delete y[R];delete g[x]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let g=n[v.id];for(let x in g){let y=g[x];for(let R in y)l(y[R].object),delete y[R];delete g[x]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let g in n){let x=n[g];if(x[v.id]===void 0)continue;let y=x[v.id];for(let R in y)l(y[R].object),delete y[R];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function zu(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function ku(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===On||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==pi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==$n&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Vu(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Rn,o=new lt,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,_=null;if(p!==0){if(_=l.value,f!==!0||_===null){let m=d+4*p,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<m)&&(_=new Float32Array(m));for(let g=0,x=d;g!==p;++g,x+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,_=h.clipShadows,m=r.get(h);if(!i||f===null||f.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,g=4*v,x=m.clippingState||null;l.value=x,x=c(f,u,g,d);for(let y=0;y!==g;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}}}function Hu(r){let e=new WeakMap;function t(i,s){return s===eo?i.mapping=sr:s===to&&(i.mapping=ar),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===eo||s===to){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Oo(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Vr=class extends Di{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=[.125,.215,.35,.446,.526,.582],Ar=20,Va=new Vr,gc=new Xe,Ha=null,Ga=0,Wa=0,ja=!1,Ai=(1+Math.sqrt(5))/2,Ji=1/Ai,vc=[new N(-Ai,Ji,0),new N(Ai,Ji,0),new N(-Ji,0,Ai),new N(Ji,0,Ai),new N(0,Ai,-Ji),new N(0,Ai,Ji),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ha,Ga,Wa),this._renderer.xr.enabled=ja,e.scissorTest=!1,_s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Zr,format:On,colorSpace:gr,depthBuffer:!1},i=_c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+mc.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>a-4?p=mc[d-a+4-1]:d===0&&(p=0),c.push(p);let _=1/(f-2),m=-_,v=1+_,g=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,R=3,T=2,k=1,U=new Float32Array(R*y*x),A=new Float32Array(T*y*x),H=new Float32Array(k*y*x);for(let j=0;j<x;j++){let K=j%3*2/3-1,Y=j>2?0:-1,oe=[K,Y,0,K+2/3,Y,0,K+2/3,Y+1,0,K,Y,0,K+2/3,Y+1,0,K,Y+1,0];U.set(oe,R*y*j),A.set(g,T*y*j);let ce=[j,j,j,j,j,j];H.set(ce,k*y*j)}let W=new yt;W.setAttribute("position",new Ct(U,R)),W.setAttribute("uv",new Ct(A,T)),W.setAttribute("faceIndex",new Ct(H,k)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ar),h=new N(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,n,i){let s=new dn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(gc),l.toneMapping=0,l.autoClear=!1;let u=new hr({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ft(new fi,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(gc),f=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):m===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let v=this._cubeSize;_s(i,m*v,_>2?v:0,v,v),l.setRenderTarget(i),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===sr||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;_s(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Va)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vc[(i-s-1)%vc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ft(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,p=s/f,_=isFinite(s)?1+Math.floor(3*p):Ar;_>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<Ar;++y){let R=y/p,T=Math.exp(-R*R/2);m.push(T),y===0?v+=T:y<_&&(v+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=f,u.mipInt.value=g-n;let x=this._sizeLods[i];_s(t,3*x*(i>g-4?i-g+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Va)}};function _c(r,e,t){let n=new bn(r,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function xc(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function Gu(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===eo||s===to,o=s===sr||s===ar;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new dr(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new dr(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Wu(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ju(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let m=0,v=_.length;m<v;m+=3){let g=_[m+0],x=_[m+1],y=_[m+2];c.push(g,x,x,y,y,g)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let m=0,v=_.length/3-1;m<v;m+=3){let g=m+0,x=m+1,y=m+2;c.push(g,x,x,y,y,g)}}}let f=new(ch(c)?Bs:Fs)(c,1);f.version=d;let p=s.get(l);p&&e.remove(p),s.set(l,f)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Xu(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,n,1)}}}function qu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Yu(r,e,t){let n=new WeakMap,i=new Rt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let U=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],g=0;d===!0&&(g=1),f===!0&&(g=2),p===!0&&(g=3);let x=a.attributes.position.count*g,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*y*4*h),T=new Os(R,x,y,h);T.type=$n,T.needsUpdate=!0;let k=4*g;for(let A=0;A<h;A++){let H=_[A],W=m[A],j=v[A],K=x*y*4*A;for(let Y=0;Y<H.count;Y++){let oe=Y*k;d===!0&&(i.fromBufferAttribute(H,Y),R[K+oe+0]=i.x,R[K+oe+1]=i.y,R[K+oe+2]=i.z,R[K+oe+3]=0),f===!0&&(i.fromBufferAttribute(W,Y),R[K+oe+4]=i.x,R[K+oe+5]=i.y,R[K+oe+6]=i.z,R[K+oe+7]=0),p===!0&&(i.fromBufferAttribute(j,Y),R[K+oe+8]=i.x,R[K+oe+9]=i.y,R[K+oe+10]=i.z,R[K+oe+11]=j.itemSize===4?i.w:1)}}u={count:h,texture:T,size:new xe(x,y)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",f),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Zu(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ks=class extends yn{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Fr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fr&&(n=Li),n===void 0&&h===lr&&(n=or),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ph=new yn,Mc=new ks(1,1),fh=new Os,mh=new Uo,gh=new zs,bc=[],Sc=[],wc=new Float32Array(16),Ec=new Float32Array(9),Tc=new Float32Array(4);function vr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=bc[i];if(s===void 0&&(s=new Float32Array(i),bc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function qt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function sa(r,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ku(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ju(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function $u(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function Qu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function ed(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Tc.set(n),r.uniformMatrix2fv(this.addr,!1,Tc),Yt(t,n)}}function td(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Ec.set(n),r.uniformMatrix3fv(this.addr,!1,Ec),Yt(t,n)}}function nd(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;wc.set(n),r.uniformMatrix4fv(this.addr,!1,wc),Yt(t,n)}}function id(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function rd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function sd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function ad(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function od(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ld(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function cd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function hd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function ud(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Mc.compareFunction=515,s=Mc):s=ph,t.setTexture2D(e||s,i)}function dd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mh,i)}function pd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gh,i)}function fd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fh,i)}function md(r,e){r.uniform1fv(this.addr,e)}function gd(r,e){let t=vr(e,this.size,2);r.uniform2fv(this.addr,t)}function vd(r,e){let t=vr(e,this.size,3);r.uniform3fv(this.addr,t)}function _d(r,e){let t=vr(e,this.size,4);r.uniform4fv(this.addr,t)}function xd(r,e){let t=vr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yd(r,e){let t=vr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Md(r,e){let t=vr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bd(r,e){r.uniform1iv(this.addr,e)}function Sd(r,e){r.uniform2iv(this.addr,e)}function wd(r,e){r.uniform3iv(this.addr,e)}function Ed(r,e){r.uniform4iv(this.addr,e)}function Td(r,e){r.uniform1uiv(this.addr,e)}function Ad(r,e){r.uniform2uiv(this.addr,e)}function Rd(r,e){r.uniform3uiv(this.addr,e)}function Cd(r,e){r.uniform4uiv(this.addr,e)}function Pd(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||ph,s[a])}function Ld(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||mh,s[a])}function Id(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||gh,s[a])}function Dd(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fh,s[a])}var Fo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Ku;case 35664:return Ju;case 35665:return $u;case 35666:return Qu;case 35674:return ed;case 35675:return td;case 35676:return nd;case 5124:case 35670:return id;case 35667:case 35671:return rd;case 35668:case 35672:return sd;case 35669:case 35673:return ad;case 5125:return od;case 36294:return ld;case 36295:return cd;case 36296:return hd;case 35678:case 36198:case 36298:case 36306:case 35682:return ud;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return pd;case 36289:case 36303:case 36311:case 36292:return fd}})(t.type)}},Bo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return md;case 35664:return gd;case 35665:return vd;case 35666:return _d;case 35674:return xd;case 35675:return yd;case 35676:return Md;case 5124:case 35670:return bd;case 35667:case 35671:return Sd;case 35668:case 35672:return wd;case 35669:case 35673:return Ed;case 5125:return Td;case 36294:return Ad;case 36295:return Rd;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return Ld;case 35680:case 36300:case 36308:case 36293:return Id;case 36289:case 36303:case 36311:case 36292:return Dd}})(t.type)}},zo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Xa=/(\w+)(\])?(\[|\.)?/g;function Ac(r,e){r.seq.push(e),r.map[e.id]=e}function Ud(r,e,t){let n=r.name,i=n.length;for(Xa.lastIndex=0;;){let s=Xa.exec(n),a=Xa.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Ac(t,c===void 0?new Fo(o,r,e):new Bo(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new zo(o),Ac(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Ud(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Rc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nd=0,Cc=new lt;function Pc(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Od(r,e){let t=(function(n){mt._getMatrix(Cc,mt.workingColorSpace,n);let i=`mat3( ${Cc.elements.map((s=>s.toFixed(4)))} )`;switch(mt.getTransfer(n)){case ia:return[i,"LinearTransferOETF"];case wt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fd(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xs=new N;function Bd(){return mt.getLuminanceCoefficients(xs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${xs.x.toFixed(4)}, ${xs.y.toFixed(4)}, ${xs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rr(r){return r!==""}function Lc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ic(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(r){return r.replace(zd,Vd)}var kd=new Map;function Vd(r,e){let t=et[e];if(t===void 0){let n=kd.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ko(t)}var Hd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(r){return r.replace(Hd,Gd)}function Gd(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Uc(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wd(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(W){let j="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===1?j="SHADOWMAP_TYPE_PCF":W.shadowMapType===2?j="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===3&&(j="SHADOWMAP_TYPE_VSM"),j})(t),c=(function(W){let j="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case sr:case ar:j="ENVMAP_TYPE_CUBE";break;case na:j="ENVMAP_TYPE_CUBE_UV"}return j})(t),h=(function(W){let j="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===ar&&(j="ENVMAP_MODE_REFRACTION"),j})(t),u=(function(W){let j="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case 0:j="ENVMAP_BLENDING_MULTIPLY";break;case 1:j="ENVMAP_BLENDING_MIX";break;case 2:j="ENVMAP_BLENDING_ADD"}return j})(t),d=(function(W){let j=W.envMapCubeUVHeight;if(j===null)return null;let K=Math.log2(j)-2,Y=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:Y,maxMip:K}})(t),f=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)})(t),p=(function(W){let j=[];for(let K in W){let Y=W[K];Y!==!1&&j.push("#define "+K+" "+Y)}return j.join(`
`)})(s),_=i.createProgram(),m,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rr).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rr).join(`
`),v.length>0&&(v+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),v=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?et.tonemapping_pars_fragment:"",t.toneMapping!==0?Fd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Od("linearToOutputTexel",t.outputColorSpace),Bd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=ko(a),a=Lc(a,t),a=Ic(a,t),o=ko(o),o=Lc(o,t),o=Ic(o,t),a=Dc(a),o=Dc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=g+m+a,y=g+v+o,R=Rc(i,i.VERTEX_SHADER,x),T=Rc(i,i.FRAGMENT_SHADER,y);function k(W){if(r.debug.checkShaderErrors){let j=i.getProgramInfoLog(_).trim(),K=i.getShaderInfoLog(R).trim(),Y=i.getShaderInfoLog(T).trim(),oe=!0,ce=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(oe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,T);else{let ge=Pc(i,R,"vertex"),fe=Pc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+j+`
`+ge+`
`+fe)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):K!==""&&Y!==""||(ce=!1);ce&&(W.diagnostics={runnable:oe,programLog:j,vertexShader:{log:K,prefix:m},fragmentShader:{log:Y,prefix:v}})}i.deleteShader(R),i.deleteShader(T),U=new rr(i,_),A=(function(j,K){let Y={},oe=j.getProgramParameter(K,j.ACTIVE_ATTRIBUTES);for(let ce=0;ce<oe;ce++){let ge=j.getActiveAttrib(K,ce),fe=ge.name,Le=1;ge.type===j.FLOAT_MAT2&&(Le=2),ge.type===j.FLOAT_MAT3&&(Le=3),ge.type===j.FLOAT_MAT4&&(Le=4),Y[fe]={type:ge.type,location:j.getAttribLocation(K,fe),locationSize:Le}}return Y})(i,_)}let U,A;i.attachShader(_,R),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return U===void 0&&k(this),U},this.getAttributes=function(){return A===void 0&&k(this),A};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(_,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nd++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var jd=0,Vo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ho(e),t.set(e,n)),n}},Ho=class{constructor(e){this.id=jd++,this.code=e,this.usedTimes=0}};function Xd(r,e,t,n,i,s,a){let o=new zr,l=new Vo,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,g,x,y){let R=x.fog,T=y.geometry,k=m.isMeshStandardMaterial?x.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||k),A=U&&U.mapping===na?U.image.height:null,H=p[m.type];m.precision!==null&&(f=i.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,j=W!==void 0?W.length:0,K,Y,oe,ce,ge=0;if(T.morphAttributes.position!==void 0&&(ge=1),T.morphAttributes.normal!==void 0&&(ge=2),T.morphAttributes.color!==void 0&&(ge=3),H){let Be=Nn[H];K=Be.vertexShader,Y=Be.fragmentShader}else K=m.vertexShader,Y=m.fragmentShader,l.update(m),oe=l.getVertexShaderID(m),ce=l.getFragmentShaderID(m);let fe=r.getRenderTarget(),Le=r.state.buffers.depth.getReversed(),Oe=y.isInstancedMesh===!0,me=y.isBatchedMesh===!0,he=!!m.map,I=!!m.matcap,V=!!U,$=!!m.aoMap,b=!!m.lightMap,S=!!m.bumpMap,O=!!m.normalMap,L=!!m.displacementMap,w=!!m.emissiveMap,C=!!m.metalnessMap,M=!!m.roughnessMap,E=m.anisotropy>0,F=m.clearcoat>0,G=m.dispersion>0,D=m.iridescence>0,Z=m.sheen>0,q=m.transmission>0,ne=E&&!!m.anisotropyMap,pe=F&&!!m.clearcoatMap,J=F&&!!m.clearcoatNormalMap,re=F&&!!m.clearcoatRoughnessMap,X=D&&!!m.iridescenceMap,ie=D&&!!m.iridescenceThicknessMap,de=Z&&!!m.sheenColorMap,ae=Z&&!!m.sheenRoughnessMap,Me=!!m.specularMap,Ce=!!m.specularColorMap,Re=!!m.specularIntensityMap,Se=q&&!!m.transmissionMap,Te=q&&!!m.thicknessMap,Ue=!!m.gradientMap,Ke=!!m.alphaMap,tt=m.alphaTest>0,qe=!!m.alphaHash,dt=!!m.extensions,Tt=0;m.toneMapped&&(fe!==null&&fe.isXRRenderTarget!==!0||(Tt=r.toneMapping));let z={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:Y,defines:m.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:me,batchingColor:me&&y._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&y.instanceColor!==null,instancingMorph:Oe&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?r.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:gr,alphaToCoverage:!!m.alphaToCoverage,map:he,matcap:I,envMap:V,envMapMode:V&&U.mapping,envMapCubeUVHeight:A,aoMap:$,lightMap:b,bumpMap:S,normalMap:O,displacementMap:d&&L,emissiveMap:w,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:C,roughnessMap:M,anisotropy:E,anisotropyMap:ne,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:J,clearcoatRoughnessMap:re,dispersion:G,iridescence:D,iridescenceMap:X,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:de,sheenRoughnessMap:ae,specularMap:Me,specularColorMap:Ce,specularIntensityMap:Re,transmission:q,transmissionMap:Se,thicknessMap:Te,gradientMap:Ue,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ke,alphaTest:tt,alphaHash:qe,combine:m.combine,mapUv:he&&_(m.map.channel),aoMapUv:$&&_(m.aoMap.channel),lightMapUv:b&&_(m.lightMap.channel),bumpMapUv:S&&_(m.bumpMap.channel),normalMapUv:O&&_(m.normalMap.channel),displacementMapUv:L&&_(m.displacementMap.channel),emissiveMapUv:w&&_(m.emissiveMap.channel),metalnessMapUv:C&&_(m.metalnessMap.channel),roughnessMapUv:M&&_(m.roughnessMap.channel),anisotropyMapUv:ne&&_(m.anisotropyMap.channel),clearcoatMapUv:pe&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:J&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:ae&&_(m.sheenRoughnessMap.channel),specularMapUv:Me&&_(m.specularMap.channel),specularColorMapUv:Ce&&_(m.specularColorMap.channel),specularIntensityMapUv:Re&&_(m.specularIntensityMap.channel),transmissionMapUv:Se&&_(m.transmissionMap.channel),thicknessMapUv:Te&&_(m.thicknessMap.channel),alphaMapUv:Ke&&_(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(O||E),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(he||Ke),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:y.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ge,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Tt,decodeVideoTexture:he&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===wt,decodeVideoTextureEmissive:w&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===wt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:dt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&m.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)v.push(g),v.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(v,m),(function(g,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),g.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=p[m.type],g;if(v){let x=Nn[v];g=Iu.clone(x.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,v){let g;for(let x=0,y=h.length;x<y;x++){let R=h[x];if(R.cacheKey===v){g=R,++g.usedTimes;break}}return g===void 0&&(g=new Wd(r,v,m,s),h.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function qd(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Nc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Oc(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yd),n.length>1&&n.sort(o||Nc),i.length>1&&i.sort(o||Nc)}}}function Zd(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Oc,r.set(e,[i])):t>=n.length?(i=new Oc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Kd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N}}return r[e.id]=t,t}}}var Jd=0;function $d(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qd(r){let e=new Kd,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new N);let i=new N,s=new at,a=new at;return{setup:function(o){let l=0,c=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,d=0,f=0,p=0,_=0,m=0,v=0,g=0,x=0,y=0,R=0;o.sort($d);for(let k=0,U=o.length;k<U;k++){let A=o[k],H=A.color,W=A.intensity,j=A.distance,K=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)l+=H.r*W,c+=H.g*W,h+=H.b*W;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(A.sh.coefficients[Y],W);R++}else if(A.isDirectionalLight){let Y=e.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let oe=A.shadow,ce=t.get(A);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.directionalShadow[u]=ce,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=A.shadow.matrix,m++}n.directional[u]=Y,u++}else if(A.isSpotLight){let Y=e.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(H).multiplyScalar(W),Y.distance=j,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,n.spot[f]=Y;let oe=A.shadow;if(A.map&&(n.spotLightMap[x]=A.map,x++,oe.updateMatrices(A),A.castShadow&&y++),n.spotLightMatrix[f]=oe.matrix,A.castShadow){let ce=t.get(A);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.spotShadow[f]=ce,n.spotShadowMap[f]=K,g++}f++}else if(A.isRectAreaLight){let Y=e.get(A);Y.color.copy(H).multiplyScalar(W),Y.halfWidth.set(.5*A.width,0,0),Y.halfHeight.set(0,.5*A.height,0),n.rectArea[p]=Y,p++}else if(A.isPointLight){let Y=e.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){let oe=A.shadow,ce=t.get(A);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,ce.shadowCameraNear=oe.camera.near,ce.shadowCameraFar=oe.camera.far,n.pointShadow[d]=ce,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=A.shadow.matrix,v++}n.point[d]=Y,d++}else if(A.isHemisphereLight){let Y=e.get(A);Y.skyColor.copy(A.color).multiplyScalar(W),Y.groundColor.copy(A.groundColor).multiplyScalar(W),n.hemi[_]=Y,_++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===f&&T.rectAreaLength===p&&T.hemiLength===_&&T.numDirectionalShadows===m&&T.numPointShadows===v&&T.numSpotShadows===g&&T.numSpotMaps===x&&T.numLightProbes===R||(n.directional.length=u,n.spot.length=f,n.rectArea.length=p,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=R,T.directionalLength=u,T.pointLength=d,T.spotLength=f,T.rectAreaLength=p,T.hemiLength=_,T.numDirectionalShadows=m,T.numPointShadows=v,T.numSpotShadows=g,T.numSpotMaps=x,T.numLightProbes=R,n.version=Jd++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let _=0,m=o.length;_<m;_++){let v=o[_];if(v.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(p),c++}else if(v.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(p),u++}else if(v.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(p),f++}}},state:n}}function Fc(r){let e=new Qd(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function ep(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Fc(r),e.set(t,[s])):n>=i.length?(s=new Fc(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Go=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tp(r,e,t){let n=new kr,i=new xe,s=new xe,a=new Rt,o=new Go({depthPacking:3201}),l=new Wo,c={},h=t.maxTextureSize,u={[Vh]:1,[Tl]:0,[ea]:2},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function g(T,k){let U=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(k,null,U,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(k,null,U,f,_,null)}function x(T,k,U,A){let H=null,W=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)H=W;else if(H=U.isPointLight===!0?l:o,r.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let j=H.uuid,K=k.uuid,Y=c[j];Y===void 0&&(Y={},c[j]=Y);let oe=Y[K];oe===void 0&&(oe=H.clone(),Y[K]=oe,k.addEventListener("dispose",R)),H=oe}return H.visible=k.visible,H.wireframe=k.wireframe,H.side=A===3?k.shadowSide!==null?k.shadowSide:k.side:k.shadowSide!==null?k.shadowSide:u[k.side],H.alphaMap=k.alphaMap,H.alphaTest=k.alphaTest,H.map=k.map,H.clipShadows=k.clipShadows,H.clippingPlanes=k.clippingPlanes,H.clipIntersection=k.clipIntersection,H.displacementMap=k.displacementMap,H.displacementScale=k.displacementScale,H.displacementBias=k.displacementBias,H.wireframeLinewidth=k.wireframeLinewidth,H.linewidth=k.linewidth,U.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(r.properties.get(H).light=U),H}function y(T,k,U,A,H){if(T.visible===!1)return;if(T.layers.test(k.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===3)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let j=e.update(T),K=T.material;if(Array.isArray(K)){let Y=j.groups;for(let oe=0,ce=Y.length;oe<ce;oe++){let ge=Y[oe],fe=K[ge.materialIndex];if(fe&&fe.visible){let Le=x(T,fe,A,H);T.onBeforeShadow(r,T,k,U,j,Le,ge),r.renderBufferDirect(U,null,j,Le,T,ge),T.onAfterShadow(r,T,k,U,j,Le,ge)}}}else if(K.visible){let Y=x(T,K,A,H);T.onBeforeShadow(r,T,k,U,j,Y,null),r.renderBufferDirect(U,null,j,Y,T,null),T.onAfterShadow(r,T,k,U,j,Y,null)}}let W=T.children;for(let j=0,K=W.length;j<K;j++)y(W[j],k,U,A,H)}function R(T){T.target.removeEventListener("dispose",R);for(let k in c){let U=c[k],A=T.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}this.render=function(T,k,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=r.getRenderTarget(),H=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),j=r.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let K=v!==3&&this.type===3,Y=v===3&&this.type!==3;for(let oe=0,ce=T.length;oe<ce;oe++){let ge=T[oe],fe=ge.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;i.copy(fe.mapSize);let Le=fe.getFrameExtents();if(i.multiply(Le),s.copy(fe.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Le.x),i.x=s.x*Le.x,fe.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Le.y),i.y=s.y*Le.y,fe.mapSize.y=s.y)),fe.map===null||K===!0||Y===!0){let me=this.type!==3?{minFilter:Cn,magFilter:Cn}:{};fe.map!==null&&fe.map.dispose(),fe.map=new bn(i.x,i.y,me),fe.map.texture.name=ge.name+".shadowMap",fe.camera.updateProjectionMatrix()}r.setRenderTarget(fe.map),r.clear();let Oe=fe.getViewportCount();for(let me=0;me<Oe;me++){let he=fe.getViewport(me);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),j.viewport(a),fe.updateMatrices(ge,me),n=fe.getFrustum(),y(k,U,fe.camera,ge,this.type)}fe.isPointLightShadow!==!0&&this.type===3&&g(fe,U),fe.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(A,H,W)}}var np={[nu]:1,[ru]:6,[au]:7,[su]:5,[iu]:0,[lu]:2,[cu]:4,[ou]:3};function ip(r,e){let t=new function(){let M=!1,E=new Rt,F=null,G=new Rt(0,0,0,0);return{setMask:function(D){F===D||M||(r.colorMask(D,D,D,D),F=D)},setLocked:function(D){M=D},setClear:function(D,Z,q,ne,pe){pe===!0&&(D*=ne,Z*=ne,q*=ne),E.set(D,Z,q,ne),G.equals(E)===!1&&(r.clearColor(D,Z,q,ne),G.copy(E))},reset:function(){M=!1,F=null,G.set(-1,0,0,0)}}},n=new function(){let M=!1,E=!1,F=null,G=null,D=null;return{setReversed:function(Z){if(E!==Z){let q=e.get("EXT_clip_control");E?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT);let ne=D;D=null,this.setClear(ne)}E=Z},getReversed:function(){return E},setTest:function(Z){Z?V(r.DEPTH_TEST):$(r.DEPTH_TEST)},setMask:function(Z){F===Z||M||(r.depthMask(Z),F=Z)},setFunc:function(Z){if(E&&(Z=np[Z]),G!==Z){switch(Z){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}G=Z}},setLocked:function(Z){M=Z},setClear:function(Z){D!==Z&&(E&&(Z=1-Z),r.clearDepth(Z),D=Z)},reset:function(){M=!1,F=null,G=null,D=null,E=!1}}},i=new function(){let M=!1,E=null,F=null,G=null,D=null,Z=null,q=null,ne=null,pe=null;return{setTest:function(J){M||(J?V(r.STENCIL_TEST):$(r.STENCIL_TEST))},setMask:function(J){E===J||M||(r.stencilMask(J),E=J)},setFunc:function(J,re,X){F===J&&G===re&&D===X||(r.stencilFunc(J,re,X),F=J,G=re,D=X)},setOp:function(J,re,X){Z===J&&q===re&&ne===X||(r.stencilOp(J,re,X),Z=J,q=re,ne=X)},setLocked:function(J){M=J},setClear:function(J){pe!==J&&(r.clearStencil(J),pe=J)},reset:function(){M=!1,E=null,F=null,G=null,D=null,Z=null,q=null,ne=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,_=null,m=null,v=null,g=null,x=null,y=new Xe(0,0,0),R=0,T=!1,k=null,U=null,A=null,H=null,W=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Y=0,oe=r.getParameter(r.VERSION);oe.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(oe)[1]),K=Y>=1):oe.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),K=Y>=2);let ce=null,ge={},fe=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),Oe=new Rt().fromArray(fe),me=new Rt().fromArray(Le);function he(M,E,F,G){let D=new Uint8Array(4),Z=r.createTexture();r.bindTexture(M,Z),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let q=0;q<F;q++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(E,0,r.RGBA,1,1,G,0,r.RGBA,r.UNSIGNED_BYTE,D):r.texImage2D(E+q,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,D);return Z}let I={};function V(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function $(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}I[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),I[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),I[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),V(r.DEPTH_TEST),n.setFunc(3),L(!1),w(1),V(r.CULL_FACE),O(0);let b={[Ri]:r.FUNC_ADD,[Hh]:r.FUNC_SUBTRACT,[Gh]:r.FUNC_REVERSE_SUBTRACT};b[103]=r.MIN,b[104]=r.MAX;let S={[Wh]:r.ZERO,[ta]:r.ONE,[jh]:r.SRC_COLOR,[$a]:r.SRC_ALPHA,[Jh]:r.SRC_ALPHA_SATURATE,[Zh]:r.DST_COLOR,[qh]:r.DST_ALPHA,[Xh]:r.ONE_MINUS_SRC_COLOR,[Qa]:r.ONE_MINUS_SRC_ALPHA,[Kh]:r.ONE_MINUS_DST_COLOR,[Yh]:r.ONE_MINUS_DST_ALPHA,[$h]:r.CONSTANT_COLOR,[Qh]:r.ONE_MINUS_CONSTANT_COLOR,[eu]:r.CONSTANT_ALPHA,[tu]:r.ONE_MINUS_CONSTANT_ALPHA};function O(M,E,F,G,D,Z,q,ne,pe,J){if(M!==0){if(d===!1&&(V(r.BLEND),d=!0),M===5)D=D||E,Z=Z||F,q=q||G,E===p&&D===v||(r.blendEquationSeparate(b[E],b[D]),p=E,v=D),F===_&&G===m&&Z===g&&q===x||(r.blendFuncSeparate(S[F],S[G],S[Z],S[q]),_=F,m=G,g=Z,x=q),ne.equals(y)!==!1&&pe===R||(r.blendColor(ne.r,ne.g,ne.b,pe),y.copy(ne),R=pe),f=M,T=!1;else if(M!==f||J!==T){if(p===Ri&&v===Ri||(r.blendEquation(r.FUNC_ADD),p=Ri,v=Ri),J)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}_=null,m=null,g=null,x=null,y.set(0,0,0),R=0,f=M,T=J}}else d===!0&&($(r.BLEND),d=!1)}function L(M){k!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),k=M)}function w(M){M!==0?(V(r.CULL_FACE),M!==U&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):$(r.CULL_FACE),U=M}function C(M,E,F){M?(V(r.POLYGON_OFFSET_FILL),H===E&&W===F||(r.polygonOffset(E,F),H=E,W=F)):$(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:V,disable:$,bindFramebuffer:function(M,E){return l[M]!==E&&(r.bindFramebuffer(M,E),l[M]=E,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=E),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=E),!0)},drawBuffers:function(M,E){let F=h,G=!1;if(M){F=c.get(E),F===void 0&&(F=[],c.set(E,F));let D=M.textures;if(F.length!==D.length||F[0]!==r.COLOR_ATTACHMENT0){for(let Z=0,q=D.length;Z<q;Z++)F[Z]=r.COLOR_ATTACHMENT0+Z;F.length=D.length,G=!0}}else F[0]!==r.BACK&&(F[0]=r.BACK,G=!0);G&&r.drawBuffers(F)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:O,setMaterial:function(M,E){M.side===2?$(r.CULL_FACE):V(r.CULL_FACE);let F=M.side===1;E&&(F=!F),L(F),M.blending===1&&M.transparent===!1?O(0):O(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let G=M.stencilWrite;i.setTest(G),G&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),C(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?V(r.SAMPLE_ALPHA_TO_COVERAGE):$(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:w,setLineWidth:function(M){M!==A&&(K&&r.lineWidth(M),A=M)},setPolygonOffset:C,setScissorTest:function(M){M?V(r.SCISSOR_TEST):$(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+j-1),ce!==M&&(r.activeTexture(M),ce=M)},bindTexture:function(M,E,F){F===void 0&&(F=ce===null?r.TEXTURE0+j-1:ce);let G=ge[F];G===void 0&&(G={type:void 0,texture:void 0},ge[F]=G),G.type===M&&G.texture===E||(ce!==F&&(r.activeTexture(F),ce=F),r.bindTexture(M,E||I[M]),G.type=M,G.texture=E)},unbindTexture:function(){let M=ge[ce];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,E){let F=a.get(E);F===void 0&&(F=new WeakMap,a.set(E,F));let G=F.get(M);G===void 0&&(G=r.getUniformBlockIndex(E,M.name),F.set(M,G))},uniformBlockBinding:function(M,E){let F=a.get(E).get(M);s.get(E)!==F&&(r.uniformBlockBinding(E,F,M.__bindingPointIndex),s.set(E,F))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){Oe.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),Oe.copy(M))},viewport:function(M){me.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),me.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ce=null,ge={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,_=null,m=null,v=null,g=null,x=null,y=new Xe(0,0,0),R=0,T=!1,k=null,U=null,A=null,H=null,W=null,Oe.set(0,0,r.canvas.width,r.canvas.height),me.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Bc(r,e,t,n){let i=(function(s){switch(s){case pi:case Qc:return{byteLength:1,components:1};case Or:case eh:case Zr:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Li:case Al:case $n:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case nh:case rh:return r*e;case sh:return r*e*2;case ah:case Pl:return r*e/i.components*i.byteLength;case oh:case Ll:return r*e*2/i.components*i.byteLength;case ih:return r*e*3/i.components*i.byteLength;case On:case Il:return r*e*4/i.components*i.byteLength;case As:case Rs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Ps:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ro:case ao:return Math.max(r,16)*Math.max(e,8)/4;case io:case so:return Math.max(r,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ls:case Eo:case To:return Math.ceil(r/4)*Math.ceil(e/4)*16;case lh:case Ao:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ro:case Co:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,S){return f?new OffscreenCanvas(b,S):Us("canvas")}function _(b,S,O){let L=1,w=$(b);if((w.width>O||w.height>O)&&(L=O/Math.max(w.width,w.height)),L<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let C=Math.floor(L*w.width),M=Math.floor(L*w.height);u===void 0&&(u=p(C,M));let E=S?p(C,M):u;return E.width=C,E.height=M,E.getContext("2d").drawImage(b,0,0,C,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+C+"x"+M+")."),E}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),b}return b}function m(b){return b.generateMipmaps}function v(b){r.generateMipmap(b)}function g(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(b,S,O,L,w=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let C=S;if(S===r.RED&&(O===r.FLOAT&&(C=r.R32F),O===r.HALF_FLOAT&&(C=r.R16F),O===r.UNSIGNED_BYTE&&(C=r.R8)),S===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.R8UI),O===r.UNSIGNED_SHORT&&(C=r.R16UI),O===r.UNSIGNED_INT&&(C=r.R32UI),O===r.BYTE&&(C=r.R8I),O===r.SHORT&&(C=r.R16I),O===r.INT&&(C=r.R32I)),S===r.RG&&(O===r.FLOAT&&(C=r.RG32F),O===r.HALF_FLOAT&&(C=r.RG16F),O===r.UNSIGNED_BYTE&&(C=r.RG8)),S===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RG8UI),O===r.UNSIGNED_SHORT&&(C=r.RG16UI),O===r.UNSIGNED_INT&&(C=r.RG32UI),O===r.BYTE&&(C=r.RG8I),O===r.SHORT&&(C=r.RG16I),O===r.INT&&(C=r.RG32I)),S===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RGB8UI),O===r.UNSIGNED_SHORT&&(C=r.RGB16UI),O===r.UNSIGNED_INT&&(C=r.RGB32UI),O===r.BYTE&&(C=r.RGB8I),O===r.SHORT&&(C=r.RGB16I),O===r.INT&&(C=r.RGB32I)),S===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),O===r.UNSIGNED_INT&&(C=r.RGBA32UI),O===r.BYTE&&(C=r.RGBA8I),O===r.SHORT&&(C=r.RGBA16I),O===r.INT&&(C=r.RGBA32I)),S===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),S===r.RGBA){let M=w?ia:mt.getTransfer(L);O===r.FLOAT&&(C=r.RGBA32F),O===r.HALF_FLOAT&&(C=r.RGBA16F),O===r.UNSIGNED_BYTE&&(C=M===wt?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(b,S){let O;return b?S===null||S===Li||S===or?O=r.DEPTH24_STENCIL8:S===$n?O=r.DEPTH32F_STENCIL8:S===Or&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===or?O=r.DEPTH_COMPONENT24:S===$n?O=r.DEPTH_COMPONENT32F:S===Or&&(O=r.DEPTH_COMPONENT16),O}function R(b,S){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Cn&&b.minFilter!==Jn?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function T(b){let S=b.target;S.removeEventListener("dispose",T),(function(O){let L=n.get(O);if(L.__webglInit===void 0)return;let w=O.source,C=d.get(w);if(C){let M=C[L.__cacheKey];M.usedTimes--,M.usedTimes===0&&U(O),Object.keys(C).length===0&&d.delete(w)}n.remove(O)})(S),S.isVideoTexture&&h.delete(S)}function k(b){let S=b.target;S.removeEventListener("dispose",k),(function(O){let L=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(L.__webglFramebuffer[C]))for(let M=0;M<L.__webglFramebuffer[C].length;M++)r.deleteFramebuffer(L.__webglFramebuffer[C][M]);else r.deleteFramebuffer(L.__webglFramebuffer[C]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[C])}else{if(Array.isArray(L.__webglFramebuffer))for(let C=0;C<L.__webglFramebuffer.length;C++)r.deleteFramebuffer(L.__webglFramebuffer[C]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let C=0;C<L.__webglColorRenderbuffer.length;C++)L.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[C]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let w=O.textures;for(let C=0,M=w.length;C<M;C++){let E=n.get(w[C]);E.__webglTexture&&(r.deleteTexture(E.__webglTexture),a.memory.textures--),n.remove(w[C])}n.remove(O)})(S)}function U(b){let S=n.get(b);r.deleteTexture(S.__webglTexture);let O=b.source;delete d.get(O)[S.__cacheKey],a.memory.textures--}let A=0;function H(b,S){let O=n.get(b);if(b.isVideoTexture&&(function(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let L=b.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void ce(O,b,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+S)}let W={[Ur]:r.REPEAT,[Nr]:r.CLAMP_TO_EDGE,[no]:r.MIRRORED_REPEAT},j={[Cn]:r.NEAREST,[hu]:r.NEAREST_MIPMAP_NEAREST,[Qr]:r.NEAREST_MIPMAP_LINEAR,[Jn]:r.LINEAR,[xa]:r.LINEAR_MIPMAP_NEAREST,[er]:r.LINEAR_MIPMAP_LINEAR},K={[uu]:r.NEVER,[_u]:r.ALWAYS,[du]:r.LESS,[fu]:r.LEQUAL,[pu]:r.EQUAL,[vu]:r.GEQUAL,[mu]:r.GREATER,[gu]:r.NOTEQUAL};function Y(b,S){if(S.type!==$n||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Jn&&S.magFilter!==xa&&S.magFilter!==Qr&&S.magFilter!==er&&S.minFilter!==Jn&&S.minFilter!==xa&&S.minFilter!==Qr&&S.minFilter!==er||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,W[S.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,W[S.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,W[S.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,j[S.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Cn||S.minFilter!==Qr&&S.minFilter!==er||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function oe(b,S){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",T));let L=S.source,w=d.get(L);w===void 0&&(w={},d.set(L,w));let C=(function(M){let E=[];return E.push(M.wrapS),E.push(M.wrapT),E.push(M.wrapR||0),E.push(M.magFilter),E.push(M.minFilter),E.push(M.anisotropy),E.push(M.internalFormat),E.push(M.format),E.push(M.type),E.push(M.generateMipmaps),E.push(M.premultiplyAlpha),E.push(M.flipY),E.push(M.unpackAlignment),E.push(M.colorSpace),E.join()})(S);if(C!==b.__cacheKey){w[C]===void 0&&(w[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),w[C].usedTimes++;let M=w[b.__cacheKey];M!==void 0&&(w[b.__cacheKey].usedTimes--,M.usedTimes===0&&U(S)),b.__cacheKey=C,b.__webglTexture=w[C].texture}return O}function ce(b,S,O){let L=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=r.TEXTURE_3D);let w=oe(b,S),C=S.source;t.bindTexture(L,b.__webglTexture,r.TEXTURE0+O);let M=n.get(C);if(C.version!==M.__version||w===!0){t.activeTexture(r.TEXTURE0+O);let E=mt.getPrimaries(mt.workingColorSpace),F=S.colorSpace===$i?null:mt.getPrimaries(S.colorSpace),G=S.colorSpace===$i||E===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let D=_(S.image,!1,i.maxTextureSize);D=V(S,D);let Z=s.convert(S.format,S.colorSpace),q=s.convert(S.type),ne,pe=x(S.internalFormat,Z,q,S.colorSpace,S.isVideoTexture);Y(L,S);let J=S.mipmaps,re=S.isVideoTexture!==!0,X=M.__version===void 0||w===!0,ie=C.dataReady,de=R(S,D);if(S.isDepthTexture)pe=y(S.format===lr,S.type),X&&(re?t.texStorage2D(r.TEXTURE_2D,1,pe,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,pe,D.width,D.height,0,Z,q,null));else if(S.isDataTexture)if(J.length>0){re&&X&&t.texStorage2D(r.TEXTURE_2D,de,pe,J[0].width,J[0].height);for(let ae=0,Me=J.length;ae<Me;ae++)ne=J[ae],re?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ne.width,ne.height,Z,q,ne.data):t.texImage2D(r.TEXTURE_2D,ae,pe,ne.width,ne.height,0,Z,q,ne.data);S.generateMipmaps=!1}else re?(X&&t.texStorage2D(r.TEXTURE_2D,de,pe,D.width,D.height),ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,D.width,D.height,Z,q,D.data)):t.texImage2D(r.TEXTURE_2D,0,pe,D.width,D.height,0,Z,q,D.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){re&&X&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,pe,J[0].width,J[0].height,D.depth);for(let ae=0,Me=J.length;ae<Me;ae++)if(ne=J[ae],S.format!==On)if(Z!==null)if(re){if(ie)if(S.layerUpdates.size>0){let Ce=Bc(ne.width,ne.height,S.format,S.type);for(let Re of S.layerUpdates){let Se=ne.data.subarray(Re*Ce/ne.data.BYTES_PER_ELEMENT,(Re+1)*Ce/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Re,ne.width,ne.height,1,Z,Se)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,ne.width,ne.height,D.depth,Z,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,pe,ne.width,ne.height,D.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,ne.width,ne.height,D.depth,Z,q,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,pe,ne.width,ne.height,D.depth,0,Z,q,ne.data)}else{re&&X&&t.texStorage2D(r.TEXTURE_2D,de,pe,J[0].width,J[0].height);for(let ae=0,Me=J.length;ae<Me;ae++)ne=J[ae],S.format!==On?Z!==null?re?ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,ne.width,ne.height,Z,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ne.width,ne.height,Z,q,ne.data):t.texImage2D(r.TEXTURE_2D,ae,pe,ne.width,ne.height,0,Z,q,ne.data)}else if(S.isDataArrayTexture)if(re){if(X&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,pe,D.width,D.height,D.depth),ie)if(S.layerUpdates.size>0){let ae=Bc(D.width,D.height,S.format,S.type);for(let Me of S.layerUpdates){let Ce=D.data.subarray(Me*ae/D.data.BYTES_PER_ELEMENT,(Me+1)*ae/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Me,D.width,D.height,1,Z,q,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,Z,q,D.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,D.width,D.height,D.depth,0,Z,q,D.data);else if(S.isData3DTexture)re?(X&&t.texStorage3D(r.TEXTURE_3D,de,pe,D.width,D.height,D.depth),ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,Z,q,D.data)):t.texImage3D(r.TEXTURE_3D,0,pe,D.width,D.height,D.depth,0,Z,q,D.data);else if(S.isFramebufferTexture){if(X)if(re)t.texStorage2D(r.TEXTURE_2D,de,pe,D.width,D.height);else{let ae=D.width,Me=D.height;for(let Ce=0;Ce<de;Ce++)t.texImage2D(r.TEXTURE_2D,Ce,pe,ae,Me,0,Z,q,null),ae>>=1,Me>>=1}}else if(J.length>0){if(re&&X){let ae=$(J[0]);t.texStorage2D(r.TEXTURE_2D,de,pe,ae.width,ae.height)}for(let ae=0,Me=J.length;ae<Me;ae++)ne=J[ae],re?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Z,q,ne):t.texImage2D(r.TEXTURE_2D,ae,pe,Z,q,ne);S.generateMipmaps=!1}else if(re){if(X){let ae=$(D);t.texStorage2D(r.TEXTURE_2D,de,pe,ae.width,ae.height)}ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Z,q,D)}else t.texImage2D(r.TEXTURE_2D,0,pe,Z,q,D);m(S)&&v(L),M.__version=C.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ge(b,S,O,L,w,C){let M=s.convert(O.format,O.colorSpace),E=s.convert(O.type),F=x(O.internalFormat,M,E,O.colorSpace),G=n.get(S),D=n.get(O);if(D.__renderTarget=S,!G.__hasExternalTextures){let Z=Math.max(1,S.width>>C),q=Math.max(1,S.height>>C);w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY?t.texImage3D(w,C,F,Z,q,S.depth,0,M,E,null):t.texImage2D(w,C,F,Z,q,0,M,E,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),I(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,w,D.__webglTexture,0,he(S)):(w===r.TEXTURE_2D||w>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&w<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,w,D.__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function fe(b,S,O){if(r.bindRenderbuffer(r.RENDERBUFFER,b),S.depthBuffer){let L=S.depthTexture,w=L&&L.isDepthTexture?L.type:null,C=y(S.stencilBuffer,w),M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,E=he(S);I(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,E,C,S.width,S.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,E,C,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,C,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,b)}else{let L=S.textures;for(let w=0;w<L.length;w++){let C=L[w],M=s.convert(C.format,C.colorSpace),E=s.convert(C.type),F=x(C.internalFormat,M,E,C.colorSpace),G=he(S);O&&I(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,G,F,S.width,S.height):I(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,G,F,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,F,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Le(b){let S=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let L=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let w=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",w)};L.addEventListener("dispose",w),S.__depthDisposeCallback=w}S.__boundDepthTexture=L}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=n.get(w.depthTexture);C.__renderTarget=w,C.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let M=C.__webglTexture,E=he(w);if(w.depthTexture.format===Fr)I(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,E):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(w.depthTexture.format!==lr)throw new Error("Unknown depthTexture format");I(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,E):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(S.__webglFramebuffer,b)}else if(O){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=r.createRenderbuffer(),fe(S.__webglDepthbuffer[L],b,!1);else{let w=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=S.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,w,r.RENDERBUFFER,C)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),fe(S.__webglDepthbuffer,b,!1);else{let L=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,w)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Oe=[],me=[];function he(b){return Math.min(i.maxSamples,b.samples)}function I(b){let S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function V(b,S){let O=b.colorSpace,L=b.format,w=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==gr&&O!==$i&&(mt.getTransfer(O)===wt?L===On&&w===pi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function $(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=A;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),A+=1,b},this.resetTextureUnits=function(){A=0},this.setTexture2D=H,this.setTexture2DArray=function(b,S){let O=n.get(b);b.version>0&&O.__version!==b.version?ce(O,b,S):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(b,S){let O=n.get(b);b.version>0&&O.__version!==b.version?ce(O,b,S):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(b,S){let O=n.get(b);b.version>0&&O.__version!==b.version?(function(L,w,C){if(w.image.length!==6)return;let M=oe(L,w),E=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+C);let F=n.get(E);if(E.version!==F.__version||M===!0){t.activeTexture(r.TEXTURE0+C);let G=mt.getPrimaries(mt.workingColorSpace),D=w.colorSpace===$i?null:mt.getPrimaries(w.colorSpace),Z=w.colorSpace===$i||G===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let q=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let Se=0;Se<6;Se++)pe[Se]=q||ne?ne?w.image[Se].image:w.image[Se]:_(w.image[Se],!0,i.maxCubemapSize),pe[Se]=V(w,pe[Se]);let J=pe[0],re=s.convert(w.format,w.colorSpace),X=s.convert(w.type),ie=x(w.internalFormat,re,X,w.colorSpace),de=w.isVideoTexture!==!0,ae=F.__version===void 0||M===!0,Me=E.dataReady,Ce,Re=R(w,J);if(Y(r.TEXTURE_CUBE_MAP,w),q){de&&ae&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ie,J.width,J.height);for(let Se=0;Se<6;Se++){Ce=pe[Se].mipmaps;for(let Te=0;Te<Ce.length;Te++){let Ue=Ce[Te];w.format!==On?re!==null?de?Me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te,0,0,Ue.width,Ue.height,re,Ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te,ie,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te,0,0,Ue.width,Ue.height,re,X,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te,ie,Ue.width,Ue.height,0,re,X,Ue.data)}}}else{if(Ce=w.mipmaps,de&&ae){Ce.length>0&&Re++;let Se=$(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ie,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(ne){de?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,pe[Se].width,pe[Se].height,re,X,pe[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,pe[Se].width,pe[Se].height,0,re,X,pe[Se].data);for(let Te=0;Te<Ce.length;Te++){let Ue=Ce[Te].image[Se].image;de?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te+1,0,0,Ue.width,Ue.height,re,X,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te+1,ie,Ue.width,Ue.height,0,re,X,Ue.data)}}else{de?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re,X,pe[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,re,X,pe[Se]);for(let Te=0;Te<Ce.length;Te++){let Ue=Ce[Te];de?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te+1,0,0,re,X,Ue.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te+1,ie,re,X,Ue.image[Se])}}}m(w)&&v(r.TEXTURE_CUBE_MAP),F.__version=E.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version})(O,b,S):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(b,S,O){let L=n.get(b);S!==void 0&&ge(L.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Le(b)},this.setupRenderTarget=function(b){let S=b.texture,O=n.get(b),L=n.get(S);b.addEventListener("dispose",k);let w=b.textures,C=b.isWebGLCubeRenderTarget===!0,M=w.length>1;if(M||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=S.version,a.memory.textures++),C){O.__webglFramebuffer=[];for(let E=0;E<6;E++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[E]=[];for(let F=0;F<S.mipmaps.length;F++)O.__webglFramebuffer[E][F]=r.createFramebuffer()}else O.__webglFramebuffer[E]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let E=0;E<S.mipmaps.length;E++)O.__webglFramebuffer[E]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(M)for(let E=0,F=w.length;E<F;E++){let G=n.get(w[E]);G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&I(b)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let E=0;E<w.length;E++){let F=w[E];O.__webglColorRenderbuffer[E]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[E]);let G=s.convert(F.format,F.colorSpace),D=s.convert(F.type),Z=x(F.internalFormat,G,D,F.colorSpace,b.isXRRenderTarget===!0),q=he(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,Z,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+E,r.RENDERBUFFER,O.__webglColorRenderbuffer[E])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),fe(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),Y(r.TEXTURE_CUBE_MAP,S);for(let E=0;E<6;E++)if(S.mipmaps&&S.mipmaps.length>0)for(let F=0;F<S.mipmaps.length;F++)ge(O.__webglFramebuffer[E][F],b,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+E,F);else ge(O.__webglFramebuffer[E],b,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);m(S)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let E=0,F=w.length;E<F;E++){let G=w[E],D=n.get(G);t.bindTexture(r.TEXTURE_2D,D.__webglTexture),Y(r.TEXTURE_2D,G),ge(O.__webglFramebuffer,b,G,r.COLOR_ATTACHMENT0+E,r.TEXTURE_2D,0),m(G)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let E=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(E=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(E,L.__webglTexture),Y(E,S),S.mipmaps&&S.mipmaps.length>0)for(let F=0;F<S.mipmaps.length;F++)ge(O.__webglFramebuffer[F],b,S,r.COLOR_ATTACHMENT0,E,F);else ge(O.__webglFramebuffer,b,S,r.COLOR_ATTACHMENT0,E,0);m(S)&&v(E),t.unbindTexture()}b.depthBuffer&&Le(b)},this.updateRenderTargetMipmap=function(b){let S=b.textures;for(let O=0,L=S.length;O<L;O++){let w=S[O];if(m(w)){let C=g(b),M=n.get(w).__webglTexture;t.bindTexture(C,M),v(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(I(b)===!1){let S=b.textures,O=b.width,L=b.height,w=r.COLOR_BUFFER_BIT,C=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(b),E=S.length>1;if(E)for(let F=0;F<S.length;F++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let F=0;F<S.length;F++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(w|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(w|=r.STENCIL_BUFFER_BIT)),E){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[F]);let G=n.get(S[F]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,G,0)}r.blitFramebuffer(0,0,O,L,0,0,O,L,w,r.NEAREST),l===!0&&(Oe.length=0,me.length=0,Oe.push(r.COLOR_ATTACHMENT0+F),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Oe.push(C),me.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,me)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),E)for(let F=0;F<S.length;F++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,M.__webglColorRenderbuffer[F]);let G=n.get(S[F]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,G,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let S=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=I}function sp(r,e){return{convert:function(t,n=""){let i,s=mt.getTransfer(n);if(t===pi)return r.UNSIGNED_BYTE;if(t===Rl)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Cl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===th)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Qc)return r.BYTE;if(t===eh)return r.SHORT;if(t===Or)return r.UNSIGNED_SHORT;if(t===Al)return r.INT;if(t===Li)return r.UNSIGNED_INT;if(t===$n)return r.FLOAT;if(t===Zr)return r.HALF_FLOAT;if(t===nh)return r.ALPHA;if(t===ih)return r.RGB;if(t===On)return r.RGBA;if(t===rh)return r.LUMINANCE;if(t===sh)return r.LUMINANCE_ALPHA;if(t===Fr)return r.DEPTH_COMPONENT;if(t===lr)return r.DEPTH_STENCIL;if(t===ah)return r.RED;if(t===Pl)return r.RED_INTEGER;if(t===oh)return r.RG;if(t===Ll)return r.RG_INTEGER;if(t===Il)return r.RGBA_INTEGER;if(t===As||t===Rs||t===Cs||t===Ps)if(s===wt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===As)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Rs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Cs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ps)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===As)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Rs)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Cs)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ps)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===io||t===ro||t===so||t===ao){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===io)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ro)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===so)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ao)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===oo||t===lo||t===co){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===oo||t===lo)return s===wt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===co)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===ho||t===uo||t===po||t===fo||t===mo||t===go||t===vo||t===_o||t===xo||t===yo||t===Mo||t===bo||t===So||t===wo){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===ho)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===uo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===po)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===fo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===mo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===go)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===vo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===_o)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===xo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===yo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Mo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===bo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===So)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===wo)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ls||t===Eo||t===To){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Ls)return s===wt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Eo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===To)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lh||t===Ao||t===Ro||t===Co){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Ls)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Ao)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ro)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Co)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===or?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var jo=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Fn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),v=this._getHandJoint(c,_);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new yn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qo=class extends ei{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=new Xo,m=t.getContextAttributes(),v=null,g=null,x=[],y=[],R=new xe,T=null,k=new dn;k.viewport=new Rt;let U=new dn;U.viewport=new Rt;let A=[k,U],H=new jo,W=null,j=null;function K(me){let he=y.indexOf(me.inputSource);if(he===-1)return;let I=x[he];I!==void 0&&(I.update(me.inputSource,me.frame,c||a),I.dispatchEvent({type:me.type,data:me.inputSource}))}function Y(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",oe);for(let me=0;me<x.length;me++){let he=y[me];he!==null&&(y[me]=null,x[me].disconnect(he))}W=null,j=null,_.reset(),e.setRenderTarget(v),f=null,d=null,u=null,i=null,g=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}function oe(me){for(let he=0;he<me.removed.length;he++){let I=me.removed[he],V=y.indexOf(I);V>=0&&(y[V]=null,x[V].disconnect(I))}for(let he=0;he<me.added.length;he++){let I=me.added[he],V=y.indexOf(I);if(V===-1){for(let b=0;b<x.length;b++){if(b>=y.length){y.push(I),V=b;break}if(y[b]===null){y[b]=I,V=b;break}}if(V===-1)break}let $=x[V];$&&$.connect(I)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let he=x[me];return he===void 0&&(he=new Lr,x[me]=he),he.getTargetRaySpace()},this.getControllerGrip=function(me){let he=x[me];return he===void 0&&(he=new Lr,x[me]=he),he.getGripSpace()},this.getHand=function(me){let he=x[me];return he===void 0&&(he=new Lr,x[me]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(me){s=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){o=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(me){c=me},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(me){if(i=me,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",oe),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new bn(f.framebufferWidth,f.framebufferHeight,{format:On,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let he=null,I=null,V=null;m.depth&&(V=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?lr:Fr,I=m.stencil?or:Li);let $={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer($),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new bn(d.textureWidth,d.textureHeight,{format:On,type:pi,depthTexture:new ks(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let ce=new N,ge=new N;function fe(me,he){he===null?me.matrixWorld.copy(me.matrix):me.matrixWorld.multiplyMatrices(he.matrixWorld,me.matrix),me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(i===null)return;let he=me.near,I=me.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(I=_.depthFar)),H.near=U.near=k.near=he,H.far=U.far=k.far=I,W===H.near&&j===H.far||(i.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,j=H.far),k.layers.mask=2|me.layers.mask,U.layers.mask=4|me.layers.mask,H.layers.mask=k.layers.mask|U.layers.mask;let V=me.parent,$=H.cameras;fe(H,V);for(let b=0;b<$.length;b++)fe($[b],V);$.length===2?(function(b,S,O){ce.setFromMatrixPosition(S.matrixWorld),ge.setFromMatrixPosition(O.matrixWorld);let L=ce.distanceTo(ge),w=S.projectionMatrix.elements,C=O.projectionMatrix.elements,M=w[14]/(w[10]-1),E=w[14]/(w[10]+1),F=(w[9]+1)/w[5],G=(w[9]-1)/w[5],D=(w[8]-1)/w[0],Z=(C[8]+1)/C[0],q=M*D,ne=M*Z,pe=L/(-D+Z),J=pe*-D;if(S.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(J),b.translateZ(pe),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),w[10]===-1)b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let re=M+pe,X=E+pe,ie=q-J,de=ne+(L-J),ae=F*E/X*re,Me=G*E/X*re;b.projectionMatrix.makePerspective(ie,de,ae,Me,re,X),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(H,k,U):H.projectionMatrix.copy(k.projectionMatrix),(function(b,S,O){O===null?b.matrix.copy(S.matrixWorld):(b.matrix.copy(O.matrixWorld),b.matrix.invert(),b.matrix.multiply(S.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*Br*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(me,H,V)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(me){l=me,d!==null&&(d.fixedFoveation=me),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=me)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)};let Le=null,Oe=new dh;Oe.setAnimationLoop((function(me,he){if(h=he.getViewerPose(c||a),p=he,h!==null){let I=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let V=!1;I.length!==H.cameras.length&&(H.cameras.length=0,V=!0);for(let b=0;b<I.length;b++){let S=I[b],O=null;if(f!==null)O=f.getViewport(S);else{let w=u.getViewSubImage(d,S);O=w.viewport,b===0&&(e.setRenderTargetTextures(g,w.colorTexture,d.ignoreDepthValues?void 0:w.depthStencilTexture),e.setRenderTarget(g))}let L=A[b];L===void 0&&(L=new dn,L.layers.enable(b),L.viewport=new Rt,A[b]=L),L.matrix.fromArray(S.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(S.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(O.x,O.y,O.width,O.height),b===0&&(H.matrix.copy(L.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),V===!0&&H.cameras.push(L)}let $=i.enabledFeatures;if($&&$.includes("depth-sensing")){let b=u.getDepthInformation(I[0]);b&&b.isValid&&b.texture&&_.init(e,b,i.renderState)}}for(let I=0;I<x.length;I++){let V=y[I],$=x[I];V!==null&&$!==void 0&&$.update(V,he,c||a)}Le&&Le(me,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null})),this.setAnimationLoop=function(me){Le=me},this.dispose=function(){}}},Ti=new kn,op=new at;function lp(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Ti.copy(l),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),i.envMapRotation.value.setFromMatrix4(op.makeRotationFromEuler(Ti)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,uh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function cp(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let _=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let v=p[m];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return p[m]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let f=d.program;n.uniformBlockBinding(u,f)},update:function(u,d){let f=i[u.id];f===void 0&&((function(m){let v=m.uniforms,g=0,x=16;for(let R=0,T=v.length;R<T;R++){let k=Array.isArray(v[R])?v[R]:[v[R]];for(let U=0,A=k.length;U<A;U++){let H=k[U],W=Array.isArray(H.value)?H.value:[H.value];for(let j=0,K=W.length;j<K;j++){let Y=c(W[j]),oe=g%x,ce=oe%Y.boundary,ge=oe+ce;g+=ce,ge!==0&&x-ge<Y.storage&&(g+=x-ge),H.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=g,g+=Y.storage}}}let y=g%x;y>0&&(g+=x-y),m.__size=g,m.__cache={}})(u),f=(function(m){let v=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let g=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,g),g})(u),i[u.id]=f,u.addEventListener("dispose",h));let p=d.program;n.updateUBOMapping(u,p);let _=e.render.frame;s[u.id]!==_&&((function(m){let v=i[m.id],g=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,R=g.length;y<R;y++){let T=Array.isArray(g[y])?g[y]:[g[y]];for(let k=0,U=T.length;k<U;k++){let A=T[k];if(l(A,y,k,x)===!0){let H=A.__offset,W=Array.isArray(A.value)?A.value:[A.value],j=0;for(let K=0;K<W.length;K++){let Y=W[K],oe=c(Y);typeof Y=="number"||typeof Y=="boolean"?(A.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,H+j,A.__data)):Y.isMatrix3?(A.__data[0]=Y.elements[0],A.__data[1]=Y.elements[1],A.__data[2]=Y.elements[2],A.__data[3]=0,A.__data[4]=Y.elements[3],A.__data[5]=Y.elements[4],A.__data[6]=Y.elements[5],A.__data[7]=0,A.__data[8]=Y.elements[6],A.__data[9]=Y.elements[7],A.__data[10]=Y.elements[8],A.__data[11]=0):(Y.toArray(A.__data,j),j+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Vs=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),_=new Int32Array(4),m=null,v=null,g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=0,this.toneMappingExposure=1;let y=this,R=!1,T=0,k=0,U=null,A=-1,H=null,W=new Rt,j=new Rt,K=null,Y=new Xe(0),oe=0,ce=t.width,ge=t.height,fe=1,Le=null,Oe=null,me=new Rt(0,0,ce,ge),he=new Rt(0,0,ce,ge),I=!1,V=new kr,$=!1,b=!1,S=new at,O=new at,L=new N,w=new Rt,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function E(){return U===null?fe:1}let F,G,D,Z,q,ne,pe,J,re,X,ie,de,ae,Me,Ce,Re,Se,Te,Ue,Ke,tt,qe,dt,Tt,z=n;function Be(P,Q){return t.getContext(P,Q)}try{let P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",ot,!1),z===null){let Q="webgl2";if(z=Be(Q,P),z===null)throw Be(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}function je(){F=new Wu(z),F.init(),qe=new sp(z,F),G=new ku(z,F,e,qe),D=new ip(z,F),G.reverseDepthBuffer&&d&&D.buffers.depth.setReversed(!0),Z=new qu(z),q=new qd,ne=new rp(z,F,D,q,G,qe,Z),pe=new Hu(y),J=new Gu(y),re=new Nu(z),dt=new Bu(z,re),X=new ju(z,re,Z,dt),ie=new Zu(z,X,re,Z),Ue=new Yu(z,G,ne),Re=new Vu(q),de=new Xd(y,pe,J,F,G,dt,Re),ae=new lp(y,q),Me=new Zd,Ce=new ep(F),Te=new Fu(y,pe,J,D,ie,f,l),Se=new tp(y,ie,G),Tt=new cp(z,Z,G,D),Ke=new zu(z,F,Z),tt=new Xu(z,F,Z),Z.programs=de.programs,y.capabilities=G,y.extensions=F,y.properties=q,y.renderLists=Me,y.shadowMap=Se,y.state=D,y.info=Z}je();let De=new qo(y,z);function pt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let P=Z.autoReset,Q=Se.enabled,te=Se.autoUpdate,ve=Se.needsUpdate,ee=Se.type;je(),Z.autoReset=P,Se.enabled=Q,Se.autoUpdate=te,Se.needsUpdate=ve,Se.type=ee}function ot(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Je(P){let Q=P.target;Q.removeEventListener("dispose",Je),(function(te){(function(ve){let ee=q.get(ve).programs;ee!==void 0&&(ee.forEach((function(ye){de.releaseProgram(ye)})),ve.isShaderMaterial&&de.releaseShaderCache(ve))})(te),q.remove(te)})(Q)}function $e(P,Q,te){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,cn(P,Q,te),P.side=0,P.needsUpdate=!0,cn(P,Q,te),P.side=2):cn(P,Q,te)}this.xr=De,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=F.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=F.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(P){P!==void 0&&(fe=P,this.setSize(ce,ge,!1))},this.getSize=function(P){return P.set(ce,ge)},this.setSize=function(P,Q,te=!0){De.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ce=P,ge=Q,t.width=Math.floor(P*fe),t.height=Math.floor(Q*fe),te===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),this.setViewport(0,0,P,Q))},this.getDrawingBufferSize=function(P){return P.set(ce*fe,ge*fe).floor()},this.setDrawingBufferSize=function(P,Q,te){ce=P,ge=Q,fe=te,t.width=Math.floor(P*te),t.height=Math.floor(Q*te),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(W)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,Q,te,ve){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,Q,te,ve),D.viewport(W.copy(me).multiplyScalar(fe).round())},this.getScissor=function(P){return P.copy(he)},this.setScissor=function(P,Q,te,ve){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,Q,te,ve),D.scissor(j.copy(he).multiplyScalar(fe).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(P){D.setScissorTest(I=P)},this.setOpaqueSort=function(P){Le=P},this.setTransparentSort=function(P){Oe=P},this.getClearColor=function(P){return P.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(P=!0,Q=!0,te=!0){let ve=0;if(P){let ee=!1;if(U!==null){let ye=U.texture.format;ee=ye===Il||ye===Ll||ye===Pl}if(ee){let ye=U.texture.type,Ne=ye===pi||ye===Li||ye===Or||ye===or||ye===Rl||ye===Cl,ke=Te.getClearColor(),He=Te.getClearAlpha(),Qe=ke.r,Ye=ke.g,We=ke.b;Ne?(p[0]=Qe,p[1]=Ye,p[2]=We,p[3]=He,z.clearBufferuiv(z.COLOR,0,p)):(_[0]=Qe,_[1]=Ye,_[2]=We,_[3]=He,z.clearBufferiv(z.COLOR,0,_))}else ve|=z.COLOR_BUFFER_BIT}Q&&(ve|=z.DEPTH_BUFFER_BIT),te&&(ve|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Me.dispose(),Ce.dispose(),q.dispose(),pe.dispose(),J.dispose(),ie.dispose(),dt.dispose(),Tt.dispose(),de.dispose(),De.dispose(),De.removeEventListener("sessionstart",Lt),De.removeEventListener("sessionend",Kt),an.stop()},this.renderBufferDirect=function(P,Q,te,ve,ee,ye){Q===null&&(Q=C);let Ne=ee.isMesh&&ee.matrixWorld.determinant()<0,ke=(function(ut,Qt,zt,rt,Ze){Qt.isScene!==!0&&(Qt=C),ne.resetTextureUnits();let fn=Qt.fog,Bi=rt.isMeshStandardMaterial?Qt.environment:null,ni=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:gr,Wn=(rt.isMeshStandardMaterial?J:pe).get(rt.envMap||Bi),jn=rt.vertexColors===!0&&!!zt.attributes.color&&zt.attributes.color.itemSize===4,ii=!!zt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ri=!!zt.morphAttributes.position,tn=!!zt.morphAttributes.normal,B=!!zt.morphAttributes.color,se=0;rt.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(se=y.toneMapping));let be=zt.morphAttributes.position||zt.morphAttributes.normal||zt.morphAttributes.color,le=be!==void 0?be.length:0,_e=q.get(rt),ue=v.state.lights;if($===!0&&(b===!0||ut!==H)){let St=ut===H&&rt.id===A;Re.setState(rt,ut,St)}let Ee=!1;rt.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==ue.state.version||_e.outputColorSpace!==ni||Ze.isBatchedMesh&&_e.batching===!1?Ee=!0:Ze.isBatchedMesh||_e.batching!==!0?Ze.isBatchedMesh&&_e.batchingColor===!0&&Ze.colorTexture===null||Ze.isBatchedMesh&&_e.batchingColor===!1&&Ze.colorTexture!==null||Ze.isInstancedMesh&&_e.instancing===!1?Ee=!0:Ze.isInstancedMesh||_e.instancing!==!0?Ze.isSkinnedMesh&&_e.skinning===!1?Ee=!0:Ze.isSkinnedMesh||_e.skinning!==!0?Ze.isInstancedMesh&&_e.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&_e.instancingColor===!1&&Ze.instanceColor!==null||Ze.isInstancedMesh&&_e.instancingMorph===!0&&Ze.morphTexture===null||Ze.isInstancedMesh&&_e.instancingMorph===!1&&Ze.morphTexture!==null||_e.envMap!==Wn||rt.fog===!0&&_e.fog!==fn?Ee=!0:_e.numClippingPlanes===void 0||_e.numClippingPlanes===Re.numPlanes&&_e.numIntersection===Re.numIntersection?(_e.vertexAlphas!==jn||_e.vertexTangents!==ii||_e.morphTargets!==ri||_e.morphNormals!==tn||_e.morphColors!==B||_e.toneMapping!==se||_e.morphTargetsCount!==le)&&(Ee=!0):Ee=!0:Ee=!0:Ee=!0:Ee=!0:(Ee=!0,_e.__version=rt.version);let Ae=_e.currentProgram;Ee===!0&&(Ae=cn(rt,Qt,Ze));let ze=!1,st=!1,Ie=!1,Fe=Ae.getUniforms(),Mt=_e.uniforms;if(D.useProgram(Ae.program)&&(ze=!0,st=!0,Ie=!0),rt.id!==A&&(A=rt.id,st=!0),ze||H!==ut){D.buffers.depth.getReversed()?(S.copy(ut.projectionMatrix),(function(Jt){let vt=Jt.elements;vt[2]=.5*vt[2]+.5*vt[3],vt[6]=.5*vt[6]+.5*vt[7],vt[10]=.5*vt[10]+.5*vt[11],vt[14]=.5*vt[14]+.5*vt[15]})(S),(function(Jt){let vt=Jt.elements;vt[11]===-1?(vt[10]=-vt[10]-1,vt[14]=-vt[14]):(vt[10]=-vt[10],vt[14]=1-vt[14])})(S),Fe.setValue(z,"projectionMatrix",S)):Fe.setValue(z,"projectionMatrix",ut.projectionMatrix),Fe.setValue(z,"viewMatrix",ut.matrixWorldInverse);let St=Fe.map.cameraPosition;St!==void 0&&St.setValue(z,L.setFromMatrixPosition(ut.matrixWorld)),G.logarithmicDepthBuffer&&Fe.setValue(z,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Fe.setValue(z,"isOrthographic",ut.isOrthographicCamera===!0),H!==ut&&(H=ut,st=!0,Ie=!0)}if(Ze.isSkinnedMesh){Fe.setOptional(z,Ze,"bindMatrix"),Fe.setOptional(z,Ze,"bindMatrixInverse");let St=Ze.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Fe.setValue(z,"boneTexture",St.boneTexture,ne))}Ze.isBatchedMesh&&(Fe.setOptional(z,Ze,"batchingTexture"),Fe.setValue(z,"batchingTexture",Ze._matricesTexture,ne),Fe.setOptional(z,Ze,"batchingIdTexture"),Fe.setValue(z,"batchingIdTexture",Ze._indirectTexture,ne),Fe.setOptional(z,Ze,"batchingColorTexture"),Ze._colorsTexture!==null&&Fe.setValue(z,"batchingColorTexture",Ze._colorsTexture,ne));let ft=zt.morphAttributes;ft.position===void 0&&ft.normal===void 0&&ft.color===void 0||Ue.update(Ze,zt,Ae),(st||_e.receiveShadow!==Ze.receiveShadow)&&(_e.receiveShadow=Ze.receiveShadow,Fe.setValue(z,"receiveShadow",Ze.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Mt.envMap.value=Wn,Mt.flipEnvMap.value=Wn.isCubeTexture&&Wn.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Qt.environment!==null&&(Mt.envMapIntensity.value=Qt.environmentIntensity),st&&(Fe.setValue(z,"toneMappingExposure",y.toneMappingExposure),_e.needsLights&&(At=Ie,(xt=Mt).ambientLightColor.needsUpdate=At,xt.lightProbe.needsUpdate=At,xt.directionalLights.needsUpdate=At,xt.directionalLightShadows.needsUpdate=At,xt.pointLights.needsUpdate=At,xt.pointLightShadows.needsUpdate=At,xt.spotLights.needsUpdate=At,xt.spotLightShadows.needsUpdate=At,xt.rectAreaLights.needsUpdate=At,xt.hemisphereLights.needsUpdate=At),fn&&rt.fog===!0&&ae.refreshFogUniforms(Mt,fn),ae.refreshMaterialUniforms(Mt,rt,fe,ge,v.state.transmissionRenderTarget[ut.id]),rr.upload(z,Xt(_e),Mt,ne));var xt,At;if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(rr.upload(z,Xt(_e),Mt,ne),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Fe.setValue(z,"center",Ze.center),Fe.setValue(z,"modelViewMatrix",Ze.modelViewMatrix),Fe.setValue(z,"normalMatrix",Ze.normalMatrix),Fe.setValue(z,"modelMatrix",Ze.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let St=rt.uniformsGroups;for(let Jt=0,vt=St.length;Jt<vt;Jt++){let si=St[Jt];Tt.update(si,Ae),Tt.bind(si,Ae)}}return Ae})(P,Q,te,ve,ee);D.setMaterial(ve,Ne);let He=te.index,Qe=1;if(ve.wireframe===!0){if(He=X.getWireframeAttribute(te),He===void 0)return;Qe=2}let Ye=te.drawRange,We=te.attributes.position,ct=Ye.start*Qe,_t=(Ye.start+Ye.count)*Qe;ye!==null&&(ct=Math.max(ct,ye.start*Qe),_t=Math.min(_t,(ye.start+ye.count)*Qe)),He!==null?(ct=Math.max(ct,0),_t=Math.min(_t,He.count)):We!=null&&(ct=Math.max(ct,0),_t=Math.min(_t,We.count));let gt=_t-ct;if(gt<0||gt===1/0)return;let Ot;dt.setup(ee,ve,ke,te,He);let bt=Ke;if(He!==null&&(Ot=re.get(He),bt=tt,bt.setIndex(Ot)),ee.isMesh)ve.wireframe===!0?(D.setLineWidth(ve.wireframeLinewidth*E()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(ee.isLine){let ut=ve.linewidth;ut===void 0&&(ut=1),D.setLineWidth(ut*E()),ee.isLineSegments?bt.setMode(z.LINES):ee.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else ee.isPoints?bt.setMode(z.POINTS):ee.isSprite&&bt.setMode(z.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)bt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))bt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ut=ee._multiDrawStarts,Qt=ee._multiDrawCounts,zt=ee._multiDrawCount,rt=He?re.get(He).bytesPerElement:1,Ze=q.get(ve).currentProgram.getUniforms();for(let fn=0;fn<zt;fn++)Ze.setValue(z,"_gl_DrawID",fn),bt.render(ut[fn]/rt,Qt[fn])}else if(ee.isInstancedMesh)bt.renderInstances(ct,gt,ee.count);else if(te.isInstancedBufferGeometry){let ut=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Qt=Math.min(te.instanceCount,ut);bt.renderInstances(ct,gt,Qt)}else bt.render(ct,gt)},this.compile=function(P,Q,te=null){te===null&&(te=P),v=Ce.get(te),v.init(Q),x.push(v),te.traverseVisible((function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))})),P!==te&&P.traverseVisible((function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))})),v.setupLights();let ve=new Set;return P.traverse((function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ye=ee.material;if(ye)if(Array.isArray(ye))for(let Ne=0;Ne<ye.length;Ne++){let ke=ye[Ne];$e(ke,te,ee),ve.add(ke)}else $e(ye,te,ee),ve.add(ye)})),x.pop(),v=null,ve},this.compileAsync=function(P,Q,te=null){let ve=this.compile(P,Q,te);return new Promise((ee=>{function ye(){ve.forEach((function(Ne){q.get(Ne).currentProgram.isReady()&&ve.delete(Ne)})),ve.size!==0?setTimeout(ye,10):ee(P)}F.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)}))};let Ge=null;function Lt(){an.stop()}function Kt(){an.start()}let an=new dh;function it(P,Q,te,ve){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){ve&&w.setFromMatrixPosition(P.matrixWorld).applyMatrix4(O);let ye=ie.update(P),Ne=P.material;Ne.visible&&m.push(P,ye,Ne,te,w.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){let ye=ie.update(P),Ne=P.material;if(ve&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),w.copy(P.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),w.copy(ye.boundingSphere.center)),w.applyMatrix4(P.matrixWorld).applyMatrix4(O)),Array.isArray(Ne)){let ke=ye.groups;for(let He=0,Qe=ke.length;He<Qe;He++){let Ye=ke[He],We=Ne[Ye.materialIndex];We&&We.visible&&m.push(P,ye,We,te,w.z,Ye)}}else Ne.visible&&m.push(P,ye,Ne,te,w.z,null)}}let ee=P.children;for(let ye=0,Ne=ee.length;ye<Ne;ye++)it(ee[ye],Q,te,ve)}function on(P,Q,te,ve){let ee=P.opaque,ye=P.transmissive,Ne=P.transparent;v.setupLightsView(te),$===!0&&Re.setGlobalState(y.clippingPlanes,te),ve&&D.viewport(W.copy(ve)),ee.length>0&&ln(ee,Q,te),ye.length>0&&ln(ye,Q,te),Ne.length>0&&ln(Ne,Q,te),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Wt(P,Q,te,ve){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ve.id]===void 0&&(v.state.transmissionRenderTarget[ve.id]=new bn(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Zr:pi,minFilter:er,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ee=v.state.transmissionRenderTarget[ve.id],ye=ve.viewport||W;ee.setSize(ye.z,ye.w);let Ne=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(Y),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),M&&Te.render(te);let ke=y.toneMapping;y.toneMapping=0;let He=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),v.setupLightsView(ve),$===!0&&Re.setGlobalState(y.clippingPlanes,ve),ln(P,te,ve),ne.updateMultisampleRenderTarget(ee),ne.updateRenderTargetMipmap(ee),F.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ye=0,We=Q.length;Ye<We;Ye++){let ct=Q[Ye],_t=ct.object,gt=ct.geometry,Ot=ct.material,bt=ct.group;if(Ot.side===2&&_t.layers.test(ve.layers)){let ut=Ot.side;Ot.side=1,Ot.needsUpdate=!0,jt(_t,te,ve,gt,Ot,bt),Ot.side=ut,Ot.needsUpdate=!0,Qe=!0}}Qe===!0&&(ne.updateMultisampleRenderTarget(ee),ne.updateRenderTargetMipmap(ee))}y.setRenderTarget(Ne),y.setClearColor(Y,oe),He!==void 0&&(ve.viewport=He),y.toneMapping=ke}function ln(P,Q,te){let ve=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,ye=P.length;ee<ye;ee++){let Ne=P[ee],ke=Ne.object,He=Ne.geometry,Qe=ve===null?Ne.material:ve,Ye=Ne.group;ke.layers.test(te.layers)&&jt(ke,Q,te,He,Qe,Ye)}}function jt(P,Q,te,ve,ee,ye){P.onBeforeRender(y,Q,te,ve,ee,ye),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(y,Q,te,ve,P,ye),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=!0,y.renderBufferDirect(te,Q,ve,ee,P,ye),ee.side=0,ee.needsUpdate=!0,y.renderBufferDirect(te,Q,ve,ee,P,ye),ee.side=2):y.renderBufferDirect(te,Q,ve,ee,P,ye),P.onAfterRender(y,Q,te,ve,ee,ye)}function cn(P,Q,te){Q.isScene!==!0&&(Q=C);let ve=q.get(P),ee=v.state.lights,ye=v.state.shadowsArray,Ne=ee.state.version,ke=de.getParameters(P,ee.state,ye,Q,te),He=de.getProgramCacheKey(ke),Qe=ve.programs;ve.environment=P.isMeshStandardMaterial?Q.environment:null,ve.fog=Q.fog,ve.envMap=(P.isMeshStandardMaterial?J:pe).get(P.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Qe===void 0&&(P.addEventListener("dispose",Je),Qe=new Map,ve.programs=Qe);let Ye=Qe.get(He);if(Ye!==void 0){if(ve.currentProgram===Ye&&ve.lightsStateVersion===Ne)return wn(P,ke),Ye}else ke.uniforms=de.getUniforms(P),P.onBeforeCompile(ke,y),Ye=de.acquireProgram(ke,He),Qe.set(He,Ye),ve.uniforms=ke.uniforms;let We=ve.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(We.clippingPlanes=Re.uniform),wn(P,ke),ve.needsLights=(function(ct){return ct.isMeshLambertMaterial||ct.isMeshToonMaterial||ct.isMeshPhongMaterial||ct.isMeshStandardMaterial||ct.isShadowMaterial||ct.isShaderMaterial&&ct.lights===!0})(P),ve.lightsStateVersion=Ne,ve.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.directionalShadowMap.value=ee.state.directionalShadowMap,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotShadowMap.value=ee.state.spotShadowMap,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMap.value=ee.state.pointShadowMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),ve.currentProgram=Ye,ve.uniformsList=null,Ye}function Xt(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=rr.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function wn(P,Q){let te=q.get(P);te.outputColorSpace=Q.outputColorSpace,te.batching=Q.batching,te.batchingColor=Q.batchingColor,te.instancing=Q.instancing,te.instancingColor=Q.instancingColor,te.instancingMorph=Q.instancingMorph,te.skinning=Q.skinning,te.morphTargets=Q.morphTargets,te.morphNormals=Q.morphNormals,te.morphColors=Q.morphColors,te.morphTargetsCount=Q.morphTargetsCount,te.numClippingPlanes=Q.numClippingPlanes,te.numIntersection=Q.numClipIntersection,te.vertexAlphas=Q.vertexAlphas,te.vertexTangents=Q.vertexTangents,te.toneMapping=Q.toneMapping}an.setAnimationLoop((function(P){Ge&&Ge(P)})),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(P){Ge=P,De.setAnimationLoop(P),P===null?an.stop():an.start()},De.addEventListener("sessionstart",Lt),De.addEventListener("sessionend",Kt),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(Q),Q=De.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Q,U),v=Ce.get(P,x.length),v.init(Q),x.push(v),O.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V.setFromProjectionMatrix(O),b=this.localClippingEnabled,$=Re.init(this.clippingPlanes,b),m=Me.get(P,g.length),m.init(),g.push(m),De.enabled===!0&&De.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&it(ye,Q,-1/0,y.sortObjects)}it(P,Q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Le,Oe),M=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,M&&Te.addToRenderList(m,P),this.info.render.frame++,$===!0&&Re.beginShadows();let te=v.state.shadowsArray;Se.render(te,P,Q),$===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ee=m.transmissive;if(v.setupLights(),Q.isArrayCamera){let ye=Q.cameras;if(ee.length>0)for(let Ne=0,ke=ye.length;Ne<ke;Ne++)Wt(ve,ee,P,ye[Ne]);M&&Te.render(P);for(let Ne=0,ke=ye.length;Ne<ke;Ne++){let He=ye[Ne];on(m,P,He,He.viewport)}}else ee.length>0&&Wt(ve,ee,P,Q),M&&Te.render(P),on(m,P,Q);U!==null&&(ne.updateMultisampleRenderTarget(U),ne.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(y,P,Q),dt.resetDefaultState(),A=-1,H=null,x.pop(),x.length>0?(v=x[x.length-1],$===!0&&Re.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,Q,te){q.get(P.texture).__webglTexture=Q,q.get(P.depthTexture).__webglTexture=te;let ve=q.get(P);ve.__hasExternalTextures=!0,ve.__autoAllocateDepthBuffer=te===void 0,ve.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Q){let te=q.get(P);te.__webglFramebuffer=Q,te.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,te=0){U=P,T=Q,k=te;let ve=!0,ee=null,ye=!1,Ne=!1;if(P){let ke=q.get(P);if(ke.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(z.FRAMEBUFFER,null),ve=!1;else if(ke.__webglFramebuffer===void 0)ne.setupRenderTarget(P);else if(ke.__hasExternalTextures)ne.rebindTextures(P,q.get(P.texture).__webglTexture,q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ye=P.depthTexture;if(ke.__boundDepthTexture!==Ye){if(Ye!==null&&q.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(P)}}let He=P.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let Qe=q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(ee=Array.isArray(Qe[Q])?Qe[Q][te]:Qe[Q],ye=!0):ee=P.samples>0&&ne.useMultisampledRTT(P)===!1?q.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?Qe[te]:Qe,W.copy(P.viewport),j.copy(P.scissor),K=P.scissorTest}else W.copy(me).multiplyScalar(fe).floor(),j.copy(he).multiplyScalar(fe).floor(),K=I;if(D.bindFramebuffer(z.FRAMEBUFFER,ee)&&ve&&D.drawBuffers(P,ee),D.viewport(W),D.scissor(j),D.setScissorTest(K),ye){let ke=q.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ke.__webglTexture,te)}else if(Ne){let ke=q.get(P.texture),He=Q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.__webglTexture,te||0,He)}A=-1},this.readRenderTargetPixels=function(P,Q,te,ve,ee,ye,Ne){if(!P||!P.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){D.bindFramebuffer(z.FRAMEBUFFER,ke);try{let He=P.texture,Qe=He.format,Ye=He.type;if(!G.textureFormatReadable(Qe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Q>=0&&Q<=P.width-ve&&te>=0&&te<=P.height-ee&&z.readPixels(Q,te,ve,ee,qe.convert(Qe),qe.convert(Ye),ye)}finally{let He=U!==null?q.get(U).__webglFramebuffer:null;D.bindFramebuffer(z.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(P,Q,te,ve,ee,ye,Ne){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){let He=P.texture,Qe=He.format,Ye=He.type;if(!G.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=P.width-ve&&te>=0&&te<=P.height-ee){D.bindFramebuffer(z.FRAMEBUFFER,ke);let We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(Q,te,ve,ee,qe.convert(Qe),qe.convert(Ye),0);let ct=U!==null?q.get(U).__webglFramebuffer:null;D.bindFramebuffer(z.FRAMEBUFFER,ct);let _t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await(function(gt,Ot,bt){return new Promise((function(ut,Qt){setTimeout((function zt(){switch(gt.clientWaitSync(Ot,gt.SYNC_FLUSH_COMMANDS_BIT,0)){case gt.WAIT_FAILED:Qt();break;case gt.TIMEOUT_EXPIRED:setTimeout(zt,bt);break;default:ut()}}),bt)}))})(z,_t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.deleteBuffer(We),z.deleteSync(_t),ye}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Q=null,te=0){P.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,P=arguments[1]);let ve=Math.pow(2,-te),ee=Math.floor(P.image.width*ve),ye=Math.floor(P.image.height*ve),Ne=Q!==null?Q.x:0,ke=Q!==null?Q.y:0;ne.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,Ne,ke,ee,ye),D.unbindTexture()},this.copyTextureToTexture=function(P,Q,te=null,ve=null,ee=0){let ye,Ne,ke,He,Qe,Ye,We,ct,_t;P.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),ve=arguments[0]||null,P=arguments[1],Q=arguments[2],ee=arguments[3]||0,te=null);let gt=P.isCompressedTexture?P.mipmaps[ee]:P.image;te!==null?(ye=te.max.x-te.min.x,Ne=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Qe=te.min.y,Ye=te.isBox3?te.min.z:0):(ye=gt.width,Ne=gt.height,ke=gt.depth||1,He=0,Qe=0,Ye=0),ve!==null?(We=ve.x,ct=ve.y,_t=ve.z):(We=0,ct=0,_t=0);let Ot=qe.convert(Q.format),bt=qe.convert(Q.type),ut;Q.isData3DTexture?(ne.setTexture3D(Q,0),ut=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ne.setTexture2DArray(Q,0),ut=z.TEXTURE_2D_ARRAY):(ne.setTexture2D(Q,0),ut=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);let Qt=z.getParameter(z.UNPACK_ROW_LENGTH),zt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),rt=z.getParameter(z.UNPACK_SKIP_PIXELS),Ze=z.getParameter(z.UNPACK_SKIP_ROWS),fn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,He),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);let Bi=P.isDataArrayTexture||P.isData3DTexture,ni=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Wn=q.get(P),jn=q.get(Q),ii=q.get(Wn.__renderTarget),ri=q.get(jn.__renderTarget);D.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let tn=0;tn<ke;tn++)Bi&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(P).__webglTexture,ee,Ye+tn),P.isDepthTexture?(ni&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(Q).__webglTexture,ee,_t+tn),z.blitFramebuffer(He,Qe,ye,Ne,We,ct,ye,Ne,z.DEPTH_BUFFER_BIT,z.NEAREST)):ni?z.copyTexSubImage3D(ut,ee,We,ct,_t+tn,He,Qe,ye,Ne):z.copyTexSubImage2D(ut,ee,We,ct,_t+tn,He,Qe,ye,Ne);D.bindFramebuffer(z.READ_FRAMEBUFFER,null),D.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ni?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ut,ee,We,ct,_t,ye,Ne,ke,Ot,bt,gt.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(ut,ee,We,ct,_t,ye,Ne,ke,Ot,gt.data):z.texSubImage3D(ut,ee,We,ct,_t,ye,Ne,ke,Ot,bt,gt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ee,We,ct,ye,Ne,Ot,bt,gt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ee,We,ct,gt.width,gt.height,Ot,gt.data):z.texSubImage2D(z.TEXTURE_2D,ee,We,ct,ye,Ne,Ot,bt,gt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),z.pixelStorei(z.UNPACK_SKIP_IMAGES,fn),ee===0&&Q.generateMipmaps&&z.generateMipmap(ut),D.unbindTexture()},this.copyTextureToTexture3D=function(P,Q,te=null,ve=null,ee=0){return P.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ve=arguments[1]||null,P=arguments[2],Q=arguments[3],ee=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Q,te,ve,ee)},this.initRenderTarget=function(P){q.get(P).__webglFramebuffer===void 0&&ne.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ne.setTextureCube(P,0):P.isData3DTexture?ne.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ne.setTexture2DArray(P,0):ne.setTexture2D(P,0),D.unbindTexture()},this.resetState=function(){T=0,k=0,U=null,D.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var pr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pf=new N;var ff=new N,mf=new N,gf=new N,vf=new xe,_f=new xe,xf=new at,yf=new N,Mf=new N,bf=new N,Sf=new xe,wf=new xe,Ef=new xe;var Tf=new N,Af=new N;var Rf=new N,Cf=new Rt,Pf=new Rt,Lf=new N,If=new at,Df=new N,Uf=new zn,Nf=new at,Of=new ti;var Ff=new at,Bf=new at;var zf=new at,kf=new at;var Vf=new gn,Hf=new at,Gf=new Ft,Wf=new zn;var Yo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},jf=new at,Xf=new Xe(1,1,1),qf=new kr,Yf=new gn,Zf=new zn,Kf=new N,Jf=new N,$f=new N,Qf=new Yo,em=new Ft;var tm=new N,nm=new N,im=new at,rm=new ti,sm=new zn,am=new N,om=new N;var lm=new N,cm=new N;var hm=new at,um=new ti,dm=new zn,pm=new N;var Hr=class extends yn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new xe:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,i=[],s=[],a=[],o=new N,l=new at;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Vt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends Sn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends Gr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var ys=new N,qa=new Ul,Ya=new Ul,Za=new Ul,gi=class extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(ys.subVectors(i[0],i[1]).add(i[0]),o=ys);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(ys.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ys),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),qa.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,_,m),Ya.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,_,m),Za.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,_,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ya.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Za.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(qa.calc(h),Ya.calc(h),Za.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Ir(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Dr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Hs=class extends Sn{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,i.x,s.x,a.x,o.x),Dr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Sn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,i.x,s.x,a.x,o.x),Dr(e,i.y,s.y,a.y,o.y),Dr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends Sn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Sn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Sn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ir(e,i.x,s.x,a.x),Ir(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends Sn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ir(e,i.x,s.x,a.x),Ir(e,i.y,s.y,a.y),Ir(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(zc(o,l.x,c.x,h.x,u.x),zc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}},qs=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:gi,CubicBezierCurve:Hs,CubicBezierCurve3:Ko,EllipseCurve:Gr,LineCurve:Gs,LineCurve3:Jo,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:js,SplineCurve:Xs}),$o=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qs[i.type]().fromJSON(i))}return this}},Wr=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ws(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Hs(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Gr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class r extends yt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new xe,f=new N,p=new N,_=new N,m=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,f.x=1*v,f.y=-m,f.z=0*v,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,f.x=1*v,f.y=-m,f.z=0*v,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let g=0;g<=t;g++){let x=n+g*h*i,y=Math.sin(x),R=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*R,a.push(u.x,u.y,u.z),d.x=g/t,d.y=T/(e.length-1),o.push(d.x,d.y);let k=l[3*T+0]*y,U=l[3*T+1],A=l[3*T+0]*R;c.push(k,U,A)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let y=x+g*e.length,R=y,T=y+e.length,k=y+e.length+1,U=y+1;s.push(R,T,U),s.push(k,U,T)}this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Qo=class r extends Ys{constructor(e=1,t=1,n=4,i=8){let s=new Wr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},el=class r extends yt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,h=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zs=class r extends yt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,v=0;function g(x){let y=p,R=new xe,T=new N,k=0,U=x===!0?e:t,A=x===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let H=p;for(let W=0;W<=i;W++){let j=W/i*l+o,K=Math.cos(j),Y=Math.sin(j);T.x=U*Y,T.y=m*A,T.z=U*K,u.push(T.x,T.y,T.z),d.push(0,A,0),R.x=.5*K+.5,R.y=.5*Y*A+.5,f.push(R.x,R.y),p++}for(let W=0;W<i;W++){let j=y+W,K=H+W;x===!0?h.push(K,K+1,j):h.push(K+1,K,j),k+=3}c.addGroup(v,k,x===!0?1:2),v+=k}(function(){let x=new N,y=new N,R=0,T=(t-e)/n;for(let k=0;k<=s;k++){let U=[],A=k/s,H=A*(t-e)+e;for(let W=0;W<=i;W++){let j=W/i,K=j*l+o,Y=Math.sin(K),oe=Math.cos(K);y.x=H*Y,y.y=-A*n+m,y.z=H*oe,u.push(y.x,y.y,y.z),x.set(Y,T,oe).normalize(),d.push(x.x,x.y,x.z),f.push(j,1-A),U.push(p++)}_.push(U)}for(let k=0;k<i;k++)for(let U=0;U<s;U++){let A=_[U][k],H=_[U+1][k],W=_[U+1][k+1],j=_[U][k+1];(e>0||U!==0)&&(h.push(A,H,j),R+=3),(t>0||U!==s-1)&&(h.push(H,W,j),R+=3)}c.addGroup(v,R,0),v+=R})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class r extends Zs{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ui=class r extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,f,p,_){let m=_+1,v=[];for(let g=0;g<=m;g++){v[g]=[];let x=d.clone().lerp(p,g/m),y=f.clone().lerp(p,g/m),R=m-g;for(let T=0;T<=R;T++)v[g][T]=T===0&&g===m?x:x.clone().lerp(y,T/R)}for(let g=0;g<m;g++)for(let x=0;x<2*(m-g)-1;x++){let y=Math.floor(x/2);x%2==0?(l(v[g][y+1]),l(v[g+1][y]),l(v[g][y])):(l(v[g][y+1]),l(v[g+1][y+1]),l(v[g+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,_){_<0&&d.x===1&&(a[f]=d.x-1),p.x===0&&p.z===0&&(a[f]=_/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new N,p=new N,_=new N;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],p),c(t[m+2],_),o(f,p,_,d)})(i),(function(d){let f=new N;for(let p=0;p<s.length;p+=3)f.x=s[p+0],f.y=s[p+1],f.z=s[p+2],f.normalize().multiplyScalar(d),s[p+0]=f.x,s[p+1]=f.y,s[p+2]=f.z})(n),(function(){let d=new N;for(let p=0;p<s.length;p+=3){d.x=s[p+0],d.y=s[p+1],d.z=s[p+2];let _=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(_,1-m)}var f;(function(){let p=new N,_=new N,m=new N,v=new N,g=new xe,x=new xe,y=new xe;for(let R=0,T=0;R<s.length;R+=9,T+=6){p.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),g.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),v.copy(p).add(_).add(m).divideScalar(3);let k=u(v);h(g,T+0,p,k),h(x,T+2,_,k),h(y,T+4,m,k)}})(),(function(){for(let p=0;p<a.length;p+=6){let _=a[p+0],m=a[p+2],v=a[p+4],g=Math.max(_,m,v),x=Math.min(_,m,v);g>.9&&x<.1&&(_<.2&&(a[p+0]+=1),m<.2&&(a[p+2]+=1),v<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},nl=class r extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ms=new N,bs=new N,Ka=new N,Ss=new di,il=class extends yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(nr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:v}=Ss;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Ss.getNormal(Ka),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let x=(g+1)%3,y=u[g],R=u[x],T=Ss[h[g]],k=Ss[h[x]],U=`${y}_${R}`,A=`${R}_${y}`;A in d&&d[A]?(Ka.dot(d[A].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(k.x,k.y,k.z)),d[A]=null):U in d||(d[U]={index0:c[g],index1:c[x],normal:Ka.clone()})}}for(let p in d)if(d[p]){let{index0:_,index1:m}=d[p];Ms.fromBufferAttribute(o,_),bs.fromBufferAttribute(o,m),f.push(Ms.x,Ms.y,Ms.z),f.push(bs.x,bs.y,bs.z)}this.setAttribute("position",new Ve(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ks=class extends Wr{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wr().fromJSON(i))}return this}},hp=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=kc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,f;if(n&&(s=(function(p,_,m,v){let g=[],x,y,R,T,k;for(x=0,y=_.length;x<y;x++)R=_[x]*v,T=x<y-1?_[x+1]*v:p.length,k=kc(p,R,T,v,!1),k===k.next&&(k.steiner=!0),g.push(_p(k));for(g.sort(mp),x=0;x<g.length;x++)m=gp(g[x],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let p=t;p<i;p+=t)u=r[p],d=r[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return jr(s,a,t,o,l,f,0),a};function kc(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Vc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Vc(s,r[s],r[s+1],a);return a&&aa(a,a.next)&&(qr(a),a=a.next),a}function Ni(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!aa(n,n.next)&&Nt(n.prev,n,n.next)!==0)n=n.next;else{if(qr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function jr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=rl(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(_){let m,v,g,x,y,R,T,k,U=1;do{for(v=_,_=null,y=null,R=0;v;){for(R++,g=v,T=0,m=0;m<U&&(T++,g=g.nextZ,g);m++);for(k=U;T>0||k>0&&g;)T!==0&&(k===0||!g||v.z<=g.z)?(x=v,v=v.nextZ,T--):(x=g,g=g.nextZ,k--),y?y.nextZ=x:_=x,x.prevZ=y,y=x;v=g}y.nextZ=null,U*=2}while(R>1)})(p)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?dp(r,n,i,s):up(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),qr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?jr(r=pp(Ni(r),e,t),e,t,n,i,s,2):a===2&&fp(r,e,t,n,i,s):jr(Ni(r),e,t,n,i,s,1);break}}function up(r){let e=r.prev,t=r,n=r.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&tr(i,o,s,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dp(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Nt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,v=rl(f,p,e,t,n),g=rl(_,m,e,t,n),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=v&&y&&y.z<=g;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&tr(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&tr(o,h,l,u,c,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&tr(o,h,l,u,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&tr(o,h,l,u,c,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pp(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!aa(i,s)&&vh(i,n,n.next,s)&&Xr(i,s)&&Xr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),qr(n),qr(n.next),n=r=s),n=n.next}while(n!==r);return Ni(n)}function fp(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xp(a,o)){let l=_h(a,o);return a=Ni(a,a.next),l=Ni(l,l.next),jr(a,e,t,n,i,s,0),void jr(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function mp(r,e){return r.x-e.x}function gp(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,f=a.y,p,_=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&tr(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),Xr(o,i)&&(p<_||p===_&&(o.x>a.x||o.x===a.x&&vp(a,o)))&&(a=o,_=p)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let n=_h(t,r);return Ni(n,n.next),Ni(t,t.next)}function vp(r,e){return Nt(r.prev,r,e.prev)<0&&Nt(e.next,r,r.next)<0}function rl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function _p(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function tr(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function xp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&vh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Xr(r,e)&&Xr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Nt(r.prev,r,e.prev)||Nt(r,e.prev,e))||aa(r,e)&&Nt(r.prev,r,r.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function aa(r,e){return r.x===e.x&&r.y===e.y}function vh(r,e,t,n){let i=Es(Nt(r,e,t)),s=Es(Nt(r,e,n)),a=Es(Nt(t,n,r)),o=Es(Nt(t,n,e));return i!==s&&a!==o||!(i!==0||!ws(r,t,e))||!(s!==0||!ws(r,n,e))||!(a!==0||!ws(t,r,n))||!(o!==0||!ws(t,e,n))}function ws(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Es(r){return r>0?1:r<0?-1:0}function Xr(r,e){return Nt(r.prev,r,r.next)<0?Nt(r,e,r.next)>=0&&Nt(r,r.prev,e)>=0:Nt(r,e,r.prev)<0||Nt(r,r.next,e)<0}function _h(r,e){let t=new sl(r.i,r.x,r.y),n=new sl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Vc(r,e,t,n){let i=new sl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function sl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Bn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Hc(e),Gc(n,e);let a=e.length;t.forEach(Hc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Gc(n,t[l]);let o=hp(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Hc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Gc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var al=class r extends yt{constructor(e=new Ks([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:yp,x,y,R,T,k,U=!1;v&&(x=v.getSpacedPoints(h),U=!0,d=!1,y=v.computeFrenetFrames(h,!1),R=new N,T=new N,k=new N),d||(m=0,f=0,p=0,_=0);let A=o.extractPoints(c),H=A.shape,W=A.holes;if(!Bn.isClockWise(H)){H=H.reverse();for(let L=0,w=W.length;L<w;L++){let C=W[L];Bn.isClockWise(C)&&(W[L]=C.reverse())}}let j=Bn.triangulateShape(H,W),K=H;for(let L=0,w=W.length;L<w;L++){let C=W[L];H=H.concat(C)}function Y(L,w,C){return w||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(w,C)}let oe=H.length,ce=j.length;function ge(L,w,C){let M,E,F,G=L.x-w.x,D=L.y-w.y,Z=C.x-L.x,q=C.y-L.y,ne=G*G+D*D,pe=G*q-D*Z;if(Math.abs(pe)>Number.EPSILON){let J=Math.sqrt(ne),re=Math.sqrt(Z*Z+q*q),X=w.x-D/J,ie=w.y+G/J,de=((C.x-q/re-X)*q-(C.y+Z/re-ie)*Z)/(G*q-D*Z);M=X+G*de-L.x,E=ie+D*de-L.y;let ae=M*M+E*E;if(ae<=2)return new xe(M,E);F=Math.sqrt(ae/2)}else{let J=!1;G>Number.EPSILON?Z>Number.EPSILON&&(J=!0):G<-Number.EPSILON?Z<-Number.EPSILON&&(J=!0):Math.sign(D)===Math.sign(q)&&(J=!0),J?(M=-D,E=G,F=Math.sqrt(ne)):(M=G,E=D,F=Math.sqrt(ne/2))}return new xe(M/F,E/F)}let fe=[];for(let L=0,w=K.length,C=w-1,M=L+1;L<w;L++,C++,M++)C===w&&(C=0),M===w&&(M=0),fe[L]=ge(K[L],K[C],K[M]);let Le=[],Oe,me=fe.concat();for(let L=0,w=W.length;L<w;L++){let C=W[L];Oe=[];for(let M=0,E=C.length,F=E-1,G=M+1;M<E;M++,F++,G++)F===E&&(F=0),G===E&&(G=0),Oe[M]=ge(C[M],C[F],C[G]);Le.push(Oe),me=me.concat(Oe)}for(let L=0;L<m;L++){let w=L/m,C=f*Math.cos(w*Math.PI/2),M=p*Math.sin(w*Math.PI/2)+_;for(let E=0,F=K.length;E<F;E++){let G=Y(K[E],fe[E],M);V(G.x,G.y,-C)}for(let E=0,F=W.length;E<F;E++){let G=W[E];Oe=Le[E];for(let D=0,Z=G.length;D<Z;D++){let q=Y(G[D],Oe[D],M);V(q.x,q.y,-C)}}}let he=p+_;for(let L=0;L<oe;L++){let w=d?Y(H[L],me[L],he):H[L];U?(T.copy(y.normals[0]).multiplyScalar(w.x),R.copy(y.binormals[0]).multiplyScalar(w.y),k.copy(x[0]).add(T).add(R),V(k.x,k.y,k.z)):V(w.x,w.y,0)}for(let L=1;L<=h;L++)for(let w=0;w<oe;w++){let C=d?Y(H[w],me[w],he):H[w];U?(T.copy(y.normals[L]).multiplyScalar(C.x),R.copy(y.binormals[L]).multiplyScalar(C.y),k.copy(x[L]).add(T).add(R),V(k.x,k.y,k.z)):V(C.x,C.y,u/h*L)}for(let L=m-1;L>=0;L--){let w=L/m,C=f*Math.cos(w*Math.PI/2),M=p*Math.sin(w*Math.PI/2)+_;for(let E=0,F=K.length;E<F;E++){let G=Y(K[E],fe[E],M);V(G.x,G.y,u+C)}for(let E=0,F=W.length;E<F;E++){let G=W[E];Oe=Le[E];for(let D=0,Z=G.length;D<Z;D++){let q=Y(G[D],Oe[D],M);U?V(q.x,q.y+x[h-1].y,x[h-1].x+C):V(q.x,q.y,u+C)}}}function I(L,w){let C=L.length;for(;--C>=0;){let M=C,E=C-1;E<0&&(E=L.length-1);for(let F=0,G=h+2*m;F<G;F++){let D=oe*F,Z=oe*(F+1);b(w+M+D,w+E+D,w+E+Z,w+M+Z)}}}function V(L,w,C){l.push(L),l.push(w),l.push(C)}function $(L,w,C){S(L),S(w),S(C);let M=i.length/3,E=g.generateTopUV(n,i,M-3,M-2,M-1);O(E[0]),O(E[1]),O(E[2])}function b(L,w,C,M){S(L),S(w),S(M),S(w),S(C),S(M);let E=i.length/3,F=g.generateSideWallUV(n,i,E-6,E-3,E-2,E-1);O(F[0]),O(F[1]),O(F[3]),O(F[1]),O(F[2]),O(F[3])}function S(L){i.push(l[3*L+0]),i.push(l[3*L+1]),i.push(l[3*L+2])}function O(L){s.push(L.x),s.push(L.y)}(function(){let L=i.length/3;if(d){let w=0,C=oe*w;for(let M=0;M<ce;M++){let E=j[M];$(E[2]+C,E[1]+C,E[0]+C)}w=h+2*m,C=oe*w;for(let M=0;M<ce;M++){let E=j[M];$(E[0]+C,E[1]+C,E[2]+C)}}else{for(let w=0;w<ce;w++){let C=j[w];$(C[2],C[1],C[0])}for(let w=0;w<ce;w++){let C=j[w];$(C[0]+oe*h,C[1]+oe*h,C[2]+oe*h)}}n.addGroup(L,i.length/3-L,0)})(),(function(){let L=i.length/3,w=0;I(K,w),w+=K.length;for(let C=0,M=W.length;C<M;C++){let E=W[C];I(E,w),w+=E.length}n.addGroup(L,i.length/3-L,1)})()}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qs[i.type]().fromJSON(i)),new r(n,e.options)}},yp={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new xe(s,a),new xe(o,l),new xe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],f=e[3*i+1],p=e[3*i+2],_=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-u),new xe(d,1-p),new xe(_,1-v)]:[new xe(o,1-l),new xe(h,1-u),new xe(f,1-p),new xe(m,1-v)]}},ol=class r extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ll=class r extends Ui{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cl=class r extends yt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),f=new N,p=new xe;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let v=s+m/n*a;f.x=u*Math.cos(v),f.y=u*Math.sin(v),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let v=0;v<n;v++){let g=v+m,x=g,y=g+n+1,R=g+n+2,T=g+1;o.push(x,y,T),o.push(y,R,T)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hl=class r extends yt{constructor(e=new Ks([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Bn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,v=p.length;m<v;m++){let g=p[m];Bn.isClockWise(g)===!0&&(p[m]=g.reverse())}let _=Bn.triangulateShape(f,p);for(let m=0,v=p.length;m<v;m++){let g=p[m];f=f.concat(g)}for(let m=0,v=f.length;m<v;m++){let g=f[m];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,v=_.length;m<v;m++){let g=_[m],x=g[0]+u,y=g[1]+u,R=g[2]+u;n.push(x,y,R),l+=3}}this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},fr=class r extends yt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],p=[],_=[],m=[];for(let v=0;v<=n;v++){let g=[],x=v/n,y=0;v===0&&a===0?y=.5/t:v===n&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(i+T*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+T*s)*Math.sin(a+x*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+y,1-x),g.push(c++)}h.push(g)}for(let v=0;v<n;v++)for(let g=0;g<t;g++){let x=h[v][g+1],y=h[v][g],R=h[v+1][g],T=h[v+1][g+1];(v!==0||a>0)&&f.push(x,y,T),(v!==n-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ul=class r extends Ui{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dl=class r extends yt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let _=p/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let _=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,v=(i+1)*(f-1)+p,g=(i+1)*f+p;a.push(_,m,g),a.push(m,v,g)}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},pl=class r extends yt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new N,d=new N,f=new N,p=new N,_=new N,m=new N,v=new N;for(let x=0;x<=n;++x){let y=x/n*s*Math.PI*2;g(y,s,a,e,f),g(y+.01,s,a,e,p),m.subVectors(p,f),v.addVectors(p,f),_.crossVectors(m,v),v.crossVectors(_,m),_.normalize(),v.normalize();for(let R=0;R<=i;++R){let T=R/i*Math.PI*2,k=-t*Math.cos(T),U=t*Math.sin(T);u.x=f.x+(k*v.x+U*_.x),u.y=f.y+(k*v.y+U*_.y),u.z=f.z+(k*v.z+U*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(R/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let R=(i+1)*(x-1)+(y-1),T=(i+1)*x+(y-1),k=(i+1)*x+y,U=(i+1)*(x-1)+y;o.push(R,T,U),o.push(T,k,U)}function g(x,y,R,T,k){let U=Math.cos(x),A=Math.sin(x),H=R/y*x,W=Math.cos(H);k.x=T*(2+W)*.5*U,k.y=T*(2+W)*A*.5,k.z=T*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fl=class r extends yt{constructor(e=new js(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new xe,h=new N,u=[],d=[],f=[],p=[];function _(m){h=e.getPointAt(m/t,h);let v=a.normals[m],g=a.binormals[m];for(let x=0;x<=i;x++){let y=x/i*Math.PI*2,R=Math.sin(y),T=-Math.cos(y);l.x=T*v.x+R*g.x,l.y=T*v.y+R*g.y,l.z=T*v.z+R*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=i;v++)c.x=m/t,c.y=v/i,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=i;v++){let g=(i+1)*(m-1)+(v-1),x=(i+1)*m+(v-1),y=(i+1)*m+v,R=(i+1)*(m-1)+v;p.push(g,x,R),p.push(x,y,R)}})()})(),this.setIndex(p),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new qs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ml=class extends yt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,s=new N;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let _=0;_<3;_++){let m=o.getX(f+_),v=o.getX(f+(_+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Wc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Wc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Wc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var fm=Object.freeze({__proto__:null,BoxGeometry:fi,CapsuleGeometry:Qo,CircleGeometry:el,ConeGeometry:tl,CylinderGeometry:Zs,DodecahedronGeometry:nl,EdgesGeometry:il,ExtrudeGeometry:al,IcosahedronGeometry:ol,LatheGeometry:Ys,OctahedronGeometry:ll,PlaneGeometry:mi,PolyhedronGeometry:Ui,RingGeometry:cl,ShapeGeometry:hl,SphereGeometry:fr,TetrahedronGeometry:ul,TorusGeometry:dl,TorusKnotGeometry:pl,TubeGeometry:fl,WireframeGeometry:ml});var In=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oi=class extends In{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ts(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var mr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:s=e,o=2*t-n;break;case jl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,l=2*n-t;break;case jl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,v=-d*m+2*d*_-d*p,g=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let R=0;R!==o;++R)s[R]=v*a[h+R]+g*a[c+R]+x*a[l+R]+y*a[u+R];return s}},vl=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},_l=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Mp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Ln.prototype.TimeBufferType=Float32Array,Ln.prototype.ValueBufferType=Float32Array,Ln.prototype.DefaultInterpolation=Po;var Ci=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool",Ci.prototype.ValueBufferType=Array,Ci.prototype.DefaultInterpolation=Is,Ci.prototype.InterpolantFactoryMethodLinear=void 0,Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Ln{};xl.prototype.ValueTypeName="color";var yl=class extends Ln{};yl.prototype.ValueTypeName="number";var Ml=class extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Js=class extends Ln{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion",Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string",Pi.prototype.ValueBufferType=Array,Pi.prototype.DefaultInterpolation=Is,Pi.prototype.InterpolantFactoryMethodLinear=void 0,Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Ln{};bl.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},bp=new Sl,wl=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var mm=new at,gm=new N,vm=new N;var _m=new at,xm=new N,ym=new N;var Mm=new at,bm=new at,Sm=new at;var wm=new N,Em=new sn,Tm=new N,Am=new N;var Rm=new N,Cm=new sn,Pm=new N,Lm=new N;var Nl="\\[\\]\\.:\\/",Sp=new RegExp("["+Nl+"]","g"),Ja="[^"+Nl+"]",wp="[^"+Nl.replace("\\.","")+"]",Ep=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ja)+/(WCOD+)?/.source.replace("WCOD",wp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ja)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ja)+"$"),Tp=["material","materials","bones","map"],Dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Ep.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Tp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=class{constructor(r,e,t){let n=t||Dt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray],Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Im=new Float32Array(1);var jc=new at,$s=class{constructor(e,t,n=0,i=1/0){this.ray=new ti(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(Xc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)El(e[i],this,n,t);return n.sort(Xc),n}};function Xc(r,e){return r.distance-e.distance}function El(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)El(s[a],e,t,!0)}}var Yr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dm=new xe;var Um=new N,Nm=new N;var Om=new N;var Fm=new N,Bm=new at,zm=new at;var km=new N,Vm=new Xe,Hm=new Xe;var Gm=new N,Wm=new N,jm=new N;var Xm=new N,qm=new Di;var Ym=new gn;var Zm=new N;var Qs=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xh={type:"change"},Fl={type:"start"},Mh={type:"end"},oa=new ti,yh=new Rn,Rp=Math.cos(70*ra.DEG2RAD),Zt=new N,vn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ol=1e-6,la=class extends Qs{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},this.touches={ONE:Vn.ROTATE,TWO:Vn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new sn,this._lastTargetPosition=new N,this._quat=new sn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new N,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new N,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pp.bind(this),this._onPointerDown=Cp.bind(this),this._onPointerUp=Lp.bind(this),this._onContextMenu=Bp.bind(this),this._onMouseWheel=Up.bind(this),this._onKeyDown=Np.bind(this),this._onTouchStart=Op.bind(this),this._onTouchMove=Fp.bind(this),this._onMouseDown=Ip.bind(this),this._onMouseMove=Dp.bind(this),this._interceptControlDown=zp.bind(this),this._interceptControlUp=kp.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xh),this.update(),this.state=Et.NONE}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Zt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(oa.origin.copy(this.object.position),oa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oa.direction))<Rp?this.object.lookAt(this.target):(yh.setFromNormalAndCoplanarPoint(this.object.up,this.target),oa.intersectPlane(yh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ol||this._lastTargetPosition.distanceToSquared(this.target)>Ol?(this.dispatchEvent(xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Zt.copy(i).sub(this.target);let s=Zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cp(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function Pp(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Lp(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mh),this.state=Et.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ip(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Et.DOLLY;break;case Dn.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Et.ROTATE}break;case Dn.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Fl)}function Dp(r){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function Up(r){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(r.preventDefault(),this.dispatchEvent(Fl),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Mh))}function Np(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function Op(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Vn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=Et.TOUCH_ROTATE;break;case Vn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case Vn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Et.TOUCH_DOLLY_PAN;break;case Vn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Fl)}function Fp(r){switch(this._trackPointer(r),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Et.NONE}}function Bp(r){this.enabled!==!1&&r.preventDefault()}function zp(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kp(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}(function(r){"use strict";let e={};e.about="Oboe in C, full conservatoire system, semi-automatic octaves, 3rd octave key (after the Howarth XM)",e.length=600,e.measured=[[0,4.5,1],[1.5,5.15],[3,6.4],[4,7.7],[4.4,8.5,1],[5.4,8.95,1],[5.9,9.8],[6.8,11.2],[8.4,12.3],[10.6,12.85],[13,13],[14.7,12.95,1],[15,12.65,1],[15.2,10.5,1],[16.4,10.05],[17.6,10.05],[18.1,10.35,1],[18.6,10.9],[19.3,11.2],[20,10.9],[20.5,10.35,1],[21.2,10.05],[22.8,9.9,1],[82.3,10.15],[120,10.3],[163.7,10.55],[180,10.8],[200,11.15],[220,11.5],[232.6,11.7,1],[236.3,11.7,1],[240.5,11.65,1],[273.2,11.75],[310.8,11.95],[340,12.2],[364,12.4],[420,12.9],[460,13.1],[475.1,13.15,1],[482.9,13.45,1],[520.5,14.25],[529.9,14.8,1],[531.9,15.3,1],[532.3,16.6,1],[532.9,17.2],[534,17.35],[535,17.2],[535.6,16.85,1],[542.4,16.9],[554.2,17.1,1],[554.6,18],[555.3,18.4],[556.2,18.45],[557,18.2],[557.5,17.6,1],[558,17.4],[563,17.6],[568,18.25],[572.5,19.1],[576.5,20.2],[580,21.55],[582.8,22.65],[584.8,23.4,1],[585.15,24.15,1],[585.5,24.3,1],[588,24.4],[591.4,24.25],[594.2,23.8],[596.7,22.75],[598.5,21.2],[599.6,19.4],[600,18,1]],e.profile=(function(i){let s=(l,c,h,u,d)=>{let f=(T,k)=>Math.sqrt(Math.hypot(k[0]-T[0],k[1]-T[1]))||1e-6,p=f(l,c),_=p+f(c,h),m=_+f(h,u),v=p+(_-p)*d,g=(T,k,U,A)=>[(A-v)/(A-U)*T[0]+(v-U)/(A-U)*k[0],(A-v)/(A-U)*T[1]+(v-U)/(A-U)*k[1]],x=g(l,c,0,p),y=g(c,h,p,_),R=g(h,u,_,m);return g(g(x,y,0,_),g(y,R,p,m),p,_)},a=[[i[0][0],i[0][1]]],o=0;for(;o<i.length-1;){let l=o+1;for(;l<i.length-1&&!i[l][2];)l++;let c=i.slice(o,l+1);for(let h=0;h<c.length-1;h++){let u=c[h],d=c[h+1],f=c[h-1]||[2*u[0]-d[0],2*u[1]-d[1]],p=c[h+2]||[2*d[0]-u[0],2*d[1]-u[1]],_=Math.hypot(d[0]-u[0],d[1]-u[1]),m=c.length<3?1:Math.max(1,Math.ceil(_/(_>30?3:.6)));for(let v=1;v<=m;v++){let g=v===m?[d[0],d[1]]:s(f,u,d,p,v/m);g[0]>a[a.length-1][0]+1e-4&&a.push([Math.round(g[0]*100)/100,Math.round(g[1]*1e3)/1e3])}}o=l}return a})(e.measured),e.R=function(i){let s=e.profile;if(i<=s[0][0])return s[0][1];if(i>=s[s.length-1][0])return s[s.length-1][1];let a=0,o=s.length-1;for(;o-a>1;){let c=a+o>>1;s[c][0]<=i?a=c:o=c}let l=(i-s[a][0])/(s[o][0]-s[a][0]);return s[a][1]+(s[o][1]-s[a][1])*l},e.bellInside=[[600,17.8],[599.7,17.1],[598.8,16.7],[597,17],[593,18.6],[588,19.4],[582,18.4],[574,15.9],[562,12.9],[545,10.9],[520,9.6],[492,8.8]],e.joints={upper:[0,236.3],lower:[236.3,475.1],bell:[475.1,600]},e.jointOf=i=>i<236.3?"upper":i<475.1?"lower":"bell",e.rings=[[233.1,236.2,12.35,"upper"],[236.4,239.5,12.35,"lower"],[472,478,13.75,"bell"]],e.tenons=[[236.3,254.3,7.6,"upper"],[475.1,491.1,8.6,"lower"]],e.reed={tip:-50,thread:[-25,-11],cork:[-11,20],socket:3.5,cane:[[-50,3.5],[-48.5,3.55],[-44,3.32],[-37,2.92],[-30,2.52],[-25,2.25]],thick:[[-50,.3],[-46,.62],[-38,1.3],[-30,1.95],[-25,2.3]],threadR:[[-25.6,2.3],[-24.6,2.6],[-21,2.85],[-16,3.1],[-12,3.3],[-11,3.25]],corkR:3.45},e.zOf=function(i,s,a){let o=e.R(s)+(a||0),l=Math.abs(i)/o;if(l<=.8)return o*Math.sqrt(1-l*l);if(l>=1.5)return-o*.35*(l-1.5);let c=(l-.8)/.7,h=c*c,u=h*c;return o*((2*u-3*h+1)*.6+(u-2*h+c)*.7*-1.3333+(u-h)*.7*-.35)},e.rods=[["ULt","upper",11.4,34.5,93,.9],["UR","upper",-15.8,69.3,228.4,1.1],["URi","upper",-12.9,75,113,.8],["URj","upper",-13,137,148.5,.8],["UT","upper",4.4,89.6,120.3,1.5],["UL","upper",14.8,97.5,178,.9],["ULa","upper",13.6,175.4,200.5,1],["ULb","upper",15.9,178,200.5,.7],["UA","upper",1.7,207.2,220.8,1.5],["LR","lower",-15.2,243,325,1.1],["LRo","lower",-21.7,294,326,1],["LRa","lower",-11,296.6,311,1.3],["LF1","lower",1.7,333.4,460.3,1.45],["LF2","lower",-4.4,341.2,418,1.2],["LL1","lower",12.5,243,345,.9],["LL2","lower",14.6,243,312,.9],["LLo","lower",18.1,256.8,462.4,.9],["BR","bell",1.6,476.5,526.2,1.4]],e.axles=[["XK","upper",62.6,-5.6,5.6,1],["XE","lower",378.5,5.2,15,1.25],["XC","lower",435.7,5.2,15.2,1.25]],e.rod=i=>{let s=e.rods.find(a=>a[0]===i);return s?{id:i,joint:s[1],u:s[2],s0:s[3],s1:s[4],r:s[5]}:null},e.posts=[[6.2,32.8,2],[9.9,32.6,2.3],[-5.6,62.6,2.5],[5.6,62.6,2.5],[-15.8,69.3,2.5],[-12.6,74.6,1.7],[-13,149.4,1.7],[4.1,89.6,2.7],[4.6,120.3,2.6],[8.1,97.7,2],[11.8,98,2.5],[-15.6,115.4,2.6],[-9.6,115.4,2.1],[-14.2,138,2.4],[12.2,158.4,2.6],[-16.8,153.6,2],[-14.3,156.2,2],[11.8,166.8,2.5],[-15.2,170,2.3],[-15.4,185,2.2],[-14.3,207.8,2.4],[1.6,207.2,2.6],[1.8,220.8,2.5],[-15.6,227.9,2.5],[-10.6,228,2.1],[10.4,229,2],[14.7,200.9,2.1],[14.6,176.8,2.2],[12.6,225.2,1.5],[14.9,226.6,1.5],[13.5,244.6,2.3],[-15.2,244.8,2.3],[-15.2,263,2.3],[-10.6,262.6,2.2],[-16.4,281,2.3],[-12.6,283.6,2],[11,284.6,2.5],[-7.8,296.2,2.1],[-11,296.6,2.4],[-11.2,311.2,2.3],[-8,311,2],[10.4,305.8,2.3],[13.6,306.4,2.2],[12.6,311.6,2.2],[1.4,333.4,2.6],[5.2,338.2,2.3],[-3.6,341.2,2.5],[15.6,338.4,2.2],[-2.7,375.6,2.2],[5.2,378.6,2.3],[15,378.4,2.3],[1.6,404.6,2.5],[-4,418,2.6],[5.2,435.8,2.4],[15.2,435.6,2.4],[1.2,460.3,2.6],[17,464.3,1.9],[1.2,476.2,2],[1.2,526.2,2.6]];let t=(i,s,a,o,l,c,h)=>{h=h||.3;let u=Math.hypot(a-i,o-s),d=[(a-i)/u,(o-s)/u],f=[-d[1],d[0]],p=h*u,_=[],m=[],v=x=>x<=p?l/2*Math.sqrt(Math.max(0,1-Math.pow((p-x)/p,2))):c/2+(l-c)/2*(1+Math.cos(Math.PI*Math.min(1,(x-p)/(u-p))))/2,g=(x,y)=>[i+d[0]*x+f[0]*y,s+d[1]*x+f[1]*y];_.push(g(0,0));for(let x=1;x<=6;x++){let y=p-p*Math.cos(x/6*Math.PI/2);_.push(g(y,v(y))),m.push(g(y,-v(y)))}for(let x=1;x<=5;x++){let y=p+(u-p)*x/5;_.push(g(y,v(y))),m.push(g(y,-v(y)))}return _.concat(m.reverse())};e.tear=t;let n=(i,s,a,o,l,c)=>{let h=Math.atan2(l-s,o-i),u=[Math.cos(h),Math.sin(h)],d=[-u[1],u[0]],f=Math.hypot(o-i,l-s),p=[];for(let g=0;g<=11;g++){let x=h+.72+(2*Math.PI-1.44)*g/11;p.push([i+a*Math.cos(x),s+a*Math.sin(x)])}let _=(g,x)=>[i+u[0]*g+d[0]*x,s+u[1]*g+d[1]*x],m=g=>c/2+(a*.66-c/2)*Math.pow(Math.max(0,1-(g-a*.75)/(f*.62-a*.75)),1.7),v=[.4,.52,.66,.82,1].map(g=>f*g);for(let g of v)p.push(_(g,-m(g)).concat(g===f?[1]:[]));for(let g of v.slice().reverse())p.push(_(g,m(g)).concat(g===f?[1]:[]));return p};e.keys=[{id:"OCT2",kind:"touch",joint:"upper",name:"Side octave key",finger:"L1",hint:"the side of the left first finger",axis:"ULt",angle:9,at:[18.4,118],side:"R",carries:"V2",pieces:[["shape",[[17.7,96.4],[16.4,100],[15.6,108],[15,116],[14.8,122],[15.5,128],[17.2,131.8],[18.5,132.5],[20.4,130.6],[21.6,126],[21.8,121],[21.2,114],[20.4,106],[19.6,99.5],[19.1,96.6]],{plane:[38,2],dome:1.2,twist:-13}],["arm",[[9.9,94],[19.4,94]],2.4,2.4,{z:3.5}],["arm",[[18.9,93],[18.6,97.6]],2.2,2.6,{z:3.2}],["arm",[[13.4,47.5],[2.6,47.5]],2.5,2.5,{tip:"a"}],["screw",.2,47.4,1.7,{h:4.5}],["cork",2.2,47.5,1.2,2.2],["arm",[[13.6,37.3],[-.1,37.3],[-.1,31.6]],2.4,2.3,{tip:"a",corner:!0}],["cup",-.2,29.2,3.6,{}]]},{id:"LINK",kind:"fixed",joint:"upper",name:"Octave link",pieces:[["arm",[[.1,47.4],[0,73]],2.4,2.4,{h:4}]]},{id:"V1",kind:"pad",joint:"upper",name:"1st octave vent",axis:"UR",angle:5,rest:"closed",pieces:[["arm",[[-17.8,73.4],[.3,73.4]],2.5,2.5,{tip:"a"}],["arm",[[.2,73.4],[.2,77.2]],2.4,2.4,{}],["screw",.1,72.9,1.5,{h:4.5}],["cup",.2,79.6,3.7,{}]]},{id:"V3",kind:"pad",joint:"upper",name:"3rd octave vent",axis:"URi",angle:7,rest:"closed",pieces:[["arm",[[-15.8,93.3],[-10.6,93.3]],1.4,2.6,{tip:"a"}],["cup",-8.3,93.3,3.8,{}]]},{id:"PD",kind:"pad",joint:"upper",name:"D trill pad",axis:"UT",angle:6,rest:"closed",pieces:[["arm",[[16.4,102.6],[-.4,102.6],[-5,107.4]],2.4,2.5,{corner:!0}],["cup",-6.3,108.4,3.9,{}]]},{id:"PCT",kind:"pad",joint:"upper",name:"C\u266F trill pad",axis:"UT",angle:6,rest:"closed",pieces:[["arm",[[16.2,114.7],[-.4,114.7],[-5,119.4]],2.4,2.5,{corner:!0}],["cup",-6.3,120.3,4,{}]]},{id:"L1",kind:"plate",joint:"upper",name:"B key",finger:"L1",hint:"left first finger; rolls down onto the ledge for the half-hole",axis:"UR",angle:3.6,at:[.4,133.8],side:"R",pieces:[["arm",[[-17.6,134.2],[-3.9,133.8]],1.7,7.8,{tip:"a",flare:!0}],["shape",[[-2,138],[-2.3,139.7],[-4.2,140.8,1],[-3.75,142.2],[-3.7,143.8],[-2.6,145.2],[.4,145.7],[3.4,145.2],[4.5,143.8],[4.55,142.2],[5,140.8,1],[3.1,139.7],[2.8,138],[.4,137.4]],{h:.6,dome:.2,ledge:!0,only:"2d"}],["shape",[[-2.1,137.8],[-2.2,139.4],[-3,140.7],[-3.8,142],[-3.75,143.7],[-2.5,145.1],[.4,145.6],[3.3,145.1],[4.55,143.7],[4.6,142],[3.8,140.7],[3,139.4],[2.9,137.8],[.4,137.2]],{h:.6,dome:.12,flat:!0,ledge:!0,only:"3d"}],["plate",.4,133.8,5.9,{perf:1}]]},{id:"TRD",kind:"touch",joint:"upper",name:"C\u2013D trill key",finger:"L2",hint:"between the first and second fingers",axis:"UL",angle:14,at:[10.6,149.2],side:"R",pieces:[["shape",[[6.6,150.4],[8.2,148.4],[11,147],[14.4,146.2],[17,145.4],[17.5,146.6],[16,148.7],[13.8,150.8],[11,151.8],[8.2,151.6]],{plane:[28,7.5],dome:.6}],["arm",[[14.8,151.2],[13,149.6]],2.2,2.6,{z:5,zz:[4,6.6],cap:"round",only:"3d"}]]},{id:"VC",kind:"pad",joint:"upper",name:"C vent",axis:"UR",angle:5,rest:"closed",pieces:[["arm",[[-17.6,150.6],[-2.8,150.5]],1.7,2.8,{tip:"a"}],["cup",.3,150.4,3.75,{}]]},{id:"L2",kind:"plate",joint:"upper",name:"A key",finger:"L2",hint:"left second finger",axis:"UR",angle:3.6,at:[0,164.3],side:"R",pieces:[["arm",[[-17.6,164.6],[-4.3,164.3]],1.7,7.8,{tip:"a",flare:!0}],["plate",0,164.3,5.95,{perf:1.5}]]},{id:"TRC",kind:"touch",joint:"upper",name:"C\u266F trill key",finger:"L3",hint:"between the second and third fingers",axis:"ULa",angle:14,at:[10.6,176.6],side:"R",pieces:[["shape",[[6.6,177.6],[8.2,175.6],[11,174.2],[14.4,173.5],[17,172.9],[17.5,174.1],[16,175.9],[13.8,177.9],[11,178.9],[8.2,178.8]],{plane:[28,8],dome:.6}],["arm",[[13.6,178.6],[12.6,176.8]],2.2,2.6,{z:6,zz:[6,7.4],cap:"round",only:"3d"}]]},{id:"VBb",kind:"pad",joint:"upper",name:"B\u266D vent",axis:"UR",angle:5,rest:"closed",pieces:[["arm",[[-17.6,180],[-2.8,179.8]],1.7,2.8,{tip:"a"}],["cup",.3,179.7,3.75,{}]]},{id:"L3",kind:"plate",joint:"upper",name:"G key",finger:"L3",hint:"left third finger",axis:"UR",angle:3.6,at:[0,197.9],side:"R",pieces:[["arm",[[-17.6,198.3],[-4.3,197.9]],1.7,7.8,{tip:"a",flare:!0}],["plate",0,197.9,5.9,{perf:1.5}]]},{id:"LGs",kind:"touch",joint:"upper",name:"G\u266F key",finger:"L4",hint:"left little finger: the top, longest key",axis:"UA",angle:6,at:[19,203.6],side:"R",pieces:[["shape",[[1.5,210.4],[5.4,206.9],[10,203.4],[16,200.6],[22,199.5],[25.6,200.5],[26.8,202.6],[25.6,205.4],[21,207.6],[15,208.9],[10,209.8],[6,211.7],[1.7,214.2]],{plane:[14,10.5],dome:1.1}],["arm",[[-17.6,217.3],[10,217.3]],2.6,2.3,{tip:"a"}],["ball",10.4,217.3,1.75]]},{id:"LEb",kind:"touch",joint:"lower",name:"Left E\u266D key",finger:"L4",hint:"left little finger: the small inner key",axis:{across:[252.6,18.2,5]},angle:4.5,at:[14.8,215.6],side:"R",pieces:[["shape",[[10.8,215.5],[11.8,212.6],[14.5,211.4],[17.6,212.4],[19.6,215.2],[19.6,219],[18.6,222.4],[16.4,220.6],[13,219.4],[11.2,217.8]],{plane:[18,9],dome:.2,flat:!0}],["arm",[[15.4,217.8],[17,221.4],[18,225],[18.2,230],[18.2,251.6]],7,2.9,{z:5,thick:1.2,smooth:!0,cap:"round",waist:.34,strap:1}]]},{id:"LB",kind:"touch",joint:"lower",name:"Low B key",finger:"L4",hint:"left little finger: the middle key",axis:{across:[252.6,22,4]},angle:4.5,at:[31,212],side:"R",pieces:[["shape",[[20.8,216.4],[22,213.2],[25,211],[28.5,209.5],[32,208.5],[34.9,208.4],[36.2,209.2],[35.5,211.2],[33.6,214],[30.6,216.4],[27,217.8],[24,218.8],[22,218.6]],{plane:[18,5],dome:1}],["arm",[[25.8,214.8],[23.4,218.4],[22.2,222.4],[22,228],[22,251.6]],7.6,2.9,{z:4,thick:1.2,smooth:!0,cap:"round",waist:.42,strap:2}]]},{id:"LBb",kind:"touch",joint:"lower",name:"Low B\u266D key",finger:"L4",hint:"left little finger: the lowest, outer key",axis:{across:[252.6,25,3]},angle:4.5,at:[35.6,221.6],side:"R",pieces:[["shape",[[25,227.4],[26,222.6],[30.4,218.8],[35,216.9],[39.4,216.5],[41.5,217.3],[41.1,219.3],[39.4,222.2],[36.6,225.2],[33,227.6],[28.6,229]],{plane:[18,2.5],dome:1}],["arm",[[30.6,223.8],[27.6,227],[25.8,230.8],[25.2,236],[25.1,258.6]],8.6,4.2,{z:2.3,thick:1.2,smooth:!0,cap:"round",waist:.5,strap:3}],["cork",29.8,218.2,2,1.2,{z:4.2,face:18,s3:[216,220]}]]},{id:"PGs",kind:"pad",joint:"upper",name:"G\u266F pad",axis:"UR",angle:5,rest:"closed",pieces:[["arm",[[-17.8,224.9],[-6.8,224.9],[-3.4,226.4]],2.5,2.6,{tip:"a"}],["arm",[[-1.4,229.8],[-.6,232.4],[-.7,234.6],[-1.6,237.1]],2.4,2.4,{bridge:!0,cap:"round"}],["cup",-.3,227.3,3.6,{}],["cork",.6,227.9,2.8,2.8,{h:2.5}],["screw",-1.6,229.2,1.25]]},{id:"RGs",kind:"touch",joint:"upper",name:"Side G\u266F key",finger:"R1",hint:"the side of the right first finger",axis:"UR",angle:10,at:[-24.2,242],side:"L",pieces:[["shape",[[-20.4,226.4],[-20.6,230],[-21.3,236],[-21.2,243],[-21.9,249.6],[-23.6,254.6],[-25,255.6],[-26.2,253],[-27.4,247.6],[-27.6,240],[-26,233],[-22.8,227.6]],{plane:[-25,6],dome:1.3,twist:24}],["arm",[[-15.4,225.6],[-18.6,225.7],[-20.6,226.8],[-21.7,229.4],[-22,231.6]],2.2,3,{z:5.8,zz:[4.4,6],smooth:!0,cap:"round"}]]},{id:"RA",kind:"touch",joint:"upper",name:"Small side key",finger:"R1",hint:"a trill touch hooked over the side G\u266F key",axis:"UR",angle:8,at:[-23.6,225],side:"L",pieces:[["arm",[[-15.2,223.6],[-23,224.8]],2,1.6,{z:6.6,zz:[5,7.6]}],["disc",-23.6,225,2.35,2.35,{plane:[-38,8],dome:.9}]]},{id:"UFIX",kind:"fixed",joint:"upper",name:"Rods and posts",pieces:[["shape",[[-8.7,136.8],[-10.2,140.6],[-10.4,144],[-9.6,147.6],[-8.6,149.6],[-7.4,146.6],[-7,143],[-7.6,139.6]],{h:2.6,dome:.5}],["arm",[[-8.5,146.6],[-9.4,149],[-12,150.4],[-15.4,150.5]],1.7,2,{h:2,smooth:!0}],["arm",[[-.2,171.9],[16.4,171.9]],2.8,2.5,{cap:"round"}],["box",10.7,13.3,133.4,146.6,{only:"3d"}],["shape",[[10.8,134.8,1],[14,132,1],[14,144.8,1],[12.4,146.8,1],[10.8,146.2,1]],{look:"slate",only:"2d"}],["arm",[[11.4,134.8],[14.8,134.8]],1.7,1.7,{h:2.6,only:"3d"}],["arm",[[11.4,145.2],[14.8,145.2]],1.7,1.7,{h:2.6,only:"3d"}],["box",11,13.5,152.6,157],["stub",-15.6,-19.6,125.3,1.7],["stub",-16,-21,157.8,1.7],["stub",-17,-21.4,174.2,1.6],["stub",-17.5,-21.6,189.8,1.5],["stub",-16.5,-21.5,194.6,1.4],["arm",[[-16,203.2],[-10.8,203.2]],1.8,2.6,{}],["arm",[[-16,207.6],[-9.8,207.6]],1.8,2.6,{}],["arm",[[-16,212.2],[-11.2,212.2]],1.8,2.6,{}],["screw",-10.8,203.2,1.5],["screw",-9.8,207.6,1.5],["screw",-11.2,212.2,1.5]]},{id:"OCT3",kind:"touch",joint:"upper",back:!0,name:"3rd octave key",finger:"LT",hint:"left thumb, rolled up from the thumb octave key",axis:"UR",angle:4,at:[.4,137],side:"back",opens:"V3",pieces:[["arm",[[17,116.6],[6,116.6],[2,117],[.4,118.6],[.1,121.6],[.1,126]],3,3,{smooth:!0}],["shape",[[-1.4,121],[-1.6,125],[-2.4,130],[-3.5,135],[-3.6,139],[-2.2,142.8],[.3,144.6],[2.8,142.8],[4.3,139],[4.2,135],[3,130],[1.9,125],[1.5,121]],{h:3.4,dome:.5,ridge:[[.3,130.6],[.4,141.2]]}]]},{id:"OCT1",kind:"touch",joint:"upper",back:!0,name:"Thumb octave key",finger:"LT",hint:"left thumb",axis:"UR",angle:4,at:[.8,154.6],side:"back",opens:"V1",pieces:[["arm",[[13.4,155.8],[9.4,155.2],[4.2,154.6]],3.2,9.5,{flare:!0}],["disc",.8,154.6,5.4,9,{h:3.4,dome:.15,flat:!0}]]},{id:"UBACK",kind:"fixed",joint:"upper",back:!0,name:"Octave key strap",pieces:[["arm",[[15.5,107.6],[-11.9,107.6],[-11.9,134]],3.2,3,{corner:!0,sq:!0,h:1.3}],["shape",[[-12.6,133],[-12.4,138],[-11.6,143],[-11.2,148],[-10.2,152.6],[-8.6,150],[-7.6,146],[-8.2,141],[-9.6,136],[-10.6,133]],{h:1.3,dome:.25}],["ball",8.4,149.6,1.8],["ball",12.4,150,2.5],["shape",[[14.3,153,1],[18.7,153,1],[18.5,170],[18.6,190],[19.5,199],[21.1,205.6],[20.3,211],[20.6,216],[22.1,221.6],[21,228.4],[19.4,235.6,1],[15.2,235.6,1],[15.4,215],[14.6,195],[14.3,174]],{look:"strap",only:"2d"}],["screw",13.3,204.8,1.5,{only:"2d"}],["screw",13.3,214,1.5,{only:"2d"}]]},{id:"R1",kind:"plate",joint:"lower",name:"F\u266F key",finger:"R1",hint:"right first finger",axis:"LR",angle:3.6,at:[0,256.3],side:"L",pieces:[["arm",[[-17.6,256.8],[-4.1,256.3]],1.7,7.6,{tip:"a",flare:!0}],["arm",[[-14.6,242.2],[-10.4,240.9],[-6.3,239.4],[-2.9,238],[-1.4,236.5]],2.6,2.4,{bridge:!0,h:1.12,cap:"round"}],["plate",0,256.3,5.75,{}]]},{id:"TRD2",kind:"touch",joint:"lower",name:"C\u2013D trill key (right hand)",finger:"R1",hint:"the right first finger rolls down onto it",axis:"LR",angle:4,at:[.3,265.2],side:"L",pieces:[["shape",[[-5.1,264.5],[-4.6,262.9],[-3,262.1],[.3,261.9],[3.6,262.1],[5.2,262.9],[5.7,264.5],[5.1,266.8],[3.2,267.9],[.3,268.1],[-2.6,267.9],[-4.5,266.8]],{h:2.4,dome:.22,under:!0,flat:!0}]]},{id:"VFs",kind:"pad",joint:"lower",name:"F\u266F vent",axis:"LR",angle:4.5,rest:"open",pieces:[["arm",[[-17.6,273.2],[-3.6,273]],2,3.4,{tip:"a"}],["cup",.5,273,4.5,{lift:1.6}]]},{id:"R2",kind:"plate",joint:"lower",name:"E key",finger:"R2",hint:"right second finger",axis:"LR",angle:3.6,at:[.7,290.9],side:"L",pieces:[["arm",[[-17.2,291.2],[-3.9,290.9]],1.7,8.2,{tip:"a",flare:!0}],["stub",-14.6,-21.4,286,1.6],["stub",-14.6,-21.4,289.8,1.6],["arm",[[-24.2,293.3],[-15,293.3]],2.4,2.4,{tip:"a"}],["plate",.7,290.9,6.3,{perf:.7}]]},{id:"FK",kind:"touch",joint:"lower",name:"F key",finger:"R3",hint:"the right third finger moves up onto it",axis:"LRa",angle:8,at:[1,306.4],side:"L",opens:"PF",pieces:[["shape",[[-11,305],[-8.4,304.5],[-6,303.6],[-4,303.3],[0,303.2],[4.4,303.1],[7.2,303.4],[7.7,304.6],[6.9,306.6],[5,308.6],[2,309.8],[-2,309.7],[-5.6,308.4],[-8.6,307.3],[-11,307.2]],{h:3,dome:.85}]]},{id:"R3",kind:"plate",joint:"lower",name:"D key (the open ring)",finger:"R3",hint:"right third finger: its tip covers the hole",axis:{along:[-17.1,313.6,326.6]},angle:3.6,at:[.6,320.4],side:"L",pieces:[["shape",[[.6,314.2],[-5,314.2],[-10,314.2],[-15,314.2],[-18,314.6],[-19.6,316.2],[-19.8,318.4],[-19.8,322.4],[-19.6,324.6],[-18,326.2],[-15,326.6],[-10,326.6],[-5,326.6],[.6,326.6],[2,320.4]],{under:!0,flat:!0,hole:[[-16.1,316.1],[-15.2,315.6],[-13.4,315.7],[-11.6,316.2],[-9.9,317.1],[-8.4,318.4],[-7.2,319.7],[-6.8,320.4],[-7.2,321.1],[-8.4,322.4],[-9.9,323.7],[-11.6,324.6],[-13.4,325.1],[-15.2,325.2],[-16.1,324.7],[-16.2,322.6],[-16.25,320.4],[-16.2,318.2]]}],["plate",.6,320.4,6.2,{ring:2.7}]]},{id:"BAN",kind:"touch",joint:"lower",name:"Banana key (low C)",finger:"R3",hint:"the right third finger slides onto it",axis:{across:[311.6,12.6,9]},angle:6,at:[13,326],side:"R",pieces:[["arm",[[12.9,314.4],[14.2,316.4],[14.8,319.8],[13.2,323.6],[11.7,327.6],[12,332],[12.5,338],[12.4,348.8]],3.3,2.9,{plane:[30,9.5],smooth:!0,thick:1.5,crown:.5,cap:"round"}]]},{id:"RC",kind:"touch",joint:"lower",name:"C key",finger:"R4",hint:"right little finger: the upper key",axis:"LF2",angle:5,at:[-23.6,331],side:"L",pieces:[["shape",[[-5.2,334.4],[-8,333.6],[-13,330],[-18,326.2],[-23,325],[-28,326.6],[-30.2,331],[-28.6,335.6],[-24,337.4],[-19,337.2],[-14,336],[-9,336.7],[-5.4,336.9]],{plane:[-24,8],dome:1.8}],["arm",[[-7.4,335],[-3,336.2],[1.2,337.8]],3,2.6,{z:7.6,zz:[12.1,14.6]}],["screw",-5.6,335.5,1.3,{h:3.7}],["box",.1,3.2,335.6,340.2,{z:12,only:"2d"}]]},{id:"RCs",kind:"touch",joint:"lower",name:"C\u266F key",finger:"R4",hint:"right little finger: the round middle key",axis:"LF2",angle:8,at:[-16.4,341],side:"L",pieces:[["shape",n(-16.4,341,5.25,-3.6,345.8,2.9),{plane:[-12,11],dome:1.5,knob:[-16.4,341,5.25]}],["box",-5.9,-2.8,344,348.6,{z:12,only:"2d"}]]},{id:"REb",kind:"touch",joint:"lower",name:"E\u266D key",finger:"R4",hint:"right little finger: the lower, longest key",axis:"LF2",angle:5,at:[-28,345.6],side:"L",pieces:[["shape",[[-3.8,352.3,1],[-8,351.2],[-14,349.6],[-19,347],[-21.6,342.6],[-25,339.8],[-30,339.8],[-33.6,342.6],[-34.4,346.4],[-32.4,350],[-28,351.8],[-22,352.2],[-14,352.8],[-8,354.4],[-3.8,355.2,1]],{plane:[-24,5],dome:1.8}],["box",-5.9,-2.8,351.6,356.4,{z:12,only:"2d"}]]},{id:"PEb",kind:"pad",joint:"lower",name:"E\u266D pad",axis:{across:[378.5,10.2,0]},angle:5,rest:"closed",pieces:[["arm",[[9.1,362.4],[9.6,367],[10.9,373.6],[10.7,380],[11.2,385],[11.9,390.4]],2.4,2.6,{}],["cup",9.2,357.6,5.7,{th:34}]]},{id:"PFV",kind:"pad",joint:"lower",name:"Forked-F vent",axis:{line:[[350,-12.5,-6.5],[365,-12.5,-6.5]]},angle:6,rest:"closed",pieces:[["cup",-15.8,357.3,5.9,{th:-90}]]},{id:"PF",kind:"pad",joint:"lower",name:"F pad",axis:"LRa",angle:6,rest:"closed",hidden2d:!0,pieces:[["cup",-13.6,303.6,4.7,{th:-105}]]},{id:"PDh",kind:"pad",joint:"lower",name:"D pad (closed for low C)",axis:"LF2",angle:8,rest:"open",pieces:[["arm",[[-9.4,386.5],[-4.4,386.5]],3,3,{}],["cup",-14.4,386,7.6,{th:-58,lift:3.4,over:!0}]]},{id:"PCs",kind:"pad",joint:"lower",name:"C\u266F pad",axis:{across:[435.7,10.4,0]},angle:5,rest:"closed",pieces:[["arm",[[9.5,424.4],[10.1,429],[11.3,434.6],[10.8,441],[11.2,449.4]],2.4,2.6,{}],["cup",9.4,419.6,5.5,{th:34}]]},{id:"PC",kind:"pad",joint:"lower",name:"C pad (closed for low B)",axis:"LF1",angle:8,rest:"open",pieces:[["arm",[[-9.4,452.5],[1.7,452.5]],3,3,{}],["cup",-14.6,452.6,7.6,{th:-56,lift:3.6,over:!0}]]},{id:"LFIX",kind:"fixed",joint:"lower",name:"Rods and posts",pieces:[["shape",[[-11.7,279.3],[-11.2,277.4],[-9.4,276.4],[-7,276.5],[-4.6,277.7],[-1.8,278.5],[-1.8,281],[-4.6,281.3],[-7,282.2],[-9.4,282.4],[-11.2,281.3]],{h:2.5,dome:.35,flat:!0,look:"white"}],["arm",[[-3.2,279.75],[16.6,279.8]],2.6,2.6,{tip:"b"}],["box",-15,-12.6,243.4,258],["arm",[[2.6,301.6],[16.8,301.5]],2.8,2.8,{tip:"b",cap:"round"}],["stub",19,24.4,301.5,1.7],["arm",[[.2,329.1],[9.6,329.1]],3,3,{cap:"round"}],["arm",[[9.4,329.5],[20.6,329.5]],1.8,1.8,{}],["arm",[[3.2,337.7],[17,337.7]],2.6,2.6,{}],["arm",[[-1,349.7],[13,349.7]],2.4,2.4,{}],["screw",9,349.7,1.15],["arm",[[-8.2,366.7],[12.6,366.7]],2.6,2.6,{tip:"a"}],["screw",12.4,366.2,1.3],["arm",[[-.8,389.4],[14.6,389.4]],2.4,2.4,{tip:"a"}],["screw",14.6,389.2,1.6],["arm",[[6.4,397.3],[15,397.3]],2.6,2.6,{only:"2d"}],["ball",7.2,397.3,1.7,{only:"2d"}],["arm",[[-.8,397.3],[15,397.3]],2.4,2.6,{tip:"a",only:"3d"}],["screw",13.8,397.2,1.6],["arm",[[-1.6,401.4],[16.6,401.4]],2.4,2.2,{tip:"a"}],["arm",[[-.8,407.3],[15,407.3]],2.6,2.6,{tip:"a"}],["screw",14.2,407.4,1.4],["arm",[[-8.2,411.6],[19.4,411.6]],2.8,2.6,{tip:"a"}],["arm",[[-1.4,449.5],[14.6,449.5]],2.6,2.6,{tip:"a"}],["screw",14.2,449.4,1.4],["arm",[[17.2,397],[22.6,397]],2.4,2.4,{thick:2}],["arm",[[17.2,420],[22.6,420]],2.4,2.4,{thick:2}],["arm",[[21.2,396.2],[21.2,420.8]],2.6,2.6,{thick:2.2}],["screw",21.2,402.4,.75,{only:"2d"}],["screw",21.2,415.2,.75,{only:"2d"}],["stub",20.8,26.4,409.4,1.6],["box",16.4,24,250.4,254.8,{z:5.5}],["box",16.4,19.8,250.4,257.6,{z:5.5}],["box",20.2,26.8,259,261.6,{z:3.4}],["arm",[[9.8,460.7],[21,460.7]],2.2,2.2,{}],["box",12.6,20.4,462,466.6],["arm",[[11.2,460.7],[11.2,470.2]],2.2,2.2,{}],["arm",[[11.6,468.6],[7.4,468.6]],2.6,2.6,{}],["cork",8.2,468.6,2.4,3,{h:.45}],["stub",10.6,14.2,470.4,1.2]]},{id:"REST",kind:"fixed",joint:"lower",back:!0,name:"Thumb rest",finger:"RT",hint:"the right thumb sits under it",at:[1.6,269.6],side:"back",pieces:[["disc",1.4,258,8,6.6,{h:.3,dome:.15,plain:!0}],["box",-1.1,4.4,250.8,265.4,{h:.75,top:!0}],["box",0,3.1,248.9,270.6,{h:1.3,top:!0}],["screw",-3.4,258,1.25],["screw",1.55,258,1.3,{h:2.35}],["screw",6.4,258,1.25],["shape",[[-6.5,266.8],[-4.4,268.2],[1.6,269.4],[7.8,268.2],[9.9,266.8],[10.9,267.5],[10.8,268.9],[8.4,270.7],[1.6,272],[-5,270.7],[-7.4,268.9],[-7.5,267.5]],{h:2,dome:.3,ledgeOut:7}]]},{id:"PB",kind:"pad",joint:"bell",name:"B pad (closed for low B\u266D)",axis:"BR",angle:7,rest:"open",pieces:[["arm",[[-9.6,497.6],[4.8,497.6]],3,3,{tip:"b"}],["arm",[[-1.8,479.3],[11.2,479.3],[11.2,471]],2.6,2.2,{tip:"a",corner:!0}],["cup",-15.2,497.4,8,{th:-56,lift:3.6,over:!0}]]},{id:"VLB",kind:"pad",joint:"bell",name:"Low B\u266D vent",axis:"BR",angle:7,rest:"closed",pieces:[["arm",[[-1.8,521.8],[9.6,521.8]],2.4,2.4,{tip:"a"}],["cup",13.6,521.6,5.4,{th:52}]]}],e.key=i=>e.keys.find(s=>s.id===i),e.plateHoles={L1:"C\u266F hole",L2:"B hole",L3:"A hole",R1:"G hole",R2:"forked-F hole",R3:"E hole"},e.restOpen={VFs:!0,PDh:!0,PC:!0,PB:!0},e.pads=["V2","V1","V3","PD","PCT","VC","VBb","PGs","VFs","PF","PEb","PFV","PDh","PCs","PC","PB","VLB"],e.touches=["OCT1","OCT3","OCT2","L1","TRD","L2","TRC","L3","LGs","LEb","LB","LBb","RGs","RA","R1","TRD2","R2","X1","FK","R3","BAN","X2","RC","RCs","REb","X3"],e.linkage=function(i){let s=i instanceof Set?i:new Set(i||[]),a=d=>s.has(d),o=a("L1h"),l=a("L1")||o,c={V2:a("OCT2"),V1:a("OCT1")&&!a("OCT2"),V3:a("OCT3"),PD:a("TRD")||a("TRD2"),PCT:a("TRC"),VC:a("R1")&&!a("L2"),VBb:a("R1")&&!a("L3"),PGs:a("LGs")||a("RGs"),VFs:!(a("R2")||a("RC")),PF:a("FK"),PEb:a("LEb")||a("REb"),PFV:a("R3")&&!a("R2"),PDh:!(a("RC")||a("RCs")||a("BAN")),PCs:a("RCs"),PC:!(a("LB")||a("LBb")),PB:!a("LBb"),VLB:a("LBb")},h=new Set,u=new Set;for(let d of s){let f=d==="L1h"?"L1":d;h.add(f),u.add(f)}l&&(h.add("L1"),u.add("L1"));for(let d of e.pads){let f=!!e.restOpen[d];c[d]!==f&&(h.add(d),f&&u.add(d))}return a("RC")&&!a("R3")&&h.add("R3"),{open:c,down:h,lit:u,half:o}},e.fingerNames={LT:"Left thumb",L1:"Left 1st finger",L2:"Left 2nd finger",L3:"Left 3rd finger",L4:"Left little finger",RT:"Right thumb",R1:"Right 1st finger",R2:"Right 2nd finger",R3:"Right 3rd finger",R4:"Right little finger"},r.OboeShape=e})(typeof window<"u"?window:globalThis);var we=(r,e,t)=>new N(r,e,t),Pt=ra.clamp,Gt=(r,e,t)=>{let n=Pt((t-r)/(e-r),0,1);return n*n*(3-2*n)},Ut=we(1,0,0),Jr=we(0,1,0),ua=we(0,0,1),en=Math.PI/180,Vp=(()=>{let r="vec3 CustomToneMapping( vec3 color ) { return color; }",e=et.tonemapping_pars_fragment||"";return e.includes("vtFilm")?!0:e.includes(r)?(et.tonemapping_pars_fragment=e.replace(r,"vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }"),!0):!1})();function Hp(r,e){return new gi(r,!1,"centripetal").getPoints(e)}function Ph(r,e,t={}){let n=r.length,i=t.segs||28,s=[0];for(let A=1;A<n;A++)s[A]=s[A-1]+r[A].distanceTo(r[A-1]);let a=s[n-1],o=[];for(let A=0;A<n;A++)o[A]=typeof e=="function"?e(s[A],a,A):Array.isArray(e)?e[A]:e;let l=[];for(let A=0;A<n;A++){let H=r[Math.max(0,A-1)],W=r[Math.min(n-1,A+1)];l[A]=W.clone().sub(H).normalize()}let c=(t.up||(Math.abs(l[0].z)<.9?ua:Ut)).clone();c.addScaledVector(l[0],-c.dot(l[0])).normalize();let h=t.scaleN||1,u=t.scaleB||1,d=t.sq||2,f=!!t.inside,p=[],_=[],m=[],v=[],g=new sn,x=we(),y=we(),R=we();for(let A=0;A<n;A++){A>0&&(g.setFromUnitVectors(l[A-1],l[A]),c.applyQuaternion(g),c.addScaledVector(l[A],-c.dot(l[A])).normalize()),R.crossVectors(l[A],c);let H=A===0?(o[1]-o[0])/(s[1]-s[0]||1):A===n-1?(o[A]-o[A-1])/(s[A]-s[A-1]||1):(o[A+1]-o[A-1])/(s[A+1]-s[A-1]||1);for(let W=0;W<=i;W++){let j=W/i*Math.PI*2,K=Math.cos(j),Y=Math.sin(j),oe=K,ce=Y,ge=K/h,fe=Y/u;d!==2&&(oe=Math.sign(K)*Math.pow(Math.abs(K),2/d),ce=Math.sign(Y)*Math.pow(Math.abs(Y),2/d),ge=Math.sign(K)*Math.pow(Math.abs(K),2*(d-1)/d)/h,fe=Math.sign(Y)*Math.pow(Math.abs(Y),2*(d-1)/d)/u),x.set(0,0,0).addScaledVector(c,oe*h).addScaledVector(R,ce*u),p.push(r[A].x+x.x*o[A],r[A].y+x.y*o[A],r[A].z+x.z*o[A]),y.set(0,0,0).addScaledVector(c,ge).addScaledVector(R,fe).normalize().addScaledVector(l[A],-H).normalize(),f&&y.negate(),_.push(y.x,y.y,y.z),m.push(W/i,s[A]/(t.uvLen||a||1))}}let T=i+1;for(let A=0;A<n-1;A++)for(let H=0;H<i;H++){let W=A*T+H,j=W+1,K=W+T,Y=K+1;f?v.push(W,K,j,j,K,Y):v.push(W,j,K,j,Y,K)}let k=(A,H)=>{let W=p.length/3,j=l[A];p.push(r[A].x,r[A].y,r[A].z),_.push(j.x*H,j.y*H,j.z*H),m.push(.5,.5);for(let K=0;K<=i;K++){let Y=(A*T+K)*3;p.push(p[Y],p[Y+1],p[Y+2]),_.push(j.x*H,j.y*H,j.z*H),m.push(.5,.5)}for(let K=0;K<i;K++)H>0?v.push(W,W+1+K,W+2+K):v.push(W,W+2+K,W+1+K)};t.capA&&k(0,-1),t.capB&&k(n-1,1);let U=new yt;return U.setAttribute("position",new Ve(p,3)),U.setAttribute("normal",new Ve(_,3)),U.setAttribute("uv",new Ve(m,2)),U.setIndex(v),U.userData.rings=n,U.userData.W=T,U}function Bt(r,e={}){let t=e.segs||48,n=Math.cos((e.crease||32)*Math.PI/180),i=r.filter((p,_)=>_===0||Math.hypot(p[0]-r[_-1][0],p[1]-r[_-1][1])>1e-6),s=[];for(let p=0;p<i.length-1;p++){let _=i[p+1][0]-i[p][0],m=i[p+1][1]-i[p][1],v=Math.hypot(_,m);s.push([-m/v,_/v])}let a=[],o=0;for(let p=0;p<i.length;p++){p>0&&(o+=Math.hypot(i[p][0]-i[p-1][0],i[p][1]-i[p-1][1]));let _=s[p-1],m=s[p];if(_&&m&&_[0]*m[0]+_[1]*m[1]>=n){let v=_[0]+m[0],g=_[1]+m[1],x=Math.hypot(v,g);a.push({y:i[p][0],r:i[p][1],ny:v/x,nr:g/x,v:o,brk:!1})}else _&&a.push({y:i[p][0],r:i[p][1],ny:_[0],nr:_[1],v:o,brk:!0}),m&&a.push({y:i[p][0],r:i[p][1],ny:m[0],nr:m[1],v:o,brk:!1})}let l=[],c=[],h=[],u=[],d=t+1;for(let p of a)for(let _=0;_<=t;_++){let m=_/t*Math.PI*2,v=Math.cos(m),g=Math.sin(m);l.push(p.r*v,p.y,p.r*g),c.push(p.nr*v,p.ny,p.nr*g),h.push(_/t,p.v/(o||1))}for(let p=0;p<a.length-1;p++)if(!a[p].brk)for(let _=0;_<t;_++){let m=p*d+_,v=m+1,g=m+d,x=g+1;u.push(m,g,v,g,x,v)}let f=new yt;return f.setAttribute("position",new Ve(l,3)),f.setAttribute("normal",new Ve(c,3)),f.setAttribute("uv",new Ve(h,2)),f.setIndex(u),f}function Ht(r,e,t=Jr){let n=new at().makeRotationFromQuaternion(new sn().setFromUnitVectors(Jr,t.clone().normalize()));return n.setPosition(e),r.applyMatrix4(n)}function bh(r){let e=0,t=0;for(let u of r)e+=u.attributes.position.count,t+=u.index.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*2),a=new Float32Array(e*3).fill(1),o=new Uint32Array(t),l=0,c=0;for(let u of r){n.set(u.attributes.position.array,l*3),i.set(u.attributes.normal.array,l*3),u.attributes.uv&&s.set(u.attributes.uv.array,l*2),u.attributes.color&&a.set(u.attributes.color.array,l*3);let d=u.index.array;for(let f=0;f<d.length;f++)o[c+f]=d[f]+l;l+=u.attributes.position.count,c+=d.length,u.dispose()}let h=new yt;return h.setAttribute("position",new Ct(n,3)),h.setAttribute("normal",new Ct(i,3)),h.setAttribute("uv",new Ct(s,2)),h.setAttribute("color",new Ct(a,3)),h.setIndex(new Ct(o,1)),h}var vi=we(),_i=we(),_r=we();function Gp(r,e,t,n){vi.subVectors(e,r),_i.subVectors(n,t),_r.subVectors(r,t);let i=vi.dot(vi),s=_i.dot(_i),a=_i.dot(_r),o=vi.dot(_r),l=vi.dot(_i),c=0,h=0;if(i>1e-9&&s>1e-9){let p=i*s-l*l;c=p>1e-9?Pt((l*a-o*s)/p,0,1):0,h=(l*c+a)/s,h<0?(h=0,c=Pt(-o/i,0,1)):h>1&&(h=1,c=Pt((l-o)/i,0,1))}else i>1e-9?c=Pt(-o/i,0,1):s>1e-9&&(h=Pt(a/s,0,1));let u=_r.x+vi.x*c-_i.x*h,d=_r.y+vi.y*c-_i.y*h,f=_r.z+vi.z*c-_i.z*h;return u*u+d*d+f*f}var Lh=`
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
    // (across the room from its middle plane, not by the compass: on a slope - the cap, the bell's flare and lip - compass
    // bearings run together to a point, and the lights came out as V-shaped creases)
    float a = degrees(asin(clamp(d.x, -1.0, 1.0))), front = smoothstep(-0.12, 0.3, d.z);
    float e = 6.0 + 46.0 * rough;
    // (2026-12-28, after photo A: a tall soft light each side, the left one wider and stronger, each brightest along its
    // middle, so two pale lines run the length of the oboe and out along the bell's flare)
    float key = 0.5 * fsBand(a, -74.0, -40.0, e + 6.0) + 1.25 * fsBand(a, -62.0, -50.0, 0.7 * e);
    float rim = 0.45 * fsBand(a, 44.0, 70.0, e + 6.0) + 1.2 * fsBand(a, 54.0, 62.0, 0.7 * e);
    float edge = smoothstep(0.47, 0.96, -d.z);
    // (a slope - the cap's coves, the bell's flare - mirrors the streaks pinched to a point, which reads as a dent: there
    // the streaks fade out, and a slope that faces up shows a soft even light from above instead)
    float tall = 1.0 - 0.72 * smoothstep(0.2, 0.85, abs(d.y));
    return 0.05 + tall * (front * (3.0 * key + 1.4 * rim) + 0.4 * edge) + 0.3 * smoothstep(0.3, 0.9, d.y);
  }
  // The oboe's own room for its plating (FS_ROOM, 2026-12-28), laid out from photo A. The oboe has no big plated tube, only
  // slim rods, small balls, flat plates and spoons, and in the photograph all of them are nearly WHITE with ONE hard dark
  // line. So: white walls, brightest above and to the left; one black card low on the right, bent round the camera like
  // part of a ring, so an upright rod carries it as a dark line right of its middle and a level arm as one under its
  // ridge, with a bright strip hard behind it; and a narrow dark bar beside the lens, with a short one across its top:
  // the slate stripe (a T on the plain plate) that every flat face of the photograph shows, and the dot in every ball.
  #ifdef FS_ROOM
  uniform vec3 fsBar;                                                     // where the lens bar stands now (degrees across, up), and how near the black card may come (writeReflectors)
  vec3 fsRoom(vec3 d, float rough){
    d = normalize(d);
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float a = degrees(atan(d.x, d.z)), el = degrees(asin(clamp(d.y, -1.0, 1.0)));
    float e = max(0.6, 0.5 * clamp(fwidth(rho), 0.0, 10.0)) + 60.0 * max(0.0, rough - 0.05);
    vec2 q = d.xy / max(1e-4, length(d.xy));
    float fw = clamp(fwidth(rho), 0.0, 30.0);
    float ul = smoothstep(-0.62, 0.78, dot(q, vec2(-0.27, 0.96)));          // 1 toward the upper left
    float v = mix(0.9, mix(0.5, 1.6, ul), smoothstep(5.0, 34.0, rho + 6.0 * dot(q, vec2(-0.5, 0.8)) * smoothstep(0.0, 8.0, rho)));
    // the walls are panels, not one sweep: a step of grey to each side, so a spoon shows the hard curved edge of a window
    #ifdef FS_TUBE
    e += 3.5;                                                             // (the joint rings: broad soft bands, one dark line; hard steps read as facets)
    #else
    v *= 1.0 - 0.22 * fsBand(a, -76.0, -44.0, 0.5 * e + 1.4) - 0.22 * fsBand(a, 38.0, 80.0, 0.5 * e + 1.4) - 0.1 * fsBand(a, -31.0, -19.0, 3.0 + e);
    #endif
    v *= mix(1.0, 0.6, smoothstep(88.0, 122.0, rho));
    // (seen whole, a rod is two or three pixels wide and its dark line, its outline and its white all fall into one: it went
    // mid grey, where a photograph of that size still shows silver. So the smaller a part is on the screen, the lighter the room)
    float sm = smoothstep(3.0, 14.0, fw);
    v = mix(v, max(v, 1.4), 0.55 * sm);
    vec3 c = v * mix(vec3(1.0, 0.965, 0.925), vec3(1.0, 0.993, 0.975), smoothstep(-0.6, 0.15, d.y));
    // the black card, low on the right, bent round into a thin line high on the left; the bright strip behind its thick side
    float k = 0.5 + 0.5 * dot(q, vec2(0.8, -0.6)), kk = smoothstep(0.42, 0.97, k), curv = smoothstep(0.1, 3.0, fw);                                       // (a wide step: fwidth jumps from one block of four pixels to the next, and a narrow one showed as dots on the small cups)
    float r0 = max(mix(66.0, 53.0, kk), fsBar.z * kk), r1 = r0 + mix(2.0, mix(12.0, 34.0, curv), kk);
    c = mix(c, vec3(1.7, 1.68, 1.65), kk * fsBand(rho, r1, r1 + 20.0, e));
    // (a flat face that happens to look straight at the card would go gunmetal all over: for those it is only a grey)
    c = mix(c, vec3(0.055, 0.056, 0.064), mix(0.04, 0.97, kk) * mix(0.8, 1.0, curv) * (1.0 - 0.25 * sm) * fsBand(rho, r0, r1, e));
    // beside the lens: the dark bar and its short crosspiece (only what is nearly flat shows them: in a ball they were a mark)
    // (it is carried round with the camera: the finger plates all face the front, so seen from az they mirror what stands at
    // -2 az, and wherever you look from the bar stands there)
    float ab = a - fsBar.x, eb = el - fsBar.y;
    float bar = fsBand(ab, 1.0, 8.0, 0.5 * e + 0.5) * fsBand(eb, -40.0, 5.0, 1.5 + e);
    bar = max(bar, 0.7 * fsBand(ab, -9.0, 17.0, 2.5 + e) * fsBand(eb, 3.0, 8.0, 1.2 + e));
    #ifdef FS_NOBAR
    bar = 0.0;                                                            // (the open ring's wide frame: the bar lay across it like a pane of glass)
    #endif
    c = mix(c, vec3(0.1, 0.115, 0.16), 0.9 * bar * (1.0 - smoothstep(0.9, 2.6, fw)));
    float back = 149.0 - 0.7 * min(fw, 12.0);
    c = mix(c, vec3(0.06, 0.063, 0.075), 0.85 * (1.0 - 0.2 * sm) * smoothstep(back - e, back + 7.0 + e, rho));        // dark behind: every part keeps a dark outline on the pale page
    return mix(c, vec3(0.8, 0.79, 0.77), smoothstep(0.12, 0.6, rough));
  }
  #endif
  vec3 fsStudio(vec3 d, float rough){
    #ifdef FS_ROOM
    return fsRoom(d, rough);
    #endif
    #ifdef FS_WOOD
    return vec3(0.93, 0.965, 1.08);                                        // (the wood has its own lights, fsWood; a little cool, as blackwood is)
    #endif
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
  }`,Wp=`
  #ifdef FS_TRACE
  uniform vec4 fsA[ FS_N ];
  uniform vec4 fsB[ FS_N ];
  vec3 fsRadiance( vec3 P, vec3 D, float rough ) {
    float tBest = 1e9, under = 0.0, wBest = 0.0, body = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      #if defined( FS_TUBE ) || defined( FS_WOOD )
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
    col = mix( col, mix( miss, vec3( 0.02 ) + 0.09 * fsStudio( reflect( D, nBest ), 0.3 ), 0.4 ), body );          // (0.62 before: a wide flat piece lying over the wood mirrored it whole and read as glass)
    return mix( miss, col, wBest * exp( - tBest / 160.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
  }
  #endif`;function jp(){let r=new pr;return r.add(new Ft(new fr(60,64,32),new pn({side:Tl,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 d;"+Lh+" void main(){ gl_FragColor = vec4(fsStudio(d, 0.0), 1.0); }"}))),r}function Bl(r,e,t=24){let n=new fr(e,t,Math.max(8,t>>1));return n.translate(r.x,r.y,r.z),n}function zl(r,e,t,n={}){let i=n.NT||112,s=n.NR||9,a=n.NE||7,o=n.thick||1.4,l=n.dome||0,c=n.edge||.12,h=new gi(r.map(([R,T])=>we(R,T,0)),!0,"centripetal").getSpacedPoints(i).slice(0,i),u=[];if(n.pillow){let R=o/2+l,T=-o/2+.3*o,k=s+5;for(let U=1;U<=k;U++){let A=U/k*Math.PI/2;u.push([Math.sin(A),T+(R-T)*Math.cos(A)])}u.push([.985,-o/2+.1*o],[.93,-o/2]);for(let U=s-1;U>=1;U--)u.push([.93*U/s,-o/2])}else{for(let R=1;R<=s;R++){let T=R/s;u.push([T*(1-c),o/2+l*(1-T*T)*(1-T*T)])}for(let R=1;R<a;R++){let T=R/a*Math.PI;u.push([1-c+c*Math.sin(T),o/2*Math.cos(T)])}for(let R=s;R>=1;R--){let T=R/s;u.push([T*(1-c),-o/2])}}let d=[],f=[],p=R=>d.push(R.x,R.y,R.z);p(t(e[0],e[1],o/2+l+(n.top?n.top(e[0],e[1],0):0)));for(let[R,T]of u)for(let k=0;k<i;k++){let U=e[0]+(h[k].x-e[0])*R,A=e[1]+(h[k].y-e[1])*R;p(t(U,A,T+(n.top&&T>0?n.top(U,A,R)*Math.min(1,T/(o/2)):0)))}p(t(e[0],e[1],-o/2));let _=R=>1+R*i,m=1+u.length*i,v=u.length;for(let R=0;R<i;R++){let T=(R+1)%i;f.push(0,_(0)+R,_(0)+T,m,_(v-1)+T,_(v-1)+R)}for(let R=0;R<v-1;R++)for(let T=0;T<i;T++){let k=(T+1)%i,U=_(R)+T,A=_(R)+k,H=_(R+1)+T,W=_(R+1)+k;f.push(U,H,A,A,H,W)}let g=new yt;g.setAttribute("position",new Ve(d,3)),g.setIndex(f),g.computeVertexNormals();let x=t(e[0],e[1],1).sub(t(e[0],e[1],0));if(we().fromBufferAttribute(g.attributes.normal,0).dot(x)<0){let R=g.index.array;for(let T=0;T<R.length;T+=3){let k=R[T+1];R[T+1]=R[T+2],R[T+2]=k}g.computeVertexNormals()}return g}var Gn=r=>(r.attributes.uv||r.setAttribute("uv",new Ve(new Float32Array(r.attributes.position.count*2),2)),r.index||r.setIndex([...Array(r.attributes.position.count).keys()]),r),Un=r=>Ht(r,we(0,0,0),Ut),Hn=r=>Bt([[0,r],[0,0]],{segs:32}),xr=(r,e,t,n=16)=>Ph([r,e],t,{segs:n,capA:!0,capB:!0}),ca=(r,e)=>{if(e<=r[0][0])return r[0][1];for(let t=1;t<r.length;t++)if(e<=r[t][0]){let n=(e-r[t-1][0])/(r[t][0]-r[t-1][0]);return r[t-1][1]+(r[t][1]-r[t-1][1])*n}return r[r.length-1][1]},Sh=(r,e)=>new gi(r.map(([t,n])=>we(t,n,0)),!1,"centripetal").getPoints(e).map(t=>[t.x,t.y]);function Xp(r,e=0,t=0){r.computeVertexNormals();let n=r.attributes.position,i=r.attributes.normal,s=0;for(let a=0;a<n.count;a+=3)s+=(n.getY(a)-e)*i.getY(a)+(n.getZ(a)-t)*i.getZ(a);if(s<0){let a=r.index.array;for(let o=0;o<a.length;o+=3){let l=a[o+1];a[o+1]=a[o+2],a[o+2]=l}r.computeVertexNormals()}return Gn(r)}function wh(r){let e=r.attributes.position,t=r.attributes.normal;if(!t)return r;let n=r.attributes.color,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){let a=e.getY(s),o=e.getZ(s),l=Math.hypot(a,o),c=It(e.getX(s)),h=1;if(l>.001){let u=Math.max(0,-(t.getY(s)*a+t.getZ(s)*o)/l),d=1-Gt(c+.3,c+5,l);h=Math.max(.1,1-.45*d*(.4+.6*u)-.22*u*(1-Gt(c+5,c+11,l)))}n&&(h*=n.getX(s)),i[s*3]=i[s*3+1]=i[s*3+2]=h}return r.setAttribute("color",new Ct(i,3)),r}var Vl=r=>1.6+.05*r+(r>7?.7:0),da=r=>Vl(r)+.25+(r>7?.17:.11)*(r-.45);function qp(r){let e=Vl(r),t=e+.25,n=[];for(let i=1;i<=8;i++){let s=1-i/8;n.push([t+(da(r)-t)*(r>7?1-s*s:1-Math.pow(s,1.5)*(1.5-.5*s)),(r-.45)*s])}return Bt([[.2,r-.55],[0,r-.2],[.25,r],[e-.15,r],[e,r-.1],[e+.15,r-.28],[t,r-.45],...n],{segs:64,crease:35})}var Eh=r=>{let e=Bt([[-.95,0],[-.95,r-.75],[-.75,r-.4],[.25,r-.4],[.25,0]],{segs:40,crease:50}),t=e.attributes.position,n=e.attributes.normal,i=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let a=n.getY(s)<-.9;i[s*3]=a?.2:1,i[s*3+1]=a?.17:1,i[s*3+2]=a?.15:1}return e.setAttribute("color",new Ct(i,3)),e},kl=we(-.5,-.42,.76).normalize();function Th(r){let e=r.attributes.normal;if(!e)return r;let t=r.attributes.color,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){let s=(e.getX(i)*kl.x+e.getY(i)*kl.y+e.getZ(i)*kl.z)*.5+.5,a=.5+.58*s*s;for(let o=0;o<3;o++)n[i*3+o]=a*(t?t.array[i*3+o]:1)}return r.setAttribute("color",new Ct(n,3)),r}function Yp(){let r=document.createElement("canvas");r.width=512,r.height=128;let e=r.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#b6b6b6",e.fillRect(0,0,512,128),e.filter="blur(5px)";for(let s=0;s<55;s++){let a=n()*512,o=8+n()*34,l=140+Math.floor(n()*90);e.fillStyle=`rgba(${l},${l},${l},${(.12+n()*.14).toFixed(2)})`,e.fillRect(a,-10,o,148),e.fillRect(a-512,-10,o,148)}e.filter="blur(0.7px)";for(let s=0;s<520;s++){let a=n()*512,o=.6+n()*n()*2.6,l=n()<.8,c=l?70+Math.floor(n()*70):200+Math.floor(n()*40),h=n()*128,u=8+n()*n()*110;e.fillStyle=`rgba(${c},${c},${c},${(.1+n()*.24).toFixed(2)})`,e.fillRect(a,h,o,u),e.fillRect(a,h-128,o,u)}e.filter="none";let i=new Hr(r);return i.wrapS=i.wrapT=Ur,i.repeat.set(2,1),i.anisotropy=4,i}var ht=globalThis.OboeShape,br=275,It=r=>ht.R(r),yr=(r,e,t)=>we(r,t*Math.sin(e*en),t*Math.cos(e*en)),xi=r=>we(0,Math.sin(r*en),Math.cos(r*en)),Kr=r=>we(0,Math.cos(r*en),-Math.sin(r*en));var pa=2.3,Hl=(r,e)=>{let n=we(0,.5,ht.zOf(r+.25,e,pa)-ht.zOf(r-.25,e,pa)).normalize();return we(0,-n.z,n.y)},Mr=(r,e,t=0)=>we(e,r,ht.zOf(r,e,pa)).addScaledVector(Hl(r,e),t-pa),Zp=(r,e,t=0)=>{let n=Mr(r,e,t);return we(n.x,-n.y,-n.z)},Kp=(r,e)=>{let t=Hl(r,e);return we(0,-t.y,-t.z)};function Ah(r,e=44,t=1.5){let n=[],i=[];for(let o of r)for(let l=0;l<e;l++){let c=l/e*Math.PI*2,h=Math.cos(c),u=Math.sin(c);n.push(o.x,o.hw*Math.sign(h)*Math.pow(Math.abs(h),.8),o.ht*Math.sign(u)*Math.pow(Math.abs(u),t))}for(let o=0;o<r.length-1;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,u=c+e,d=h+e;i.push(c,h,u,h,d,u)}let s=(o,l)=>{let c=n.length/3;n.push(r[o].x,0,0);for(let h=0;h<e;h++){let u=o*e+h,d=o*e+(h+1)%e;l?i.push(c,d,u):i.push(c,u,d)}};s(0,!0),s(r.length-1,!1);let a=new yt;return a.setAttribute("position",new Ve(n,3)),a.setIndex(i),Xp(a)}function ha(r,e,t,n,i=14,s=.18){let a=r.length,o=[],l=[],c=we(),h=we(),u=we();for(let p=0;p<a;p++){c.subVectors(r[Math.min(a-1,p+1)],r[Math.max(0,p-1)]).normalize(),h.copy(n[p]).addScaledVector(c,-n[p].dot(c)).normalize(),u.crossVectors(c,h);for(let _=0;_<i;_++){let m=_/i*Math.PI*2,v=Math.cos(m),g=Math.sin(m),x=Math.sign(v)*Math.pow(Math.abs(v),.62),y=Math.sign(g)*Math.pow(Math.abs(g),.5),R=t[p]*(x>0?1+s*(1-y*y):1);o.push(r[p].x+h.x*x*R+u.x*y*e[p],r[p].y+h.y*x*R+u.y*y*e[p],r[p].z+h.z*x*R+u.z*y*e[p])}}for(let p=0;p<a-1;p++)for(let _=0;_<i;_++){let m=p*i+_,v=p*i+(_+1)%i,g=m+i,x=v+i;l.push(m,v,g,v,x,g)}for(let[p,_]of[[0,!0],[a-1,!1]]){let m=o.length/3;o.push(r[p].x,r[p].y,r[p].z);for(let v=0;v<i;v++){let g=p*i+v,x=p*i+(v+1)%i;_?l.push(m,x,g):l.push(m,g,x)}}let d=new yt;if(d.setAttribute("position",new Ve(o,3)),d.setIndex(l),d.computeVertexNormals(),we().fromBufferAttribute(d.attributes.normal,0).dot(n[0])<0){let p=d.index.array;for(let _=0;_<p.length;_+=3){let m=p[_+1];p[_+1]=p[_+2],p[_+2]=m}d.computeVertexNormals()}return Gn(d)}function Rh(r,e,t={}){let n=t.thick||1.6,i=t.dome||0,s=new gi(r.map(([U,A])=>we(U,A,0)),!0,"centripetal").getSpacedPoints(260).slice(0,260).map(U=>[U.x,U.y]),a=s[0],o=s[1],l=0;for(let U=0;U<s.length;U+=2)for(let A=U+2;A<s.length;A+=2){let H=(s[U][0]-s[A][0])**2+(s[U][1]-s[A][1])**2;H>l&&(l=H,a=s[U],o=s[A])}let c=Math.sqrt(l),h=[(o[0]-a[0])/c,(o[1]-a[1])/c],u=[-h[1],h[0]],d=U=>{let A=1e9,H=-1e9;for(let W=0;W<s.length;W++){let j=s[W],K=s[(W+1)%s.length],Y=(j[0]-a[0])*h[0]+(j[1]-a[1])*h[1]-U,oe=(K[0]-a[0])*h[0]+(K[1]-a[1])*h[1]-U;if(Y*oe>0)continue;let ce=Math.abs(Y-oe)<1e-9?0:Y/(Y-oe),ge=[j[0]+(K[0]-j[0])*ce,j[1]+(K[1]-j[1])*ce],fe=(ge[0]-a[0])*u[0]+(ge[1]-a[1])*u[1];A=Math.min(A,fe),H=Math.max(H,fe)}return A>H?null:[A,H]},f=64,p=30,_=[];for(let U=0;U<=f;U++){let A=c*(.5-.5*Math.cos(Math.PI*(.004+.992*U/f))),H=d(A);H&&_.push([A,(H[0]+H[1])/2,Math.max(.05,(H[1]-H[0])/2)])}for(let U=0;U<2;U++){let A=_.map(H=>H.slice());for(let H=2;H<_.length-2;H++)for(let W of[1,2])_[H][W]=(A[H-1][W]+2*A[H][W]+A[H+1][W])/4}let m=Math.max(..._.map(U=>U[2])),v=[],g=[];for(let[U,A,H]of _){let W=Math.min(1,H/(m*.8)),j=Math.min(1,H/.9),K=i*W*(2-W),Y=n/2*(.35+.65*j);for(let oe=0;oe<p;oe++){let ce=oe/p*Math.PI*2,ge=Math.cos(ce),fe=Math.sin(ce),Le=Math.sign(ge)*Math.pow(Math.abs(ge),.72),Oe=Math.pow(Math.abs(fe),.42),me=(fe>=0?Y*Oe+K*Math.pow(1-Le*Le,1.15):-Y*Oe)+(t.twist?H*Le*Math.tan(t.twist*en*(2*U/c-1)):0),he=A+H*Le,I=e(a[0]+h[0]*U+u[0]*he,a[1]+h[1]*U+u[1]*he,me);v.push(I.x,I.y,I.z)}}let x=_.length;for(let U=0;U<x-1;U++)for(let A=0;A<p;A++){let H=U*p+A,W=U*p+(A+1)%p,j=H+p,K=W+p;g.push(H,W,j,W,K,j)}for(let[U,A]of[[0,!0],[x-1,!1]]){let H=v.length/3,[W,j]=_[U],K=e(a[0]+h[0]*W+u[0]*j,a[1]+h[1]*W+u[1]*j,0);v.push(K.x,K.y,K.z);for(let Y=0;Y<p;Y++){let oe=U*p+Y,ce=U*p+(Y+1)%p;A?g.push(H,ce,oe):g.push(H,oe,ce)}}let y=new yt;y.setAttribute("position",new Ve(v,3)),y.setIndex(g),y.computeVertexNormals();let R=(x>>1)*p+(p>>2),T=e(a[0]+h[0]*c/2,a[1]+h[1]*c/2,1).sub(e(a[0]+h[0]*c/2,a[1]+h[1]*c/2,0));if(we().fromBufferAttribute(y.attributes.normal,R).dot(T)<0){let U=y.index.array;for(let A=0;A<U.length;A+=3){let H=U[A+1];U[A+1]=U[A+2],U[A+2]=H}y.computeVertexNormals()}return Gn(y)}var Ch=new Set(["RC","REb","RCs","LGs","LB","LBb","LEb","RGs","OCT3","OCT2","FK","TRD","TRC","UBACK","UFIX"]),Jp=(r,e,t,n,i=.45)=>{let s=Math.min(r,e),a=Math.max(r,e),o=[];for(let[l,c,h,u]of[[s+i,t,a-i,t],[a,t+i,a,n-i],[a-i,n,s+i,n],[s,n-i,s,t+i]])for(let d=0;d<=3;d++)o.push([l+(h-l)*d/3,c+(u-c)*d/3]);return o};function $p(r,e={}){if(e.ring){let s=r-.55,a=e.ring+1.9,o=s-(s-a)/3,l=s-2*(s-a)/3;return Bt([[0,e.ring+.5],[0,r-.25],[.25,r],[.95,r],[1.2,r-.18],[1.36,s],[1.36,o+.07],[1.26,o],[1.36,o-.07],[1.36,l+.07],[1.26,l],[1.36,l-.07],[1.36,a],[1.2,e.ring+1.55],[1.2,e.ring+.95],[1.08,e.ring+.35],[.7,e.ring],[0,e.ring]],{segs:48,crease:38})}let t=e.perf||0,n=[];for(let s=0;s<=8;s++){let a=s/8,o=r-.55+(t-(r-.55))*a;n.push([1.36+.3*(1-Math.pow(1-a,2)),Math.max(t,o)])}let i=[[.2,r-.6],[0,r-.25],[.25,r],[.95,r],[1.2,r-.18],...n];return t&&i.push([1.3,t*.92],[.5,t*.92]),Bt(i,{segs:48,crease:38})}var Qp=(r,e,t,n,i=28)=>{let s=[];for(let a=0;a<i;a++){let o=a/i*Math.PI*2;s.push([r+t*Math.cos(o),e+n*Math.sin(o)])}return s};function ef(r,e,t){let n=Ht(Bt([[0,0],[0,t],[.55,t],[.8,t*.82],[.9,t*.5],[.9,0]],{segs:20,crease:40}),r,e),i=Math.abs(e.x)<.9?Ut:Jr,s=i.clone().addScaledVector(e,-i.dot(e)).normalize().applyAxisAngle(e,.6),a=e.clone().cross(s),o=new fi(t*1.7,.34,.3),l=new at().makeBasis(s,a,e);return l.setPosition(r.clone().addScaledVector(e,.82)),o.applyMatrix4(l),{head:n,slot:o}}function tf(){let r=new Fn;r.name="oboe",r.rotation.z=-Math.PI/2,r.position.y=br;let e=Yp(),t={silver:new Oi({color:15658732,metalness:1,roughness:.05,vertexColors:!0}),satin:new Oi({color:14672098,metalness:1,roughness:.22}),wood:new Oi({color:2367269,vertexColors:!0,metalness:0,roughness:.6,map:e,bumpMap:e,bumpScale:.7,clearcoat:.42,clearcoatRoughness:.11,envMapIntensity:1.25,specularColor:new Xe(14673663)}),ring:new Oi({color:15658732,metalness:1,roughness:.05}),bore:new hr({color:16777215,vertexColors:!0,side:ea}),dark:new In({color:328965,roughness:.95,metalness:0,envMapIntensity:.12,side:ea}),pad:new In({color:13211998,roughness:.85,metalness:0,envMapIntensity:.8,vertexColors:!0}),cork:new In({color:13607788,roughness:.9,metalness:0,envMapIntensity:.6,vertexColors:!0}),cane:new In({color:16774108,roughness:.62,metalness:0,envMapIntensity:2.7,vertexColors:!0}),thread:new In({color:13117727,roughness:.8,metalness:0,envMapIntensity:1.6,vertexColors:!0})};t.silver.name="silver",t.ring.name="ring";let n=["reed","upper","lower","bell"],i=I=>I<0?"reed":ht.jointOf(I),s={},a={};for(let I of n){s[I]=new Fn,s[I].name="joint:"+I,r.add(s[I]),a[I]={};for(let V of Object.keys(t))a[I][V]=[]}let o=(I,V,...$)=>{for(let b of $)Gn(b),V==="silver"&&!b.userData.plain&&wh(b),(V==="cork"||V==="thread"||V==="cane")&&Th(b),a[I][V].push(b)},l=I=>(I.userData.plain=!0,I),c=(I,V)=>{let $=[I[0]];for(let b=1;b<I.length;b++){let[S,O]=I[b-1],[L,w]=I[b],C=Math.max(1,Math.round(Math.abs(L-S)/V));for(let M=1;M<=C;M++)$.push([S+(L-S)*M/C,O+(w-O)*M/C])}return $},h=(I,V)=>[[I,It(I)],...ht.profile.filter($=>$[0]>I&&$[0]<V),[V,It(V)]];{let I=ht.reed,V=[],$=I.thread[0]-6.4;for(let E=I.tip;E<=I.thread[0]+1.2;E+=.3){let F=Math.min(E,I.thread[0]),G=1-.42*Math.pow(Math.max(0,1-(F-I.tip)/1.5),2.6);V.push({x:E,hw:ca(I.cane,F)*G,ht:Math.max(.16,ca(I.thick,F))+.1*Gt($-.6,$+.4,F)})}let b=Ah(V,72,1.35);{let E=b.attributes.position,F=new Float32Array(E.count*3),G=new Xe,D=new Xe(16774866),Z=new Xe(15849106),q=new Xe(14266980),ne=new Xe(14262590);for(let pe=0;pe<E.count;pe++){let J=E.getX(pe),re=E.getY(pe),X=Math.max(.5,ca(I.cane,J)),ie=Math.abs(re)/X;G.copy(Z).lerp(q,.55*Math.exp(-Math.pow((ie-.5)/.2,2))*Gt(I.tip+5,I.tip+10,J)),G.lerp(D,1-Gt(I.tip+3.4-1.6*(1-ie),I.tip+5.4-1.6*(1-ie),J)),G.lerp(ne,Gt(-.32,.32,J-($-1.8+2.9*Math.pow(ie,2.1)+.16*Math.sin(re*11+2)*Math.sin(re*4.3)))),G.lerp(D,.4*Math.exp(-Math.pow(ie/.13,2))*Gt(I.tip+6,I.tip+11,J)*(1-Gt($-4,$-1.5,J)));let de=(1+.07*Math.sin(re*23)*Math.sin(re*9.7+1)-.1*Math.pow(ie,4))*(1-.42*Gt(.955,1,ie)*Gt(I.tip+1,I.tip+6,J));F[pe*3]=G.r*de,F[pe*3+1]=G.g*de,F[pe*3+2]=G.b*de}b.setAttribute("color",new Ct(F,3))}o("reed","cane",b),o("reed","dark",Ah([{x:I.tip-.03,hw:2.7,ht:.075},{x:I.tip+.3,hw:2.6,ht:.06}],40,1.2));let S=[[I.thread[0]-.75,0],[I.thread[0]-.75,1.75],[I.thread[0]-.5,2.15]],O=46,L=(I.thread[1]-I.thread[0])/O;for(let E=0;E<O;E++)for(let F=0;F<6;F++){let G=(F+.5)/6,D=I.thread[0]+(E+G)*L;S.push([D,ca(I.threadR,D)-.05+(.09+.03*Math.sin(E*2.4))*Math.sin(Math.PI*G)])}S.push([I.thread[1]+.2,I.corkR+.05],[I.thread[1]+.2,0]);let w=Un(Bt(S,{segs:48,crease:80}));{let E=w.attributes.position,F=new Float32Array(E.count*3);for(let G=0;G<E.count;G++){let D=E.getX(G),Z=(D-I.thread[0])/L%1,q=D<I.thread[0]||D>I.thread[1]?.7:.6+(.46+.08*Math.sin(Math.floor((D-I.thread[0])/L)*3.1))*Math.sin(Math.PI*Pt(Z,0,1));F[G*3]=F[G*3+1]=F[G*3+2]=q}w.setAttribute("color",new Ct(F,3))}o("reed","thread",w);let C=[[I.cork[0],0],[I.cork[0],I.corkR-.2],[I.cork[0]+.3,I.corkR]];for(let E=I.cork[0]+.55;E<1;E+=.15)C.push([E,I.corkR+.12*Gt(-6,.5,E)]);C.push([I.cork[1]-.4,I.corkR],[I.cork[1],I.corkR-.4],[I.cork[1],0]);let M=Un(Bt(C,{segs:104,crease:40}));{let E=M.attributes.position,F=new Float32Array(E.count*3),G=[],D=41,Z=()=>(D=D*16807%2147483647)/2147483647;for(let q=0;q<420;q++)G.push([I.cork[0]+q*.618034%1*12,q*.754878%1*Math.PI*2,.1+Z()*Z()*.22,Z()<.6?-.24:.12]);for(let q=0;q<E.count;q++){let ne=E.getX(q),pe=Math.atan2(E.getZ(q),E.getY(q)),J=1;for(let[re,X,ie,de]of G){let ae=Math.abs(pe-(X>Math.PI?X-2*Math.PI:X));ae>Math.PI&&(ae=2*Math.PI-ae);let Me=Math.hypot(ne-re,ae*I.corkR*.62)/ie;Me<1&&(J+=de*(1-Me*Me))}J=Pt(J,.45,1.25),F[q*3]=J,F[q*3+1]=J*.98,F[q*3+2]=J*.94}M.setAttribute("color",new Ct(F,3))}o("reed","cork",M)}let u=ht.joints,[d,f,p]=ht.tenons[0],[_,m,v]=ht.tenons[1],g=Un(Bt([[22,0],[22,ht.reed.socket],[.4,ht.reed.socket],[0,ht.reed.socket+.4],...c(h(0,u.upper[1]),1.5),[d,p],[f-.3,p],[f,p-.3],[f,5.6],[f-8,5.6]],{segs:120,crease:40}));g.userData.tube=!0,o("upper","wood",g),o("upper","satin",l(Un(Bt([[3,ht.reed.socket+.02],[.1,ht.reed.socket+.02],[-.2,ht.reed.socket+.2],[-.28,ht.reed.socket+.5],[-.12,ht.reed.socket+.85],[.25,ht.reed.socket+.95]],{segs:72,crease:60})))),o("upper","cork",Un(Bt([[d+3.5,p],[d+3.5,p+.25],[f-4,p+.25],[f-4,p]],{segs:48,crease:40}))),o("upper","dark",Ht(Hn(5.6),we(f-8,0,0),Ut),Ht(Hn(ht.reed.socket),we(21.9,0,0),Ut));let x=Un(Bt([[f+.6,5.7],[f+.6,p+.12],[u.lower[0]+.1,p+.12],...c(h(u.lower[0],u.lower[1]),1.5),[_,v],[m-.3,v],[m,v-.3],[m,6.7],[m-8,6.7]],{segs:120,crease:40}));x.userData.tube=!0,o("lower","wood",x),o("lower","cork",Un(Bt([[_+3.2,v],[_+3.2,v+.25],[m-3.6,v+.25],[m-3.6,v]],{segs:48,crease:40}))),o("lower","dark",Ht(Hn(5.7),we(f+.55,0,0),Ut),Ht(Hn(6.7),we(m-8,0,0),Ut));let y=ht.bellInside.slice(1).map(([I,V])=>[I,V]),R=y.findIndex(I=>I[0]<=562)+1,T=Un(Bt([[m+.6,6.8],[m+.6,v+.12],[u.bell[0]+.1,v+.12],...c(h(u.bell[0],600),1.5),...Sh(y.slice(0,R),40)],{segs:120,crease:40}));T.userData.tube=!0,o("bell","wood",T);{let I=Un(Bt(Sh(y.slice(R-1),40),{segs:120})),V=I.attributes.position,$=new Float32Array(V.count*3);for(let b=0;b<V.count;b++){let S=.0011+.0016*Gt(540,562,V.getX(b));$[b*3]=S,$[b*3+1]=S,$[b*3+2]=S*1.08}I.setAttribute("color",new Ct($,3)),o("bell","bore",I)}o("bell","dark",Ht(Hn(6.8),we(m+.55,0,0),Ut),Ht(Hn(8.9),we(493,0,0),Ut));for(let[I,V,$,b]of ht.rings)o(b,"ring",l(Un(Bt([[I,$-.6],[I,$-.12],[I+.25,$],[I+(V-I)*.3,$],[I+(V-I)*.3+.12,$-.1],[I+(V-I)*.3+.24,$],[V-.25,$],[V,$-.12],[V,$-.6]],{segs:96,crease:8}))));let k=[];if(typeof document<"u"){let I='"Times New Roman", Georgia, serif',V=(L,w,C,M,E)=>{let G=document.createElement("canvas");G.width=Math.round(C*40),G.height=Math.round(M*40);let D=G.getContext("2d");D.fillStyle="#000",D.fillRect(0,0,G.width,G.height),D.translate(G.width/2,G.height/2),D.scale(40,40),D.fillStyle=D.strokeStyle="#fff",D.textAlign="center",E(D);let Z=new Hr(G);Z.anisotropy=8;let q=[],ne=[],pe=[],J=[],re=44,X=26;for(let ae=0;ae<=X;ae++)for(let Me=0;Me<=re;Me++){let Ce=w-M/2+M*ae/X,Re=It(Ce)+.05,Se=(Me/re-.5)*C/Re;q.push(Ce,Re*Math.sin(Se),Re*Math.cos(Se)),ne.push(0,Math.sin(Se),Math.cos(Se)),pe.push(Me/re,1-ae/X)}for(let ae=0;ae<X;ae++)for(let Me=0;Me<re;Me++){let Ce=ae*(re+1)+Me,Re=Ce+1,Se=Ce+re+1,Te=Se+1;J.push(Ce,Se,Re,Re,Se,Te)}let ie=new yt;ie.setAttribute("position",new Ve(q,3)),ie.setAttribute("normal",new Ve(ne,3)),ie.setAttribute("uv",new Ve(pe,2)),ie.setIndex(J);let de=new Ft(ie,new In({alphaMap:Z,transparent:!0,roughness:.5,metalness:.1,color:new Xe(13674554).multiplyScalar(1.85),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));de.name="stamp",de.renderOrder=1,s[L].add(de),k.push(de)},$=(L,w,C,M)=>{L.lineWidth=M,L.beginPath(),L.ellipse(0,0,w,C,0,0,Math.PI*2),L.stroke()},b=(L,w,C,M,E,F,G)=>{L.font=(G?"700 ":"")+E+"px "+I;let D=F/L.measureText(w).width;L.save(),L.translate(C,M),L.scale(D,1),L.fillText(w,0,0),L.restore()},S=(L,w,C,M,E,F)=>{L.font="700 "+F+"px "+I;let G=[...w].map(ne=>L.measureText(ne).width),D=G.reduce((ne,pe)=>ne+pe,0),Z=-D/2,q=2*M/D;[...w].forEach((ne,pe)=>{let J=(Z+G[pe]/2)*q,re=J/M;L.save(),L.translate(J,C+E*re*re),L.rotate(Math.atan(2*E*re/M)),L.fillText(ne,0,0),L.restore(),Z+=G[pe]})},O=L=>{$(L,6.1,3.2,.42),$(L,5.2,2.4,.14),b(L,"EAGLE",0,-.1,1.75,7,!0),b(L,"VIEW",0,1.6,1.75,5.4,!0)};V("upper",42.3,13.4,7.6,O),V("lower",244.9,13.4,7.6,O),V("bell",545.6,21,18,L=>{$(L,9.4,4.5,.55),b(L,"EV",0,2.05,6.4,8.6),S(L,"EAGLE VIEW",-5.9,7.3,1.3,2.7),S(L,"MUSIC",7.4,4.3,-.55,2.5)})}for(let[I,V,$]of[[ht.rings[0][1]-.75,ht.rings[0][1]+.09,"upper"],[ht.rings[1][0]-.09,ht.rings[1][0]+.75,"lower"]]){let b=ht.rings[0][2],S=8,O=[[I,b-.3]];for(let L=0;L<=S;L++){let w=L/S;O.push([I+(V-I)*w,b+.34*Math.sqrt(Math.max(0,$==="upper"?1-(1-w)*(1-w):1-w*w))])}O.push([V,b-.3]),o($,"ring",l(Un(Bt(O,{segs:96,crease:50}))))}let U={},A=[],H=[],W=(I,V)=>{let $=new Fn;$.name=I,$.position.copy(V.pivot);let b=s[V.joint];b.add($);let S=t.silver.clone();S.name="key:"+I,S.clearcoat=.001,S.roughness=.05,S.color.set(15658732),S.vertexColors=!0;let O={id:I,group:$,pivot:V.pivot.clone(),sign:1,angle:(V.angle||4)*en,mat:S,meshes:[],x:0,v:0,to:0,paint:0,paintTo:0,colTo:new Xe(15790321),out:V.out||xi(0),anchor:V.anchor||V.pivot.clone(),xMid:V.s,joint:b,axis:V.axis||null,rot:0,size:V.size||4,restUp:!1,cups:[]};return U[I]=O,O},j=(I,V,$)=>{let b=V.clone().sub(I.pivot),S=b.clone().applyAxisAngle(I.axis||Ut,.01).sub(b);I.sign=S.dot($)>=0?1:-1},K=(I,V)=>{let $=V.clone().sub(I.pivot),b=I.axis||Ut;return $.addScaledVector(b,-$.dot(b)).length()},Y={};for(let[I,V,$,b,S,O]of ht.rods){let L=Mr($,b,3),w=Mr($,S,3);Y[I]={id:I,joint:V,u:$,s0:b,s1:S,r:O,a:L,b:w,dir:w.clone().sub(L).normalize(),at:C=>L.clone().lerp(w,(C-b)/(S-b))},o(V,"silver",xr(L,w,O))}for(let[,I,V,$,b,S]of ht.axles){let O=ht.zOf(($+b)/2,V,3);o(I,"silver",xr(we(V,$,O),we(V,b,O),S,14))}let oe=(I,V,$)=>{let b=we(0,I.y,I.z),S=b.length();b.multiplyScalar(1/(S||1));let O=we(I.x,0,0).addScaledVector(b,It(I.x)-.4),L=I.distanceTo(O);o($,"silver",Ht(Bt([[0,0],[0,2.1],[.8,1.95],[1.5,1.3],[Math.max(1.6,L-.4),1.3],[L,0]],{segs:18}),O,b),Bl(I,V*1.02,20))};for(let[I,V,$]of ht.posts)oe(Mr(I,V,3),$,ht.jointOf(V));let ce=2.3;function ge(I,V,$,b,S){let O={key:[],pad:[],dark:[],cork:[],wood:[]},L=V[0];if(L==="arm"){let[,w,C,M,E={}]=V,F=E.thick||1.5,G=E.tip||"",D=0;for(let ie of w)D+=ie[0];D/=w.length;let Z=(E.h!=null?E.h:ce)+S,q=([ie,de])=>{if(E.plane){let ae=E.plane[0],Me=(ie-D)/Math.cos(ae*en);return we(de,D,E.plane[1]).addScaledVector(Kr(ae),Me)}return E.zz?we(de,ie,E.zz[0]+(E.zz[1]-E.zz[0])*(ie-w[0][0])/(w[w.length-1][0]-w[0][0])):E.z!=null?I.back?we(de,-ie,-E.z):we(de,ie,E.z):$(ie,de,Z)},ne=([ie,de])=>E.plane?xi(E.plane[0]):E.z!=null?I.back?ua.clone().negate():ua.clone():b(ie,de,Z),pe=(ie,de)=>{let ae=[],Me=ie.length,Ce=Re=>ie[Math.max(0,Math.min(Me-1,Re))];for(let Re=0;Re<Me-1;Re++)for(let Se=0;Se<de;Se++){let Te=Se/de,Ue=Ce(Re-1),Ke=Ce(Re),tt=Ce(Re+1),qe=Ce(Re+2),dt=Te*Te,Tt=dt*Te;ae.push([0,1].map(z=>.5*(2*Ke[z]+(-Ue[z]+tt[z])*Te+(2*Ue[z]-5*Ke[z]+4*tt[z]-qe[z])*dt+(-Ue[z]+3*Ke[z]-3*tt[z]+qe[z])*Tt)))}return ae.push(ie[Me-1].slice(0,2)),ae},J=0;for(let ie=1;ie<w.length;ie++)J+=Math.hypot(w[ie][0]-w[ie-1][0],w[ie][1]-w[ie-1][1]);let re=E.corner?w.slice(1).map((ie,de)=>[w[de],ie]):[w.length>2?pe(w,8):w],X=0;for(let ie of re){let de=[ie[0]],ae=[X];for(let Te=1;Te<ie.length;Te++){let Ue=Math.hypot(ie[Te][0]-ie[Te-1][0],ie[Te][1]-ie[Te-1][1]),Ke=Math.max(1,Math.ceil(Ue/.9));for(let tt=1;tt<=Ke;tt++)de.push([ie[Te-1][0]+(ie[Te][0]-ie[Te-1][0])*tt/Ke,ie[Te-1][1]+(ie[Te][1]-ie[Te-1][1])*tt/Ke]),ae.push(X+Ue*tt/Ke);X+=Ue}let Me=[],Ce=[];for(let Te of ae){let Ue=Te/(J||1),Ke=C+(M-C)*(E.flare?Math.pow(Ue,3.1):E.waist?Math.pow(Math.min(1,Ue/E.waist),.7):Ue),tt=1;if(G.includes("a")){let qe=Math.min(1,Te/(1.15*C+.01));Ke*=Math.max(.1,qe),tt=Math.min(tt,.45+.55*qe)}if(G.includes("b")){let qe=Math.min(1,(J-Te)/(1.15*M+.01));Ke*=Math.max(.1,qe),tt=Math.min(tt,.45+.55*qe)}Me.push(Ke/2),Ce.push(F/2*tt)}if(E.cap==="round"&&!E.corner){let Te=de.length,Ue=Me[0],Ke=Me[Te-1],tt=Ce[0],qe=Ce[Te-1],dt=[de[0][0]-de[1][0],de[0][1]-de[1][1]],Tt=Math.hypot(dt[0],dt[1])||1,z=[de[Te-1][0]-de[Te-2][0],de[Te-1][1]-de[Te-2][1]],Be=Math.hypot(z[0],z[1])||1,je=de[0],De=de[Te-1],pt=[],nt=[],ot=[],Je=[];for(let $e=1;$e<=6;$e++){let Ge=$e/6*Math.PI/2,Lt=Math.sin(Ge),Kt=Math.max(.14,Math.cos(Ge));pt.unshift([je[0]+dt[0]/Tt*Ue*Lt,je[1]+dt[1]/Tt*Ue*Lt]),nt.unshift(Ue*Kt),ot.push([De[0]+z[0]/Be*Ke*Lt,De[1]+z[1]/Be*Ke*Lt]),Je.push(Ke*Kt)}de.unshift(...pt),Me.unshift(...nt),Ce.unshift(...pt.map(()=>tt)),de.push(...ot),Me.push(...Je),Ce.push(...ot.map(()=>qe))}let Re=de.map(ne),Se=de.map(q);E.flare&&!E.zz&&Se.forEach((Te,Ue)=>Te.addScaledVector(Re[Ue],-1.05*Gt(.6,.86,(ae[Ue]==null?J:ae[Ue])/(J||1)))),O.key.push(ha(Se,Me,Ce,Re,E.crown?22:14,E.crown||.18))}if(E.corner)for(let ie=1;ie<w.length-1;ie++){let de=0;for(let Re=1;Re<=ie;Re++)de+=Math.hypot(w[Re][0]-w[Re-1][0],w[Re][1]-w[Re-1][1]);let ae=C+(M-C)*de/(J||1),Me=q(w[ie]),Ce=ne(w[ie]);O.key.push(Ht(Bt([[-F/2,0],[-F/2,ae/2-.2],[-F/2+.2,ae/2],[F/2-.15,ae/2],[F/2+.08,ae/2-.3],[F/2+.14,0]],{segs:20,crease:40}),Me,Ce))}}else if(L==="shape"||L==="disc"){let w=L==="shape"?V[1]:Qp(V[1],V[2],V[3],V[4]),C=(L==="shape"?V[2]:V[5])||{},M=0,E=0;for(let D of w)M+=D[0],E+=D[1];let F=[M/w.length,E/w.length];if(C.hole){let D=(z,Be)=>{let je=[],De=z.length;for(let pt=0;pt<De;pt++){let nt=z[(pt-1+De)%De],ot=z[pt],Je=z[(pt+1)%De],$e=z[(pt+2)%De];for(let Ge=0;Ge<Be;Ge++){let Lt=Ge/Be,Kt=Lt*Lt,an=Kt*Lt;je.push([0,1].map(it=>.5*(2*ot[it]+(-nt[it]+Je[it])*Lt+(2*nt[it]-5*ot[it]+4*Je[it]-$e[it])*Kt+(-nt[it]+3*ot[it]-3*Je[it]+$e[it])*an)))}}return je},Z=(z,Be)=>{let je=[],De=z.length;for(let pt=0;pt<De;pt++){let nt=z[pt],ot=z[(pt+1)%De],Je=Math.max(1,Math.ceil(Math.hypot(ot[0]-nt[0],ot[1]-nt[1])/Be));for(let $e=0;$e<Je;$e++)je.push([nt[0]+(ot[0]-nt[0])*$e/Je,nt[1]+(ot[1]-nt[1])*$e/Je])}return je},q=D(w,6),ne=Z(C.hole,.8),pe=1.25,J=I.pieces.find(z=>z[0]==="plate"),re;if(J){{let[,it,on,Wt]=J,ln=Wt-.9,jt=q.length,cn=q.map(Xt=>!(Math.hypot(Xt[0]-it,Xt[1]-on)<ln||Xt[0]>it+.05));if(cn.some(Xt=>!Xt)&&cn.some(Xt=>Xt)){let Xt=0;for(;!(cn[Xt]&&!cn[(Xt-1+jt)%jt]);)Xt++;let wn=[];for(let ee=0;ee<jt&&cn[(Xt+ee)%jt];ee++)wn.push(q[(Xt+ee)%jt]);let P=ee=>{let ye=Math.atan2(ee[1]-on,ee[0]-it);return ye<0?ye+2*Math.PI:ye},Q=P(wn[wn.length-1]),te=P(wn[0]),ve=Math.max(4,Math.ceil(Math.abs(te-Q)*ln/.6));for(let ee=1;ee<ve;ee++){let ye=Q+(te-Q)*ee/ve;wn.push([it+ln*Math.cos(ye),on+ln*Math.sin(ye)])}q=wn}}let[,z,Be,je]=J,De=Math.asin(Pt(z/It(Be),-1,1))/en,pt=xi(De),nt=Kr(De),ot=It(Be)-Math.sqrt(Math.max(1,It(Be)*It(Be)-.36*je*je)),Je=yr(Be,De,It(Be)+ot+S),$e=1.36-.05-pe/2,Ge=z-je,Lt=0,Kt=10;for(let it=0;it<30;it++){let on=(Lt+Kt)/2;$(Ge,Be,on).sub(Je).dot(pt)<$e?Lt=on:Kt=on}let an=(Lt+Kt)/2;re=(it,on,Wt)=>{let ln=Gt(Ge-3.5,Ge,it),jt=$(it,on,an+Wt);return ln>0?jt.lerp(Je.clone().addScaledVector(nt,it-z).addScaledVector(Ut,on-Be).addScaledVector(pt,$e+Wt),ln):jt}}else{let z=(C.h!=null?C.h:2.6)+S;re=(Be,je,De)=>$(Be,je,z+De)}let X=q.concat(ne),ie=q.length,de=X.length,ae=[],Me=[],Ce=z=>new xe(z[0],z[1]),Re=Bn.triangulateShape(q.map(Ce),[ne.map(Ce)]);for(let z of[pe/2,-pe/2])for(let Be of X){let je=re(Be[0],Be[1],z);ae.push(je.x,je.y,je.z)}let Se=we(ae[Re[0][0]*3],ae[Re[0][0]*3+1],ae[Re[0][0]*3+2]),Te=we(ae[Re[0][1]*3],ae[Re[0][1]*3+1],ae[Re[0][1]*3+2]),Ue=we(ae[Re[0][2]*3],ae[Re[0][2]*3+1],ae[Re[0][2]*3+2]),Ke=Te.clone().sub(Se).cross(Ue.clone().sub(Se)).dot(b(X[Re[0][0]][0],X[Re[0][0]][1],2))<0;for(let[z,Be,je]of Re)Ke?Me.push(z,je,Be,de+z,de+Be,de+je):Me.push(z,Be,je,de+z,de+je,de+Be);let tt=(z,Be,je)=>{let De=ae.length/3,pt=we();for(let ot=0;ot<Be;ot++)for(let Je of[pe/2,-pe/2]){let $e=re(X[z+ot][0],X[z+ot][1],Je);ae.push($e.x,$e.y,$e.z),Je>0&&pt.add($e)}pt.multiplyScalar(1/Be);let nt=ot=>we(ae[(De+ot)*3],ae[(De+ot)*3+1],ae[(De+ot)*3+2]);for(let ot=0;ot<Be;ot++){let Je=2*ot,$e=2*ot+1,Ge=2*((ot+1)%Be),Lt=Ge+1,Kt=nt(Je),an=nt(Ge).sub(Kt).cross(nt($e).sub(Kt)),it=Kt.clone().sub(pt);je&&it.negate(),an.dot(it)>=0?Me.push(De+Je,De+Ge,De+$e,De+Ge,De+Lt,De+$e):Me.push(De+Je,De+$e,De+Ge,De+Ge,De+$e,De+Lt)}};tt(0,ie,!1),tt(ie,ne.length,!0);let qe=new yt;qe.setAttribute("position",new Ve(ae,3)),qe.setIndex(Me),qe.computeVertexNormals();let dt=qe.attributes.normal,Tt=.3;for(let z=0;z<de;z++){let[Be,je]=X[z],De=re(Be+Tt,je,0).sub(re(Be-Tt,je,0)).cross(re(Be,je+Tt,0).sub(re(Be,je-Tt,0))).normalize();De.dot(b(Be,je,2))<0&&De.negate(),dt.setXYZ(z,De.x,De.y,De.z),dt.setXYZ(de+z,-De.x,-De.y,-De.z)}O.key.push(Gn(qe));for(let z of[ne,q]){let Be=z.slice(),je=!1;if(z===q&&J){let pt=Je=>Math.hypot(Je[0]-J[1],Je[1]-J[2])<J[3]-.1,nt=z.length,ot=0;for(let Je=0;Je<nt;Je++)!pt(z[Je])&&pt(z[(Je-1+nt)%nt])&&(ot=Je);Be=[];for(let Je=0;Je<nt&&!pt(z[(ot+Je)%nt]);Je++)Be.push(z[(ot+Je)%nt]);je=Be.length<nt}let De=Be.map(pt=>re(pt[0],pt[1],pe/2-.34));je||De.push(De[0].clone(),De[1].clone()),O.key.push(Ph(De,.42,{segs:10}))}return O}let G={thick:C.plain?1.2:C.flat?1.3:1.7,dome:C.dome!=null?C.dome:.4,edge:C.plain?.14:C.flat?.17:.24,NT:80,NR:7,NE:6,twist:C.twist};if(C.ledgeOut){let D=1/0,Z=-1/0,q=1/0,ne=-1/0;for(let X of w)D=Math.min(D,X[0]),Z=Math.max(Z,X[0]),q=Math.min(q,X[1]),ne=Math.max(ne,X[1]);let pe=(D+Z)/2,J=(Z-D)/2,re=X=>ne-1.3-1.9*Math.pow((X-pe)/J,2);return O.key.push(Gn(zl(Jp(D+.3,Z-.3,-.6,C.ledgeOut,1.6),[pe,C.ledgeOut/2],(X,ie,de)=>$(X,re(X)+de,ie),{thick:2.3,dome:.15,edge:.3,NT:96}))),O}if(C.plane){let D=C.plane[0],Z=xi(D),q=Kr(D),ne=1/Math.cos(D*en),pe=(J,re,X)=>we(re,F[0],C.plane[1]).addScaledVector(q,(J-F[0])*ne).addScaledVector(Z,X);O.key.push(Ch.has(I.id)&&L==="shape"?Rh(w,pe,G):Gn(zl(w,F,pe,G))),C.hole&&O.dark.push(Ht(Hn(C.hole),we(F[1],F[0],C.plane[1]).addScaledVector(Z,G.thick/2+G.dome+.02),Z))}else{let D=(C.h!=null?C.h:2.6)+S,Z=(q,ne,pe)=>$(q,ne,D+pe);O.key.push(Ch.has(I.id)&&L==="shape"?Rh(w,Z,G):Gn(zl(w,F,Z,G)))}}else if(L==="ball")O.key.push(Bl($(V[1],V[2],3),V[3],22));else if(L==="screw"){let w=b(V[1],V[2],2),C=ef($(V[1],V[2],V[4]&&V[4].h!=null?V[4].h:I.back?.9:2.6),w,V[3]);O.key.push(C.head),O.dark.push(C.slot)}else if(L==="cork"){let w=V[5]||{};if(w.z!=null){let[C,M]=w.s3||[V[2]-V[4]/2,V[2]+V[4]/2],E=w.face||0,F=we((C+M)/2,V[1],w.z),G=[],D=6;for(let Z=0;Z<=D;Z++)G.push(F.clone().addScaledVector(Kr(E),(-.5+Z/D)*V[3]/Math.cos(E*en)));O.cork.push(ha(G,G.map(()=>(M-C)/2),G.map(()=>.8),G.map(()=>xi(E))))}else{let C=Math.max(V[3],V[4])/2,M=w.h!=null?w.h:1.85;O.cork.push(Ht(Bt([[0,0],[0,C],[.95,C],[1.1,C-.15],[1.1,0]],{segs:18,crease:40}),$(V[1],V[2],M),b(V[1],V[2],2)))}}else if(L==="stub"){let w=V[5]||{};if(w.z!=null){let C=we(V[3],V[1],w.z),M=$(V[2],V[3],3);O.key.push(xr(C,M,V[4]*.8,14),xr(M.clone().addScaledVector(Ut,-1.45),M.clone().addScaledVector(Ut,1.45),1.85,18))}else{let C=ht.zOf(V[1],V[3],3),M=we(V[3],V[1],C),E=we(V[3],V[2],C);O.key.push(xr(M,E,V[4],18),Bl(E,V[4]*.98,18))}}else if(L==="box"){let w=V[5]||{},C=(w.h!=null?w.h:1.5)+.6,M=(V[1]+V[2])/2,E=(V[3]+V[4])/2,F=[],G=[],D=[],Z=[],q=w.z!=null,ne=q?ua.clone():b(M,E),pe=q?we(E,M,w.z):$(M,E,C),J=V[4]-V[3],re=Math.max(2,Math.ceil(J/1.2));for(let X=0;X<=re;X++){let ie=Math.min(X,re-X)/re*J;F.push(pe.clone().addScaledVector(Ut,-J/2+J*X/re)),G.push(Math.abs(V[2]-V[1])/2*(ie<.3?.9:1)),D.push(q?.9:.6),Z.push(ne)}O.key.push(ha(F,G,D,Z))}return O}for(let I of ht.keys){let V=I.back?Zp:Mr,$=I.back?Kp:Hl,b=I.joint,S=I.pieces.filter(J=>{let re=J[J.length-1];return!(re&&re.only==="2d")}),O=S.find(J=>J[0]==="plate"),L=S.filter(J=>J[0]==="cup"),w=O?1.2:0;if(I.kind==="fixed"){for(let J of S){let re=ge(I,J,V,$,0);o(b,"silver",...re.key),o(b,"dark",...re.dark),o(b,"cork",...re.cork)}continue}let C,M,E=0,F=0;for(let J of S)if(J[0]==="cup"||J[0]==="plate"||J[0]==="disc")E+=J[2],F++;else if(J[0]==="shape"||J[0]==="arm")for(let re of J[1])E+=re[1],F++;E/=F||1;let G=null;if(typeof I.axis=="string")G=Y[I.axis],C=G.at(Pt(E,G.s0,G.s1)),M=G.dir.clone();else if(I.axis.across){let[J,re,X]=I.axis.across;C=we(J,re,X>.01?X:ht.zOf(re,J,3)),M=Jr.clone()}else if(I.axis.along){let[J,re,X]=I.axis.along;C=Mr(J,(re+X)/2,ce+w),M=Ut.clone()}else{let[J,re]=I.axis.line;C=we(...J),M=we(...re).sub(C).normalize()}let D=W(I.id,{pivot:C,axis:M,s:E,joint:b,angle:I.angle||4}),Z=(J,...re)=>{for(let X of re){let ie=Gn(X);J==="key"&&wh(ie),J==="cork"&&Th(ie),ie.translate(-C.x,-C.y,-C.z);let de=new Ft(ie,J==="key"?D.mat:t[J]);de.name=D.id+":"+J,D.group.add(de),D.meshes.push(de)}},q=null,ne=null,pe=0;for(let J of S)if(J[0]==="plate"){let[,re,X,ie,de={}]=J,ae=Math.asin(Pt(re/It(X),-1,1))/en,Me=xi(ae),Ce=It(X)-Math.sqrt(Math.max(1,It(X)*It(X)-.36*ie*ie)),Re=yr(X,ae,It(X)+Ce+w);Z("key",Ht($p(ie,de),Re.clone(),Me)),de.ring||Z("pad",Ht(Eh(ie),Re.clone(),Me)),o(b,"dark",Ht(Hn(de.ring?de.ring+.9:3.1),yr(X,ae,It(X)+Ce+.04),Me)),de.perf&&Z("dark",Ht(Hn(de.perf*.95),Re.clone().addScaledVector(Me,1.5),Me));let Se=(Ue,Ke,tt)=>{let qe=Gn(Ht(Bt([[0,ie-.9],[.5,ie-1.05],[.95,ie*.6],[1.1,0]],{segs:32}),Ke,Me));qe.translate(-C.x,-C.y,-C.z);let dt=new Ft(qe,new In({color:16777215,roughness:.55,metalness:0,transparent:!0,opacity:0,depthWrite:!1}));dt.visible=!1,dt.name="finger:"+Ue,dt.renderOrder=1,D.group.add(dt),A.push({id:Ue,mesh:dt,mat:dt.material,s:X,a:0,to:0,show:tt})},Te=Re.clone().addScaledVector(Me,2.25);I.id==="L1"?(Se("L1",Te,Ue=>Ue.has("L1")&&!Ue.has("L1h")),Se("L1h",yr(X+7.4,ae,It(X+7.4)+Ce+w+1.5),Ue=>Ue.has("L1h"))):Se(I.id,Te,Ue=>Ue.has(I.id)),q=Re.clone().addScaledVector(Me,2),ne=Me.clone().negate(),pe=w,D.anchor=Re.clone().addScaledVector(Me,2.2),D.out=Me.clone(),D.size=ie,H.push({p:D,c:{seat:Re.clone(),n:Me,r:ie}})}else if(J[0]==="cup"){let[,re,X,ie,de={}]=J,ae=I.kind==="pad"?I.id:I.carries,Me=de.th!=null?de.th:Math.asin(Pt(re/(It(X)+2),-1,1))/en,Ce=xi(Me),Re=It(X)-Math.sqrt(Math.max(1,It(X)*It(X)-.49*ie*ie))+.12,Se=de.lift||0,Te=yr(X,Me,It(X)+Re+Se),Ue=Te.clone().addScaledVector(Ce,da(ie));Z("key",Ht(qp(ie),Te.clone(),Ce)),Z("pad",Ht(Eh(ie),Te.clone(),Ce)),o(b,"dark",Ht(Hn(ie*.56),yr(X,Me,It(X)+Re-.06),Ce));let Ke=null;for(let tt of S)if(tt[0]==="arm")for(let qe of[tt[1][0],tt[1][tt[1].length-1]]){let dt=Math.hypot(qe[0]-re,qe[1]-X);dt<ie*1.9&&(!Ke||dt<Ke.d)&&(Ke={d:dt,e:qe,w:Math.min(tt[2],tt[3])})}if(Ke){let tt=V(Ke.e[0],Ke.e[1],ce),qe=Ue.clone().sub(tt);qe.addScaledVector(Ce,-qe.dot(Ce)).normalize();let dt=ie-.45,Tt=Vl(ie)+.25,z=da(ie),Be=$e=>Tt+(z-Tt)*(ie>7?1-$e*$e:1-Math.pow($e,1.5)*(1.5-.5*$e)),je=[Ue.clone().sub(tt).dot(qe)>ie+.6?tt:Te.clone().addScaledVector(Ce,Tt*.55).addScaledVector(qe,-(ie+.7))],De=-(ie-.1),pt=(de.over?.88:.7)*dt;for(let $e=0;$e<=12;$e++){let Ge=De+(pt-De)*$e/12;je.push(Te.clone().addScaledVector(Ce,Be(Math.min(1,Math.abs(Ge)/dt))+.5).addScaledVector(qe,Ge))}let nt=Hp(je,34),ot=Math.min(Ke.w,ie*.62)/2*(de.over?.72:1),Je=de.over?.12:.3;Z("key",ha(nt,nt.map(($e,Ge)=>{let Lt=Ge/(nt.length-1);return ot*(1+(Je-1)*Lt)*(Lt>.88?Math.sqrt(Math.max(.03,1-Math.pow((Lt-.88)/.12,2))):1)}),nt.map(($e,Ge)=>.5*(1-(de.over?.55:.3)*Ge/(nt.length-1))),nt.map(()=>Ce)))}I.kind==="pad"&&(q=Te.clone(),pe=ht.restOpen[ae]?Se:ie>5?2.6:1.7,ne=ht.restOpen[ae]?Ce.clone().negate():Ce.clone(),D.anchor=Ue.clone(),D.out=Ce.clone(),D.size=ie),H.push({p:D,c:{seat:Te.clone(),n:Ce,r:ie}})}else{let re=ge(I,J,V,$,w);Z("key",...re.key),re.dark.length&&Z("dark",...re.dark),re.cork.length&&Z("cork",...re.cork)}if(G){let J=[];for(let re of S)if(re[0]==="arm")for(let X of[re[1][0],re[1][re[1].length-1]]){let ie=I.back?-X[0]:X[0];Math.abs(ie-G.u)<3.2&&J.push([Math.max(G.s0,X[1]-2.4),Math.min(G.s1,X[1]+2.4)])}for(let[re,X]of J)X>re+.5&&Z("key",xr(G.at(re),G.at(X),G.r+.55,18))}if(I.at){let J=S.find(X=>(X[0]==="shape"||X[0]==="disc"||X[0]==="arm"&&X[4]&&X[4].plane)&&!(X[0]==="shape"&&X[2]&&X[2].ledge)),re=J?(J[0]==="shape"?J[2]:J[0]==="disc"?J[5]:J[4])||{}:{};if(!O){let X,ie;if(re.plane){let de=0,ae=J[0]==="disc"?[[J[1],J[2]]]:J[1];for(let Me of ae)de+=Me[0];de/=ae.length,ie=xi(re.plane[0]),X=we(I.at[1],de,re.plane[1]).addScaledVector(Kr(re.plane[0]),(I.at[0]-de)/Math.cos(re.plane[0]*en)).addScaledVector(ie,1.2)}else{let de=re.h!=null?re.h:2.6;ie=$(I.at[0],I.at[1],de),X=V(I.at[0],I.at[1],de+1.2)}D.anchor=X,D.out=ie,D.size=4.5,q=X,ne=ie.clone().negate(),pe=0}}q&&(j(D,q,ne),pe>0&&(D.angle=Math.min(.42,pe/Math.max(4,K(D,q)))))}{let I=performance.now(),V=3,$=40,b=new Map,S=[],O=[20,532],L=(M,E,F)=>(M*64+E+$)*64+F+$,w=(M,E)=>{let F=M.attributes.position;for(let G=0;G<F.count;G+=1){let D=F.getX(G)+E.x,Z=F.getY(G)+E.y,q=F.getZ(G)+E.z;if(D<O[0]||D>O[1]||Math.hypot(Z,q)>It(D)+7)continue;let ne=L(Math.floor(D/V),Math.floor(Z/V),Math.floor(q/V)),pe=b.get(ne);pe||b.set(ne,pe=[]),pe.push(S.length),S.push(D,Z,q)}},C=we(0,0,0);for(let M of["upper","lower","bell"])for(let E of[...a[M].silver,...a[M].satin])E.userData.plain||w(E,C);for(let M of Object.values(U))for(let E of M.meshes)w(E.geometry,M.pivot);for(let M of["upper","lower","bell"])for(let E of a[M].wood){let F=E.attributes.position,G=new Float32Array(F.count*3);for(let D=0;D<F.count;D++){let Z=F.getX(D),q=F.getY(D),ne=F.getZ(D),pe=Math.floor(Z/V),J=Math.floor(q/V),re=Math.floor(ne/V),X=36;for(let Me=-2;Me<=2;Me++)for(let Ce=-2;Ce<=2;Ce++)for(let Re=-2;Re<=2;Re++){let Se=b.get(L(pe+Me,J+Ce,re+Re));if(Se)for(let Te of Se){let Ue=S[Te]-Z,Ke=S[Te+1]-q,tt=S[Te+2]-ne,qe=Ue*Ue+Ke*Ke+tt*tt;qe<X&&(X=qe)}}let ie=Z>540&&Math.hypot(q,ne)<It(Z)-.9?.16+.62*Gt(572,598,Z):1,de=Math.sqrt(X),ae=ie*(1-.36*Math.pow(1-Gt(.2,3.2,de),1.2)-.05*(1-Gt(1,8,de)));G[D*3]=G[D*3+1]=G[D*3+2]=ae}E.setAttribute("color",new Ct(G,3))}r.userData.aoMs=Math.round(performance.now()-I)}let fe=[];for(let[I,V]of Object.entries(a))for(let[$,b]of Object.entries(V)){if(!b.length)continue;let S=new Ft(bh(b),t[$]);S.name=I+":"+$,s[I].add(S),fe.push(S)}for(let I of Object.values(U)){let V=new Map;for(let b of I.meshes)V.has(b.material)||V.set(b.material,[]),V.get(b.material).push(b);let $=[];for(let[b,S]of V){let O=bh(S.map(w=>w.geometry)),L=new Ft(O,b);L.name=S[0].name;for(let w of S)I.group.remove(w);I.group.add(L),$.push(L)}I.meshes=$,fe.push(...$)}r.updateMatrixWorld(!0);let Le=(I,V=0,$=0)=>we(I,V,$).applyMatrix4(r.matrix),Oe=[{id:"cap",a:Le(6),b:Le(16),r:11.5},{id:"upper",a:Le(22),b:Le(170),r:9.6},{id:"body",a:Le(176),b:Le(574),r:12.4},{id:"bell",a:Le(580),b:Le(596),r:21}],me=[{obj:s.upper,a:we(5,0,0),u:Ut.clone(),r:12.2,L:11},{obj:s.upper,a:we(20,0,0),u:Ut.clone(),r:10.2,L:152},{obj:s.upper,a:we(172,0,0),u:Ut.clone(),r:11.4,L:64},{obj:s.lower,a:we(236.3,0,0),u:Ut.clone(),r:12.4,L:238.8},{obj:s.bell,a:we(475.1,0,0),u:Ut.clone(),r:14.6,L:56},{obj:s.bell,a:we(532,0,0),u:Ut.clone(),r:17.2,L:44},{obj:s.bell,a:we(580,0,0),u:Ut.clone(),r:22.6,L:19}],he=me.length;for(let{p:I,c:V}of H)me.push({obj:I.group,a:V.seat.clone().sub(I.pivot),u:V.n,r:V.r,L:da(V.r)});return{root:r,M:t,parts:U,meshes:fe,capsules:Oe,joints:s,jointOf:i,refl:me,nBody:he,fingers:A}}var nf=new Set(["L1","L2","L3","R1","R2","R3","OCT1"]),rf={OCT2:"Side octave",L1:"B",TRD:"C\u2013D trill",L2:"A",TRC:"C\u266F trill",L3:"G",LGs:"G\u266F",LEb:"E\u266D",LB:"Low B",LBb:"Low B\u266D",RGs:"Side G\u266F",RA:"Trill",OCT3:"3rd octave",OCT1:"Thumb octave",R1:"F\u266F",TRD2:"C\u2013D trill",R2:"E",FK:"F",R3:"D",BAN:"Banana (C)",RC:"C",RCs:"C\u266F",REb:"E\u266D"},Ih=ht.keys.filter(r=>r.at&&r.kind!=="fixed").map(r=>[r.id,r.finger==="LT"?"LT":r.finger,rf[r.id]||r.name,!nf.has(r.id)]),sf={V1:"opened by the thumb octave key",V3:"opened by the 3rd octave key",PD:"opened by a C\u2013D trill key",PCT:"opened by the C\u266F trill key",VC:"lifted by the right first finger, unless the left second finger holds it",VBb:"lifted by the right first finger, unless the left third finger holds it",PGs:"opened by either G\u266F key",VFs:"closed by the right second finger",PF:"opened by the F key",PEb:"opened by either E\u266D key",PFV:"opens by itself for the forked F",PDh:"closed by the C, C\u266F or banana key",PCs:"opened by the C\u266F key",PC:"closed by the low B or low B\u266D key",PB:"closed by the low B\u266D key",VLB:"opened by the low B\u266D key"},Dh=Object.fromEntries(ht.keys.filter(r=>r.kind!=="fixed").map(r=>[r.id,r.kind==="pad"?[`${r.name} (${sf[r.id]||"moved by other keys"})`,""]:[r.id==="OCT2"?"Side octave key (it opens the top vent)":r.name,r.finger||""]]));function Uh(r,e,t,n){return r==="reed"?e==="cane"?"Reed: two blades of cane":e==="thread"?"Reed: the thread that ties the blades on":"Reed: the cork that goes into the oboe":e==="cork"?"Tenon cork":r==="bell"?e==="silver"?t<480?"Bell ring":"Rod and posts":"Bell":e==="silver"?t>232&&t<243&&Math.abs(n)<14.5?"Joint ring":r==="lower"&&n<-8&&t>246&&t<275?"Thumb rest (the right thumb sits under it)":"Rods and posts":r==="upper"?t<22?"Cap (the reed goes in here)":"Upper joint":"Lower joint"}var af=[],of=`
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
`,yi={front:{az:0,el:5},left:{az:90,el:5},back:{az:180,el:5},right:{az:-90,el:5},keys:{az:0,el:5,x:[16,368],zoom:!0},reed:{az:-35,el:10,x:[-54,66],zoom:!0},lh:{az:24,el:6,x:[84,246],zoom:!0},rh:{az:-22,el:4,x:[218,366],zoom:!0},bell:{az:-30,el:-14,x:[350,604],zoom:!0}},lf={rootY:br,floorS:600,VIEWS:yi,CHIP_LIST:Ih,PICK_LIST:Dh,staticName:Uh,APART:{reed:-118,upper:-48,lower:0,bell:46},reach:[118,46],mix:[60,420],shadow:{half:95,cz:0},label:"3D oboe"};function cf(r,e={}){let t=Object.assign({labels:"off",view:"front",shot:!1},e),n=lf;if(!document.getElementById("vc3d-style")){let B=document.createElement("style");B.id="vc3d-style",B.textContent=of,document.head.appendChild(B)}r.classList.add("vc3d-root"),getComputedStyle(r).position==="static"&&(r.style.position="relative");let i=new Vs({antialias:!0,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!!t.shot,powerPreference:"high-performance"});i.setClearColor(0,0),i.outputColorSpace=mn,i.toneMapping=Vp?Kc:Jc,i.toneMappingExposure=.9;let s=i.domElement;s.className="vc3d-canvas",s.setAttribute("aria-label",n.label+": drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back"),r.appendChild(s);let a=document.createElement("div");a.className="vc3d-over",r.appendChild(a);let o=document.createElementNS("http://www.w3.org/2000/svg","svg");a.appendChild(o);let l=new pr,c=new dr(i),h=c.fromScene(jp(),.01,.1,200);l.environment=h.texture,c.dispose();let u=tf();l.add(u.root);let d=Object.values(u.parts);for(let B of d)B.out=B.out.clone().applyQuaternion(u.root.quaternion);let f=u.parts,p=[u.M.silver,u.M.satin,u.M.ring,u.M.wood,...d.map(B=>B.mat)],_=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;`,m=et.envmap_physical_pars_fragment||"",v=m.includes(_),g="plain",x=u.refl.length,y={fsA:{value:u.refl.map(()=>new Rt)},fsB:{value:u.refl.map(()=>new Rt)},fsBar:{value:we(0,0,0)}},R=we(),T=we(),k=we();function U(){let B=he.matrixWorldInverse;he.getWorldDirection(R);let se=-2*Math.atan2(-R.x,-R.z)/en;se=((se+180)%360+360)%360-180,y.fsBar.value.set(se,-2*Math.asin(Pt(-R.y,-1,1))/en,Math.min(80,Math.abs(se)+17)),u.refl.forEach((be,le)=>{T.copy(be.a).applyMatrix4(be.obj.matrixWorld).applyMatrix4(B),k.copy(be.u).transformDirection(be.obj.matrixWorld).transformDirection(B),y.fsA.value[le].set(T.x,T.y,T.z,be.r),y.fsB.value[le].set(k.x,k.y,k.z,be.L)})}function A(B){if(B=v&&(B==="high"||B==="low")?B:"plain",B!==g){g=B;for(let se of p){delete se.defines.FS_TRACE,delete se.defines.FS_N,delete se.defines.FS_NB;let be=se===u.M.wood;be?se.defines.FS_WOOD=1:se.defines.FS_METAL=1;let le=/^key:/.test(se.name),_e=se===u.M.ring;le&&(se.defines.FS_KEYS=1);let ue=se.name==="key:R3"||se===u.M.silver;be||(se.defines.FS_ROOM=1),_e?se.defines.FS_TUBE=1:be||(se.defines.FS_BASS=1),B==="plain"?(se.onBeforeCompile=()=>{},se.customProgramCacheKey=()=>"vo-plain"):(B==="high"&&!_e&&(se.defines.FS_TRACE=1,se.defines.FS_N=x,se.defines.FS_NB=u.nBody),se.customProgramCacheKey=()=>"vo-"+B+(le?"-k":"")+(be?"-w":"")+(_e?"-t":"")+(ue?"-n":""),se.onBeforeCompile=Ee=>{Object.assign(Ee.uniforms,y),Ee.fragmentShader=Ee.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Lh+Wp+`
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
			#endif`))}),se.needsUpdate=!0}}}let H=!1;i.debug.onShaderError=(B,se,be,le)=>{H||(H=!0,console.warn("Virtual Oboe: the studio shader did not compile here; using plain reflections. "+(B.getProgramInfoLog(se)||"")+" "+(B.getShaderInfoLog(le)||"").slice(0,600)))},A(t.reflections==="plain"?"plain":t.reflections==="low"?"low":"high");let W=[],j=new gn;u.root.updateMatrixWorld(!0);for(let B of u.meshes){let se=B.parent;for(;se&&!/^joint:/.test(se.name);)se=se.parent;let be=B.geometry.attributes.position,le=Math.max(1,Math.floor(be.count/1500));for(let ue=0;ue<be.count;ue+=le){let Ee=we().fromBufferAttribute(be,ue).applyMatrix4(B.matrixWorld);Ee.j=se,Ee.s=br-Ee.y,W.push(Ee),j.expandByPoint(Ee)}B.geometry.computeBoundingBox();let _e=B.geometry.boundingBox;for(let ue of[_e.min.x,_e.max.x])for(let Ee of[_e.min.y,_e.max.y])for(let Ae of[_e.min.z,_e.max.z]){let ze=we(ue,Ee,Ae).applyMatrix4(B.matrixWorld);ze.j=se,ze.s=br-ze.y,W.push(ze)}}let K=j.getCenter(we()),Y=n.APART,oe={},ce={};for(let[B,se]of Object.entries(Y))oe[B]=typeof se=="number"?we(se,0,0):we(...se),ce[B]=we(oe[B].y,-oe[B].x,oe[B].z);let ge=0,fe=0,Le=B=>{let se=u.joints[u.jointOf(B.x)];return se.updateMatrix(),B.applyMatrix4(se.matrix).applyMatrix4(u.root.matrix)};j.max.y+=n.reach[0],j.min.y-=n.reach[1];let Oe=br-n.floorS-2.5,me=(()=>{let be=n.shadow.half,le=n.shadow.half,_e=0,ue=n.shadow.cz,Ee=new bn(256,256,{depthBuffer:!1}),Ae=new bn(256,256,{depthBuffer:!1}),ze=new Vr(-be,be,le,-le,1,1200);ze.position.set(_e,Oe+900,ue),ze.up.set(0,0,-1),ze.lookAt(_e,0,ue);let st=new pn({uniforms:{y0:{value:Oe}},depthTest:!1,depthWrite:!1,blending:qc,blendEquation:Yc,blendSrc:ta,blendDst:ta,vertexShader:"varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying float h; void main(){ float k = 1.0 - 0.8 * smoothstep(0.0, 150.0, h); gl_FragColor = vec4(k, k, k, 1.0); }"}),Ie=new Ft(new mi(2,2),new pn({uniforms:{tex:{value:null},dir:{value:new xe}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D tex; uniform vec2 dir;
        void main(){ float s = 0.0, w = 0.0; for (int i = -8; i <= 8; i++){ float f = float(i); float g = exp(-f*f/18.0); s += texture2D(tex, u + dir * f).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.0); }`})),Fe=new pr;Fe.add(Ie);let Mt=new Di,ft=new Ft(new mi(be*2,le*2),new pn({uniforms:{tex:{value:Ee.texture},k:{value:.3}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.1, u) * smoothstep(0.0, 0.1, 1.0 - u); gl_FragColor = vec4(0.05, 0.05, 0.06, a * k * e.x * e.y); }"}));return ft.rotation.x=-Math.PI/2,ft.position.set(_e,Oe,ue),ft.renderOrder=-1,ft.name="shadow",l.add(ft),{plane:ft,bake:()=>{let At=i.toneMapping;i.toneMapping=Zc,ft.visible=!1,l.overrideMaterial=st,i.setRenderTarget(Ee),i.setClearColor(0,1),i.clear(),i.render(l,ze),l.overrideMaterial=null,ft.visible=!0;let St=Ie.material.uniforms;for(let Jt of[4,2,1])St.tex.value=Ee.texture,St.dir.value.set(Jt/256,0),i.setRenderTarget(Ae),i.render(Fe,Mt),St.tex.value=Ae.texture,St.dir.value.set(0,Jt/256),i.setRenderTarget(Ee),i.render(Fe,Mt);i.setRenderTarget(null),i.setClearColor(0,0),i.toneMapping=At},dispose(){Ee.dispose(),Ae.dispose(),st.dispose(),Ie.geometry.dispose(),Ie.material.dispose(),ft.geometry.dispose(),ft.material.dispose()}}})();me.bake();let he=new dn(20,2,20,8e3),I=new la(he,s);I.enableDamping=!0,I.dampingFactor=.09,I.minPolarAngle=.03,I.maxPolarAngle=Math.PI-.03,I.zoomSpeed=.9,I.screenSpacePanning=!0,I.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},I.touches={ONE:Vn.ROTATE,TWO:Vn.DOLLY_PAN},I.target.copy(K),I.zoomToCursor=!0;let V=2,$=2,b=1,S=!1,O=0,L=null,w="off",C=!1,M=0,E=0,F=0,G=[],D=()=>t.insets||{l:10,r:10,t:26,b:66},Z=we(),q=we(),ne=we(),pe=we();function J(B,se,be){let le=B*Math.PI/180,_e=se*Math.PI/180;ne.set(-Math.sin(le)*Math.cos(_e),-Math.sin(_e),-Math.cos(le)*Math.cos(_e)),Z.crossVectors(ne,Jr).normalize(),q.crossVectors(Z,ne).normalize();let ue=D(),Ee=Math.max(40,V-ue.l-ue.r),Ae=Math.max(40,$-ue.t-ue.b),ze=Math.tan(he.fov*Math.PI/360)*(Ae/$),st=Math.tan(he.fov*Math.PI/360)*(Ee/$),Ie=(be?W.filter(xt=>xt.s>=be[0]&&xt.s<=be[1]):W).map(xt=>{let At=xt.clone();return At.addScaledVector(ce[xt.j.name.slice(6)],fe),At}),Fe=new gn;for(let xt of Ie)Fe.expandByPoint(xt);let Mt=Fe.getCenter(we()),ft=1e3;for(let xt=0;xt<6;xt++){let At=0,St=1/0,Jt=-1/0,vt=1/0,si=-1/0;for(let fa of Ie){pe.subVectors(fa,Mt);let ma=pe.dot(Z),ga=pe.dot(q),va=pe.dot(ne);At=Math.max(At,Math.abs(ma)/st-va,Math.abs(ga)/ze-va);let $r=1/(ft+va);St=Math.min(St,ma*$r),Jt=Math.max(Jt,ma*$r),vt=Math.min(vt,ga*$r),si=Math.max(si,ga*$r)}Mt.addScaledVector(Z,(St+Jt)/2*ft).addScaledVector(q,(vt+si)/2*ft),ft=At}return{dist:ft*1.04,target:Mt}}function re(){let B=D();he.setViewOffset(V,$,-(B.l-B.r)/2,-(B.t-B.b)/2,V,$)}let X={az:0,el:0,dist:1e3,target:K.clone()};function ie(){let B=X.az*Math.PI/180,se=X.el*Math.PI/180;he.position.set(X.target.x+X.dist*Math.sin(B)*Math.cos(se),X.target.y+X.dist*Math.sin(se),X.target.z+X.dist*Math.cos(B)*Math.cos(se)),I.target.copy(X.target),he.lookAt(X.target)}function de(){let B=he.position.clone().sub(I.target);X.dist=B.length(),X.el=Math.asin(Pt(B.y/X.dist,-1,1))*180/Math.PI,X.az=Math.atan2(B.x,B.z)*180/Math.PI,X.target.copy(I.target)}let ae=null,Me=new gn;function Ce(){return Me.copy(j),Me.max.y+=n.reach[0]*ge,Me.min.y-=n.reach[1]*ge,Me}let Re=0,Se=0;function Te(){L=null;for(let B of G)try{B()}catch(se){console.error(se)}}function Ue(){I.enableDamping=!1,I.update(),I.enableDamping=!0}function Ke(B,se,be,le,_e=650){Ue(),de();let ue=(B-X.az+540)%360-180;if(!_e){X.az=B,X.el=se,X.dist=be,X.target.copy(le),ie(),I.update(),ae=null,te();return}ae={t0:performance.now(),ms:_e,az0:X.az,daz:ue,el0:X.el,el1:se,d0:X.dist,d1:be,tg0:X.target.clone(),tg1:le.clone()},te()}function tt(){let B=J(yi.front.az,yi.front.el);I.minDistance=B.dist*.06,I.maxDistance=B.dist*2.2}let qe=new Xe(15658732),dt=(B,se)=>{B.rot=se,B.axis?B.group.quaternion.setFromAxisAngle(B.axis,se):B.group.rotation.x=se},Tt=0;function z(B){let se=Math.min(.05,Tt?(B-Tt)/1e3:.016);Tt=B;let be=!1;for(let le of d){if(Math.abs(le.to-le.x)>1e-4||Math.abs(le.v)>.001){let ze=se;for(;ze>0;){let st=Math.min(ze,.004);le.v+=(3364*(le.to-le.x)-2*.78*58*le.v)*st,le.x+=le.v*st,ze-=st}Math.abs(le.to-le.x)<5e-4&&Math.abs(le.v)<.02&&(le.x=le.to,le.v=0),dt(le,le.sign*le.angle*Pt(le.x,-.06,1.06)),be=!0}Math.abs(le.paintTo-le.paint)>.001&&(le.paint+=(le.paintTo-le.paint)*Math.min(1,se*20),Math.abs(le.paintTo-le.paint)<.004&&(le.paint=le.paintTo),be=!0);let _e=le.paint,ue=le.mat;ue.color.copy(qe).lerp(le.colTo,_e),ue.metalness=1-.62*_e,ue.roughness=.07+.2*_e,ue.clearcoat=Math.max(.001,_e),ue.clearcoatRoughness=.06,ue.emissive.copy(le.colTo).multiplyScalar(.3*_e),le===_t&&ue.emissive.addScalar(.1)}for(let le of u.fingers)Math.abs(le.to-le.a)>.001&&(le.a+=(le.to-le.a)*Math.min(1,se*18),Math.abs(le.to-le.a)<.01&&(le.a=le.to),be=!0),le.mat.opacity=.93*le.a,le.mesh.visible=le.a>.01;if(ge!==fe){let le=fe-ge,_e=se*2.2;ge=Math.abs(le)<=_e?fe:ge+Math.sign(le)*_e;let ue=ge*ge*(3-2*ge);for(let[Ee,Ae]of Object.entries(u.joints))Ae.position.copy(oe[Ee]).multiplyScalar(ue),Ae.updateMatrix();me.plane.position.y=Oe+ce.bell.y*ue,ge===fe&&me.bake(),be=!0}if(ae){let le=Pt((B-ae.t0)/ae.ms,0,1),_e=le<.5?4*le*le*le:1-Math.pow(-2*le+2,3)/2;X.az=ae.az0+ae.daz*_e,X.el=ae.el0+(ae.el1-ae.el0)*_e,X.dist=ae.d0+(ae.d1-ae.d0)*_e,X.target.lerpVectors(ae.tg0,ae.tg1,_e),ie(),le>=1&&(ae=null,Ue(),ie()),be=!0}return be}for(let B of d)B.to=B.x=B.restUp?1:0,dt(B,B.sign*B.angle*B.x);let Be=[],je=[];function De(){for(let B of Be)B.el.remove(),B.line.remove(),B.dot.remove();Be.length=0;for(let B of je)B.el.remove();je.length=0}let pt=Ih,nt=new Set,ot=Dh,Je=new $s,$e=new xe,Ge=null;function Lt(B,se){let be=s.getBoundingClientRect();if(!be.width)return;$e.set((B-be.left)/be.width*2-1,-(se-be.top)/be.height*2+1),Je.setFromCamera($e,he);let le=Je.intersectObjects(u.meshes,!1)[0];if(Ge&&(Ge.el.remove(),Ge=null),!le){te();return}let[_e,ue]=le.object.name.split(":"),Ee;if(ot[_e]){let[Ie,Fe]=ot[_e];Ee=Fe?`${Ie} \xB7 ${Fe}`:Ie}else{let Ie=u.root.worldToLocal(le.point.clone());Ee=Uh(_e,ue,Ie.x,Ie.z)}let Ae=document.createElement("div");Ae.className="vc3d-chip on vc3d-pick",Ae.textContent=Ee,a.appendChild(Ae);let ze=le.point.clone(),st=le.object.parent;for(;st&&!/^joint:/.test(st.name);)st=st.parent;st&&(st.updateMatrixWorld(),st.worldToLocal(ze)),Ge={el:Ae,local:ze,joint:st,until:performance.now()+2600,w:Ae.offsetWidth,h:Ae.offsetHeight},te()}function Kt(B){if(!Ge)return!1;if(B>Ge.until)return Ge.el.remove(),Ge=null,!1;let se=jt(Ge.joint?Wt.copy(Ge.local).applyMatrix4(Ge.joint.matrixWorld):Wt.copy(Ge.local));return Ge.el.style.transform=`translate(${(se.x-Ge.w/2).toFixed(1)}px,${(se.y-Ge.h-16).toFixed(1)}px)`,Ge.el.style.opacity=Math.min(1,(Ge.until-B)/400).toFixed(2),!0}function an(){if(De(),w==="parts"){for(let[B,se,be]of af){let le=document.createElement("div");le.className="vc3d-tag",le.textContent=B,a.appendChild(le);let _e=document.createElementNS("http://www.w3.org/2000/svg","line"),ue=document.createElementNS("http://www.w3.org/2000/svg","circle");ue.setAttribute("r",2.4),o.appendChild(_e),o.appendChild(ue),Be.push({el:le,line:_e,dot:ue,pos:we(...se),out:be?we(...be).normalize():null,w:0,h:0,side:0,x:0,y:0,a:1})}for(let B of Be)B.w=B.el.offsetWidth,B.h=B.el.offsetHeight}else if(w==="fingers"||w==="names"){for(let[B,se,be,le]of pt){let _e=w==="fingers"?se:be;if(!_e)continue;let ue=B==="trD"||B==="trDs"?B+":t":B,Ee=f[ue]||f[B];if(!Ee||!Ee.anchor)continue;let Ae=document.createElement("div");Ae.className="vc3d-chip",Ae.textContent=_e,a.appendChild(Ae),je.push({el:Ae,p:Ee,pid:ue,only:w==="fingers"&&!!le,prio:se?0:1,w:0,h:0})}for(let B of je)B.w=B.el.offsetWidth,B.h=B.el.offsetHeight}}let it=we(),on=we(),Wt=we(),ln=we();function jt(B){it.copy(B);let se=it.clone().sub(he.position).dot(he.getWorldDirection(on))<0;return it.project(he),{x:(it.x*.5+.5)*V,y:(-it.y*.5+.5)*$,behind:se}}let cn=we();function Xt(B,se){cn.subVectors(B,he.position);let be=cn.length();if(be<10)return!1;cn.multiplyScalar((be-3)/be).add(he.position);for(let le of u.capsules){if(le.id===se)continue;let _e=le.r*.92;if(Gp(he.position,cn,le.a,le.b)<_e*_e)return!0}return!1}function wn(B,se){return B.group.updateMatrixWorld(),se.copy(B.anchor).sub(B.pivot).applyAxisAngle(B.axis||Ut,B.rot).add(B.pivot),B.joint.updateMatrix(),se.applyMatrix4(B.joint.matrix).applyMatrix4(u.root.matrix)}let P=!1;function Q(){if(je.length){let ue=[];for(let Ae of je){let ze=Ae.p,st=nt.has(Ae.pid)||nt.has(ze.id),Ie=1;Ae.only&&!st&&(Ie=0),w==="fingers"&&Ae.pid==="Th"&&nt.has("Tb")&&(Ie=0),wn(ze,Wt);let Fe=jt(Wt),Mt=jt(Wt.clone().addScaledVector(ze.out,6));it.copy(he.position).sub(Wt).normalize();let ft=Pt(it.dot(ze.out),0,1);Ie*=Gt(-.15,.2,it.dot(ze.out)),Ie>0&&Xt(Wt,null)&&(Ie=0);let xt=!1;Ie<.5&&w==="fingers"&&Ae.prio===0&&!Ae.only&&(Ie=.62,xt=!0),w==="fingers"&&Ae.pid==="Th"&&nt.has("Tb")&&(Ie=0,xt=!1),Fe.behind&&(Ie=0),ln.setFromMatrixColumn(he.matrixWorld,0);let At=jt(Wt.clone().addScaledVector(ln,ze.size||4)),St=Math.hypot(At.x-Fe.x,At.y-Fe.y),Jt,vt;if(ft>.5&&St>1.15*Ae.w)Jt=Fe.x-Ae.w/2,vt=Fe.y-Ae.h/2;else{let si=jt(it.set(u.root.position.x,Wt.y,u.root.position.z)),fa=Fe.x>=si.x-3?1:-1;Jt=Fe.x+fa*(St*(.35+.65*ft)+7+Ae.w/2)-Ae.w/2,vt=Fe.y-Ae.h/2}Object.assign(Ae,{lx:Jt,ly:vt,la:Ie,down:st,behindNow:xt})}let Ee=je.slice().sort((Ae,ze)=>Ae.behindNow-ze.behindNow||Ae.prio-ze.prio);for(let Ae of Ee){let ze=Ae.la,st=Ae.lx,Ie=Ae.ly;if(ze>.05){for(let Fe of ue)if(st<Fe.x+Fe.w+2&&st+Ae.w+2>Fe.x&&Ie<Fe.y+Fe.h+1&&Ie+Ae.h+1>Fe.y){ze=0;break}}ze>.05&&ue.push({x:st,y:Ie,w:Ae.w,h:Ae.h}),Ae.el.style.transform=`translate(${st.toFixed(1)}px,${Ie.toFixed(1)}px)`,Ae.el.style.opacity=ze.toFixed(2),Ae.el.classList.toggle("on",Ae.down&&w==="fingers"),Ae.el.classList.toggle("behind",Ae.behindNow)}return}if(w!=="parts"||!Be.length)return;let B=0;for(let ue of Be){let Ee=jt(Le(Wt.copy(ue.pos)));ue.ax=Ee.x,ue.ay=Ee.y;let Ae=Ee.behind?0:1;ue.out&&(it.copy(he.position).sub(ue.pos).normalize(),Ae*=Gt(-.25,.12,it.dot(ue.out))),(Ee.x<-20||Ee.x>V+20||Ee.y<-20||Ee.y>$+20)&&(Ae=0),Ae>0&&Xt(Le(Wt.copy(ue.pos)),"plate")&&(Ae=0),ue.a=Ae}B=jt(K).y;let be=Be.filter(ue=>ue.a>.01),le=1/0,_e=-1/0;for(let ue of be)le=Math.min(le,ue.ax),_e=Math.max(_e,ue.ax);if(be.length){let ue=_e-le;ue<.4*V?P=!0:ue>.5*V&&(P=!1)}if(P){let ue=(le+_e)/2;for(let Ee of be){let Ae=Ee.ax-ue;Ee.col?Ae*Ee.col<-24&&(Ee.col=-Ee.col):Ee.col=Ae<0?-1:1}for(let Ee of[-1,1]){let Ae=be.filter(Ie=>Ie.col===Ee).sort((Ie,Fe)=>Ie.ay-Fe.ay);if(!Ae.length)continue;let ze=Ee<0?Math.max(6,le-70):Math.min(V-6,_e+70);for(let Ie of Ae)Ie.x=Ee<0?Math.max(6,ze-Ie.w):Math.min(V-Ie.w-6,ze),Ie.y=Ie.ay-Ie.h/2;let st=8;for(let Ie of Ae)Ie.y=Math.max(Ie.y,st),st=Ie.y+Ie.h+5;st=$-40;for(let Ie=Ae.length-1;Ie>=0;Ie--){let Fe=Ae[Ie];Fe.y=Math.min(Fe.y,st-Fe.h),st=Fe.y-5}for(let Ie of Ae)Ie.lx=Ee<0?Ie.x+Ie.w:Ie.x,Ie.ly=Ie.y+Ie.h/2}}else{for(let ue of Be){let Ee=ue.ay-B;ue.side?Ee*ue.side<-16&&(ue.side=-ue.side):ue.side=Ee<0?-1:1}for(let ue of[-1,1]){let Ee=be.filter(Ie=>Ie.side===ue).sort((Ie,Fe)=>Ie.ax-Fe.ax);if(!Ee.length)continue;let Ae=Ee.reduce((Ie,Fe)=>Ie+Fe.w+8,0),ze=Ae>V-20||Ee.length>6?2:1,st=ue<0?8:$-40;for(let Ie=0;Ie<ze;Ie++){let Fe=Ee.filter((Mt,ft)=>ft%ze===Ie);for(let Mt of Fe)Mt.x=Pt(Mt.ax-Mt.w/2,6,V-Mt.w-6),Mt.y=ue<0?st+Ie*(Mt.h+6):st-Mt.h-Ie*(Mt.h+6);for(let Mt=0;Mt<8;Mt++){for(let ft=1;ft<Fe.length;ft++){let xt=Fe[ft-1],At=Fe[ft],St=xt.x+xt.w+8-At.x;St>0&&(xt.x-=St/2,At.x+=St/2)}for(let ft of Fe)ft.x=Pt(ft.x,6,V-ft.w-6)}}}for(let ue of be)ue.lx=Pt(ue.ax,ue.x+8,ue.x+ue.w-8),ue.ly=ue.side<0?ue.y+ue.h:ue.y}for(let ue of Be)ue.el.style.transform=`translate(${(ue.x||0).toFixed(1)}px,${(ue.y||0).toFixed(1)}px)`,ue.el.style.opacity=ue.a.toFixed(2),ue.line.setAttribute("x1",(ue.lx||0).toFixed(1)),ue.line.setAttribute("y1",(ue.ly||0).toFixed(1)),ue.line.setAttribute("x2",ue.ax.toFixed(1)),ue.line.setAttribute("y2",ue.ay.toFixed(1)),ue.dot.setAttribute("cx",ue.ax.toFixed(1)),ue.dot.setAttribute("cy",ue.ay.toFixed(1)),ue.line.style.opacity=ue.dot.style.opacity=ue.a.toFixed(2)}function te(){!O&&!S&&(O=requestAnimationFrame(ve))}function ve(B){if(O=0,S)return;let se=z(B);if(Re&&!ae){let ue=Se?Math.min(.05,(B-Se)/1e3):.016;Se=B;let Ee=2*he.position.distanceTo(I.target)*Math.tan(he.fov*Math.PI/360),Ae=Re*.4*Ee*ue;I.target.y+=Ae,he.position.y+=Ae,se=!0}else Se=0;!ae&&I.update()&&(se=!0),I.autoRotate&&(se=!0);let be=I.target,le=Ce();if(!le.containsPoint(be)){let ue=le.clampPoint(be,we()),Ee=ue.sub(be);be.add(Ee),he.position.add(Ee)}let _e=Math.asin(Pt((he.position.y-Oe)/he.position.distanceTo(we(be.x,Oe,be.z)),-1,1));if(me.plane.material.uniforms.k.value=.3*Gt(.02,.22,_e),me.plane.visible=_e>.02,l.environmentRotation.y=-Math.atan2(he.position.x-be.x,he.position.z-be.z),g!=="plain"&&(l.updateMatrixWorld(),he.updateMatrixWorld(),U()),i.render(l,he),H&&g!=="plain"&&(A("plain"),se=!0),se&&!t.shot&&(!C||g==="high")){let ue=B-E;ue<400&&(F=F?F*.85+ue*.15:ue,M=F>42?M+1:Math.max(0,M-1),M>20&&(C?g==="high"&&A("low"):(C=!0,ii()),M=0,F=0))}E=B,Q(),Kt(B)&&(se=!0),se?te():Tt=0}I.addEventListener("change",te),I.addEventListener("start",()=>{ae=null,L=null,s.classList.add("vc3d-drag");for(let B of G)try{B()}catch(se){console.error(se)}}),I.addEventListener("end",()=>s.classList.remove("vc3d-drag"));let ee=0,ye=0,Ne=0,ke=0,He=0,Qe=0,Ye=0,We=B=>{B.preventDefault(),clearTimeout(Ye),Ge&&(Ge.el.remove(),Ge=null),tn.resetView()},ct=B=>{ke=B.clientX,He=B.clientY,Qe=performance.now()},_t=null,gt=0,Ot=0,bt=0,ut=new Map;for(let B of d)for(let se of B.meshes)ut.set(se,B);let Qt=[...ut.keys()],zt=B=>{if(B.pointerType!=="mouse"||B.buttons){_t&&(_t=null,s.style.cursor="",te());return}Ot=B.clientX,bt=B.clientY,!gt&&(gt=requestAnimationFrame(()=>{gt=0;let se=s.getBoundingClientRect();if(!se.width)return;$e.set((Ot-se.left)/se.width*2-1,-(bt-se.top)/se.height*2+1),Je.setFromCamera($e,he);let be=Je.intersectObjects(Qt,!1)[0],le=be?ut.get(be.object):null;le!==_t&&(_t=le,s.style.cursor=le?"pointer":"",te())}))},rt=()=>{_t&&(_t=null,s.style.cursor="",te())},Ze=B=>{let se=performance.now();if(se-Qe>260||Math.hypot(B.clientX-ke,B.clientY-He)>12)return;clearTimeout(Ye);let be=B.clientX,le=B.clientY;Ye=setTimeout(()=>Lt(be,le),260),B.pointerType==="touch"&&(se-ee<330&&Math.hypot(B.clientX-ye,B.clientY-Ne)<40?(ee=0,clearTimeout(Ye),tn.resetView()):(ee=se,ye=B.clientX,Ne=B.clientY))},fn=B=>B.preventDefault();s.addEventListener("dblclick",We),s.addEventListener("pointerdown",ct),s.addEventListener("pointerup",Ze),s.addEventListener("contextmenu",fn),s.addEventListener("pointermove",zt),s.addEventListener("pointerleave",rt),s.tabIndex=0;let Bi=B=>{if(B.shiftKey&&(B.key==="ArrowUp"||B.key==="ArrowDown")){B.preventDefault(),tn.moveAlong(B.key==="ArrowUp"?1:-1);return}let se={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[B.key];if(se){B.preventDefault(),de(),L=null;for(let be of G)try{be()}catch(le){console.error(le)}Ke(X.az+se[0],Pt(X.el+se[1],-85,85),X.dist,X.target,260);return}if(B.key==="PageUp"||B.key==="PageDown"){B.preventDefault(),de(),Ke(X.az,X.el,Pt(X.dist*(B.key==="PageUp"?.8:1.25),I.minDistance,I.maxDistance),X.target,220);return}B.key==="Home"&&(B.preventDefault(),tn.resetView())};s.addEventListener("keydown",Bi);let ni=B=>{B.preventDefault()},Wn=()=>{me.bake(),te()};s.addEventListener("webglcontextlost",ni),s.addEventListener("webglcontextrestored",Wn);function jn(B,se){let be=yi[B]||yi.front,le=J(be.az,be.el,be.x);Ke(be.az,be.el,le.dist,le.target,se)}function ii(){if(S)return;let B=Math.max(2,r.clientWidth),se=Math.max(2,r.clientHeight),be=r.getBoundingClientRect();b=be.width>0&&B>0?be.width/B:1;let le=Math.min((window.devicePixelRatio||1)*b,C?1:2.5);le=Math.max(le,C?.6:.75);let _e=B*se*le*le;_e>4e6&&(le*=Math.sqrt(4e6/_e));let ue=B!==V||se!==$;if((ue||Math.abs(le-i.getPixelRatio())>.01)&&(i.setPixelRatio(le),i.setSize(B,se,!1)),V=B,$=se,he.aspect=B/se,re(),he.updateProjectionMatrix(),I.rotateSpeed=.9/b,I.panSpeed=1/b,tt(),ue&&L&&jn(L,0),Be.length)for(let Ee of Be)Ee.w=Ee.el.offsetWidth,Ee.h=Ee.el.offsetHeight;if(je.length)for(let Ee of je)Ee.w=Ee.el.offsetWidth,Ee.h=Ee.el.offsetHeight;te()}let ri=typeof ResizeObserver<"u"?new ResizeObserver(()=>ii()):null;ri&&ri.observe(r);let tn={setKeys(B,se,be){let le=B instanceof Set?B:new Set(B||[]),_e=ht.linkage(le),ue=se?new Xe(se):null,Ee=be?new Xe(be):ue,Ae=(ze,st)=>ze.copy(ue).lerp(Ee,Pt((st-n.mix[0])/n.mix[1],0,1));nt=new Set([...le].map(ze=>ze==="L1h"?"L1":ze));for(let ze of d)ze.to=_e.down.has(ze.id)?1:0,_e.lit.has(ze.id)&&ue?(Ae(ze.colTo,ze.xMid),ze.paintTo=1):ze.paintTo=0;for(let ze of u.fingers)ze.to=ze.show(le)&&ue?1:0,ze.to&&Ae(ze.mat.color,ze.s);te()},setLabels(B){if(B=B==="fingers"||B==="names"||B==="parts"?B:"off",B===w)return;let se=w;w=B,an(),se==="parts"!=(B==="parts")&&(re(),he.updateProjectionMatrix(),L&&jn(L,350)),te()},setView(B,se){L=yi[B]?B:"front",re(),he.updateProjectionMatrix(),jn(L,se??700)},resetView(){tn.setView("front")},moveAlong(B,se=.3,be=300){Ue(),de(),Te();let le=2*X.dist*Math.tan(he.fov*Math.PI/360),_e=Ce(),ue=X.target.clone();return ue.y=Pt(ue.y+Math.sign(B)*se*le,_e.min.y,_e.max.y),Math.abs(ue.y-X.target.y)<.5?!1:(Ke(X.az,X.el,X.dist,ue,be),!0)},glide(B){Re=Math.sign(B||0),Re&&(Te(),te())},get along(){let B=Ce();return Pt((I.target.y-B.min.y)/Math.max(1,B.max.y-B.min.y),0,1)},setCamera(B,se,be,le=0){L=null;let _e=J(B,se);Ke(B,se,_e.dist*(be||1),_e.target,le)},lookAt(B,se,be,le,_e,ue,Ee=0){L=null,Ke(le,_e,ue,we(B,se,be),Ee)},setApart(B){fe=B?1:0,L&&jn(L,800),te()},get apart(){return fe===1},setQuality(B){A(B),M=0,te()},get quality(){return g},setAutoRotate(B){I.autoRotate=!!B,I.autoRotateSpeed=1.6,te()},onViewChange(B){return typeof B=="function"&&G.push(B),()=>{let se=G.indexOf(B);se>=0&&G.splice(se,1)}},resize:ii,render:te,views:Object.keys(yi),get view(){return L},get labels(){return w},rootY:br,scene:l,camera:he,renderer:i,controls:I,oboe:u.root,materials:u.M,parts:u.parts,info(){let B=0;for(let se of u.meshes)B+=se.geometry.index.count/3;return{triangles:B,meshes:u.meshes.length,calls:i.info.render.calls,pixelRatio:i.getPixelRatio(),size:[V,$],cssScale:b,reflections:g,parts:d.length,lowRes:C}},dispose(){if(!S){S=!0,O&&cancelAnimationFrame(O),clearTimeout(Ye),Ge&&Ge.el.remove(),ri&&ri.disconnect(),s.removeEventListener("dblclick",We),s.removeEventListener("pointerdown",ct),s.removeEventListener("pointerup",Ze),s.removeEventListener("contextmenu",fn),s.removeEventListener("pointermove",zt),s.removeEventListener("pointerleave",rt),gt&&cancelAnimationFrame(gt),s.removeEventListener("keydown",Bi),s.removeEventListener("webglcontextlost",ni),s.removeEventListener("webglcontextrestored",Wn),I.dispose(),De(),me.dispose();for(let B of u.meshes)B.geometry.dispose();for(let B of Object.values(u.M))B.dispose();for(let B of d)B.mat.dispose();h.dispose(),i.dispose();try{i.forceContextLoss()}catch{}s.remove(),a.remove(),r.classList.remove("vc3d-root"),G.length=0}}};return ii(),w="off",tn.setLabels(t.labels),L=yi[t.view]?t.view:"front",re(),he.updateProjectionMatrix(),jn(L,0),te(),tn}return kh(hf);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
Oboe3D.builtFrom=156604;Oboe3D.shapeFrom=41305;
