var Strings3D=(()=>{var sa=Object.defineProperty;var hh=Object.getOwnPropertyDescriptor;var uh=Object.getOwnPropertyNames;var dh=Object.prototype.hasOwnProperty;var ph=(r,e)=>{for(var t in e)sa(r,t,{get:e[t],enumerable:!0})},fh=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of uh(e))!dh.call(r,i)&&i!==t&&sa(r,i,{get:()=>e[i],enumerable:!(n=hh(e,i))||n.enumerable});return r};var mh=r=>fh(sa({},"__esModule",{value:!0}),r);var Lp={};ph(Lp,{BOWS:()=>Cl,HEMI:()=>ea,ORDER:()=>di,SPECS:()=>Il,VIEWS:()=>Br,VIEW_NAMES:()=>Rp,bowKey:()=>Pl,buildBody:()=>Qs,buildBow:()=>Fr,buildFittings:()=>Ks,createLineup:()=>Tp,createPlayer:()=>Ip,fittingMaterials:()=>Rl,studio:()=>ta});var vl=0,gh=1,Dt=2;var yi=100,vh=101,_h=102;var xh=200,yh=201,Mh=202,bh=203,Ha=204,Va=205,Sh=206,wh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ph=213,Ih=214,Lh=0,Uh=1,Dh=2,Nh=3,Oh=4,Fh=5,Bh=6,zh=7;var Bc=300,Zi=301,Ji=302,Ga=303,Wa=304,Ws=306,Xa=1e3,wr=1001,ja=1002,Pn=1003,kh=1004;var kr=1005;var Cn=1006,aa=1007;var ai=1008;var oi=1009,zc=1010,kc=1011,Er=1012,_l=1013,Si=1014,Zn=1015,Nr=1016,xl=1017,yl=1018,Ki=1020,Hc=35902,Vc=1021,Gc=1022,Sn=1023,Wc=1024,Xc=1025,Tr=1026,$i=1027,jc=1028,Ml=1029,qc=1030,bl=1031;var Sl=1033,fs=33776,ms=33777,gs=33778,vs=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,Ka=36196,$a=37492,Qa=37496,eo=37808,to=37809,no=37810,io=37811,ro=37812,so=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,po=37820,fo=37821,_s=36492,mo=36494,go=36495,Yc=36283,vo=36284,_o=36285,xo=36286;var ys=2300,yo=2301,oa=2302,Nl=2400,Ol=2401,Fl=2402;var Xi="",pn="srgb",lr="srgb-linear",Xs="linear",Rt="srgb";var Li=7680;var Hh=512,Vh=513,Gh=514,Wh=515,Xh=516,jh=517,qh=518,Yh=519,Bl=35044;var zl="300 es",Qi=2e3,Ms=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xs=Math.PI/180,Mo=180/Math.PI;function cr(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(rn[255&r]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]+"-"+rn[255&e]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[63&t|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[255&n]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function $t(r,e,t){return Math.max(e,Math.min(t,r))}function Zh(r,e){return(r%e+e)%e}function la(r,e,t){return(1-t)*r+t*e}function pr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var we=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=i[0],m=i[3],g=i[6],x=i[1],_=i[4],M=i[7],A=i[2],S=i[5],P=i[8];return s[0]=a*v+o*x+l*A,s[3]=a*m+o*_+l*S,s[6]=a*g+o*M+l*P,s[1]=c*v+h*x+u*A,s[4]=c*m+h*_+u*S,s[7]=c*g+h*M+u*P,s[2]=d*v+p*x+f*A,s[5]=d*m+p*_+f*S,s[8]=d*g+p*M+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ca=new ct;function Zc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function bs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Jh(){let r=bs("canvas");return r.style.display="block",r}var kl={};function yr(r){r in kl||(kl[r]=!0,console.warn(r))}var vt={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Rt&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xi?Xs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Jn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function qi(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Hl=[.64,.33,.3,.6,.15,.06],Vl=[.2126,.7152,.0722],Gl=[.3127,.329],Wl=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ui;vt.define({[lr]:{primaries:Hl,whitePoint:Gl,transfer:Xs,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Vl,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:Hl,whitePoint:Gl,transfer:Rt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Vl,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});var bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=bs("canvas")),Ui.width=e.width,Ui.height=e.height;let n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Jn(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Jn(t[n]/255)):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kh=0,Ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ha(i[a].image)):s.push(ha(i[a]))}else s=ha(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ha(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $h=0,fn=class r extends li{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=cr(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null,fn.DEFAULT_MAPPING=Bc,fn.DEFAULT_ANISOTROPY=1;var Pt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(p+1)/2,A=(g+1)/2,S=(h+d)/4,P=(u+v)/4,G=(f+m)/4;return _>M&&_>A?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=P/n):M>A?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=G/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=P/s,i=G/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ss(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,g*x);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A}let M=o*x;if(l=l*m+d*M,c=c*m+p*M,h=h*m+f*M,u=u*m+v*M,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new I,jl=new wn,Fn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Vr.subVectors(this.max,fr),Di.subVectors(e.a,fr),Ni.subVectors(e.b,fr),Oi.subVectors(e.c,fr),Qn.subVectors(Ni,Di),ei.subVectors(Oi,Ni),pi.subVectors(Di,Oi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!!da(t,Di,Ni,Oi,Vr)&&(t=[1,0,0,0,1,0,0,0,1],!!da(t,Di,Ni,Oi,Vr)&&(Gr.crossVectors(Qn,ei),t=[Gr.x,Gr.y,Gr.z],da(t,Di,Ni,Oi,Vr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,Hr=new Fn,Di=new I,Ni=new I,Oi=new I,Qn=new I,ei=new I,pi=new I,fr=new I,Vr=new I,Gr=new I,fi=new I;function da(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){fi.fromArray(r,s);let o=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qh=new Fn,mr=new I,pa=new I,Bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(pa)),this.expandByPoint(mr.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new I,fa=new I,Wr=new I,ti=new I,ma=new I,Xr=new I,ga=new I,er=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fa.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(fa);let s=.5*e.distanceTo(t),a=-this.direction.dot(Wr),o=ti.dot(this.direction),l=-ti.dot(Wr),c=ti.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fa).addScaledVector(Wr,d),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,s){ma.subVectors(t,e),Xr.subVectors(n,e),ga.crossVectors(ma,Xr);let a,o=this.direction.dot(ga);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ti.subVectors(this.origin,e);let l=a*this.direction.dot(Xr.crossVectors(ti,Xr));if(l<0)return null;let c=a*this.direction.dot(ma.cross(ti));if(c<0||l+c>o)return null;let h=-a*ti.dot(ga);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eu,e,tu)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),ni.crossVectors(n,xn),ni.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),ni.crossVectors(n,xn)),ni.normalize(),jr.crossVectors(xn,ni),i[0]=ni.x,i[4]=jr.x,i[8]=xn.x,i[1]=ni.y,i[5]=jr.y,i[9]=xn.y,i[2]=ni.z,i[6]=jr.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],M=n[11],A=n[15],S=i[0],P=i[4],G=i[8],j=i[12],O=i[1],D=i[5],X=i[9],K=i[13],H=i[2],N=i[6],B=i[10],Q=i[14],ee=i[3],de=i[7],ve=i[11],re=i[15];return s[0]=a*S+o*O+l*H+c*ee,s[4]=a*P+o*D+l*N+c*de,s[8]=a*G+o*X+l*B+c*ve,s[12]=a*j+o*K+l*Q+c*re,s[1]=h*S+u*O+d*H+p*ee,s[5]=h*P+u*D+d*N+p*de,s[9]=h*G+u*X+d*B+p*ve,s[13]=h*j+u*K+d*Q+p*re,s[2]=f*S+v*O+m*H+g*ee,s[6]=f*P+v*D+m*N+g*de,s[10]=f*G+v*X+m*B+g*ve,s[14]=f*j+v*K+m*Q+g*re,s[3]=x*S+_*O+M*H+A*ee,s[7]=x*P+_*D+M*N+A*de,s[11]=x*G+_*X+M*B+A*ve,s[15]=x*j+_*K+M*Q+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=u*m*c-v*d*c+v*l*p-o*m*p-u*l*g+o*d*g,_=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,M=h*v*c-f*u*c+f*o*p-a*v*p-h*o*g+a*u*g,A=f*u*l-h*v*l-f*o*d+a*v*d+h*o*m-a*u*m,S=t*x+n*_+i*M+s*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=x*P,e[1]=(v*d*s-u*m*s-v*i*p+n*m*p+u*i*g-n*d*g)*P,e[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*g+n*l*g)*P,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*P,e[4]=_*P,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*g+t*d*g)*P,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*g-t*l*g)*P,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*P,e[8]=M*P,e[9]=(f*u*s-h*v*s-f*n*p+t*v*p+h*n*g-t*u*g)*P,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*g+t*o*g)*P,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=A*P,e[13]=(h*v*i-f*u*i+f*n*d-t*v*d-h*n*m+t*u*m)*P,e[14]=(f*o*i-a*v*i-f*n*l+t*v*l+a*n*m-t*o*m)*P,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,g=o*u,x=l*c,_=l*h,M=l*u,A=n.x,S=n.y,P=n.z;return i[0]=(1-(v+g))*A,i[1]=(p+M)*A,i[2]=(f-_)*A,i[3]=0,i[4]=(p-M)*S,i[5]=(1-(d+g))*S,i[6]=(m+x)*S,i[7]=0,i[8]=(f+_)*P,i[9]=(m-x)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Fi.set(i[0],i[1],i[2]).length(),a=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);let l=1/s,c=1/a,h=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=c,An.elements[5]*=c,An.elements[6]*=c,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Qi)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ms)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,f,v;if(o===Qi)f=(a+s)*u,v=-2*u;else{if(o!==Ms)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fi=new I,An=new at,eu=new I(0,0,0),tu=new I(1,1,1),ni=new I,jr=new I,xn=new I,ql=new at,Yl=new wn,zn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},nu=0,Zl=new I,Bi=new wn,Xn=new at,qr=new I,gr=new I,iu=new I,ru=new wn,Jl=new I(1,0,0),Kl=new I(0,1,0),$l=new I(0,0,1),Ql={type:"added"},su={type:"removed"},zi={type:"childadded",child:null},va={type:"childremoved",child:null},hn=class r extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new zn,n=new wn,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ct}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(Kl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(Kl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(gr,qr,this.up):Xn.lookAt(qr,gr,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(su),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};hn.DEFAULT_UP=new I(0,1,0),hn.DEFAULT_MATRIX_AUTO_UPDATE=!0,hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new I,jn=new I,_a=new I,qn=new I,ki=new I,Hi=new I,ec=new I,xa=new I,ya=new I,Ma=new I,ba=new Pt,Sa=new Pt,wa=new Pt,si=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Rn.subVectors(i,t),jn.subVectors(n,t),_a.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(jn),l=Rn.dot(_a),c=jn.dot(jn),h=jn.dot(_a),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ba.setScalar(0),Sa.setScalar(0),wa.setScalar(0),ba.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ba,s.x),a.addScaledVector(Sa,s.y),a.addScaledVector(wa,s.z),a}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),jn.subVectors(e,t),Rn.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),.5*Rn.cross(jn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ki.subVectors(i,n),Hi.subVectors(s,n),xa.subVectors(e,n);let l=ki.dot(xa),c=Hi.dot(xa);if(l<=0&&c<=0)return t.copy(n);ya.subVectors(e,i);let h=ki.dot(ya),u=Hi.dot(ya);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);Ma.subVectors(e,s);let p=ki.dot(Ma),f=Hi.dot(Ma);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Hi,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return ec.subVectors(s,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(ec,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(ki,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ea(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=Zh(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ea(a,s,e+1/3),this.g=Ea(a,s,e),this.b=Ea(a,s,e-1/3)}return vt.toWorkingColorSpace(this,i),this}setStyle(e,t=pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return vt.fromWorkingColorSpace(sn.copy(this),e),65536*Math.round($t(255*sn.r,0,255))+256*Math.round($t(255*sn.g,0,255))+Math.round($t(255*sn.b,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(sn.copy(this),t);let n=sn.r,i=sn.g,s=sn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=pn){vt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,i=sn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Yr);let n=la(ii.h,Yr.h,t),i=la(ii.s,Yr.s,t),s=la(ii.l,Yr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new rt;rt.NAMES=Jc;var au=0,wi=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=cr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Va,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=ou();function ou(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Gt=new I,Zr=new we,an=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var Ts=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},lu=0,bn=new at,Ta=new hn,Vi=new I,yn=new Fn,vr=new Fn,Kt=new I,Et=class r extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?As:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(yn.min,vr.min),yn.expandByPoint(Kt),Kt.addVectors(yn.max,vr.max),yn.expandByPoint(Kt)):(yn.expandByPoint(vr.min),yn.expandByPoint(vr.max))}yn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Kt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),Kt.add(Vi)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<n.count;G++)o[G]=new I,l[G]=new I;let c=new I,h=new I,u=new I,d=new we,p=new we,f=new we,v=new I,m=new I;function g(G,j,O){c.fromBufferAttribute(n,G),h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,O),d.fromBufferAttribute(s,G),p.fromBufferAttribute(s,j),f.fromBufferAttribute(s,O),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let D=1/(p.x*f.y-f.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(D),o[G].add(v),o[j].add(v),o[O].add(v),l[G].add(m),l[j].add(m),l[O].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let G=0,j=x.length;G<j;++G){let O=x[G],D=O.start;for(let X=D,K=D+O.count;X<K;X+=3)g(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let _=new I,M=new I,A=new I,S=new I;function P(G){A.fromBufferAttribute(i,G),S.copy(A);let j=o[G];_.copy(j),_.sub(A.multiplyScalar(A.dot(j))).normalize(),M.crossVectors(S,j);let O=M.dot(l[G])<0?-1:1;a.setXYZW(G,_.x,_.y,_.z,O)}for(let G=0,j=x.length;G<j;++G){let O=x[G],D=O.start;for(let X=D,K=D+O.count;X<K;X+=3)P(e.getX(X+0)),P(e.getX(X+1)),P(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new an(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=new at,mi=new er,Jr=new Bn,nc=new I,Kr=new I,$r=new I,Qr=new I,Aa=new I,es=new I,ic=new I,ts=new I,Ct=class extends hn{constructor(e=new Et,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Aa.fromBufferAttribute(u,e),a?es.addScaledVector(Aa,h):es.addScaledVector(Aa.sub(t),h))}t.add(es)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),mi.copy(e.ray).recast(e.near),Jr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Jr,nc)===null||mi.origin.distanceToSquared(nc)>(e.far-e.near)**2))return;tc.copy(s).invert(),mi.copy(e.ray).applyMatrix4(tc),n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,mi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)i=ns(this,g,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)i=ns(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)i=ns(this,g,e,n,c,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)i=ns(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function ns(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Kr),r.getVertexPosition(l,$r),r.getVertexPosition(c,Qr);let h=(function(u,d,p,f,v,m,g,x){let _;if(_=d.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,d.side===0,x),_===null)return null;ts.copy(x),ts.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(ts);return M<p.near||M>p.far?null:{distance:M,point:ts.clone(),object:u}})(r,e,t,n,Kr,$r,Qr,ic);if(h){let u=new I;si.getBarycoord(ic,Kr,$r,Qr,u),i&&(h.uv=si.getInterpolatedAttribute(i,o,l,c,u,new we)),s&&(h.uv1=si.getInterpolatedAttribute(s,o,l,c,u,new we)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};si.getNormal(Kr,$r,Qr,d.normal),h.face=d,h.barycoord=u}return h}var ci=class r extends Et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,g,x,_,M,A,S,P,G,j){let O=M/P,D=A/G,X=M/2,K=A/2,H=S/2,N=P+1,B=G+1,Q=0,ee=0,de=new I;for(let ve=0;ve<B;ve++){let re=ve*D-K;for(let pe=0;pe<N;pe++){let Ee=pe*O-X;de[v]=Ee*x,de[m]=re*_,de[g]=H,c.push(de.x,de.y,de.z),de[v]=0,de[m]=0,de[g]=S>0?1:-1,h.push(de.x,de.y,de.z),u.push(pe/P),u.push(1-ve/G),Q+=1}}for(let ve=0;ve<G;ve++)for(let re=0;re<P;re++){let pe=d+re+N*ve,Ee=d+re+N*(ve+1),me=d+(re+1)+N*(ve+1),fe=d+(re+1)+N*ve;l.push(pe,Ee,fe),l.push(Ee,me,fe),ee+=6}o.addGroup(p,ee,j),p+=ee,d+=Q}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(r){let e={};for(let t=0;t<r.length;t++){let n=tr(r[t]);for(let i in n)e[i]=n[i]}return e}function Kc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var cu={clone:tr,merge:ln},kn=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new I,rc=new we,sc=new we,tn=class extends Ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Mo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Mo*Math.atan(Math.tan(.5*xs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,rc,sc),t.subVectors(sc,rc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Eo=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(Gi,1,e,t);i.layers=this.layers,this.add(i);let s=new tn(Gi,1,e,t);s.layers=this.layers,this.add(s);let a=new tn(Gi,1,e,t);a.layers=this.layers,this.add(a);let o=new tn(Gi,1,e,t);o.layers=this.layers,this.add(o);let l=new tn(Gi,1,e,t);l.layers=this.layers,this.add(l);let c=new tn(Gi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ms)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Rs=class extends fn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Zi,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Rs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ci(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ct(i,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Cn),new Eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ra=new I,hu=new I,uu=new ct,Yn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ra.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),i=this.coplanarPoint(Ra).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Bn,is=new I,nr=class{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,s=new Yn,a=new Yn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],v=i[10],m=i[11],g=i[12],x=i[13],_=i[14],M=i[15];if(n[0].setComponents(l-s,d-c,m-p,M-g).normalize(),n[1].setComponents(l+s,d+c,m+p,M+g).normalize(),n[2].setComponents(l+a,d+h,m+f,M+x).normalize(),n[3].setComponents(l-a,d-h,m-f,M-x).normalize(),n[4].setComponents(l-o,d-u,m-v,M-_).normalize(),t===Qi)n[5].setComponents(l+o,d+u,m+v,M+_).normalize();else{if(t!==Ms)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(is.x=i.normal.x>0?e.max.x:e.min.x,is.y=i.normal.y>0?e.max.y:e.min.y,is.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $c(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function du(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ei=class r extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let _=0;_<c;_++){let M=_*u-s;f.push(M,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,M=x+c*(g+1),A=x+1+c*(g+1),S=x+1+c*g;p.push(_,M,S),p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ht={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Nn={basic:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ln([Ue.points,Ue.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ln([Ue.common,Ue.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ln([Ue.sprite,Ue.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:ln([Ue.lights,Ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Nn.physical={uniforms:ln([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var rs={r:0,b:0,g:0},vi=new zn,pu=new at;function fu(r,e,t,n,i,s,a){let o=new rt(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(rs,Kc(r)),n.buffers.color.setClear(rs.r,rs.g,rs.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,x=f(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===Ws)?(c===void 0&&(c=new Ct(new ci(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:tr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),vi.copy(g.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pu.makeRotationFromEuler(vi)),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==Rt,u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ct(new Ei(2,2),new kn({name:"BackgroundMaterial",uniforms:tr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function mu(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let x=[],_=[],M=[];for(let A=0;A<t;A++)x[A]=0,_[A]=0,M[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let _=s.newAttributes,M=s.enabledAttributes,A=s.attributeDivisors;_[g]=1,M[g]===0&&(r.enableVertexAttribArray(g),M[g]=1),A[g]!==x&&(r.vertexAttribDivisor(g,x),A[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let _=0,M=x.length;_<M;_++)x[_]!==g[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function f(g,x,_,M,A,S,P){P===!0?r.vertexAttribIPointer(g,x,_,A,S):r.vertexAttribPointer(g,x,_,M,A,S)}function v(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,x,_,M,A){let S=!1,P=(function(G,j,O){let D=O.wireframe===!0,X=n[G.id];X===void 0&&(X={},n[G.id]=X);let K=X[j.id];K===void 0&&(K={},X[j.id]=K);let H=K[D];return H===void 0&&(H=c(r.createVertexArray()),K[D]=H),H})(M,_,x);s!==P&&(s=P,o(s.object)),S=(function(G,j,O,D){let X=s.attributes,K=j.attributes,H=0,N=O.getAttributes();for(let B in N)if(N[B].location>=0){let Q=X[B],ee=K[B];if(ee===void 0&&(B==="instanceMatrix"&&G.instanceMatrix&&(ee=G.instanceMatrix),B==="instanceColor"&&G.instanceColor&&(ee=G.instanceColor)),Q===void 0||Q.attribute!==ee||ee&&Q.data!==ee.data)return!0;H++}return s.attributesNum!==H||s.index!==D})(g,M,_,A),S&&(function(G,j,O,D){let X={},K=j.attributes,H=0,N=O.getAttributes();for(let B in N)if(N[B].location>=0){let Q=K[B];Q===void 0&&(B==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),B==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor));let ee={};ee.attribute=Q,Q&&Q.data&&(ee.data=Q.data),X[B]=ee,H++}s.attributes=X,s.attributesNum=H,s.index=D})(g,M,_,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(G,j,O,D){h();let X=D.attributes,K=O.getAttributes(),H=j.defaultAttributeValues;for(let N in K){let B=K[N];if(B.location>=0){let Q=X[N];if(Q===void 0&&(N==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),N==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),Q!==void 0){let ee=Q.normalized,de=Q.itemSize,ve=e.get(Q);if(ve===void 0)continue;let re=ve.buffer,pe=ve.type,Ee=ve.bytesPerElement,me=pe===r.INT||pe===r.UNSIGNED_INT||Q.gpuType===_l;if(Q.isInterleavedBufferAttribute){let fe=Q.data,R=fe.stride,E=Q.offset;if(fe.isInstancedInterleavedBuffer){for(let Y=0;Y<B.locationSize;Y++)d(B.location+Y,fe.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Y=0;Y<B.locationSize;Y++)u(B.location+Y);r.bindBuffer(r.ARRAY_BUFFER,re);for(let Y=0;Y<B.locationSize;Y++)f(B.location+Y,de/B.locationSize,pe,ee,R*Ee,(E+de/B.locationSize*Y)*Ee,me)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)d(B.location+fe,Q.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<B.locationSize;fe++)u(B.location+fe);r.bindBuffer(r.ARRAY_BUFFER,re);for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe,de/B.locationSize,pe,ee,de*Ee,de/B.locationSize*fe*Ee,me)}}else if(H!==void 0){let ee=H[N];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(B.location,ee);break;case 3:r.vertexAttrib3fv(B.location,ee);break;case 4:r.vertexAttrib4fv(B.location,ee);break;default:r.vertexAttrib1fv(B.location,ee)}}}}p()})(g,x,_,M),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let x=n[g];for(let _ in x){let M=x[_];for(let A in M)l(M[A].object),delete M[A];delete x[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let _ in x){let M=x[_];for(let A in M)l(M[A].object),delete M[A];delete x[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let _=n[x];if(_[g.id]===void 0)continue;let M=_[g.id];for(let A in M)l(M[A].object),delete M[A];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function gu(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function vu(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Sn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==oi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Zn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function _u(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Yn,o=new ct,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,_=d;x!==f;++x,_+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,_=m.clippingState||null;l.value=_,_=c(p,u,x,d);for(let M=0;M!==x;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function xu(r){let e=new WeakMap;function t(i,s){return s===Ga?i.mapping=Zi:s===Wa&&(i.mapping=Ji),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ga||s===Wa){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new To(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Cs=class extends Ar{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=[.125,.215,.35,.446,.526,.582],_r=20,Ca=new Cs,oc=new rt,Pa=null,Ia=0,La=0,Ua=!1,xi=(1+Math.sqrt(5))/2,Wi=1/xi,lc=[new I(-xi,Wi,0),new I(xi,Wi,0),new I(-Wi,0,xi),new I(Wi,0,xi),new I(0,xi,-Wi),new I(0,xi,Wi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,Ia,La),this._renderer.xr.enabled=Ua,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Nr,format:Sn,colorSpace:lr,depthBuffer:!1},i=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+ac.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=ac[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,M=6,A=3,S=2,P=1,G=new Float32Array(A*M*_),j=new Float32Array(S*M*_),O=new Float32Array(P*M*_);for(let X=0;X<_;X++){let K=X%3*2/3-1,H=X>2?0:-1,N=[K,H,0,K+2/3,H,0,K+2/3,H+1,0,K,H,0,K+2/3,H+1,0,K,H+1,0];G.set(N,A*M*X),j.set(x,S*M*X);let B=[X,X,X,X,X,X];O.set(B,P*M*X)}let D=new Et;D.setAttribute("position",new an(G,A)),D.setAttribute("uv",new an(j,S)),D.setAttribute("faceIndex",new an(O,P)),o.push(D),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(_r),h=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:wl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,n,i){let s=new tn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(oc),l.toneMapping=0,l.autoClear=!1;let u=new on({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ct(new ci,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(oc),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;ss(i,m*g,v>2?g:0,g,g),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zi||e.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ss(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ca)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lc[(i-s-1)%lc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ct(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):_r;v>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let M=0;M<_r;++M){let A=M/f,S=Math.exp(-A*A/2);m.push(S),M===0?g+=S:M<v&&(g+=2*S)}for(let M=0;M<m.length;M++)m[M]=m[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let _=this._sizeLods[i];ss(t,3*_*(i>x-4?i-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Ca)}};function cc(r,e,t){let n=new Kn(r,e,t);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function hc(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function uc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function yu(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ga||s===Wa,o=s===Zi||s===Ji;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new ir(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ir(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Mu(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bu(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],_=v[m+1],M=v[m+2];c.push(x,_,_,M,M,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,_=m+1,M=m+2;c.push(x,_,_,M,M,x)}}}let p=new(Zc(c)?As:Ts)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Su(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function wu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Eu(r,e,t){let n=new WeakMap,i=new Pt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let G=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",G)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let _=a.attributes.position.count*x,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*M*4*h),S=new ws(A,_,M,h);S.type=Zn,S.needsUpdate=!0;let P=4*x;for(let j=0;j<h;j++){let O=v[j],D=m[j],X=g[j],K=_*M*4*j;for(let H=0;H<O.count;H++){let N=H*P;d===!0&&(i.fromBufferAttribute(O,H),A[K+N+0]=i.x,A[K+N+1]=i.y,A[K+N+2]=i.z,A[K+N+3]=0),p===!0&&(i.fromBufferAttribute(D,H),A[K+N+4]=i.x,A[K+N+5]=i.y,A[K+N+6]=i.z,A[K+N+7]=0),f===!0&&(i.fromBufferAttribute(X,H),A[K+N+8]=i.x,A[K+N+9]=i.y,A[K+N+10]=i.z,A[K+N+11]=X.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new we(_,M)},n.set(a,u),a.addEventListener("dispose",G)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Tu(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Ps=class extends fn{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Tr&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Tr&&(n=Si),n===void 0&&h===$i&&(n=Ki),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qc=new fn,dc=new Ps(1,1),eh=new ws,th=new wo,nh=new Rs,pc=[],fc=[],mc=new Float32Array(16),gc=new Float32Array(9),vc=new Float32Array(4);function hr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=pc[i];if(s===void 0&&(s=new Float32Array(i),pc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function qt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function js(r,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Au(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function Cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function Pu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function Iu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;vc.set(n),r.uniformMatrix2fv(this.addr,!1,vc),Yt(t,n)}}function Lu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;gc.set(n),r.uniformMatrix3fv(this.addr,!1,gc),Yt(t,n)}}function Uu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;mc.set(n),r.uniformMatrix4fv(this.addr,!1,mc),Yt(t,n)}}function Du(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Nu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function Ou(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function Fu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function Bu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function zu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function ku(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function Hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function Vu(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(dc.compareFunction=515,s=dc):s=Qc,t.setTexture2D(e||s,i)}function Gu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||th,i)}function Wu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nh,i)}function Xu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||eh,i)}function ju(r,e){r.uniform1fv(this.addr,e)}function qu(r,e){let t=hr(e,this.size,2);r.uniform2fv(this.addr,t)}function Yu(r,e){let t=hr(e,this.size,3);r.uniform3fv(this.addr,t)}function Zu(r,e){let t=hr(e,this.size,4);r.uniform4fv(this.addr,t)}function Ju(r,e){let t=hr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ku(r,e){let t=hr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $u(r,e){let t=hr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Qu(r,e){r.uniform1iv(this.addr,e)}function ed(r,e){r.uniform2iv(this.addr,e)}function td(r,e){r.uniform3iv(this.addr,e)}function nd(r,e){r.uniform4iv(this.addr,e)}function id(r,e){r.uniform1uiv(this.addr,e)}function rd(r,e){r.uniform2uiv(this.addr,e)}function sd(r,e){r.uniform3uiv(this.addr,e)}function ad(r,e){r.uniform4uiv(this.addr,e)}function od(r,e,t){let n=this.cache,i=e.length,s=js(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Qc,s[a])}function ld(r,e,t){let n=this.cache,i=e.length,s=js(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||th,s[a])}function cd(r,e,t){let n=this.cache,i=e.length,s=js(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||nh,s[a])}function hd(r,e,t){let n=this.cache,i=e.length,s=js(t,i);qt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||eh,s[a])}var Ao=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Au;case 35664:return Ru;case 35665:return Cu;case 35666:return Pu;case 35674:return Iu;case 35675:return Lu;case 35676:return Uu;case 5124:case 35670:return Du;case 35667:case 35671:return Nu;case 35668:case 35672:return Ou;case 35669:case 35673:return Fu;case 5125:return Bu;case 36294:return zu;case 36295:return ku;case 36296:return Hu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Gu;case 35680:case 36300:case 36308:case 36293:return Wu;case 36289:case 36303:case 36311:case 36292:return Xu}})(t.type)}},Ro=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return ju;case 35664:return qu;case 35665:return Yu;case 35666:return Zu;case 35674:return Ju;case 35675:return Ku;case 35676:return $u;case 5124:case 35670:return Qu;case 35667:case 35671:return ed;case 35668:case 35672:return td;case 35669:case 35673:return nd;case 5125:return id;case 36294:return rd;case 36295:return sd;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return od;case 35679:case 36299:case 36307:return ld;case 35680:case 36300:case 36308:case 36293:return cd;case 36289:case 36303:case 36311:case 36292:return hd}})(t.type)}},Co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Da=/(\w+)(\])?(\[|\.)?/g;function _c(r,e){r.seq.push(e),r.map[e.id]=e}function ud(r,e,t){let n=r.name,i=n.length;for(Da.lastIndex=0;;){let s=Da.exec(n),a=Da.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){_c(t,c===void 0?new Ao(o,r,e):new Ro(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Co(o),_c(t,h)),t=h}}}var Yi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);ud(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var dd=0,yc=new ct;function Mc(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function pd(r,e){let t=(function(n){vt._getMatrix(yc,vt.workingColorSpace,n);let i=`mat3( ${yc.elements.map((s=>s.toFixed(4)))} )`;switch(vt.getTransfer(n)){case Xs:return[i,"LinearTransferOETF"];case Rt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fd(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var as=new I;function md(){return vt.getLuminanceCoefficients(as),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${as.x.toFixed(4)}, ${as.y.toFixed(4)}, ${as.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xr(r){return r!==""}function bc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(r){return r.replace(gd,_d)}var vd=new Map;function _d(r,e){let t=ht[e];if(t===void 0){let n=vd.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Po(t)}var xd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(r){return r.replace(xd,yd)}function yd(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ec(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Md(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(D){let X="SHADOWMAP_TYPE_BASIC";return D.shadowMapType===1?X="SHADOWMAP_TYPE_PCF":D.shadowMapType===2?X="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===3&&(X="SHADOWMAP_TYPE_VSM"),X})(t),c=(function(D){let X="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case Zi:case Ji:X="ENVMAP_TYPE_CUBE";break;case Ws:X="ENVMAP_TYPE_CUBE_UV"}return X})(t),h=(function(D){let X="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===Ji&&(X="ENVMAP_MODE_REFRACTION"),X})(t),u=(function(D){let X="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case 0:X="ENVMAP_BLENDING_MULTIPLY";break;case 1:X="ENVMAP_BLENDING_MIX";break;case 2:X="ENVMAP_BLENDING_ADD"}return X})(t),d=(function(D){let X=D.envMapCubeUVHeight;if(X===null)return null;let K=Math.log2(X)-2,H=1/X;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:H,maxMip:K}})(t),p=(function(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)})(t),f=(function(D){let X=[];for(let K in D){let H=D[K];H!==!1&&X.push("#define "+K+" "+H)}return X.join(`
`)})(s),v=i.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(m=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ht.tonemapping_pars_fragment:"",t.toneMapping!==0?fd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,pd("linearToOutputTexel",t.outputColorSpace),md(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),a=Po(a),a=bc(a,t),a=Sc(a,t),o=Po(o),o=bc(o,t),o=Sc(o,t),a=wc(a),o=wc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+a,M=x+g+o,A=xc(i,i.VERTEX_SHADER,_),S=xc(i,i.FRAGMENT_SHADER,M);function P(D){if(r.debug.checkShaderErrors){let X=i.getProgramInfoLog(v).trim(),K=i.getShaderInfoLog(A).trim(),H=i.getShaderInfoLog(S).trim(),N=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,A,S);else{let Q=Mc(i,A,"vertex"),ee=Mc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+Q+`
`+ee)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):K!==""&&H!==""||(B=!1);B&&(D.diagnostics={runnable:N,programLog:X,vertexShader:{log:K,prefix:m},fragmentShader:{log:H,prefix:g}})}i.deleteShader(A),i.deleteShader(S),G=new Yi(i,v),j=(function(X,K){let H={},N=X.getProgramParameter(K,X.ACTIVE_ATTRIBUTES);for(let B=0;B<N;B++){let Q=X.getActiveAttrib(K,B),ee=Q.name,de=1;Q.type===X.FLOAT_MAT2&&(de=2),Q.type===X.FLOAT_MAT3&&(de=3),Q.type===X.FLOAT_MAT4&&(de=4),H[ee]={type:Q.type,location:X.getAttribLocation(K,ee),locationSize:de}}return H})(i,v)}let G,j;i.attachShader(v,A),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return G===void 0&&P(this),G},this.getAttributes=function(){return j===void 0&&P(this),j};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(v,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dd++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var bd=0,Io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lo(e),t.set(e,n)),n}},Lo=class{constructor(e){this.id=bd++,this.code=e,this.usedTimes=0}};function Sd(r,e,t,n,i,s,a){let o=new Es,l=new Io,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,_,M){let A=_.fog,S=M.geometry,P=m.isMeshStandardMaterial?_.environment:null,G=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),j=G&&G.mapping===Ws?G.image.height:null,O=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let D=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,X=D!==void 0?D.length:0,K,H,N,B,Q=0;if(S.morphAttributes.position!==void 0&&(Q=1),S.morphAttributes.normal!==void 0&&(Q=2),S.morphAttributes.color!==void 0&&(Q=3),O){let Tt=Nn[O];K=Tt.vertexShader,H=Tt.fragmentShader}else K=m.vertexShader,H=m.fragmentShader,l.update(m),N=l.getVertexShaderID(m),B=l.getFragmentShaderID(m);let ee=r.getRenderTarget(),de=r.state.buffers.depth.getReversed(),ve=M.isInstancedMesh===!0,re=M.isBatchedMesh===!0,pe=!!m.map,Ee=!!m.matcap,me=!!G,fe=!!m.aoMap,R=!!m.lightMap,E=!!m.bumpMap,Y=!!m.normalMap,F=!!m.displacementMap,U=!!m.emissiveMap,Z=!!m.metalnessMap,w=!!m.roughnessMap,z=m.anisotropy>0,k=m.clearcoat>0,oe=m.dispersion>0,L=m.iridescence>0,te=m.sheen>0,se=m.transmission>0,le=z&&!!m.anisotropyMap,Re=k&&!!m.clearcoatMap,ce=k&&!!m.clearcoatNormalMap,Me=k&&!!m.clearcoatRoughnessMap,Ve=L&&!!m.iridescenceMap,Je=L&&!!m.iridescenceThicknessMap,he=te&&!!m.sheenColorMap,ye=te&&!!m.sheenRoughnessMap,Fe=!!m.specularMap,Le=!!m.specularColorMap,ke=!!m.specularIntensityMap,ge=se&&!!m.transmissionMap,Ge=se&&!!m.thicknessMap,qe=!!m.gradientMap,He=!!m.alphaMap,nt=m.alphaTest>0,xt=!!m.alphaHash,Lt=!!m.extensions,et=0;m.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(et=r.toneMapping));let $={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:H,defines:m.defines,customVertexShaderID:N,customFragmentShaderID:B,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:re,batchingColor:re&&M._colorsTexture!==null,instancing:ve,instancingColor:ve&&M.instanceColor!==null,instancingMorph:ve&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lr,alphaToCoverage:!!m.alphaToCoverage,map:pe,matcap:Ee,envMap:me,envMapMode:me&&G.mapping,envMapCubeUVHeight:j,aoMap:fe,lightMap:R,bumpMap:E,normalMap:Y,displacementMap:d&&F,emissiveMap:U,normalMapObjectSpace:Y&&m.normalMapType===1,normalMapTangentSpace:Y&&m.normalMapType===0,metalnessMap:Z,roughnessMap:w,anisotropy:z,anisotropyMap:le,clearcoat:k,clearcoatMap:Re,clearcoatNormalMap:ce,clearcoatRoughnessMap:Me,dispersion:oe,iridescence:L,iridescenceMap:Ve,iridescenceThicknessMap:Je,sheen:te,sheenColorMap:he,sheenRoughnessMap:ye,specularMap:Fe,specularColorMap:Le,specularIntensityMap:ke,transmission:se,transmissionMap:ge,thicknessMap:Ge,gradientMap:qe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:He,alphaTest:nt,alphaHash:xt,combine:m.combine,mapUv:pe&&v(m.map.channel),aoMapUv:fe&&v(m.aoMap.channel),lightMapUv:R&&v(m.lightMap.channel),bumpMapUv:E&&v(m.bumpMap.channel),normalMapUv:Y&&v(m.normalMap.channel),displacementMapUv:F&&v(m.displacementMap.channel),emissiveMapUv:U&&v(m.emissiveMap.channel),metalnessMapUv:Z&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:le&&v(m.anisotropyMap.channel),clearcoatMapUv:Re&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(m.sheenRoughnessMap.channel),specularMapUv:Fe&&v(m.specularMap.channel),specularColorMapUv:Le&&v(m.specularColorMap.channel),specularIntensityMapUv:ke&&v(m.specularIntensityMap.channel),transmissionMapUv:ge&&v(m.transmissionMap.channel),thicknessMapUv:Ge&&v(m.thicknessMap.channel),alphaMapUv:He&&v(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Y||z),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!S.attributes.uv&&(pe||He),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:M.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:et,decodeVideoTexture:pe&&m.map.isVideoTexture===!0&&vt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:U&&m.emissiveMap.isVideoTexture===!0&&vt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Lt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&m.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let _=Nn[g];x=cu.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let _=0,M=h.length;_<M;_++){let A=h[_];if(A.cacheKey===g){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Md(r,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function wd(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Ed(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Tc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ac(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Ed),n.length>1&&n.sort(o||Tc),i.length>1&&i.sort(o||Tc)}}}function Td(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Ac,r.set(e,[i])):t>=n.length?(i=new Ac,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Ad(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new rt};break;case"SpotLight":t={position:new I,direction:new I,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new I,halfWidth:new I,halfHeight:new I}}return r[e.id]=t,t}}}var Rd=0;function Cd(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Pd(r){let e=new Ad,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new I);let i=new I,s=new at,a=new at;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,g=0,x=0,_=0,M=0,A=0;o.sort(Cd);for(let P=0,G=o.length;P<G;P++){let j=o[P],O=j.color,D=j.intensity,X=j.distance,K=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)l+=O.r*D,c+=O.g*D,h+=O.b*D;else if(j.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(j.sh.coefficients[H],D);A++}else if(j.isDirectionalLight){let H=e.get(j);if(H.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let N=j.shadow,B=t.get(j);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=j.shadow.matrix,m++}n.directional[u]=H,u++}else if(j.isSpotLight){let H=e.get(j);H.position.setFromMatrixPosition(j.matrixWorld),H.color.copy(O).multiplyScalar(D),H.distance=X,H.coneCos=Math.cos(j.angle),H.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),H.decay=j.decay,n.spot[p]=H;let N=j.shadow;if(j.map&&(n.spotLightMap[_]=j.map,_++,N.updateMatrices(j),j.castShadow&&M++),n.spotLightMatrix[p]=N.matrix,j.castShadow){let B=t.get(j);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.spotShadow[p]=B,n.spotShadowMap[p]=K,x++}p++}else if(j.isRectAreaLight){let H=e.get(j);H.color.copy(O).multiplyScalar(D),H.halfWidth.set(.5*j.width,0,0),H.halfHeight.set(0,.5*j.height,0),n.rectArea[f]=H,f++}else if(j.isPointLight){let H=e.get(j);if(H.color.copy(j.color).multiplyScalar(j.intensity),H.distance=j.distance,H.decay=j.decay,j.castShadow){let N=j.shadow,B=t.get(j);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,n.pointShadow[d]=B,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=j.shadow.matrix,g++}n.point[d]=H,d++}else if(j.isHemisphereLight){let H=e.get(j);H.skyColor.copy(j.color).multiplyScalar(D),H.groundColor.copy(j.groundColor).multiplyScalar(D),n.hemi[v]=H,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===v&&S.numDirectionalShadows===m&&S.numPointShadows===g&&S.numSpotShadows===x&&S.numSpotMaps===_&&S.numLightProbes===A||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+_-M,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=v,S.numDirectionalShadows=m,S.numPointShadows=g,S.numSpotShadows=x,S.numSpotMaps=_,S.numLightProbes=A,n.version=Rd++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function Rc(r){let e=new Pd(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Id(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Rc(r),e.set(t,[s])):n>=i.length?(s=new Rc(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Uo=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ld(r,e,t){let n=new nr,i=new we,s=new we,a=new Pt,o=new Uo({depthPacking:3201}),l=new Do,c={},h=t.maxTextureSize,u={[vl]:1,[gh]:0,[Dt]:2},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Et;f.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ct(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(S,P){let G=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Kn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(P,null,G,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(P,null,G,p,v,null)}function _(S,P,G,j){let O=null,D=G.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)O=D;else if(O=G.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let X=O.uuid,K=P.uuid,H=c[X];H===void 0&&(H={},c[X]=H);let N=H[K];N===void 0&&(N=O.clone(),H[K]=N,P.addEventListener("dispose",A)),O=N}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=j===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,G.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=G),O}function M(S,P,G,j,O){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld);let X=e.update(S),K=S.material;if(Array.isArray(K)){let H=X.groups;for(let N=0,B=H.length;N<B;N++){let Q=H[N],ee=K[Q.materialIndex];if(ee&&ee.visible){let de=_(S,ee,j,O);S.onBeforeShadow(r,S,P,G,X,de,Q),r.renderBufferDirect(G,null,X,de,S,Q),S.onAfterShadow(r,S,P,G,X,de,Q)}}}else if(K.visible){let H=_(S,K,j,O);S.onBeforeShadow(r,S,P,G,X,H,null),r.renderBufferDirect(G,null,X,H,S,null),S.onAfterShadow(r,S,P,G,X,H,null)}}let D=S.children;for(let X=0,K=D.length;X<K;X++)M(D[X],P,G,j,O)}function A(S){S.target.removeEventListener("dispose",A);for(let P in c){let G=c[P],j=S.target.uuid;j in G&&(G[j].dispose(),delete G[j])}}this.render=function(S,P,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let j=r.getRenderTarget(),O=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),X=r.state;X.setBlending(0),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let K=g!==3&&this.type===3,H=g===3&&this.type!==3;for(let N=0,B=S.length;N<B;N++){let Q=S[N],ee=Q.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;i.copy(ee.mapSize);let de=ee.getFrameExtents();if(i.multiply(de),s.copy(ee.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/de.x),i.x=s.x*de.x,ee.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/de.y),i.y=s.y*de.y,ee.mapSize.y=s.y)),ee.map===null||K===!0||H===!0){let re=this.type!==3?{minFilter:Pn,magFilter:Pn}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Kn(i.x,i.y,re),ee.map.texture.name=Q.name+".shadowMap",ee.camera.updateProjectionMatrix()}r.setRenderTarget(ee.map),r.clear();let ve=ee.getViewportCount();for(let re=0;re<ve;re++){let pe=ee.getViewport(re);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),X.viewport(a),ee.updateMatrices(Q,re),n=ee.getFrustum(),M(P,G,ee.camera,Q,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&x(ee,G),ee.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(j,O,D)}}var Ud={[Lh]:1,[Dh]:6,[Oh]:7,[Nh]:5,[Uh]:0,[Bh]:2,[zh]:4,[Fh]:3};function Dd(r,e){let t=new function(){let w=!1,z=new Pt,k=null,oe=new Pt(0,0,0,0);return{setMask:function(L){k===L||w||(r.colorMask(L,L,L,L),k=L)},setLocked:function(L){w=L},setClear:function(L,te,se,le,Re){Re===!0&&(L*=le,te*=le,se*=le),z.set(L,te,se,le),oe.equals(z)===!1&&(r.clearColor(L,te,se,le),oe.copy(z))},reset:function(){w=!1,k=null,oe.set(-1,0,0,0)}}},n=new function(){let w=!1,z=!1,k=null,oe=null,L=null;return{setReversed:function(te){if(z!==te){let se=e.get("EXT_clip_control");z?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let le=L;L=null,this.setClear(le)}z=te},getReversed:function(){return z},setTest:function(te){te?me(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(te){k===te||w||(r.depthMask(te),k=te)},setFunc:function(te){if(z&&(te=Ud[te]),oe!==te){switch(te){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}oe=te}},setLocked:function(te){w=te},setClear:function(te){L!==te&&(z&&(te=1-te),r.clearDepth(te),L=te)},reset:function(){w=!1,k=null,oe=null,L=null,z=!1}}},i=new function(){let w=!1,z=null,k=null,oe=null,L=null,te=null,se=null,le=null,Re=null;return{setTest:function(ce){w||(ce?me(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(ce){z===ce||w||(r.stencilMask(ce),z=ce)},setFunc:function(ce,Me,Ve){k===ce&&oe===Me&&L===Ve||(r.stencilFunc(ce,Me,Ve),k=ce,oe=Me,L=Ve)},setOp:function(ce,Me,Ve){te===ce&&se===Me&&le===Ve||(r.stencilOp(ce,Me,Ve),te=ce,se=Me,le=Ve)},setLocked:function(ce){w=ce},setClear:function(ce){Re!==ce&&(r.clearStencil(ce),Re=ce)},reset:function(){w=!1,z=null,k=null,oe=null,L=null,te=null,se=null,le=null,Re=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,x=null,_=null,M=new rt(0,0,0),A=0,S=!1,P=null,G=null,j=null,O=null,D=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,H=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),K=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),K=H>=2);let B=null,Q={},ee=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),ve=new Pt().fromArray(ee),re=new Pt().fromArray(de);function pe(w,z,k,oe){let L=new Uint8Array(4),te=r.createTexture();r.bindTexture(w,te),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let se=0;se<k;se++)w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY?r.texImage3D(z,0,r.RGBA,1,1,oe,0,r.RGBA,r.UNSIGNED_BYTE,L):r.texImage2D(z+se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,L);return te}let Ee={};function me(w){o[w]!==!0&&(r.enable(w),o[w]=!0)}function fe(w){o[w]!==!1&&(r.disable(w),o[w]=!1)}Ee[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),me(r.DEPTH_TEST),n.setFunc(3),F(!1),U(1),me(r.CULL_FACE),Y(0);let R={[yi]:r.FUNC_ADD,[vh]:r.FUNC_SUBTRACT,[_h]:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let E={[xh]:r.ZERO,[yh]:r.ONE,[Mh]:r.SRC_COLOR,[Ha]:r.SRC_ALPHA,[Ah]:r.SRC_ALPHA_SATURATE,[Eh]:r.DST_COLOR,[Sh]:r.DST_ALPHA,[bh]:r.ONE_MINUS_SRC_COLOR,[Va]:r.ONE_MINUS_SRC_ALPHA,[Th]:r.ONE_MINUS_DST_COLOR,[wh]:r.ONE_MINUS_DST_ALPHA,[Rh]:r.CONSTANT_COLOR,[Ch]:r.ONE_MINUS_CONSTANT_COLOR,[Ph]:r.CONSTANT_ALPHA,[Ih]:r.ONE_MINUS_CONSTANT_ALPHA};function Y(w,z,k,oe,L,te,se,le,Re,ce){if(w!==0){if(d===!1&&(me(r.BLEND),d=!0),w===5)L=L||z,te=te||k,se=se||oe,z===f&&L===g||(r.blendEquationSeparate(R[z],R[L]),f=z,g=L),k===v&&oe===m&&te===x&&se===_||(r.blendFuncSeparate(E[k],E[oe],E[te],E[se]),v=k,m=oe,x=te,_=se),le.equals(M)!==!1&&Re===A||(r.blendColor(le.r,le.g,le.b,Re),M.copy(le),A=Re),p=w,S=!1;else if(w!==p||ce!==S){if(f===yi&&g===yi||(r.blendEquation(r.FUNC_ADD),f=yi,g=yi),ce)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,x=null,_=null,M.set(0,0,0),A=0,p=w,S=ce}}else d===!0&&(fe(r.BLEND),d=!1)}function F(w){P!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),P=w)}function U(w){w!==0?(me(r.CULL_FACE),w!==G&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),G=w}function Z(w,z,k){w?(me(r.POLYGON_OFFSET_FILL),O===z&&D===k||(r.polygonOffset(z,k),O=z,D=k)):fe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:me,disable:fe,bindFramebuffer:function(w,z){return l[w]!==z&&(r.bindFramebuffer(w,z),l[w]=z,w===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=z),w===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=z),!0)},drawBuffers:function(w,z){let k=h,oe=!1;if(w){k=c.get(z),k===void 0&&(k=[],c.set(z,k));let L=w.textures;if(k.length!==L.length||k[0]!==r.COLOR_ATTACHMENT0){for(let te=0,se=L.length;te<se;te++)k[te]=r.COLOR_ATTACHMENT0+te;k.length=L.length,oe=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,oe=!0);oe&&r.drawBuffers(k)},useProgram:function(w){return u!==w&&(r.useProgram(w),u=w,!0)},setBlending:Y,setMaterial:function(w,z){w.side===2?fe(r.CULL_FACE):me(r.CULL_FACE);let k=w.side===1;z&&(k=!k),F(k),w.blending===1&&w.transparent===!1?Y(0):Y(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let oe=w.stencilWrite;i.setTest(oe),oe&&(i.setMask(w.stencilWriteMask),i.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),i.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Z(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:U,setLineWidth:function(w){w!==j&&(K&&r.lineWidth(w),j=w)},setPolygonOffset:Z,setScissorTest:function(w){w?me(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+X-1),B!==w&&(r.activeTexture(w),B=w)},bindTexture:function(w,z,k){k===void 0&&(k=B===null?r.TEXTURE0+X-1:B);let oe=Q[k];oe===void 0&&(oe={type:void 0,texture:void 0},Q[k]=oe),oe.type===w&&oe.texture===z||(B!==k&&(r.activeTexture(k),B=k),r.bindTexture(w,z||Ee[w]),oe.type=w,oe.texture=z)},unbindTexture:function(){let w=Q[B];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,z){let k=a.get(z);k===void 0&&(k=new WeakMap,a.set(z,k));let oe=k.get(w);oe===void 0&&(oe=r.getUniformBlockIndex(z,w.name),k.set(w,oe))},uniformBlockBinding:function(w,z){let k=a.get(z).get(w);s.get(z)!==k&&(r.uniformBlockBinding(z,k,w.__bindingPointIndex),s.set(z,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ve.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),ve.copy(w))},viewport:function(w){re.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),re.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},B=null,Q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,x=null,_=null,M=new rt(0,0,0),A=0,S=!1,P=null,G=null,j=null,O=null,D=null,ve.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Cc(r,e,t,n){let i=(function(s){switch(s){case oi:case zc:return{byteLength:1,components:1};case Er:case kc:case Nr:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case Si:case _l:case Zn:return{byteLength:4,components:1};case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Vc:case Wc:return r*e;case Xc:return r*e*2;case jc:case Ml:return r*e/i.components*i.byteLength;case qc:case bl:return r*e*2/i.components*i.byteLength;case Gc:return r*e*3/i.components*i.byteLength;case Sn:case Sl:return r*e*4/i.components*i.byteLength;case fs:case ms:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case gs:case vs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ja:return Math.max(r,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(r,8)*Math.max(e,8)/2;case Ka:case $a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case po:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case _s:case mo:case go:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yc:case vo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case _o:case xo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return p?new OffscreenCanvas(R,E):bs("canvas")}function v(R,E,Y){let F=1,U=fe(R);if((U.width>Y||U.height>Y)&&(F=Y/Math.max(U.width,U.height)),F<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(F*U.width),w=Math.floor(F*U.height);u===void 0&&(u=f(Z,w));let z=E?f(Z,w):u;return z.width=Z,z.height=w,z.getContext("2d").drawImage(R,0,0,Z,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+Z+"x"+w+")."),z}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),R}return R}function m(R){return R.generateMipmaps}function g(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(R,E,Y,F,U=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=E;if(E===r.RED&&(Y===r.FLOAT&&(Z=r.R32F),Y===r.HALF_FLOAT&&(Z=r.R16F),Y===r.UNSIGNED_BYTE&&(Z=r.R8)),E===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.R8UI),Y===r.UNSIGNED_SHORT&&(Z=r.R16UI),Y===r.UNSIGNED_INT&&(Z=r.R32UI),Y===r.BYTE&&(Z=r.R8I),Y===r.SHORT&&(Z=r.R16I),Y===r.INT&&(Z=r.R32I)),E===r.RG&&(Y===r.FLOAT&&(Z=r.RG32F),Y===r.HALF_FLOAT&&(Z=r.RG16F),Y===r.UNSIGNED_BYTE&&(Z=r.RG8)),E===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RG8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RG16UI),Y===r.UNSIGNED_INT&&(Z=r.RG32UI),Y===r.BYTE&&(Z=r.RG8I),Y===r.SHORT&&(Z=r.RG16I),Y===r.INT&&(Z=r.RG32I)),E===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),Y===r.UNSIGNED_INT&&(Z=r.RGB32UI),Y===r.BYTE&&(Z=r.RGB8I),Y===r.SHORT&&(Z=r.RGB16I),Y===r.INT&&(Z=r.RGB32I)),E===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),Y===r.UNSIGNED_INT&&(Z=r.RGBA32UI),Y===r.BYTE&&(Z=r.RGBA8I),Y===r.SHORT&&(Z=r.RGBA16I),Y===r.INT&&(Z=r.RGBA32I)),E===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),E===r.RGBA){let w=U?Xs:vt.getTransfer(F);Y===r.FLOAT&&(Z=r.RGBA32F),Y===r.HALF_FLOAT&&(Z=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(Z=w===Rt?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return Z!==r.R16F&&Z!==r.R32F&&Z!==r.RG16F&&Z!==r.RG32F&&Z!==r.RGBA16F&&Z!==r.RGBA32F||e.get("EXT_color_buffer_float"),Z}function M(R,E){let Y;return R?E===null||E===Si||E===Ki?Y=r.DEPTH24_STENCIL8:E===Zn?Y=r.DEPTH32F_STENCIL8:E===Er&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===Ki?Y=r.DEPTH_COMPONENT24:E===Zn?Y=r.DEPTH_COMPONENT32F:E===Er&&(Y=r.DEPTH_COMPONENT16),Y}function A(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function S(R){let E=R.target;E.removeEventListener("dispose",S),(function(Y){let F=n.get(Y);if(F.__webglInit===void 0)return;let U=Y.source,Z=d.get(U);if(Z){let w=Z[F.__cacheKey];w.usedTimes--,w.usedTimes===0&&G(Y),Object.keys(Z).length===0&&d.delete(U)}n.remove(Y)})(E),E.isVideoTexture&&h.delete(E)}function P(R){let E=R.target;E.removeEventListener("dispose",P),(function(Y){let F=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(F.__webglFramebuffer[Z]))for(let w=0;w<F.__webglFramebuffer[Z].length;w++)r.deleteFramebuffer(F.__webglFramebuffer[Z][w]);else r.deleteFramebuffer(F.__webglFramebuffer[Z]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[Z])}else{if(Array.isArray(F.__webglFramebuffer))for(let Z=0;Z<F.__webglFramebuffer.length;Z++)r.deleteFramebuffer(F.__webglFramebuffer[Z]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let Z=0;Z<F.__webglColorRenderbuffer.length;Z++)F.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[Z]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let U=Y.textures;for(let Z=0,w=U.length;Z<w;Z++){let z=n.get(U[Z]);z.__webglTexture&&(r.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(U[Z])}n.remove(Y)})(E)}function G(R){let E=n.get(R);r.deleteTexture(E.__webglTexture);let Y=R.source;delete d.get(Y)[E.__cacheKey],a.memory.textures--}let j=0;function O(R,E){let Y=n.get(R);if(R.isVideoTexture&&(function(F){let U=a.render.frame;h.get(F)!==U&&(h.set(F,U),F.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let F=R.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void B(Y,R,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+E)}let D={[Xa]:r.REPEAT,[wr]:r.CLAMP_TO_EDGE,[ja]:r.MIRRORED_REPEAT},X={[Pn]:r.NEAREST,[kh]:r.NEAREST_MIPMAP_NEAREST,[kr]:r.NEAREST_MIPMAP_LINEAR,[Cn]:r.LINEAR,[aa]:r.LINEAR_MIPMAP_NEAREST,[ai]:r.LINEAR_MIPMAP_LINEAR},K={[Hh]:r.NEVER,[Yh]:r.ALWAYS,[Vh]:r.LESS,[Wh]:r.LEQUAL,[Gh]:r.EQUAL,[qh]:r.GEQUAL,[Xh]:r.GREATER,[jh]:r.NOTEQUAL};function H(R,E){if(E.type!==Zn||e.has("OES_texture_float_linear")!==!1||E.magFilter!==Cn&&E.magFilter!==aa&&E.magFilter!==kr&&E.magFilter!==ai&&E.minFilter!==Cn&&E.minFilter!==aa&&E.minFilter!==kr&&E.minFilter!==ai||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,D[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,D[E.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,D[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,X[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==kr&&E.minFilter!==ai||E.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function N(R,E){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",S));let F=E.source,U=d.get(F);U===void 0&&(U={},d.set(F,U));let Z=(function(w){let z=[];return z.push(w.wrapS),z.push(w.wrapT),z.push(w.wrapR||0),z.push(w.magFilter),z.push(w.minFilter),z.push(w.anisotropy),z.push(w.internalFormat),z.push(w.format),z.push(w.type),z.push(w.generateMipmaps),z.push(w.premultiplyAlpha),z.push(w.flipY),z.push(w.unpackAlignment),z.push(w.colorSpace),z.join()})(E);if(Z!==R.__cacheKey){U[Z]===void 0&&(U[Z]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),U[Z].usedTimes++;let w=U[R.__cacheKey];w!==void 0&&(U[R.__cacheKey].usedTimes--,w.usedTimes===0&&G(E)),R.__cacheKey=Z,R.__webglTexture=U[Z].texture}return Y}function B(R,E,Y){let F=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(F=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(F=r.TEXTURE_3D);let U=N(R,E),Z=E.source;t.bindTexture(F,R.__webglTexture,r.TEXTURE0+Y);let w=n.get(Z);if(Z.version!==w.__version||U===!0){t.activeTexture(r.TEXTURE0+Y);let z=vt.getPrimaries(vt.workingColorSpace),k=E.colorSpace===Xi?null:vt.getPrimaries(E.colorSpace),oe=E.colorSpace===Xi||z===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let L=v(E.image,!1,i.maxTextureSize);L=me(E,L);let te=s.convert(E.format,E.colorSpace),se=s.convert(E.type),le,Re=_(E.internalFormat,te,se,E.colorSpace,E.isVideoTexture);H(F,E);let ce=E.mipmaps,Me=E.isVideoTexture!==!0,Ve=w.__version===void 0||U===!0,Je=Z.dataReady,he=A(E,L);if(E.isDepthTexture)Re=M(E.format===$i,E.type),Ve&&(Me?t.texStorage2D(r.TEXTURE_2D,1,Re,L.width,L.height):t.texImage2D(r.TEXTURE_2D,0,Re,L.width,L.height,0,te,se,null));else if(E.isDataTexture)if(ce.length>0){Me&&Ve&&t.texStorage2D(r.TEXTURE_2D,he,Re,ce[0].width,ce[0].height);for(let ye=0,Fe=ce.length;ye<Fe;ye++)le=ce[ye],Me?Je&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,le.width,le.height,te,se,le.data):t.texImage2D(r.TEXTURE_2D,ye,Re,le.width,le.height,0,te,se,le.data);E.generateMipmaps=!1}else Me?(Ve&&t.texStorage2D(r.TEXTURE_2D,he,Re,L.width,L.height),Je&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,L.width,L.height,te,se,L.data)):t.texImage2D(r.TEXTURE_2D,0,Re,L.width,L.height,0,te,se,L.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&Ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Re,ce[0].width,ce[0].height,L.depth);for(let ye=0,Fe=ce.length;ye<Fe;ye++)if(le=ce[ye],E.format!==Sn)if(te!==null)if(Me){if(Je)if(E.layerUpdates.size>0){let Le=Cc(le.width,le.height,E.format,E.type);for(let ke of E.layerUpdates){let ge=le.data.subarray(ke*Le/le.data.BYTES_PER_ELEMENT,(ke+1)*Le/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,ke,le.width,le.height,1,te,ge)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,le.width,le.height,L.depth,te,le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,Re,le.width,le.height,L.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Je&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,le.width,le.height,L.depth,te,se,le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,Re,le.width,le.height,L.depth,0,te,se,le.data)}else{Me&&Ve&&t.texStorage2D(r.TEXTURE_2D,he,Re,ce[0].width,ce[0].height);for(let ye=0,Fe=ce.length;ye<Fe;ye++)le=ce[ye],E.format!==Sn?te!==null?Me?Je&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,le.width,le.height,te,le.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,Re,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Je&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,le.width,le.height,te,se,le.data):t.texImage2D(r.TEXTURE_2D,ye,Re,le.width,le.height,0,te,se,le.data)}else if(E.isDataArrayTexture)if(Me){if(Ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Re,L.width,L.height,L.depth),Je)if(E.layerUpdates.size>0){let ye=Cc(L.width,L.height,E.format,E.type);for(let Fe of E.layerUpdates){let Le=L.data.subarray(Fe*ye/L.data.BYTES_PER_ELEMENT,(Fe+1)*ye/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Fe,L.width,L.height,1,te,se,Le)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,te,se,L.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Re,L.width,L.height,L.depth,0,te,se,L.data);else if(E.isData3DTexture)Me?(Ve&&t.texStorage3D(r.TEXTURE_3D,he,Re,L.width,L.height,L.depth),Je&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,te,se,L.data)):t.texImage3D(r.TEXTURE_3D,0,Re,L.width,L.height,L.depth,0,te,se,L.data);else if(E.isFramebufferTexture){if(Ve)if(Me)t.texStorage2D(r.TEXTURE_2D,he,Re,L.width,L.height);else{let ye=L.width,Fe=L.height;for(let Le=0;Le<he;Le++)t.texImage2D(r.TEXTURE_2D,Le,Re,ye,Fe,0,te,se,null),ye>>=1,Fe>>=1}}else if(ce.length>0){if(Me&&Ve){let ye=fe(ce[0]);t.texStorage2D(r.TEXTURE_2D,he,Re,ye.width,ye.height)}for(let ye=0,Fe=ce.length;ye<Fe;ye++)le=ce[ye],Me?Je&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,te,se,le):t.texImage2D(r.TEXTURE_2D,ye,Re,te,se,le);E.generateMipmaps=!1}else if(Me){if(Ve){let ye=fe(L);t.texStorage2D(r.TEXTURE_2D,he,Re,ye.width,ye.height)}Je&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,te,se,L)}else t.texImage2D(r.TEXTURE_2D,0,Re,te,se,L);m(E)&&g(F),w.__version=Z.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Q(R,E,Y,F,U,Z){let w=s.convert(Y.format,Y.colorSpace),z=s.convert(Y.type),k=_(Y.internalFormat,w,z,Y.colorSpace),oe=n.get(E),L=n.get(Y);if(L.__renderTarget=E,!oe.__hasExternalTextures){let te=Math.max(1,E.width>>Z),se=Math.max(1,E.height>>Z);U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?t.texImage3D(U,Z,k,te,se,E.depth,0,w,z,null):t.texImage2D(U,Z,k,te,se,0,w,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),Ee(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,F,U,L.__webglTexture,0,pe(E)):(U===r.TEXTURE_2D||U>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,F,U,L.__webglTexture,Z),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(R,E,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let F=E.depthTexture,U=F&&F.isDepthTexture?F.type:null,Z=M(E.stencilBuffer,U),w=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=pe(E);Ee(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z,Z,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,z,Z,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Z,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,w,r.RENDERBUFFER,R)}else{let F=E.textures;for(let U=0;U<F.length;U++){let Z=F[U],w=s.convert(Z.format,Z.colorSpace),z=s.convert(Z.type),k=_(Z.internalFormat,w,z,Z.colorSpace),oe=pe(E);Y&&Ee(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,k,E.width,E.height):Ee(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,k,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,k,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function de(R){let E=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let F=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),F){let U=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,F.removeEventListener("dispose",U)};F.addEventListener("dispose",U),E.__depthDisposeCallback=U}E.__boundDepthTexture=F}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(U.depthTexture);Z.__renderTarget=U,Z.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),O(U.depthTexture,0);let w=Z.__webglTexture,z=pe(U);if(U.depthTexture.format===Tr)Ee(U)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0);else{if(U.depthTexture.format!==$i)throw new Error("Unknown depthTexture format");Ee(U)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0)}})(E.__webglFramebuffer,R)}else if(Y){E.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[F]),E.__webglDepthbuffer[F]===void 0)E.__webglDepthbuffer[F]=r.createRenderbuffer(),ee(E.__webglDepthbuffer[F],R,!1);else{let U=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[F];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ee(E.__webglDepthbuffer,R,!1);else{let F=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,F,r.RENDERBUFFER,U)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ve=[],re=[];function pe(R){return Math.min(i.maxSamples,R.samples)}function Ee(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(R,E){let Y=R.colorSpace,F=R.format,U=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==lr&&Y!==Xi&&(vt.getTransfer(Y)===Rt?F===Sn&&U===oi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=j;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),j+=1,R},this.resetTextureUnits=function(){j=0},this.setTexture2D=O,this.setTexture2DArray=function(R,E){let Y=n.get(R);R.version>0&&Y.__version!==R.version?B(Y,R,E):t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(R,E){let Y=n.get(R);R.version>0&&Y.__version!==R.version?B(Y,R,E):t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(R,E){let Y=n.get(R);R.version>0&&Y.__version!==R.version?(function(F,U,Z){if(U.image.length!==6)return;let w=N(F,U),z=U.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+Z);let k=n.get(z);if(z.version!==k.__version||w===!0){t.activeTexture(r.TEXTURE0+Z);let oe=vt.getPrimaries(vt.workingColorSpace),L=U.colorSpace===Xi?null:vt.getPrimaries(U.colorSpace),te=U.colorSpace===Xi||oe===L?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let se=U.isCompressedTexture||U.image[0].isCompressedTexture,le=U.image[0]&&U.image[0].isDataTexture,Re=[];for(let ge=0;ge<6;ge++)Re[ge]=se||le?le?U.image[ge].image:U.image[ge]:v(U.image[ge],!0,i.maxCubemapSize),Re[ge]=me(U,Re[ge]);let ce=Re[0],Me=s.convert(U.format,U.colorSpace),Ve=s.convert(U.type),Je=_(U.internalFormat,Me,Ve,U.colorSpace),he=U.isVideoTexture!==!0,ye=k.__version===void 0||w===!0,Fe=z.dataReady,Le,ke=A(U,ce);if(H(r.TEXTURE_CUBE_MAP,U),se){he&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,Je,ce.width,ce.height);for(let ge=0;ge<6;ge++){Le=Re[ge].mipmaps;for(let Ge=0;Ge<Le.length;Ge++){let qe=Le[Ge];U.format!==Sn?Me!==null?he?Fe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,qe.width,qe.height,Me,qe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,Je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,qe.width,qe.height,Me,Ve,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,Je,qe.width,qe.height,0,Me,Ve,qe.data)}}}else{if(Le=U.mipmaps,he&&ye){Le.length>0&&ke++;let ge=fe(Re[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,Je,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(le){he?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Re[ge].width,Re[ge].height,Me,Ve,Re[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Re[ge].width,Re[ge].height,0,Me,Ve,Re[ge].data);for(let Ge=0;Ge<Le.length;Ge++){let qe=Le[Ge].image[ge].image;he?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,qe.width,qe.height,Me,Ve,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,Je,qe.width,qe.height,0,Me,Ve,qe.data)}}else{he?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Me,Ve,Re[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Me,Ve,Re[ge]);for(let Ge=0;Ge<Le.length;Ge++){let qe=Le[Ge];he?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,Me,Ve,qe.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,Je,Me,Ve,qe.image[ge])}}}m(U)&&g(r.TEXTURE_CUBE_MAP),k.__version=z.version,U.onUpdate&&U.onUpdate(U)}F.__version=U.version})(Y,R,E):t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(R,E,Y){let F=n.get(R);E!==void 0&&Q(F.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&de(R)},this.setupRenderTarget=function(R){let E=R.texture,Y=n.get(R),F=n.get(E);R.addEventListener("dispose",P);let U=R.textures,Z=R.isWebGLCubeRenderTarget===!0,w=U.length>1;if(w||(F.__webglTexture===void 0&&(F.__webglTexture=r.createTexture()),F.__version=E.version,a.memory.textures++),Z){Y.__webglFramebuffer=[];for(let z=0;z<6;z++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[z]=[];for(let k=0;k<E.mipmaps.length;k++)Y.__webglFramebuffer[z][k]=r.createFramebuffer()}else Y.__webglFramebuffer[z]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let z=0;z<E.mipmaps.length;z++)Y.__webglFramebuffer[z]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(w)for(let z=0,k=U.length;z<k;z++){let oe=n.get(U[z]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let z=0;z<U.length;z++){let k=U[z];Y.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[z]);let oe=s.convert(k.format,k.colorSpace),L=s.convert(k.type),te=_(k.internalFormat,oe,L,k.colorSpace,R.isXRRenderTarget===!0),se=pe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,se,te,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,Y.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture),H(r.TEXTURE_CUBE_MAP,E);for(let z=0;z<6;z++)if(E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)Q(Y.__webglFramebuffer[z][k],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,k);else Q(Y.__webglFramebuffer[z],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(E)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let z=0,k=U.length;z<k;z++){let oe=U[z],L=n.get(oe);t.bindTexture(r.TEXTURE_2D,L.__webglTexture),H(r.TEXTURE_2D,oe),Q(Y.__webglFramebuffer,R,oe,r.COLOR_ATTACHMENT0+z,r.TEXTURE_2D,0),m(oe)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,F.__webglTexture),H(z,E),E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)Q(Y.__webglFramebuffer[k],R,E,r.COLOR_ATTACHMENT0,z,k);else Q(Y.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,z,0);m(E)&&g(z),t.unbindTexture()}R.depthBuffer&&de(R)},this.updateRenderTargetMipmap=function(R){let E=R.textures;for(let Y=0,F=E.length;Y<F;Y++){let U=E[Y];if(m(U)){let Z=x(R),w=n.get(U).__webglTexture;t.bindTexture(Z,w),g(Z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(Ee(R)===!1){let E=R.textures,Y=R.width,F=R.height,U=r.COLOR_BUFFER_BIT,Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=n.get(R),z=E.length>1;if(z)for(let k=0;k<E.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let k=0;k<E.length;k++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(U|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(U|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,w.__webglColorRenderbuffer[k]);let oe=n.get(E[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,Y,F,0,0,Y,F,U,r.NEAREST),l===!0&&(ve.length=0,re.length=0,ve.push(r.COLOR_ATTACHMENT0+k),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ve.push(Z),re.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let k=0;k<E.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,w.__webglColorRenderbuffer[k]);let oe=n.get(E[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ee}function Od(r,e){return{convert:function(t,n=""){let i,s=vt.getTransfer(n);if(t===oi)return r.UNSIGNED_BYTE;if(t===xl)return r.UNSIGNED_SHORT_4_4_4_4;if(t===yl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Hc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===zc)return r.BYTE;if(t===kc)return r.SHORT;if(t===Er)return r.UNSIGNED_SHORT;if(t===_l)return r.INT;if(t===Si)return r.UNSIGNED_INT;if(t===Zn)return r.FLOAT;if(t===Nr)return r.HALF_FLOAT;if(t===Vc)return r.ALPHA;if(t===Gc)return r.RGB;if(t===Sn)return r.RGBA;if(t===Wc)return r.LUMINANCE;if(t===Xc)return r.LUMINANCE_ALPHA;if(t===Tr)return r.DEPTH_COMPONENT;if(t===$i)return r.DEPTH_STENCIL;if(t===jc)return r.RED;if(t===Ml)return r.RED_INTEGER;if(t===qc)return r.RG;if(t===bl)return r.RG_INTEGER;if(t===Sl)return r.RGBA_INTEGER;if(t===fs||t===ms||t===gs||t===vs)if(s===Rt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===fs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ms)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===gs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===vs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===fs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ms)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===gs)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===vs)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===qa||t===Ya||t===Za||t===Ja){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===qa)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ya)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Za)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ja)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ka||t===$a||t===Qa){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Ka||t===$a)return s===Rt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Qa)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===eo||t===to||t===no||t===io||t===ro||t===so||t===ao||t===oo||t===lo||t===co||t===ho||t===uo||t===po||t===fo){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===eo)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===to)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===no)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===io)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ro)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===so)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ao)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===oo)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===lo)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===co)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ho)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===uo)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===po)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===fo)return s===Rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_s||t===mo||t===go){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===_s)return s===Rt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===mo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===go)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Yc||t===vo||t===_o||t===xo){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===_s)return i.COMPRESSED_RED_RGTC1_EXT;if(t===vo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===_o)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===xo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ki?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var No=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},cn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new fn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fo=class extends li{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Oo,m=t.getContextAttributes(),g=null,x=null,_=[],M=[],A=new we,S=null,P=new tn;P.viewport=new Pt;let G=new tn;G.viewport=new Pt;let j=[P,G],O=new No,D=null,X=null;function K(re){let pe=M.indexOf(re.inputSource);if(pe===-1)return;let Ee=_[pe];Ee!==void 0&&(Ee.update(re.inputSource,re.frame,c||a),Ee.dispatchEvent({type:re.type,data:re.inputSource}))}function H(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",N);for(let re=0;re<_.length;re++){let pe=M[re];pe!==null&&(M[re]=null,_[re].disconnect(pe))}D=null,X=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,i=null,x=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}function N(re){for(let pe=0;pe<re.removed.length;pe++){let Ee=re.removed[pe],me=M.indexOf(Ee);me>=0&&(M[me]=null,_[me].disconnect(Ee))}for(let pe=0;pe<re.added.length;pe++){let Ee=re.added[pe],me=M.indexOf(Ee);if(me===-1){for(let R=0;R<_.length;R++){if(R>=M.length){M.push(Ee),me=R;break}if(M[R]===null){M[R]=Ee,me=R;break}}if(me===-1)break}let fe=_[me];fe&&fe.connect(Ee)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let pe=_[re];return pe===void 0&&(pe=new Mr,_[re]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(re){let pe=_[re];return pe===void 0&&(pe=new Mr,_[re]=pe),pe.getGripSpace()},this.getHand=function(re){let pe=_[re];return pe===void 0&&(pe=new Mr,_[re]=pe),pe.getHandSpace()},this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",H),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,Ee=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?$i:Tr,Ee=m.stencil?Ki:Si);let fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Kn(d.textureWidth,d.textureHeight,{format:Sn,type:oi,depthTexture:new Ps(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let B=new I,Q=new I;function ee(re,pe){pe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(pe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let pe=re.near,Ee=re.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),O.near=G.near=P.near=pe,O.far=G.far=P.far=Ee,D===O.near&&X===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,X=O.far),P.layers.mask=2|re.layers.mask,G.layers.mask=4|re.layers.mask,O.layers.mask=P.layers.mask|G.layers.mask;let me=re.parent,fe=O.cameras;ee(O,me);for(let R=0;R<fe.length;R++)ee(fe[R],me);fe.length===2?(function(R,E,Y){B.setFromMatrixPosition(E.matrixWorld),Q.setFromMatrixPosition(Y.matrixWorld);let F=B.distanceTo(Q),U=E.projectionMatrix.elements,Z=Y.projectionMatrix.elements,w=U[14]/(U[10]-1),z=U[14]/(U[10]+1),k=(U[9]+1)/U[5],oe=(U[9]-1)/U[5],L=(U[8]-1)/U[0],te=(Z[8]+1)/Z[0],se=w*L,le=w*te,Re=F/(-L+te),ce=Re*-L;if(E.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ce),R.translateZ(Re),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),U[10]===-1)R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Me=w+Re,Ve=z+Re,Je=se-ce,he=le+(F-ce),ye=k*z/Ve*Me,Fe=oe*z/Ve*Me;R.projectionMatrix.makePerspective(Je,he,ye,Fe,Me,Ve),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(O,P,G):O.projectionMatrix.copy(P.projectionMatrix),(function(R,E,Y){Y===null?R.matrix.copy(E.matrixWorld):(R.matrix.copy(Y.matrixWorld),R.matrix.invert(),R.matrix.multiply(E.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Mo*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(re,O,me)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)};let de=null,ve=new $c;ve.setAnimationLoop((function(re,pe){if(h=pe.getViewerPose(c||a),f=pe,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let me=!1;Ee.length!==O.cameras.length&&(O.cameras.length=0,me=!0);for(let R=0;R<Ee.length;R++){let E=Ee[R],Y=null;if(p!==null)Y=p.getViewport(E);else{let U=u.getViewSubImage(d,E);Y=U.viewport,R===0&&(e.setRenderTargetTextures(x,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(x))}let F=j[R];F===void 0&&(F=new tn,F.layers.enable(R),F.viewport=new Pt,j[R]=F),F.matrix.fromArray(E.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(E.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Y.x,Y.y,Y.width,Y.height),R===0&&(O.matrix.copy(F.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),me===!0&&O.cameras.push(F)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let R=u.getDepthInformation(Ee[0]);R&&R.isValid&&R.texture&&v.init(e,R,i.renderState)}}for(let Ee=0;Ee<_.length;Ee++){let me=M[Ee],fe=_[Ee];me!==null&&fe!==void 0&&fe.update(me,pe,c||a)}de&&de(re,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),f=null})),this.setAnimationLoop=function(re){de=re},this.dispose=function(){}}},_i=new zn,Bd=new at;function zd(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,_i.copy(l),_i.x*=-1,_i.y*=-1,_i.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),i.envMapRotation.value.setFromMatrix4(Bd.makeRotationFromEuler(_i)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Kc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function kd(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let g=m.uniforms,x=0,_=16;for(let A=0,S=g.length;A<S;A++){let P=Array.isArray(g[A])?g[A]:[g[A]];for(let G=0,j=P.length;G<j;G++){let O=P[G],D=Array.isArray(O.value)?O.value:[O.value];for(let X=0,K=D.length;X<K;X++){let H=c(D[X]),N=x%_,B=N%H.boundary,Q=N+B;x+=B,Q!==0&&_-Q<H.storage&&(x+=_-Q),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=H.storage}}}let M=x%_;M>0&&(x+=_-M),m.__size=x,m.__cache={}})(u),p=(function(m){let g=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=r.createBuffer(),_=m.__size,M=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=i[m.id],x=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let M=0,A=x.length;M<A;M++){let S=Array.isArray(x[M])?x[M]:[x[M]];for(let P=0,G=S.length;P<G;P++){let j=S[P];if(l(j,M,P,_)===!0){let O=j.__offset,D=Array.isArray(j.value)?j.value:[j.value],X=0;for(let K=0;K<D.length;K++){let H=D[K],N=c(H);typeof H=="number"||typeof H=="boolean"?(j.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,O+X,j.__data)):H.isMatrix3?(j.__data[0]=H.elements[0],j.__data[1]=H.elements[1],j.__data[2]=H.elements[2],j.__data[3]=0,j.__data[4]=H.elements[3],j.__data[5]=H.elements[4],j.__data[6]=H.elements[5],j.__data[7]=0,j.__data[8]=H.elements[6],j.__data[9]=H.elements[7],j.__data[10]=H.elements[8],j.__data[11]=0):(H.toArray(j.__data,X),X+=N.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,j.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var rr=class{constructor(e={}){let{canvas:t=Jh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=0,this.toneMappingExposure=1;let M=this,A=!1,S=0,P=0,G=null,j=-1,O=null,D=new Pt,X=new Pt,K=null,H=new rt(0),N=0,B=t.width,Q=t.height,ee=1,de=null,ve=null,re=new Pt(0,0,B,Q),pe=new Pt(0,0,B,Q),Ee=!1,me=new nr,fe=!1,R=!1,E=new at,Y=new at,F=new I,U=new Pt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function z(){return G===null?ee:1}let k,oe,L,te,se,le,Re,ce,Me,Ve,Je,he,ye,Fe,Le,ke,ge,Ge,qe,He,nt,xt,Lt,et,$=n;function Tt(y,T){return t.getContext(y,T)}try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Xt,!1),t.addEventListener("webglcontextrestored",jt,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),$===null){let T="webgl2";if($=Tt(T,y),$===null)throw Tt(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}function Bt(){k=new Mu($),k.init(),xt=new Od($,k),oe=new vu($,k,e,xt),L=new Dd($,k),oe.reverseDepthBuffer&&d&&L.buffers.depth.setReversed(!0),te=new wu($),se=new wd,le=new Nd($,k,L,se,oe,xt,te),Re=new xu(M),ce=new yu(M),Me=new du($),Lt=new mu($,Me),Ve=new bu($,Me,te,Lt),Je=new Tu($,Ve,Me,te),qe=new Eu($,oe,le),ke=new _u(se),he=new Sd(M,Re,ce,k,oe,Lt,ke),ye=new zd(M,se),Fe=new Td,Le=new Id(k),Ge=new fu(M,Re,ce,L,Je,p,l),ge=new Ld(M,Je,oe),et=new kd($,te,oe,L),He=new gu($,k,te),nt=new Su($,k,te),te.programs=he.programs,M.capabilities=oe,M.extensions=k,M.properties=se,M.renderLists=Fe,M.shadowMap=ge,M.state=L,M.info=te}Bt();let dt=new Fo(M,$);function Xt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=te.autoReset,T=ge.enabled,V=ge.autoUpdate,q=ge.needsUpdate,W=ge.type;Bt(),te.autoReset=y,ge.enabled=T,ge.autoUpdate=V,ge.needsUpdate=q,ge.type=W}function Ke(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ut(y){let T=y.target;T.removeEventListener("dispose",ut),(function(V){(function(q){let W=se.get(q).programs;W!==void 0&&(W.forEach((function(ne){he.releaseProgram(ne)})),q.isShaderMaterial&&he.releaseShaderCache(q))})(V),se.remove(V)})(T)}function je(y,T,V){y.transparent===!0&&y.side===2&&y.forceSinglePass===!1?(y.side=1,y.needsUpdate=!0,be(y,T,V),y.side=0,y.needsUpdate=!0,be(y,T,V),y.side=2):be(y,T,V)}this.xr=dt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let y=k.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=k.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(y){y!==void 0&&(ee=y,this.setSize(B,Q,!1))},this.getSize=function(y){return y.set(B,Q)},this.setSize=function(y,T,V=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=y,Q=T,t.width=Math.floor(y*ee),t.height=Math.floor(T*ee),V===!0&&(t.style.width=y+"px",t.style.height=T+"px"),this.setViewport(0,0,y,T))},this.getDrawingBufferSize=function(y){return y.set(B*ee,Q*ee).floor()},this.setDrawingBufferSize=function(y,T,V){B=y,Q=T,ee=V,t.width=Math.floor(y*V),t.height=Math.floor(T*V),this.setViewport(0,0,y,T)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,T,V,q){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,T,V,q),L.viewport(D.copy(re).multiplyScalar(ee).round())},this.getScissor=function(y){return y.copy(pe)},this.setScissor=function(y,T,V,q){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,T,V,q),L.scissor(X.copy(pe).multiplyScalar(ee).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(y){L.setScissorTest(Ee=y)},this.setOpaqueSort=function(y){de=y},this.setTransparentSort=function(y){ve=y},this.getClearColor=function(y){return y.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(y=!0,T=!0,V=!0){let q=0;if(y){let W=!1;if(G!==null){let ne=G.texture.format;W=ne===Sl||ne===bl||ne===Ml}if(W){let ne=G.texture.type,ie=ne===oi||ne===Si||ne===Er||ne===Ki||ne===xl||ne===yl,ue=Ge.getClearColor(),Te=Ge.getClearAlpha(),Se=ue.r,Ae=ue.g,Ie=ue.b;ie?(f[0]=Se,f[1]=Ae,f[2]=Ie,f[3]=Te,$.clearBufferuiv($.COLOR,0,f)):(v[0]=Se,v[1]=Ae,v[2]=Ie,v[3]=Te,$.clearBufferiv($.COLOR,0,v))}else q|=$.COLOR_BUFFER_BIT}T&&(q|=$.DEPTH_BUFFER_BIT),V&&(q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",jt,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Fe.dispose(),Le.dispose(),se.dispose(),Re.dispose(),ce.dispose(),Je.dispose(),Lt.dispose(),et.dispose(),he.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Be),dt.removeEventListener("sessionend",ot),_t.stop()},this.renderBufferDirect=function(y,T,V,q,W,ne){T===null&&(T=Z);let ie=W.isMesh&&W.matrixWorld.determinant()<0,ue=(function(Oe,$e,tt,Pe,De){$e.isScene!==!0&&($e=Z),le.resetTextureUnits();let yt=$e.fog,St=Pe.isMeshStandardMaterial?$e.environment:null,Ot=G===null?M.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:lr,en=(Pe.isMeshStandardMaterial?ce:Re).get(Pe.envMap||St),un=Pe.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Zt=!!tt.attributes.tangent&&(!!Pe.normalMap||Pe.anisotropy>0),Mn=!!tt.morphAttributes.position,nn=!!tt.morphAttributes.normal,Vn=!!tt.morphAttributes.color,Ii=0;Pe.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(Ii=M.toneMapping));let Dn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ra=Dn!==void 0?Dn.length:0,pt=se.get(Pe),Dl=g.state.lights;if(fe===!0&&(R===!0||Oe!==O)){let wt=Oe===O&&Pe.id===j;ke.setState(Pe,Oe,wt)}let gn=!1;Pe.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Dl.state.version||pt.outputColorSpace!==Ot||De.isBatchedMesh&&pt.batching===!1?gn=!0:De.isBatchedMesh||pt.batching!==!0?De.isBatchedMesh&&pt.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&pt.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&pt.instancing===!1?gn=!0:De.isInstancedMesh||pt.instancing!==!0?De.isSkinnedMesh&&pt.skinning===!1?gn=!0:De.isSkinnedMesh||pt.skinning!==!0?De.isInstancedMesh&&pt.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&pt.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&pt.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&pt.instancingMorph===!1&&De.morphTexture!==null||pt.envMap!==en||Pe.fog===!0&&pt.fog!==yt?gn=!0:pt.numClippingPlanes===void 0||pt.numClippingPlanes===ke.numPlanes&&pt.numIntersection===ke.numIntersection?(pt.vertexAlphas!==un||pt.vertexTangents!==Zt||pt.morphTargets!==Mn||pt.morphNormals!==nn||pt.morphColors!==Vn||pt.toneMapping!==Ii||pt.morphTargetsCount!==ra)&&(gn=!0):gn=!0:gn=!0:gn=!0:gn=!0:(gn=!0,pt.__version=Pe.version);let C=pt.currentProgram;gn===!0&&(C=be(Pe,$e,De));let _e=!1,xe=!1,We=!1,ze=C.getUniforms(),Qe=pt.uniforms;if(L.useProgram(C.program)&&(_e=!0,xe=!0,We=!0),Pe.id!==j&&(j=Pe.id,xe=!0),_e||O!==Oe){L.buffers.depth.getReversed()?(E.copy(Oe.projectionMatrix),(function(bt){let lt=bt.elements;lt[2]=.5*lt[2]+.5*lt[3],lt[6]=.5*lt[6]+.5*lt[7],lt[10]=.5*lt[10]+.5*lt[11],lt[14]=.5*lt[14]+.5*lt[15]})(E),(function(bt){let lt=bt.elements;lt[11]===-1?(lt[10]=-lt[10]-1,lt[14]=-lt[14]):(lt[10]=-lt[10],lt[14]=1-lt[14])})(E),ze.setValue($,"projectionMatrix",E)):ze.setValue($,"projectionMatrix",Oe.projectionMatrix),ze.setValue($,"viewMatrix",Oe.matrixWorldInverse);let wt=ze.map.cameraPosition;wt!==void 0&&wt.setValue($,F.setFromMatrixPosition(Oe.matrixWorld)),oe.logarithmicDepthBuffer&&ze.setValue($,"logDepthBufFC",2/(Math.log(Oe.far+1)/Math.LN2)),(Pe.isMeshPhongMaterial||Pe.isMeshToonMaterial||Pe.isMeshLambertMaterial||Pe.isMeshBasicMaterial||Pe.isMeshStandardMaterial||Pe.isShaderMaterial)&&ze.setValue($,"isOrthographic",Oe.isOrthographicCamera===!0),O!==Oe&&(O=Oe,xe=!0,We=!0)}if(De.isSkinnedMesh){ze.setOptional($,De,"bindMatrix"),ze.setOptional($,De,"bindMatrixInverse");let wt=De.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ze.setValue($,"boneTexture",wt.boneTexture,le))}De.isBatchedMesh&&(ze.setOptional($,De,"batchingTexture"),ze.setValue($,"batchingTexture",De._matricesTexture,le),ze.setOptional($,De,"batchingIdTexture"),ze.setValue($,"batchingIdTexture",De._indirectTexture,le),ze.setOptional($,De,"batchingColorTexture"),De._colorsTexture!==null&&ze.setValue($,"batchingColorTexture",De._colorsTexture,le));let Mt=tt.morphAttributes;Mt.position===void 0&&Mt.normal===void 0&&Mt.color===void 0||qe.update(De,tt,C),(xe||pt.receiveShadow!==De.receiveShadow)&&(pt.receiveShadow=De.receiveShadow,ze.setValue($,"receiveShadow",De.receiveShadow)),Pe.isMeshGouraudMaterial&&Pe.envMap!==null&&(Qe.envMap.value=en,Qe.flipEnvMap.value=en.isCubeTexture&&en.isRenderTargetTexture===!1?-1:1),Pe.isMeshStandardMaterial&&Pe.envMap===null&&$e.environment!==null&&(Qe.envMapIntensity.value=$e.environmentIntensity),xe&&(ze.setValue($,"toneMappingExposure",M.toneMappingExposure),pt.needsLights&&(Jt=We,(It=Qe).ambientLightColor.needsUpdate=Jt,It.lightProbe.needsUpdate=Jt,It.directionalLights.needsUpdate=Jt,It.directionalLightShadows.needsUpdate=Jt,It.pointLights.needsUpdate=Jt,It.pointLightShadows.needsUpdate=Jt,It.spotLights.needsUpdate=Jt,It.spotLightShadows.needsUpdate=Jt,It.rectAreaLights.needsUpdate=Jt,It.hemisphereLights.needsUpdate=Jt),yt&&Pe.fog===!0&&ye.refreshFogUniforms(Qe,yt),ye.refreshMaterialUniforms(Qe,Pe,ee,Q,g.state.transmissionRenderTarget[Oe.id]),Yi.upload($,b(pt),Qe,le));var It,Jt;if(Pe.isShaderMaterial&&Pe.uniformsNeedUpdate===!0&&(Yi.upload($,b(pt),Qe,le),Pe.uniformsNeedUpdate=!1),Pe.isSpriteMaterial&&ze.setValue($,"center",De.center),ze.setValue($,"modelViewMatrix",De.modelViewMatrix),ze.setValue($,"normalMatrix",De.normalMatrix),ze.setValue($,"modelMatrix",De.matrixWorld),Pe.isShaderMaterial||Pe.isRawShaderMaterial){let wt=Pe.uniformsGroups;for(let bt=0,lt=wt.length;bt<lt;bt++){let vn=wt[bt];et.update(vn,C),et.bind(vn,C)}}return C})(y,T,V,q,W);L.setMaterial(q,ie);let Te=V.index,Se=1;if(q.wireframe===!0){if(Te=Ve.getWireframeAttribute(V),Te===void 0)return;Se=2}let Ae=V.drawRange,Ie=V.attributes.position,Ye=Ae.start*Se,st=(Ae.start+Ae.count)*Se;ne!==null&&(Ye=Math.max(Ye,ne.start*Se),st=Math.min(st,(ne.start+ne.count)*Se)),Te!==null?(Ye=Math.max(Ye,0),st=Math.min(st,Te.count)):Ie!=null&&(Ye=Math.max(Ye,0),st=Math.min(st,Ie.count));let Ne=st-Ye;if(Ne<0||Ne===1/0)return;let ft;Lt.setup(W,q,ue,V,Te);let Ce=He;if(Te!==null&&(ft=Me.get(Te),Ce=nt,Ce.setIndex(ft)),W.isMesh)q.wireframe===!0?(L.setLineWidth(q.wireframeLinewidth*z()),Ce.setMode($.LINES)):Ce.setMode($.TRIANGLES);else if(W.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),L.setLineWidth(Oe*z()),W.isLineSegments?Ce.setMode($.LINES):W.isLineLoop?Ce.setMode($.LINE_LOOP):Ce.setMode($.LINE_STRIP)}else W.isPoints?Ce.setMode($.POINTS):W.isSprite&&Ce.setMode($.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Oe=W._multiDrawStarts,$e=W._multiDrawCounts,tt=W._multiDrawCount,Pe=Te?Me.get(Te).bytesPerElement:1,De=se.get(q).currentProgram.getUniforms();for(let yt=0;yt<tt;yt++)De.setValue($,"_gl_DrawID",yt),Ce.render(Oe[yt]/Pe,$e[yt])}else if(W.isInstancedMesh)Ce.renderInstances(Ye,Ne,W.count);else if(V.isInstancedBufferGeometry){let Oe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,$e=Math.min(V.instanceCount,Oe);Ce.renderInstances(Ye,Ne,$e)}else Ce.render(Ye,Ne)},this.compile=function(y,T,V=null){V===null&&(V=y),g=Le.get(V),g.init(T),_.push(g),V.traverseVisible((function(W){W.isLight&&W.layers.test(T.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),y!==V&&y.traverseVisible((function(W){W.isLight&&W.layers.test(T.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),g.setupLights();let q=new Set;return y.traverse((function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ne=W.material;if(ne)if(Array.isArray(ne))for(let ie=0;ie<ne.length;ie++){let ue=ne[ie];je(ue,V,W),q.add(ue)}else je(ne,V,W),q.add(ne)})),_.pop(),g=null,q},this.compileAsync=function(y,T,V=null){let q=this.compile(y,T,V);return new Promise((W=>{function ne(){q.forEach((function(ie){se.get(ie).currentProgram.isReady()&&q.delete(ie)})),q.size!==0?setTimeout(ne,10):W(y)}k.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)}))};let it=null;function Be(){_t.stop()}function ot(){_t.start()}let _t=new $c;function gt(y,T,V,q){if(y.visible===!1)return;if(y.layers.test(T.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(T);else if(y.isLight)g.pushLight(y),y.castShadow&&g.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||me.intersectsSprite(y)){q&&U.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Y);let ne=Je.update(y),ie=y.material;ie.visible&&m.push(y,ne,ie,V,U.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||me.intersectsObject(y))){let ne=Je.update(y),ie=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),U.copy(y.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),U.copy(ne.boundingSphere.center)),U.applyMatrix4(y.matrixWorld).applyMatrix4(Y)),Array.isArray(ie)){let ue=ne.groups;for(let Te=0,Se=ue.length;Te<Se;Te++){let Ae=ue[Te],Ie=ie[Ae.materialIndex];Ie&&Ie.visible&&m.push(y,ne,Ie,V,U.z,Ae)}}else ie.visible&&m.push(y,ne,ie,V,U.z,null)}}let W=y.children;for(let ne=0,ie=W.length;ne<ie;ne++)gt(W[ne],T,V,q)}function At(y,T,V,q){let W=y.opaque,ne=y.transmissive,ie=y.transparent;g.setupLightsView(V),fe===!0&&ke.setGlobalState(M.clippingPlanes,V),q&&L.viewport(D.copy(q)),W.length>0&&Vt(W,T,V),ne.length>0&&Vt(ne,T,V),ie.length>0&&Vt(ie,T,V),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function zt(y,T,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new Kn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Nr:oi,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let W=g.state.transmissionRenderTarget[q.id],ne=q.viewport||D;W.setSize(ne.z,ne.w);let ie=M.getRenderTarget();M.setRenderTarget(W),M.getClearColor(H),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),w&&Ge.render(V);let ue=M.toneMapping;M.toneMapping=0;let Te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),fe===!0&&ke.setGlobalState(M.clippingPlanes,q),Vt(y,V,q),le.updateMultisampleRenderTarget(W),le.updateRenderTargetMipmap(W),k.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ae=0,Ie=T.length;Ae<Ie;Ae++){let Ye=T[Ae],st=Ye.object,Ne=Ye.geometry,ft=Ye.material,Ce=Ye.group;if(ft.side===2&&st.layers.test(q.layers)){let Oe=ft.side;ft.side=1,ft.needsUpdate=!0,ae(st,V,q,Ne,ft,Ce),ft.side=Oe,ft.needsUpdate=!0,Se=!0}}Se===!0&&(le.updateMultisampleRenderTarget(W),le.updateRenderTargetMipmap(W))}M.setRenderTarget(ie),M.setClearColor(H,N),Te!==void 0&&(q.viewport=Te),M.toneMapping=ue}function Vt(y,T,V){let q=T.isScene===!0?T.overrideMaterial:null;for(let W=0,ne=y.length;W<ne;W++){let ie=y[W],ue=ie.object,Te=ie.geometry,Se=q===null?ie.material:q,Ae=ie.group;ue.layers.test(V.layers)&&ae(ue,T,V,Te,Se,Ae)}}function ae(y,T,V,q,W,ne){y.onBeforeRender(M,T,V,q,W,ne),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(M,T,V,q,y,ne),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,M.renderBufferDirect(V,T,q,W,y,ne),W.side=0,W.needsUpdate=!0,M.renderBufferDirect(V,T,q,W,y,ne),W.side=2):M.renderBufferDirect(V,T,q,W,y,ne),y.onAfterRender(M,T,V,q,W,ne)}function be(y,T,V){T.isScene!==!0&&(T=Z);let q=se.get(y),W=g.state.lights,ne=g.state.shadowsArray,ie=W.state.version,ue=he.getParameters(y,W.state,ne,T,V),Te=he.getProgramCacheKey(ue),Se=q.programs;q.environment=y.isMeshStandardMaterial?T.environment:null,q.fog=T.fog,q.envMap=(y.isMeshStandardMaterial?ce:Re).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?T.environmentRotation:y.envMapRotation,Se===void 0&&(y.addEventListener("dispose",ut),Se=new Map,q.programs=Se);let Ae=Se.get(Te);if(Ae!==void 0){if(q.currentProgram===Ae&&q.lightsStateVersion===ie)return J(y,ue),Ae}else ue.uniforms=he.getUniforms(y),y.onBeforeCompile(ue,M),Ae=he.acquireProgram(ue,Te),Se.set(Te,Ae),q.uniforms=ue.uniforms;let Ie=q.uniforms;return(y.isShaderMaterial||y.isRawShaderMaterial)&&y.clipping!==!0||(Ie.clippingPlanes=ke.uniform),J(y,ue),q.needsLights=(function(Ye){return Ye.isMeshLambertMaterial||Ye.isMeshToonMaterial||Ye.isMeshPhongMaterial||Ye.isMeshStandardMaterial||Ye.isShadowMaterial||Ye.isShaderMaterial&&Ye.lights===!0})(y),q.lightsStateVersion=ie,q.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.lightProbe.value=W.state.probe,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.directionalShadowMap.value=W.state.directionalShadowMap,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotShadowMap.value=W.state.spotShadowMap,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMap.value=W.state.pointShadowMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Ae,q.uniformsList=null,Ae}function b(y){if(y.uniformsList===null){let T=y.currentProgram.getUniforms();y.uniformsList=Yi.seqWithValue(T.seq,y.uniforms)}return y.uniformsList}function J(y,T){let V=se.get(y);V.outputColorSpace=T.outputColorSpace,V.batching=T.batching,V.batchingColor=T.batchingColor,V.instancing=T.instancing,V.instancingColor=T.instancingColor,V.instancingMorph=T.instancingMorph,V.skinning=T.skinning,V.morphTargets=T.morphTargets,V.morphNormals=T.morphNormals,V.morphColors=T.morphColors,V.morphTargetsCount=T.morphTargetsCount,V.numClippingPlanes=T.numClippingPlanes,V.numIntersection=T.numClipIntersection,V.vertexAlphas=T.vertexAlphas,V.vertexTangents=T.vertexTangents,V.toneMapping=T.toneMapping}_t.setAnimationLoop((function(y){it&&it(y)})),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(y){it=y,dt.setAnimationLoop(y),y===null?_t.stop():_t.start()},dt.addEventListener("sessionstart",Be),dt.addEventListener("sessionend",ot),this.render=function(y,T){if(T!==void 0&&T.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(T),T=dt.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,T,G),g=Le.get(y,_.length),g.init(T),_.push(g),Y.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),me.setFromProjectionMatrix(Y),R=this.localClippingEnabled,fe=ke.init(this.clippingPlanes,R),m=Fe.get(y,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&gt(ne,T,-1/0,M.sortObjects)}gt(y,T,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(de,ve),w=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,w&&Ge.addToRenderList(m,y),this.info.render.frame++,fe===!0&&ke.beginShadows();let V=g.state.shadowsArray;ge.render(V,y,T),fe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,W=m.transmissive;if(g.setupLights(),T.isArrayCamera){let ne=T.cameras;if(W.length>0)for(let ie=0,ue=ne.length;ie<ue;ie++)zt(q,W,y,ne[ie]);w&&Ge.render(y);for(let ie=0,ue=ne.length;ie<ue;ie++){let Te=ne[ie];At(m,y,Te,Te.viewport)}}else W.length>0&&zt(q,W,y,T),w&&Ge.render(y),At(m,y,T);G!==null&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),y.isScene===!0&&y.onAfterRender(M,y,T),Lt.resetDefaultState(),j=-1,O=null,_.pop(),_.length>0?(g=_[_.length-1],fe===!0&&ke.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(y,T,V){se.get(y.texture).__webglTexture=T,se.get(y.depthTexture).__webglTexture=V;let q=se.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,T){let V=se.get(y);V.__webglFramebuffer=T,V.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(y,T=0,V=0){G=y,S=T,P=V;let q=!0,W=null,ne=!1,ie=!1;if(y){let ue=se.get(y);if(ue.__useDefaultFramebuffer!==void 0)L.bindFramebuffer($.FRAMEBUFFER,null),q=!1;else if(ue.__webglFramebuffer===void 0)le.setupRenderTarget(y);else if(ue.__hasExternalTextures)le.rebindTextures(y,se.get(y.texture).__webglTexture,se.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ae=y.depthTexture;if(ue.__boundDepthTexture!==Ae){if(Ae!==null&&se.has(Ae)&&(y.width!==Ae.image.width||y.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ie=!0);let Se=se.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(W=Array.isArray(Se[T])?Se[T][V]:Se[T],ne=!0):W=y.samples>0&&le.useMultisampledRTT(y)===!1?se.get(y).__webglMultisampledFramebuffer:Array.isArray(Se)?Se[V]:Se,D.copy(y.viewport),X.copy(y.scissor),K=y.scissorTest}else D.copy(re).multiplyScalar(ee).floor(),X.copy(pe).multiplyScalar(ee).floor(),K=Ee;if(L.bindFramebuffer($.FRAMEBUFFER,W)&&q&&L.drawBuffers(y,W),L.viewport(D),L.scissor(X),L.setScissorTest(K),ne){let ue=se.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+T,ue.__webglTexture,V)}else if(ie){let ue=se.get(y.texture),Te=T||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,ue.__webglTexture,V||0,Te)}j=-1},this.readRenderTargetPixels=function(y,T,V,q,W,ne,ie){if(!y||!y.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ie!==void 0&&(ue=ue[ie]),ue){L.bindFramebuffer($.FRAMEBUFFER,ue);try{let Te=y.texture,Se=Te.format,Ae=Te.type;if(!oe.textureFormatReadable(Se))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");T>=0&&T<=y.width-q&&V>=0&&V<=y.height-W&&$.readPixels(T,V,q,W,xt.convert(Se),xt.convert(Ae),ne)}finally{let Te=G!==null?se.get(G).__webglFramebuffer:null;L.bindFramebuffer($.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,T,V,q,W,ne,ie){if(!y||!y.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ie!==void 0&&(ue=ue[ie]),ue){let Te=y.texture,Se=Te.format,Ae=Te.type;if(!oe.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(T>=0&&T<=y.width-q&&V>=0&&V<=y.height-W){L.bindFramebuffer($.FRAMEBUFFER,ue);let Ie=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ie),$.bufferData($.PIXEL_PACK_BUFFER,ne.byteLength,$.STREAM_READ),$.readPixels(T,V,q,W,xt.convert(Se),xt.convert(Ae),0);let Ye=G!==null?se.get(G).__webglFramebuffer:null;L.bindFramebuffer($.FRAMEBUFFER,Ye);let st=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await(function(Ne,ft,Ce){return new Promise((function(Oe,$e){setTimeout((function tt(){switch(Ne.clientWaitSync(ft,Ne.SYNC_FLUSH_COMMANDS_BIT,0)){case Ne.WAIT_FAILED:$e();break;case Ne.TIMEOUT_EXPIRED:setTimeout(tt,Ce);break;default:Oe()}}),Ce)}))})($,st,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ie),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ne),$.deleteBuffer(Ie),$.deleteSync(st),ne}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,T=null,V=0){y.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),T=arguments[0]||null,y=arguments[1]);let q=Math.pow(2,-V),W=Math.floor(y.image.width*q),ne=Math.floor(y.image.height*q),ie=T!==null?T.x:0,ue=T!==null?T.y:0;le.setTexture2D(y,0),$.copyTexSubImage2D($.TEXTURE_2D,V,0,0,ie,ue,W,ne),L.unbindTexture()},this.copyTextureToTexture=function(y,T,V=null,q=null,W=0){let ne,ie,ue,Te,Se,Ae,Ie,Ye,st;y.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],T=arguments[2],W=arguments[3]||0,V=null);let Ne=y.isCompressedTexture?y.mipmaps[W]:y.image;V!==null?(ne=V.max.x-V.min.x,ie=V.max.y-V.min.y,ue=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Se=V.min.y,Ae=V.isBox3?V.min.z:0):(ne=Ne.width,ie=Ne.height,ue=Ne.depth||1,Te=0,Se=0,Ae=0),q!==null?(Ie=q.x,Ye=q.y,st=q.z):(Ie=0,Ye=0,st=0);let ft=xt.convert(T.format),Ce=xt.convert(T.type),Oe;T.isData3DTexture?(le.setTexture3D(T,0),Oe=$.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(le.setTexture2DArray(T,0),Oe=$.TEXTURE_2D_ARRAY):(le.setTexture2D(T,0),Oe=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,T.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,T.unpackAlignment);let $e=$.getParameter($.UNPACK_ROW_LENGTH),tt=$.getParameter($.UNPACK_IMAGE_HEIGHT),Pe=$.getParameter($.UNPACK_SKIP_PIXELS),De=$.getParameter($.UNPACK_SKIP_ROWS),yt=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ne.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ne.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Te),$.pixelStorei($.UNPACK_SKIP_ROWS,Se),$.pixelStorei($.UNPACK_SKIP_IMAGES,Ae);let St=y.isDataArrayTexture||y.isData3DTexture,Ot=T.isDataArrayTexture||T.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let en=se.get(y),un=se.get(T),Zt=se.get(en.__renderTarget),Mn=se.get(un.__renderTarget);L.bindFramebuffer($.READ_FRAMEBUFFER,Zt.__webglFramebuffer),L.bindFramebuffer($.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let nn=0;nn<ue;nn++)St&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(y).__webglTexture,W,Ae+nn),y.isDepthTexture?(Ot&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(T).__webglTexture,W,st+nn),$.blitFramebuffer(Te,Se,ne,ie,Ie,Ye,ne,ie,$.DEPTH_BUFFER_BIT,$.NEAREST)):Ot?$.copyTexSubImage3D(Oe,W,Ie,Ye,st+nn,Te,Se,ne,ie):$.copyTexSubImage2D(Oe,W,Ie,Ye,st+nn,Te,Se,ne,ie);L.bindFramebuffer($.READ_FRAMEBUFFER,null),L.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ot?y.isDataTexture||y.isData3DTexture?$.texSubImage3D(Oe,W,Ie,Ye,st,ne,ie,ue,ft,Ce,Ne.data):T.isCompressedArrayTexture?$.compressedTexSubImage3D(Oe,W,Ie,Ye,st,ne,ie,ue,ft,Ne.data):$.texSubImage3D(Oe,W,Ie,Ye,st,ne,ie,ue,ft,Ce,Ne):y.isDataTexture?$.texSubImage2D($.TEXTURE_2D,W,Ie,Ye,ne,ie,ft,Ce,Ne.data):y.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,W,Ie,Ye,Ne.width,Ne.height,ft,Ne.data):$.texSubImage2D($.TEXTURE_2D,W,Ie,Ye,ne,ie,ft,Ce,Ne);$.pixelStorei($.UNPACK_ROW_LENGTH,$e),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,tt),$.pixelStorei($.UNPACK_SKIP_PIXELS,Pe),$.pixelStorei($.UNPACK_SKIP_ROWS,De),$.pixelStorei($.UNPACK_SKIP_IMAGES,yt),W===0&&T.generateMipmaps&&$.generateMipmap(Oe),L.unbindTexture()},this.copyTextureToTexture3D=function(y,T,V=null,q=null,W=0){return y.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,q=arguments[1]||null,y=arguments[2],T=arguments[3],W=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,T,V,q,W)},this.initRenderTarget=function(y){se.get(y).__webglFramebuffer===void 0&&le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?le.setTextureCube(y,0):y.isData3DTexture?le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?le.setTexture2DArray(y,0):le.setTexture2D(y,0),L.unbindTexture()},this.resetState=function(){S=0,P=0,G=null,L.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Ti=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Np=new I;var Op=new I,Fp=new I,Bp=new I,zp=new we,kp=new we,Hp=new at,Vp=new I,Gp=new I,Wp=new I,Xp=new we,jp=new we,qp=new we;var Yp=new I,Zp=new I;var Jp=new I,Kp=new Pt,$p=new Pt,Qp=new I,ef=new at,tf=new I,nf=new Bn,rf=new at,sf=new er;var Is=class extends fn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new at,of=new at;var lf=new at,cf=new at;var hf=new Fn,uf=new at,df=new Ct,pf=new Bn;var Bo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ff=new at,mf=new rt(1,1,1),gf=new nr,vf=new Fn,_f=new Bn,xf=new I,yf=new I,Mf=new I,bf=new Bo,Sf=new Ct;var wf=new I,Ef=new I,Tf=new at,Af=new er,Rf=new Bn,Cf=new I,Pf=new I;var If=new I,Lf=new I;var Uf=new at,Df=new er,Nf=new Bn,Of=new I;var Ls=class extends fn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new we:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],s=[],a=[],o=new I,l=new at;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos($t(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos($t(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends En{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends Rr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var os=new I,Na=new El,Oa=new El,Fa=new El,ko=class extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(os.subVectors(i[0],i[1]).add(i[0]),o=os);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(os.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=os),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Na.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Oa.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Fa.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Oa.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Fa.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Na.calc(h),Oa.calc(h),Fa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function br(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Sr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Us=class extends En{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,i.x,s.x,a.x,o.x),Sr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends En{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,i.x,s.x,a.x,o.x),Sr(e,i.y,s.y,a.y,o.y),Sr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends En{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends En{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(br(e,i.x,s.x,a.x),br(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends En{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(br(e,i.x,s.x,a.x),br(e,i.y,s.y,a.y),br(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Pc(o,l.x,c.x,h.x,u.x),Pc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},Bs=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ko,CubicBezierCurve:Us,CubicBezierCurve3:Ho,EllipseCurve:Rr,LineCurve:Ds,LineCurve3:Vo,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Os,SplineCurve:Fs}),Go=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bs[i.type]().fromJSON(i))}return this}},Cr=class extends Go{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ds(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ns(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Us(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Rr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class r extends Et{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$t(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new we,p=new I,f=new I,v=new I,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let _=n+x*h*i,M=Math.sin(_),A=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let P=l[3*S+0]*M,G=l[3*S+1],j=l[3*S+0]*A;c.push(P,G,j)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let M=_+x*e.length,A=M,S=M+e.length,P=M+e.length+1,G=M+1;s.push(A,S,G),s.push(P,G,S)}this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Wo=class r extends zs{constructor(e=1,t=1,n=4,i=8){let s=new Cr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Pr=class r extends Et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ks=class r extends Et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,g=0;function x(_){let M=f,A=new we,S=new I,P=0,G=_===!0?e:t,j=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*j,0),d.push(0,j,0),p.push(.5,.5),f++;let O=f;for(let D=0;D<=i;D++){let X=D/i*l+o,K=Math.cos(X),H=Math.sin(X);S.x=G*H,S.y=m*j,S.z=G*K,u.push(S.x,S.y,S.z),d.push(0,j,0),A.x=.5*K+.5,A.y=.5*H*j+.5,p.push(A.x,A.y),f++}for(let D=0;D<i;D++){let X=M+D,K=O+D;_===!0?h.push(K,K+1,X):h.push(K+1,K,X),P+=3}c.addGroup(g,P,_===!0?1:2),g+=P}(function(){let _=new I,M=new I,A=0,S=(t-e)/n;for(let P=0;P<=s;P++){let G=[],j=P/s,O=j*(t-e)+e;for(let D=0;D<=i;D++){let X=D/i,K=X*l+o,H=Math.sin(K),N=Math.cos(K);M.x=O*H,M.y=-j*n+m,M.z=O*N,u.push(M.x,M.y,M.z),_.set(H,S,N).normalize(),d.push(_.x,_.y,_.z),p.push(X,1-j),G.push(f++)}v.push(G)}for(let P=0;P<i;P++)for(let G=0;G<s;G++){let j=v[G][P],O=v[G+1][P],D=v[G+1][P+1],X=v[G][P+1];(e>0||G!==0)&&(h.push(j,O,X),A+=3),(t>0||G!==s-1)&&(h.push(O,D,X),A+=3)}c.addGroup(g,A,0),g+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class r extends ks{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class r extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,f,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=d.clone().lerp(f,x/m),M=p.clone().lerp(f,x/m),A=m-x;for(let S=0;S<=A;S++)g[x][S]=S===0&&x===m?_:_.clone().lerp(M,S/A)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let M=Math.floor(_/2);_%2==0?(l(g[x][M+1]),l(g[x+1][M]),l(g[x][M])):(l(g[x][M+1]),l(g[x+1][M+1]),l(g[x+1][M]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new I,f=new I,v=new I;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(i),(function(d){let p=new I;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new I;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new I,v=new I,m=new I,g=new I,x=new we,_=new we,M=new we;for(let A=0,S=0;A<s.length;A+=9,S+=6){f.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),x.set(a[S+0],a[S+1]),_.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),g.copy(f).add(v).add(m).divideScalar(3);let P=u(g);h(x,S+0,f,P),h(_,S+2,v,P),h(M,S+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],x=Math.max(v,m,g),_=Math.min(v,m,g);x>.9&&_<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},jo=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ls=new I,cs=new I,Ba=new I,hs=new si,qo=class extends Et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(xs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=hs;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),hs.getNormal(Ba),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,M=u[x],A=u[_],S=hs[h[x]],P=hs[h[_]],G=`${M}_${A}`,j=`${A}_${M}`;j in d&&d[j]?(Ba.dot(d[j].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(P.x,P.y,P.z)),d[j]=null):G in d||(d[G]={index0:c[x],index1:c[_],normal:Ba.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];ls.fromBufferAttribute(o,v),cs.fromBufferAttribute(o,m),p.push(ls.x,ls.y,ls.z),p.push(cs.x,cs.y,cs.z)}this.setAttribute("position",new Xe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hs=class extends Cr{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Cr().fromJSON(i))}return this}},Hd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Ic(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,v,m,g){let x=[],_,M,A,S,P;for(_=0,M=v.length;_<M;_++)A=v[_]*g,S=_<M-1?v[_+1]*g:f.length,P=Ic(f,A,S,g,!1),P===P.next&&(P.steiner=!0),x.push(Zd(P));for(x.sort(jd),_=0;_<x.length;_++)m=qd(x[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ir(s,a,t,o,l,p,0),a};function Ic(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Lc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Lc(s,r[s],r[s+1],a);return a&&qs(a,a.next)&&(Ur(a),a=a.next),a}function Ri(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!qs(n,n.next)&&Ft(n.prev,n,n.next)!==0)n=n.next;else{if(Ur(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ir(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Yo(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,x,_,M,A,S,P,G=1;do{for(g=v,v=null,M=null,A=0;g;){for(A++,x=g,S=0,m=0;m<G&&(S++,x=x.nextZ,x);m++);for(P=G;S>0||P>0&&x;)S!==0&&(P===0||!x||g.z<=x.z)?(_=g,g=g.nextZ,S--):(_=x,x=x.nextZ,P--),M?M.nextZ=_:v=_,_.prevZ=M,M=_;g=x}M.nextZ=null,G*=2}while(A>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Gd(r,n,i,s):Vd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ur(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ir(r=Wd(Ri(r),e,t),e,t,n,i,s,2):a===2&&Xd(r,e,t,n,i,s):Ir(Ri(r),e,t,n,i,s,1);break}}function Vd(r){let e=r.prev,t=r,n=r.next;if(Ft(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&ji(i,o,s,l,a,c,f.x,f.y)&&Ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Gd(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Ft(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Yo(p,f,e,t,n),x=Yo(v,m,e,t,n),_=r.prevZ,M=r.nextZ;for(;_&&_.z>=g&&M&&M.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&ji(o,h,l,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==i&&M!==a&&ji(o,h,l,u,c,d,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&ji(o,h,l,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==i&&M!==a&&ji(o,h,l,u,c,d,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!qs(i,s)&&ih(i,n,n.next,s)&&Lr(i,s)&&Lr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ur(n),Ur(n.next),n=r=s),n=n.next}while(n!==r);return Ri(n)}function Xd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jd(a,o)){let l=rh(a,o);return a=Ri(a,a.next),l=Ri(l,l.next),Ir(a,e,t,n,i,s,0),void Ir(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function jd(r,e){return r.x-e.x}function qd(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&ji(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Lr(o,i)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Yd(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let n=rh(t,r);return Ri(n,n.next),Ri(t,t.next)}function Yd(r,e){return Ft(r.prev,r,e.prev)<0&&Ft(e.next,r,r.next)<0}function Yo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Zd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ji(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Jd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&ih(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Lr(r,e)&&Lr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Ft(r.prev,r,e.prev)||Ft(r,e.prev,e))||qs(r,e)&&Ft(r.prev,r,r.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qs(r,e){return r.x===e.x&&r.y===e.y}function ih(r,e,t,n){let i=ds(Ft(r,e,t)),s=ds(Ft(r,e,n)),a=ds(Ft(t,n,r)),o=ds(Ft(t,n,e));return i!==s&&a!==o||!(i!==0||!us(r,t,e))||!(s!==0||!us(r,n,e))||!(a!==0||!us(t,r,n))||!(o!==0||!us(t,e,n))}function us(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ds(r){return r>0?1:r<0?-1:0}function Lr(r,e){return Ft(r.prev,r,r.next)<0?Ft(r,e,r.next)>=0&&Ft(r,r.prev,e)>=0:Ft(r,e,r.prev)<0||Ft(r,r.next,e)<0}function rh(r,e){let t=new Zo(r.i,r.x,r.y),n=new Zo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lc(r,e,t,n){let i=new Zo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var On=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Uc(e),Dc(n,e);let a=e.length;t.forEach(Uc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Dc(n,t[l]);let o=Hd(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Uc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Dc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Jo=class r extends Et{constructor(e=new Hs([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Kd,_,M,A,S,P,G=!1;g&&(_=g.getSpacedPoints(h),G=!0,d=!1,M=g.computeFrenetFrames(h,!1),A=new I,S=new I,P=new I),d||(m=0,p=0,f=0,v=0);let j=o.extractPoints(c),O=j.shape,D=j.holes;if(!On.isClockWise(O)){O=O.reverse();for(let F=0,U=D.length;F<U;F++){let Z=D[F];On.isClockWise(Z)&&(D[F]=Z.reverse())}}let X=On.triangulateShape(O,D),K=O;for(let F=0,U=D.length;F<U;F++){let Z=D[F];O=O.concat(Z)}function H(F,U,Z){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(U,Z)}let N=O.length,B=X.length;function Q(F,U,Z){let w,z,k,oe=F.x-U.x,L=F.y-U.y,te=Z.x-F.x,se=Z.y-F.y,le=oe*oe+L*L,Re=oe*se-L*te;if(Math.abs(Re)>Number.EPSILON){let ce=Math.sqrt(le),Me=Math.sqrt(te*te+se*se),Ve=U.x-L/ce,Je=U.y+oe/ce,he=((Z.x-se/Me-Ve)*se-(Z.y+te/Me-Je)*te)/(oe*se-L*te);w=Ve+oe*he-F.x,z=Je+L*he-F.y;let ye=w*w+z*z;if(ye<=2)return new we(w,z);k=Math.sqrt(ye/2)}else{let ce=!1;oe>Number.EPSILON?te>Number.EPSILON&&(ce=!0):oe<-Number.EPSILON?te<-Number.EPSILON&&(ce=!0):Math.sign(L)===Math.sign(se)&&(ce=!0),ce?(w=-L,z=oe,k=Math.sqrt(le)):(w=oe,z=L,k=Math.sqrt(le/2))}return new we(w/k,z/k)}let ee=[];for(let F=0,U=K.length,Z=U-1,w=F+1;F<U;F++,Z++,w++)Z===U&&(Z=0),w===U&&(w=0),ee[F]=Q(K[F],K[Z],K[w]);let de=[],ve,re=ee.concat();for(let F=0,U=D.length;F<U;F++){let Z=D[F];ve=[];for(let w=0,z=Z.length,k=z-1,oe=w+1;w<z;w++,k++,oe++)k===z&&(k=0),oe===z&&(oe=0),ve[w]=Q(Z[w],Z[k],Z[oe]);de.push(ve),re=re.concat(ve)}for(let F=0;F<m;F++){let U=F/m,Z=p*Math.cos(U*Math.PI/2),w=f*Math.sin(U*Math.PI/2)+v;for(let z=0,k=K.length;z<k;z++){let oe=H(K[z],ee[z],w);me(oe.x,oe.y,-Z)}for(let z=0,k=D.length;z<k;z++){let oe=D[z];ve=de[z];for(let L=0,te=oe.length;L<te;L++){let se=H(oe[L],ve[L],w);me(se.x,se.y,-Z)}}}let pe=f+v;for(let F=0;F<N;F++){let U=d?H(O[F],re[F],pe):O[F];G?(S.copy(M.normals[0]).multiplyScalar(U.x),A.copy(M.binormals[0]).multiplyScalar(U.y),P.copy(_[0]).add(S).add(A),me(P.x,P.y,P.z)):me(U.x,U.y,0)}for(let F=1;F<=h;F++)for(let U=0;U<N;U++){let Z=d?H(O[U],re[U],pe):O[U];G?(S.copy(M.normals[F]).multiplyScalar(Z.x),A.copy(M.binormals[F]).multiplyScalar(Z.y),P.copy(_[F]).add(S).add(A),me(P.x,P.y,P.z)):me(Z.x,Z.y,u/h*F)}for(let F=m-1;F>=0;F--){let U=F/m,Z=p*Math.cos(U*Math.PI/2),w=f*Math.sin(U*Math.PI/2)+v;for(let z=0,k=K.length;z<k;z++){let oe=H(K[z],ee[z],w);me(oe.x,oe.y,u+Z)}for(let z=0,k=D.length;z<k;z++){let oe=D[z];ve=de[z];for(let L=0,te=oe.length;L<te;L++){let se=H(oe[L],ve[L],w);G?me(se.x,se.y+_[h-1].y,_[h-1].x+Z):me(se.x,se.y,u+Z)}}}function Ee(F,U){let Z=F.length;for(;--Z>=0;){let w=Z,z=Z-1;z<0&&(z=F.length-1);for(let k=0,oe=h+2*m;k<oe;k++){let L=N*k,te=N*(k+1);R(U+w+L,U+z+L,U+z+te,U+w+te)}}}function me(F,U,Z){l.push(F),l.push(U),l.push(Z)}function fe(F,U,Z){E(F),E(U),E(Z);let w=i.length/3,z=x.generateTopUV(n,i,w-3,w-2,w-1);Y(z[0]),Y(z[1]),Y(z[2])}function R(F,U,Z,w){E(F),E(U),E(w),E(U),E(Z),E(w);let z=i.length/3,k=x.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);Y(k[0]),Y(k[1]),Y(k[3]),Y(k[1]),Y(k[2]),Y(k[3])}function E(F){i.push(l[3*F+0]),i.push(l[3*F+1]),i.push(l[3*F+2])}function Y(F){s.push(F.x),s.push(F.y)}(function(){let F=i.length/3;if(d){let U=0,Z=N*U;for(let w=0;w<B;w++){let z=X[w];fe(z[2]+Z,z[1]+Z,z[0]+Z)}U=h+2*m,Z=N*U;for(let w=0;w<B;w++){let z=X[w];fe(z[0]+Z,z[1]+Z,z[2]+Z)}}else{for(let U=0;U<B;U++){let Z=X[U];fe(Z[2],Z[1],Z[0])}for(let U=0;U<B;U++){let Z=X[U];fe(Z[0]+N*h,Z[1]+N*h,Z[2]+N*h)}}n.addGroup(F,i.length/3-F,0)})(),(function(){let F=i.length/3,U=0;Ee(K,U),U+=K.length;for(let Z=0,w=D.length;Z<w;Z++){let z=D[Z];Ee(z,U),U+=z.length}n.addGroup(F,i.length/3-F,1)})()}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bs[i.type]().fromJSON(i)),new r(n,e.options)}},Kd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new we(s,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-u),new we(d,1-f),new we(v,1-g)]:[new we(o,1-l),new we(h,1-u),new we(p,1-f),new we(m,1-g)]}},Ko=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$o=class r extends Ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Dr=class r extends Et{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new I,f=new we;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=s+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,_=x,M=x+n+1,A=x+n+2,S=x+1;o.push(_,M,S),o.push(M,A,S)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qo=class r extends Et{constructor(e=new Hs([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;On.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];On.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=On.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+u,M=x[1]+u,A=x[2]+u;n.push(_,M,A),l+=3}}this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(s,3)),this.setAttribute("uv",new Xe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},el=class r extends Et{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,M=0;g===0&&a===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(i+S*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+S*s)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+M,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=h[g][x+1],M=h[g][x],A=h[g+1][x],S=h[g+1][x+1];(g!==0||a>0)&&p.push(_,M,S),(g!==n-1||l<Math.PI)&&p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tl=class r extends Ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},nl=class r extends Et{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let v=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let v=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,x=(i+1)*p+f;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},il=class r extends Et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,f=new I,v=new I,m=new I,g=new I;for(let _=0;_<=n;++_){let M=_/n*s*Math.PI*2;x(M,s,a,e,p),x(M+.01,s,a,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let A=0;A<=i;++A){let S=A/i*Math.PI*2,P=-t*Math.cos(S),G=t*Math.sin(S);u.x=p.x+(P*g.x+G*v.x),u.y=p.y+(P*g.y+G*v.y),u.z=p.z+(P*g.z+G*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(A/i)}}for(let _=1;_<=n;_++)for(let M=1;M<=i;M++){let A=(i+1)*(_-1)+(M-1),S=(i+1)*_+(M-1),P=(i+1)*_+M,G=(i+1)*(_-1)+M;o.push(A,S,G),o.push(S,P,G)}function x(_,M,A,S,P){let G=Math.cos(_),j=Math.sin(_),O=A/M*_,D=Math.cos(O);P.x=S*(2+D)*.5*G,P.y=S*(2+D)*j*.5,P.z=S*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},rl=class r extends Et{constructor(e=new Os(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new we,h=new I,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let _=0;_<=i;_++){let M=_/i*Math.PI*2,A=Math.sin(M),S=-Math.cos(M);l.x=S*g.x+A*x.x,l.y=S*g.y+A*x.y,l.z=S*g.z+A*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let x=(i+1)*(m-1)+(g-1),_=(i+1)*m+(g-1),M=(i+1)*m+g,A=(i+1)*(m-1)+g;f.push(x,_,A),f.push(_,M,A)}})()})(),this.setIndex(f),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Bs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sl=class extends Et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),Nc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Nc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Nc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ff=Object.freeze({__proto__:null,BoxGeometry:ci,CapsuleGeometry:Wo,CircleGeometry:Pr,ConeGeometry:Xo,CylinderGeometry:ks,DodecahedronGeometry:jo,EdgesGeometry:qo,ExtrudeGeometry:Jo,IcosahedronGeometry:Ko,LatheGeometry:zs,OctahedronGeometry:$o,PlaneGeometry:Ei,PolyhedronGeometry:Ai,RingGeometry:Dr,ShapeGeometry:Qo,SphereGeometry:el,TetrahedronGeometry:tl,TorusGeometry:nl,TorusKnotGeometry:il,TubeGeometry:rl,WireframeGeometry:sl});var mn=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends mn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ps(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function $d(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var sr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends sr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:s=e,o=2*t-n;break;case Fl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,l=2*n-t;break;case Fl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*v+.5*f,M=p*m-p*v;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+x*a[c+A]+_*a[l+A]+M*a[u+A];return s}},ol=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ll=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&$d(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};In.prototype.TimeBufferType=Float32Array,In.prototype.ValueBufferType=Float32Array,In.prototype.DefaultInterpolation=yo;var Mi=class extends In{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool",Mi.prototype.ValueBufferType=Array,Mi.prototype.DefaultInterpolation=ys,Mi.prototype.InterpolantFactoryMethodLinear=void 0,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends In{};cl.prototype.ValueTypeName="color";var hl=class extends In{};hl.prototype.ValueTypeName="number";var ul=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vs=class extends In{InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion",Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends In{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=ys,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends In{};dl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Qd=new pl,fl=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},za=new at,Oc=new I,Fc=new I,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bf=new at,zf=new I,kf=new I;var gl=class extends ml{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hf=new at,Vf=new at,Gf=new at;var Wf=new I,Xf=new wn,jf=new I,qf=new I;var Yf=new I,Zf=new wn,Jf=new I,Kf=new I;var Tl="\\[\\]\\.:\\/",ep=new RegExp("["+Tl+"]","g"),ka="[^"+Tl+"]",tp="[^"+Tl.replace("\\.","")+"]",np=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ka)+/(WCOD+)?/.source.replace("WCOD",tp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka)+"$"),ip=["material","materials","bones","map"],Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ip.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=class{constructor(r,e,t){let n=t||Ut.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray],Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $f=new Float32Array(1);var Qf=new at;var em=new we;var tm=new I,nm=new I;var im=new I;var rm=new I,sm=new at,am=new at;var om=new I,lm=new rt,cm=new rt;var hm=new I,um=new I,dm=new I;var pm=new I,fm=new Ar;var mm=new Fn;var gm=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ui=Math.PI*2,Qt=(r,e,t)=>r+(e-r)*t,hi=r=>r<0?0:r>1?1:r,$n=r=>(r=hi(r),r*r*(3-2*r)),Nt=(r,e,t)=>new I(r,e,t),rp=(r,e,t)=>{let n=1-t,i=n*n*n,s=3*n*n*t,a=3*n*t*t,o=t*t*t;return[i*r[0]+s*e[0]+a*e[2]+o*e[4],i*r[1]+s*e[1]+a*e[3]+o*e[5]]};function Js(r,e=8){let t=[r[0].slice(0,2)];for(let n=1;n<r.length;n++){let i=r[n],s=t[t.length-1];if(i.length===2)t.push(i.slice());else for(let a=1;a<=e;a++)t.push(rp(s,i,a/e))}return t.filter((n,i)=>!i||Math.hypot(n[0]-t[i-1][0],n[1]-t[i-1][1])>1e-6)}function Ci(){let r=[],e=[],t=i=>(r.push(i.x,i.y,i.z),r.length/3-1),n={get empty(){return!e.length},grid(i,s){let a=r.length/3,o=i[0].length,l=s?o:o-1;i.forEach(c=>c.forEach(t));for(let c=0;c<i.length-1;c++)for(let h=0;h<l;h++){let u=a+c*o+h,d=a+c*o+(h+1)%o,p=u+o,f=d+o;e.push(u,p,d,d,p,f)}return n},fan(i,s){let a=t(i),o=r.length/3;s.forEach(t);for(let l=0;l<s.length;l++)e.push(a,o+l,o+(l+1)%s.length);return n},tube(i,s,a=8,o=!0){let l=i.length,c=[],h=typeof s=="function"?s:()=>s,u=null;for(let d=0;d<l;d++){let p=i[Math.min(l-1,d+1)].clone().sub(i[Math.max(0,d-1)]).normalize();u||(u=Math.abs(p.y)<.9?Nt(0,1,0):Nt(1,0,0)),u=u.clone().addScaledVector(p,-u.dot(p)).normalize();let f=p.clone().cross(u),v=h(d/(l-1)),m=[];for(let g=0;g<a;g++){let x=g/a*ui;m.push(i[d].clone().addScaledVector(u,v*Math.cos(x)).addScaledVector(f,v*Math.sin(x)))}c.push(m)}return n.grid(c,!0),o&&(n.fan(i[0],c[0]),n.fan(i[l-1],c[l-1])),n},rev(i,s,a,o,l=20,c={}){let h=s.clone().normalize(),u=a.clone().addScaledVector(h,-a.dot(h)).normalize(),d=h.clone().cross(u),p=g=>{let x=[],_=g.length>2?g[2]:g[1];for(let M=0;M<l;M++){let A=M/l*ui,S=c.teeth&&M%2?c.teeth:1;x.push(i.clone().addScaledVector(h,g[0]).addScaledVector(u,g[1]*S*Math.cos(A)).addScaledVector(d,_*S*Math.sin(A)))}return x};Array.isArray(o[0][0])||(o=[o]),o.forEach(g=>n.grid(g.map(p),!0));let f=o[0][0],v=o[o.length-1],m=v[v.length-1];return f[1]>.01&&n.fan(i.clone().addScaledVector(h,f[0]),p(f)),m[1]>.01&&n.fan(i.clone().addScaledVector(h,m[0]),p(m)),n},ball(i,s,a=Nt(0,1,0),o=Nt(1,0,0),l=1){let c=[];for(let h=0;h<=10;h++){let u=h/10*Math.PI;c.push([-s*Math.cos(u),s*Math.sin(u),s*Math.sin(u)*l])}return n.rev(i,a,o,c,16)},box(i,s,a,o){return[[s,a,o],[a,o,s],[o,s,a]].forEach(([l,c,h])=>[1,-1].forEach(u=>{let d=i.clone().addScaledVector(l,u);n.grid([[d.clone().sub(c).sub(h),d.clone().add(c).sub(h)],[d.clone().sub(c).add(h),d.clone().add(c).add(h)]])})),n},slab(i,s,a){let o=h=>h.map(u=>new we(u[0],u[1])),l=On.triangulateShape(o(i),s.map(o)),c=[...i,...s.flat()];return[1,-1].forEach(h=>{let u=r.length/3;c.forEach(d=>t(a(d[0],d[1],h))),l.forEach(d=>e.push(u+d[0],u+d[1],u+d[2]))}),[i,...s].forEach(h=>{let u=h.length,d=[[],[]],p=()=>{d[0].length>1&&n.grid(d)};for(let f=0;f<=u;f++){let v=h[f%u],m=h[(f+u-1)%u],g=h[(f+1)%u],x=v[0]-m[0],_=v[1]-m[1],M=g[0]-v[0],A=g[1]-v[1],S=(x*M+_*A)/(Math.hypot(x,_)*Math.hypot(M,A)||1)<.86;d[0].push(a(v[0],v[1],1)),d[1].push(a(v[0],v[1],-1)),S&&f>0&&f<u&&(p(),d=[[a(v[0],v[1],1)],[a(v[0],v[1],-1)]])}p()}),n},plate(i,s,a,o,l,c=10){let h=p=>{let f=[];for(let v=0;v<=c;v++){let m=1-Math.pow(1-v/c,1.7);f.push(i.map(g=>{let x=Qt(s[0],g[0],m),_=Qt(s[1],g[1],m);return l(x,_,p(x,_,m))}))}return f},u=h(a),d=h(o);return n.grid(u,!0),n.grid(d,!0),n.grid([u[c],d[c]],!0),n},geometry(){let i=new Et;return i.setAttribute("position",new Xe(r,3)),i.setIndex(e),i.computeVertexNormals(),i}};return n}var sp=["Red","Yellow","Green","Blue"];function ap(){let r=new mn({color:15654072,roughness:.72,emissive:2235154,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBridge;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBridge = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBridge;
float bHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float bNoise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f); return mix(mix(bHash(i), bHash(i + vec2(1., 0.)), u.x), mix(bHash(i + vec2(0., 1.)), bHash(i + vec2(1., 1.)), u.x), u.y); }
float bridgeWood(vec2 q) {
  float grain = .5 + .5 * sin(6.2832 * (q.y / .85 + .7 * bNoise(q * vec2(.06, .5))));
  vec2 c = q / vec2(1.5, .36) + vec2(.5 * floor(q.y / .36), 0.), id = floor(c), f = fract(c) - .5;
  float len = .2 + .22 * bHash(id + 7.1);
  float fleck = step(.5, bHash(id)) * (1. - smoothstep(len, len + .1, abs(f.x))) * (1. - smoothstep(.2, .4, abs(f.y)));
  fleck *= 1. - smoothstep(.25, .6, max(fwidth(c.x), fwidth(c.y)));            // too small to see: none
  return (1. - .07 * grain) * (1. - .25 * fleck) * (.95 + .1 * bNoise(q * .12));
}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= bridgeWood(vBridge.xz);`)},r.customProgramCacheKey=()=>"bridge-maple",r}function op(){let r=new mn({color:11844030,metalness:.55,roughness:.52,envMapIntensity:1.3,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAlong = position.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ph = vAlong / .42, fade = 1. - smoothstep(.2, .5, fwidth(ph)); diffuseColor.rgb *= 1. - .2 * fade * (.5 + .5 * sin(6.2832 * ph)); }`)},r.customProgramCacheKey=()=>"wound-string",r}function Rl(){let r=t=>new mn({side:Dt,...t}),e=t=>r({color:t,roughness:.75});return{ebony:new Hn({color:1117709,roughness:.48,clearcoat:.16,clearcoatRoughness:.5,side:Dt}),maple:ap(),steel:r({color:14080733,metalness:.55,roughness:.3,envMapIntensity:1.5}),gold:r({color:14277592,metalness:.55,roughness:.3,envMapIntensity:1.5}),brass:r({color:12425806,metalness:.8,roughness:.36,envMapIntensity:1.4}),rubber:r({color:1776411,roughness:.88}),gut:r({color:1380879,roughness:.5}),cork:r({color:11569756,roughness:.92}),parchment:r({color:15853519,roughness:.85}),hole:new on({color:328708,side:Dt}),silkPeg:e(4995694),silkRed:e(9056814),silkYellow:e(11768370),silkGreen:e(3501648),silkBlue:e(3362956),string:op(),stringPlain:r({color:15790836,metalness:.8,roughness:.18,envMapIntensity:1.9})}}function Zs(r,e,t,n,i,s,a){let o=[];for(let l=0;l<=a;l++){let c=Qt(i,s,a?l/a:0)*Math.PI/180;o.push([r+t*Math.cos(c),e+n*Math.sin(c)])}return o}var lp={low:{foot:20.75,shoulder:[17.8,28.5],ankle:4.4,heart:[0,17.6,7,6.6],path:[[0,6.8],[4.8,6.8,9,6,10,3.9],[10.3,2.7,9.8,1.5,9.3,1],[9.2,0],[20.75,0],[20.75,1],[18.3,1.15,14.9,1.9,14.2,4.3],[13.8,7,16.5,10.2,20.3,11.8],[20.8,12.5,20.5,13.5,19.7,13.6],[17.9,13.8,16.2,13.6,...Zs(11.3,16.6,3.5,3.6,-50,-50,0)[0]],...Zs(11.3,16.6,3.5,3.6,-50,-310,24).slice(1),[15.4,18.2,17.3,16.4,18.7,15.6],[19.5,15.1,20.6,15.6,20.6,16.6],[20.7,19,18,21.5,17.6,24.5],[17.4,26,17.6,27.4,17.8,28.5]]},tall:{foot:45,shoulder:[31,80],ankle:9,heart:[0,63,13,12],path:[[0,41],[10,41,24,30,27.3,12],[27.8,8.5,24.5,4.4,21.3,3.2],[21,0],[45,0],[45,3.2],[41.5,3.6,36,5.6,34.6,11],[33.6,20,34,33,36.5,40.5],[39,44,43,45.8,44.5,46.8],[45.3,48,45,49.8,43.6,50],[40,50.5,34.5,50,...Zs(24.5,54.2,8,5.4,-30,-30,0)[0]],...Zs(24.5,54.2,8,5.4,-30,-330,24).slice(1),[34,57.4,38,54.8,40.5,53.8],[42,53.4,43.3,54.4,43.2,56],[43,63,35.5,72,31,80]]}},Al={centre:[-44,328],cup:[-54,314,30,24],path:[[-93,313],[-94,291,-72,278,-48,279],[-28,280,-17,290,-14,306],[-12,319,0,327,14,332],[22,335,24,349,14,354.5],[-10,357.5,-46,357.5,-66,346.5],[-80,339,-91,328,-93,313]]};function cp(r){let e=0,t=0,n=0,i=0,s=0,a=0,o=0,l=0;r.forEach(([u,d])=>{e++,t+=u,n+=u*u,i+=u*u*u,s+=u*u*u*u,a+=d,o+=u*d,l+=u*u*d});let c=(u,d,p,f,v,m,g,x,_)=>u*(v*_-m*x)-d*(f*_-m*g)+p*(f*x-v*g),h=c(e,t,n,t,n,i,n,i,s);return[c(a,t,n,o,n,i,l,i,s)/h,c(e,a,n,t,o,i,n,l,s)/h,c(e,t,a,t,n,o,n,i,l)/h]}function Ks(r,e,t){let n=e.setup,i=e.length,s=t.neck,{topZ:a,depth:o,dTop:l}=t,c=(b,J,y)=>Nt(b,-J,y),h=(b,J,y)=>{let T=s.at(b,J,y);return Nt(T[0],T[1],T[2])},u=Nt(1,0,0),d=Nt(0,s.cs,-s.sn),p=Nt(0,s.sn,s.cs),f={},v=b=>f[b]=f[b]||Ci(),m=n.gauge,g=b=>(b-1.5)/3,[x,_,M]=n.spans,A=n.bridge,S=A+n.after,P=.3*s.nl,G=[],j=[];for(let b=0;b<4;b++){let J=g(b)*x,y=g(b)*_,T=s.crown(0,J)+s.nh+m[b]/6,V=Qt(n.clear[0],n.clear[1],b/3)+m[b]/2,q=Te=>{let[Se,Ae]=s.toNeck(A,Te),Ie=(-s.Lf-P)/(Se-P);return Qt(T,Ae,Ie)-s.crown(-s.Lf,Qt(J,y,Ie))},W=20,ne=60,ie=q(W),ue=q(ne);for(let Te=0;Te<6&&Math.abs(ue-V)>1e-4;Te++){let Se=ne+(V-ue)*(ne-W)/(ue-ie);W=ne,ie=ue,ne=Se,ue=q(Se)}G.push(h(J,P,T)),j.push(c(y,A,ne))}let O=cp(j.map((b,J)=>[b.x,b.z-m[J]/6])),D=b=>O[0]+O[1]*b+O[2]*b*b,X=n.bridgeFit,K=lp[X.kind],H=_/2+X.edge,N=H/K.shoulder[0],B=a(.72*K.foot*N,A),[Q,ee]=X.thick,de=D(0)-B,ve=K.ankle/K.shoulder[1],re=b=>Qt(D(-H),D(H),hi((b/H+1)/2))-B;{let b=Js(K.path,8).map(ie=>[ie[0]*N,ie[1]/K.shoulder[1]]),J=[];for(let ie=1;ie<24;ie++){let ue=Qt(H,-H,ie/24);J.push([ue,(D(ue)-B)/re(ue)])}let y=[...b,...J,...b.slice(1).reverse().map(ie=>[-ie[0],ie[1]])],[T,V,q,W]=K.heart,ne=[];for(let ie=0;ie<28;ie++){let ue=ie/28*ui,Te=Math.sin(ue);ne.push([T*N+16*Te*Te*Te*(q*N/32),(V+(13*Math.cos(ue)-5*Math.cos(2*ue)-2*Math.cos(3*ue)-Math.cos(4*ue)+2.5)*(W/29))/K.shoulder[1]])}v("maple").slab(y,[ne],(ie,ue,Te)=>{let Se=ue*re(ie),Ae=Qt(Q,ee,Math.pow(hi(Se/de),.9)),Ie=Te<0?A+ee/2:A+ee/2-Ae;return c(ie,Ie,ue<ve?Qt(a(ie,Ie),B,ue/ve)+Se:B+Se)})}(n.plain||[]).forEach(b=>{let J=j[b];v("parchment").box(c(J.x,A,J.z-m[b]/2-1.1),u.clone().multiplyScalar(1.5),Nt(0,ee/2+.22,0),Nt(0,0,1.3))});let[pe,Ee,me]=n.saddle,fe=e.edge+me,R=i+.3-(Ee+.3)/2;{let b=(Ee+.3)/2,J=Math.min(b,.6*me),y=[[i+.3,.4]];for(let T=0;T<=10;T++){let V=T/10*Math.PI;y.push([R+b*Math.cos(V),fe-J+J*Math.sin(V)])}y.push([i-Ee,.4]),v("ebony").slab(y,[],(T,V,q)=>c(q*pe/2,T,V))}let E=n.tail,Y=D(0),F=Math.atan2(Y-fe,R-A),U=Math.cos(F),Z=Math.sin(F),w=i-E.end,z=b=>fe+(R-b)*Math.tan(F),k=(b,J,y)=>c(b,w-J*U+y*Z,z(w)+J*Z+y*U),oe=(w-(S-E.top))/U,L=(w-S)/U,[te,se]=E.width,[le,Re]=E.thick,ce=E.fret,Me=.35*le,Ve=.55*se,Je=.15*te,he=E.flare==null?.7:E.flare,ye=b=>(1-he)*b+he*$n((b-.12)/.8),Fe=b=>{let J=Qt(se,te,ye(hi(b/(.93*oe))))/2;return b<Ve&&(J*=Math.sqrt(Math.max(0,1-Math.pow(1-b/Ve,2)))),J*=1-.07*$n((b/oe-.8)/.2),b>oe-Je&&(J-=Je*(1-Math.sqrt(Math.max(0,1-Math.pow((b-(oe-Je))/Je,2))))),Math.max(.02,J)},Le=(b,J)=>{let y=Fe(J),T=hi((Math.abs(b)-(y-Me))/Me);return Me*(1-Math.sqrt(1-T*T))},ke=(b,J)=>{let y=hi(J/oe),T=Math.min(1,Math.abs(b)/Fe(J)),V=$n((y-.4)/.45),q=Qt(1-Math.pow(T,1.25),1-Math.pow(T,2.1),V);return-ce+Re*(.48+.52*Math.sin(Math.PI*Math.pow(y,.8)))*q-Le(b,J)},ge=(b,J)=>-ce-le+Le(b,J);{let y=[];for(let q=0;q<=64;q++){let W=q/64,ne=oe*(W<.1?.1*(W/.1)*(W/.1):W>.9?1-.1*Math.pow((1-W)/.1,2):W),ie=Fe(ne),ue=[],Te=Se=>.085*te*(1-Se/ie*(Se/ie))*$n((ne/oe-.9)/.1);for(let Se=0;Se<=20;Se++){let Ae=ie*Math.sin(Math.PI*(Se/20-.5));ue.push(k(Ae,ne+Te(Ae),ke(Ae,ne))),Se===20/2&&ue.push(k(Ae,ne+Te(Ae),ke(Ae,ne)))}for(let Se=0;Se<=20;Se++){let Ae=ie*Math.sin(Math.PI*(.5-Se/20));ue.push(k(Ae,ne+Te(Ae),ge(Ae,ne)))}y.push(ue)}v("ebony").grid(y,!0).fan(k(0,oe,-ce-le/2),y[64]).fan(k(0,0,-ce-le/2),y[0]);let T=Fe(L)-.045*te,V=[];for(let q=0;q<=16;q++){let W=Qt(-T,T,q/16);V.push(k(W,L,ke(W,L)+.2*ce))}v("ebony").tube(V,q=>.8*ce*(.55+.45*Math.sin(Math.PI*hi(q))),10)}let Ge=b=>ke(b,L)+ce,qe=k(0,1,0).sub(k(0,0,0)),He=k(0,0,1).sub(k(0,0,0)),nt=n.end,xt=i-e.overhang,Lt=-o(i)/2,et=c(0,xt,Lt),$=Nt(0,-1,0),Tt=0,Bt,dt;if(nt.kind==="button"){let b=nt.r;v("ebony").rev(et,$,u,[[[0,.5*b],[.14*b,.5*b]],[[.14*b,.6*b],[.24*b,.66*b],[.34*b,.6*b]],[[.34*b,.4*b],[.7*b,.4*b]],[[.7*b,.62*b],[.78*b,.9*b],[.9*b,b],[1.03*b,.98*b],[1.14*b,.88*b]],[[1.14*b,.8*b],[1.25*b,.66*b],[1.33*b,.42*b],[1.37*b,.16*b],[1.38*b,0]]],32),Bt=.4*b,dt=.52*b,Tt=1.38*b-e.overhang}else{let[b,J,y]=nt.plug,[T,V]=nt.rod;if(v("ebony").rev(et,$,u,[[[0,1.12*b],[.1*y,1.12*b]],[[.1*y,.8*b],[.3*y,.8*b]],[[.3*y,b],[.5*y,.96*b],[y,J]]],28),v("steel").rev(et,$,u,[[[y,.82*J],[1.35*y,.82*J]],[[1.35*y,T],[y+V,T]]],16),v("steel").rev(et.clone().addScaledVector($,1.17*y),u,Nt(0,0,1),[[[0,.3*J],[1.5*J,.3*J]],[[1.5*J,.3*J,.8*J],[2.4*J,.3*J,.8*J]]],12),nt.tip==="crutch"){let[q,W]=nt.crutch,ne=y+V-.3*W;v("rubber").rev(et,$,u,[[[ne,.55*q],[ne+.12*W,q],[ne+.8*W,.94*q],[ne+.96*W,.72*q],[ne+W,0]]],22),Tt=ne+W-e.overhang}else nt.tip==="ball"?(v("rubber").ball(et.clone().addScaledVector($,y+V+.7*nt.ball),nt.ball,$,u),Tt=y+V+1.7*nt.ball-e.overhang):(v("rubber").rev(et,$,u,[[y+V-3*T,1.9*T],[y+V+1.5*T,1.7*T],[y+V+3.6*T,.8*T],[y+V+4*T,0]],14),Tt=y+V+4*T-e.overhang);Bt=.8*b,dt=.2*y}{let b=E.gutR,J=.14*oe,y=Bt+b,T=q=>[k(q*E.gut,J,ge(q*E.gut,J)+.4*b),c(q*E.gut,R,fe+b),c(q*Qt(E.gut,y,.35),i+.3+b,fe-.6*me)],V=T(1);for(let q=0;q<=14;q++){let W=q/14*Math.PI;V.push(c(y*Math.cos(W),xt+dt,Lt-y*Math.sin(W)))}V.push(...T(-1).reverse()),v("gut").tube(V,b,6)}let Xt=n.pegs?3.4*n.pegs.scale:7,jt=b=>Math.max((s.vTop(b)+s.vBox(b))/2+.05*(s.vTop(b)-s.vBox(b)),s.vBox(b)+s.floor+Xt+1),Ke=[.25,-.4,.5,-.15],ut=[];if(n.pegs){let b=n.pegs,J=b.scale,y=64,T=[[6.4,3.05,3.05,0],[8,3.3,3.1,0],[9.6,4.9,3.3,.1],[11.6,7.6,3.6,.26],[14,10.1,3.85,.4],[16.6,11.6,3.95,.46],[19,12,3.9,.46],[21.2,11.4,3.7,.4],[23,9.7,3.3,.28],[24.4,7,2.7,.14],[25.2,3.8,1.8,0],[25.6,.02,.02,0]],V=[];for(let q=0;q<T.length-1;q++){let W=T[Math.max(0,q-1)],ne=T[q],ie=T[q+1],ue=T[Math.min(T.length-1,q+2)],Te=q===T.length-2;for(let Se=0;Se<4;Se++){let Ae=Se/4,Ie=Ae*Ae,Ye=Ie*Ae;V.push(ne.map((st,Ne)=>Te?Qt(ne[Ne],ie[Ne],Ne===0?Ae:1-Math.sqrt(1-Ae*Ae)):.5*(2*ne[Ne]+(ie[Ne]-W[Ne])*Ae+(2*W[Ne]-5*ne[Ne]+4*ie[Ne]-ue[Ne])*Ie+(3*ne[Ne]-W[Ne]-3*ie[Ne]+ue[Ne])*Ye)))}}V.push(T[T.length-1]);for(let q=0;q<4;q++){let W=b.at[q],ne=b.side[q],ie=s.half(W),ue=h(0,W,jt(W)),Te=Nt(ne,0,0),Se=d.clone().multiplyScalar(Math.cos(Ke[q])).addScaledVector(Te.clone().cross(d),Math.sin(Ke[q])),Ae=Te.clone().cross(Se);v("ebony").rev(ue,Te,Se,[[[-(ie+1.3*J),0],[-(ie+1.25*J),2.2*J],[-(ie+.8*J),2.9*J],[-(ie-.5*J),3.05*J],[ie,3.8*J]],[[ie+.15*J,3.9*J],[ie+.45*J,4.9*J],[ie+1.1*J,5.45*J],[ie+1.9*J,5.45*J],[ie+2.55*J,4.9*J],[ie+2.85*J,3.7*J]],[[ie+2.85*J,3.5*J],[ie+4.4*J,3.05*J],[ie+6.4*J,3.05*J]]],28),v("ebony").grid(V.map(([Ie,Ye,st,Ne])=>{let ft=[];for(let Ce=0;Ce<y;Ce++){let Oe=Ce/y*ui,$e=Math.cos(Oe),tt=1-$e*$e,Pe=Math.sign(Math.sin(Oe))*1.14*st*Math.pow(tt,.27)*(1-1.05*Ne*Math.pow(Math.sin(Math.PI*Math.abs($e)),2));ft.push(ue.clone().addScaledVector(Te,ie+Ie*J).addScaledVector(Se,Ye*$e*J).addScaledVector(Ae,Pe*J))}return ft}),!0),v("ebony").ball(ue.clone().addScaledVector(Te,ie+26.3*J),1.45*J,Te,Se),ut.push({u:W,v:jt(W),r:Xt,x:b.wind[q],side:ne,rAt:Ie=>Qt(3.05,3.8,hi((ne*Ie+ie-.5*J)/(2*ie-.5*J)))*J})}}if(n.machines){let b=n.machines,J=[[0,3,3,0],[4,3.3,3.2,0],[8,8,3.6,.1],[13,14,3.9,.25],[19,17,4,.32],[25,16.5,3.9,.3],[30,13,3.6,.2],[33.5,7.5,2.9,.08],[35,.05,.05,0]];for(let y=0;y<4;y++){let T=b.at[y],V=b.side[y],q=s.half(T),W=jt(T),ne=h(0,T,W),ie=Nt(V,0,0),ue=p.clone().negate(),Te=(Ne,ft,Ce)=>ne.clone().addScaledVector(ie,q+Ne).addScaledVector(d,ft).addScaledVector(p,Ce);v("brass").rev(ne,ie,d,[[-(q+2),6.5],[q+4,7.5]],24);{let Oe=[];[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].forEach(([$e,tt,Pe])=>{for(let De=0;De<=5;De++){let yt=(Pe+18*De)*Math.PI/180;Oe.push([$e*25+6*Math.cos(yt),tt*14+6*Math.sin(yt)])}}),v("brass").slab(Oe,[],($e,tt,Pe)=>Te(1.4+Pe*1.2,6+$e,-3+tt)),[[-25,-14],[25,-14],[-25,14],[25,14]].forEach(([$e,tt])=>v("steel").rev(Te(2.6,6+$e,-3+tt),ie,d,[[0,2.7],[.7,2.4],[1.1,1.3],[1.2,0]],14))}v("brass").rev(ne,ie,d,[[[q+3.4,14.2],[q+4,17],[q+9,17],[q+9.6,14.2]]],96,{teeth:.915}),v("brass").rev(ne,ie,d,[[[q+4,14.3],[q+9,14.3]],[[q+9,8.5],[q+10.6,7.6],[q+11.6,5.6]]],28),v("steel").rev(ne,ie,d,[[q+11.6,5.2],[q+12.6,4.6],[q+13,2.4],[q+13.1,0]],18);let Se=ne.clone().addScaledVector(ie,q+6.5).addScaledVector(d,22.2),Ae=[];for(let Ne=0;Ne<=28;Ne++)Ae.push([-10.5+.75*Ne,Ne%2?4.1:5.6]);v("brass").rev(Se,ue,ie,Ae,18),[-13.2,13.2].forEach(Ne=>{v("brass").rev(Se.clone().addScaledVector(ue,Ne-1.9),ue,ie,[[0,6.3],[3.8,6.3]],20),v("brass").box(Se.clone().addScaledVector(ue,Ne).addScaledVector(ie,-3.2),ie.clone().multiplyScalar(3.2),d.clone().multiplyScalar(6.3),p.clone().multiplyScalar(1.9))}),v("brass").rev(Se,ue,ie,[[15,3.1],[56,3.1]],14);let Ie=d.clone().multiplyScalar(Math.cos(2*Ke[y])).addScaledVector(ie,Math.sin(2*Ke[y])),Ye=ue.clone().cross(Ie),st=Se.clone().addScaledVector(ue,56);v("brass").grid(J.map(([Ne,ft,Ce,Oe])=>{let $e=[];for(let tt=0;tt<44;tt++){let Pe=tt/44*ui,De=Math.cos(Pe),yt=1-De*De,St=Math.sign(Math.sin(Pe))*Ce*Math.pow(yt,.3)*(1-Oe*Math.pow(Math.sin(Math.PI*Math.abs(De)),2));$e.push(st.clone().addScaledVector(ue,Ne).addScaledVector(Ie,ft*De).addScaledVector(Ye,St))}return $e}),!0),ut.push({u:T,v:W,r:7,x:b.wind[y],side:V,rAt:()=>7})}}let je=n.tuners||[],it=n.tunerKind==="lever",Be=ce/1.5;if(je.forEach(b=>{let J=g(b)*M;if(it){let y=W=>k(J,W,ke(J,W)),T=W=>u.clone().multiplyScalar(W),V=W=>qe.clone().multiplyScalar(W),q=W=>He.clone().multiplyScalar(W);v("gold").rev(y(L-5.2*Be),He,qe,[[0,5.2*Be,3.3*Be],[1.5*Be,5.2*Be,3.3*Be],[2.3*Be,4.4*Be,2.6*Be],[2.5*Be,0,0]],24),v("gold").box(k(J,L+3.4*Be,Ge(J)+1.15*Be),T(1.7*Be),V(4.2*Be),q(.6*Be)),[-1,1].forEach(W=>v("gold").box(k(J+W*1.5*Be,L+7.4*Be,Ge(J)+1.9*Be),T(.5*Be),V(.7*Be),q(1.3*Be))),v("gold").rev(y(L-6.6*Be),He,u,[[[2.3*Be,1.2*Be],[6.4*Be,1.2*Be]],[[6.4*Be,3.1*Be],[8.6*Be,3.1*Be]]],32,{teeth:.9}),v("gold").rev(y(L-6.6*Be),He,u,[[8.6*Be,2.7*Be],[9.1*Be,2.1*Be],[9.2*Be,0]],16),v("brass").ball(k(J,L+6.8*Be,Ge(J)+1.9*Be),1.35*Be,qe,u)}else{let y=L-8.5*ce,T=k(J,y,ke(J,y));v("steel").rev(T,He,u,[[[0,1.25*ce],[.5*ce,1.25*ce]],[[.5*ce,.8*ce],[2.2*ce,.8*ce]]],16),v("steel").rev(T,He,u,[[2.2*ce,1.75*ce],[2.45*ce,2*ce],[3.9*ce,2*ce]],36,{teeth:.93}),v("steel").rev(T,He,u,[[3.9*ce,1.8*ce],[4.3*ce,1.35*ce],[4.45*ce,0]],18),v("hole").box(T.clone().addScaledVector(He,4.42*ce),u.clone().multiplyScalar(1.1*ce),qe.clone().multiplyScalar(.16*ce),He.clone().multiplyScalar(.06*ce))}}),n.chinrest){let b=n.chinrest,J=Math.max(...e.outline.map(Ce=>Ce[Ce.length-2]))/104,y=(Ce,Oe)=>[Ce*J,i-(356-Oe)*b],T=Js(Al.path,16).slice(0,-1).map(Ce=>y(Ce[0],Ce[1])),V=y(...Al.centre),q=Al.cup,W=(Ce,Oe)=>[Ce/J,356-(i-Oe)/b],ne=[-13*b,13*b],ie=(Ce,Oe)=>Math.max(...ne.map($e=>Math.exp(-Math.pow((Ce-$e)/(5.2*b),4))))*$n((Oe-(i-13*b))/(5*b)),ue=(Ce,Oe,$e)=>{let[tt,Pe]=W(Ce,Oe),De=Math.exp(-Math.pow((tt-q[0])/q[2],2)-Math.pow((Pe-q[1])/q[3],2)),yt=$n((20*b-l(Ce,Math.min(Oe,i)))/(14*b))*$n(($e-.45)/.5)*$n((-tt-2)/26),St=Math.exp(-Math.pow((tt-3)/15,2));return(23-7.4*De+4.4*yt+2.4*St-2.8*Math.pow($e,7))*b},Te=(Ce,Oe,$e)=>{let tt=Math.min(Oe,i-1),Pe=e.edge+1.5*b+7*b*(1-ie(Ce,Oe)),De=Qt(Pe,20*b,$n((l(Ce,Math.min(Oe,i))-6*b)/(8*b)));return Math.max(a(Ce,tt)+1.5,Math.min(De,ue(Ce,Oe,$e)-3.2*b))+1.3*b*Math.pow($e,7)*(1-ie(Ce,Oe))};v("ebony").plate(T,V,ue,Te,(Ce,Oe,$e)=>c(Ce,Oe,$e),22);let Se=-(o(i)+e.edge+.6),Ae=i+2.6*b,Ie=e.edge+4.4*b,Ye=(Ie+Se)/2-1.5*b,st=10*b,Ne=Ce=>u.clone().multiplyScalar(Ce),ft=Nt(0,0,1);ne.forEach(Ce=>{v("steel").tube([c(Ce,Ae,Ie),c(Ce,Ae,Se-.2*b)],1.25*b,10),v("steel").rev(c(Ce,Ae,Ye),ft,u,[[[-st,1.7*b],[-st+.9*b,3*b],[-.6*b,3*b]],[[-.6*b,2.5*b],[.6*b,2.5*b]],[[.6*b,3*b],[st-.9*b,3*b],[st,1.7*b]]],20),[-4.6*b,4.6*b].forEach($e=>{let tt=c(Ce,Ae+3.02*b,Ye+$e),Pe=[];for(let De=0;De<12;De++){let yt=De/12*ui;Pe.push(tt.clone().add(Nt(.8*b*Math.cos(yt),0,.8*b*Math.sin(yt))))}v("hole").fan(tt,Pe)}),v("steel").rev(c(Ce,Ae,Ie),ft,u,[[-1*b,2.2*b],[1*b,2.2*b]],16);let Oe=($e,tt,Pe,De,yt)=>{let St=.8*Pe,Ot=[];[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].forEach(([en,un,Zt])=>{for(let Mn=0;Mn<=5;Mn++){let nn=(Zt+18*Mn)*Math.PI/180;Ot.push([en*(Pe-St)+St*Math.cos(nn),un*(De-St)+St*Math.sin(nn)])}}),v("steel").slab(Ot,[],(en,un,Zt)=>c(Ce+en,$e+un,tt+Zt*yt))};Oe(i-.3*b,Ie,2.3*b,3*b,.6*b),Oe(i-2.4*b,Se-1.05*b,3*b,5.2*b,.7*b),v("steel").box(c(Ce,Ae+.5*b,Se+1.2*b),Ne(2.4*b),Nt(0,.7*b,0),Nt(0,0,2.6*b)),v("cork").box(c(Ce,i-3.2*b,Se-.05*b),Ne(2.9*b),Nt(0,4*b,0),Nt(0,0,.4*b)),v("cork").box(c(Ce,i-4*b,e.edge+.75*b),Ne(4.2*b),Nt(0,4.3*b,0),Nt(0,0,.75*b))})}let ot=[];for(let b=0;b<4;b++){let J=m[b],y=ut[b],T=g(b)*x,V=g(b)*M,q=[],W=[P,s.crown(0,T)+s.nh+J/6],ne=y.rAt(y.x)+J/2,ie=Math.hypot(y.u-W[0],y.v-W[1]),ue=Math.atan2(W[1]-y.v,W[0]-y.u),Te=Math.acos(Math.min(1,ne/ie)),Se=[ue+Te,ue-Te].sort((Pe,De)=>Math.sin(De)-Math.sin(Pe))[0],Ae=Math.sign(Math.cos(Se)*(y.v+ne*Math.sin(Se)-W[1])-Math.sin(Se)*(y.u+ne*Math.cos(Se)-W[0]))||1,Ie=3.4,Ye=Math.round(Ie*14);for(let Pe=Ye;Pe>=0;Pe--){let De=Se+Ae*(Pe/14)*ui,yt=y.x+y.side*(Pe/14)*1.12*J,St=y.rAt(yt)+J/2;q.push(h(yt,y.u+St*Math.cos(De),y.v+St*Math.sin(De)))}let st=G[b],Ne=j[b],ft=q.slice(),Ce,Oe=J/2+.07+.012*J,$e=ft[ft.length-1];if(v("silkPeg").tube([...ft,$e.clone().lerp(st,.55)],Oe,6),it&&je.includes(b))Ce=k(V,L+7*Be,Ge(V)+1.9*Be),q.push(st,Ne,Ce);else{Ce=k(V,L,Ge(V)+J/2);let Pe=L-3.4*ce,De=k(V,Pe,ke(V,Pe)-.4*le);q.push(st,Ne,Ce,De);let yt=(n.silk||sp)[b];yt&&v("silk"+yt).tube([De,Ce,Ce.clone().lerp(Ne,.37)],Oe,8);let St=.75*J+.55*ce,Ot=.05*ce,en=[];for(let Zt=0;Zt<16;Zt++){let Mn=Zt/16*ui,nn=V+St*Math.cos(Mn),Vn=Pe-.9*St+St*Math.sin(Mn);en.push(k(nn,Vn,ke(nn,Vn)+Ot))}v("hole").fan(k(V,Pe-.9*St,ke(V,Pe-.9*St)+Ot),en);let un=.5*J+.5*ce;v("hole").grid([[-1,1].map(Zt=>k(V+Zt*un,Pe-.9*St,ke(V,Pe-.9*St)+Ot)),[-1,1].map(Zt=>k(V+Zt*un,L-1.1*ce,ke(V,L-1.1*ce)+Ot))])}let tt=Ci().tube(q,J/2,8).geometry();ot.push({nut:st,bridge:Ne,fret:Ce,gauge:J,geometry:tt,x:T})}let _t=Rl(),gt=[],At={ebony:"ebony fittings",maple:"bridge",steel:"steel",gold:"fine tuner",brass:"brass",rubber:"endpin tip",gut:"tailgut",cork:"cork",hole:"string holes",parchment:"parchment"};Object.keys(f).forEach(b=>{let J=new Ct(f[b].geometry(),_t[b]);J.name=At[b]||b,J.userData.own=_t[b],gt.push(J)}),ot.forEach((b,J)=>{let y=(n.plain||[]).includes(J)?_t.stringPlain:_t.string,T=new Ct(b.geometry,y);T.name="string "+J,T.userData.own=y,T.userData.string=J,T.userData.keep=!0,b.mesh=T,delete b.geometry,gt.push(T)});let zt=Nt(0,0,0);ot.forEach(b=>zt.add(b.bridge.clone().sub(b.nut).normalize())),zt.normalize();let Vt=zt.clone().cross(u).normalize(),ae=(b,J)=>{let y=ot[b].nut,T=ot[b].bridge;return y.clone().lerp(T,(y.y+J)/(y.y-T.y))},be={strings:ot,along:zt,across:u.clone(),out:Vt,neckUp:d.clone(),neckOut:p.clone(),bowPoints:ot.map((b,J)=>ae(J,n.bow)),stop(b,J){return J?ot[b].nut.clone().lerp(ot[b].bridge,1-Math.pow(2,-J/12)):h(ot[b].x,.6*s.nl,s.crown(0,ot[b].x)+s.nh+.3)},tape(b){let J=ot[1].nut.clone().lerp(ot[1].bridge,1-Math.pow(2,-b/12)).add(ot[2].nut.clone().lerp(ot[2].bridge,1-Math.pow(2,-b/12))).multiplyScalar(.5),y=s.toNeck(-J.y,J.z)[0],T=s.hB(y)-.25,V=[];for(let q=0;q<=12;q++){let W=Qt(-T,T,q/12);V.push(h(W,y,s.crown(y,W)+.12))}return V},bridgeHeight:de,bridgeTop:c(0,A,Y),nut:h(0,0,s.crown(0,0)),fingers:ot[1].nut.clone().lerp(ot[2].bridge,.17),bowing:c(0,(n.bow+A)/2,Y-.3*de),stringLength:ot.map(b=>b.nut.distanceTo(b.bridge))};return{meshes:gt,rig:be,below:Math.max(0,Tt),materials:_t}}var kt=(r,e,t)=>r+(e-r)*t,Or=r=>r<0?0:r>1?1:r,Pi=r=>(r=Or(r),r*r*(3-2*r)),mt=(r,e,t)=>new I(r,e,t),Cl={violin:{name:"Violin bow",hair:650,band:[9,8],stick:[4.3,2.7],rise:[24,12,21.5],frog:{len:46,heel:0,wide:[13.5,9]},button:16,grip:[26,66],head:{nose:18,back:9,wide:10.5},eye:2.7},viola:{name:"Viola bow",hair:645,band:[10,8.5],stick:[4.6,2.9],rise:[25,12.5,22.5],frog:{len:48,heel:5.5,wide:[14.5,9.6]},button:16.5,grip:[27,66],head:{nose:18.5,back:9.5,wide:11.2},eye:2.8},cello:{name:"Cello bow",hair:612,band:[11.5,9.5],stick:[5,3.2],rise:[27.5,14,26],frog:{len:51,heel:7,wide:[15.5,10.5]},button:17,grip:[30,62],head:{nose:20,back:11,wide:12.5},eye:3},french:{name:"French bass bow",hair:585,band:[15,12],stick:[5.9,3.9],rise:[32,19,34],frog:{len:57,heel:9,wide:[19,12.5]},button:21,grip:[34,60],head:{nose:23,back:14,wide:15},eye:3.6},german:{name:"German bass bow",hair:605,band:[15,12],stick:[5.9,3.9],rise:[57,24,36],frog:{len:64,heel:12,wide:[17,12.5],foot:45},button:40,grip:[26,40],head:{nose:23,back:14,wide:15},eye:3.9}},Pl=(r,e)=>r==="bass"?e==="german"?"german":"french":r;function hp(){let r=new mn({color:16250092,roughness:.9,emissive:5723212,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vAcross;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAcross = position.z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vAcross;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ph = vAcross / .23, id = floor(ph), fade = 1. - smoothstep(.25, .6, fwidth(ph));
  float tone = fract(sin(id * 12.9898) * 43758.5453), gap = smoothstep(.0, .22, abs(fract(ph) - .5) * 2. - .62);
  diffuseColor.rgb *= 1. - fade * (.07 * tone + .11 * gap); }`)},r.customProgramCacheKey=()=>"bow-hair",r}function up(){let r=new mn({color:15132906,metalness:.6,roughness:.4,envMapIntensity:1.5,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vTurn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTurn = position.x;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTurn;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ph = vTurn / .5, fade = 1. - smoothstep(.2, .5, fwidth(ph)); diffuseColor.rgb *= 1. - .34 * fade * (.5 + .5 * sin(6.2832 * ph)); }`)},r.customProgramCacheKey=()=>"bow-wire",r}function dp(){let r=new Hn({color:8271897,roughness:.5,clearcoat:.22,clearcoatRoughness:.35,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStick;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStick = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vStick;
float sHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sNoise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + vec2(1., 1.)), u.x), u.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 g = vec2(vStick.x * .22, (vStick.y + vStick.z * 1.7) * 2.6), c = g * vec2(1., 3.);
  c.x += 7.3 * sHash(vec2(floor(c.y), 3.1));                                    // each row of pores starts somewhere else
  vec2 id = floor(c), f = fract(c) - .5;
  float pore = step(.66, sHash(id)) * (1. - smoothstep(.2, .46, abs(f.x))) * (1. - smoothstep(.1, .3, abs(f.y)));
  pore *= 1. - smoothstep(.3, .7, max(fwidth(c.x), fwidth(c.y)));
  diffuseColor.rgb *= (.92 + .14 * sNoise(vec2(vStick.x * .03, (vStick.y + vStick.z) * .4))) * (1. - .16 * pore); }`)},r.customProgramCacheKey=()=>"bow-stick",r}function pp(){let r=new Hn({color:15922416,roughness:.3,clearcoat:1,clearcoatRoughness:.12,emissive:6975338,side:Dt});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPearl;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPearl = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPearl;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 q = vPearl * vec3(.55, 1.3, 1.1) + .25 * normalize(vViewPosition);          // the colours shift as it turns
  float a = sin(q.x * 1.9 + 2.1 * sin(q.z * 1.3 + q.y)), b = sin(q.x * 1.1 - 1.7 * sin(q.z * 2.1) + 1.3);
  diffuseColor.rgb *= vec3(1. - .1 * (.5 + .5 * b), 1. - .12 * (.5 + .5 * a), 1. - .14 * (.5 - .5 * a)); }`)},r.customProgramCacheKey=()=>"bow-pearl",r}function fp(){let r=e=>new mn({side:Dt,...e});return{stick:dp(),ebony:new Hn({color:1117709,roughness:.44,clearcoat:.2,clearcoatRoughness:.45,side:Dt}),silver:r({color:15856371,metalness:.4,roughness:.28,envMapIntensity:1.6}),wire:up(),leather:r({color:1709331,roughness:.8}),pearl:pp(),plug:r({color:13481098,roughness:.7}),ivory:r({color:15919832,roughness:.5}),hair:hp()}}function Fr(r){let e=Cl[r]||Cl.violin,t=e.hair,n=e.frog,[i,s]=e.stick,[a,o,l]=e.rise,c={},h=he=>c[he]=c[he]||Ci(),u=mt(1,0,0),d=mt(0,1,0),p=mt(0,0,1),f=.47*t,v=he=>he<=0?a:he<f?kt(a,o,Pi(he/f)):o+(l-o)*Math.pow((he-f)/(t-f),2.2),m=he=>kt(i,s,Math.pow(Or(he/t),1.4)),g=-(n.len+2.5),x=(he,ye,Fe)=>{let Le=[];for(let ke=0;ke<=Fe;ke++){let ge=kt(he,ye,ke/Fe);Le.push(mt(ge,v(ge),0))}return Le};h("stick").tube(x(0,t-5,72),he=>m(kt(0,t-5,he)),16);{let he=i/Math.cos(Math.PI/8),ye=(Le,ke)=>{let ge=Math.PI/8+ke*Math.PI/4;return mt(Le,a+he*Math.sin(ge),he*Math.cos(ge))};for(let Le=0;Le<8;Le++)h("stick").grid([[ye(g,Le),ye(g,Le+1)],[ye(.2,Le),ye(.2,Le+1)]]);let Fe=Le=>{let ke=[];for(let ge=0;ge<8;ge++)ke.push(ye(Le,ge));return ke};h("stick").fan(mt(.2,a,0),Fe(.2))}let _=a-i,M=(n.foot?.09:.26)*_,A=n.wide[0]/2,S=n.foot||n.len,P;if(n.foot){let he=[[1.5,-.6],[-n.foot+n.heel,-.6],[-n.foot-.1*n.heel,-.6,-n.foot-.6,.35*n.heel,-n.foot-1,n.heel],[-n.foot-2,.5*_,-n.len,.62*_,-n.len,_],[-2,_],[-.16*n.len,.8*_,-.2*n.len,.25*_,0,.09*_],[1.5,.09*_]];P=ye=>kt(n.wide[0],n.wide[1],Or(ye/_))/2,h("ebony").slab(Js(he,22),[],(ye,Fe,Le)=>mt(ye,Fe,Le*P(Fe))),h("silver").box(mt(-2.2,(M-.9)/2+.15,0),u.clone().multiplyScalar(3.9),d.clone().multiplyScalar((M+.9)/2+.3),p.clone().multiplyScalar(A+.35))}else{let ye=.586*i,Fe=i+.25,Le=_+ye,ke=.414*i,ge=13,Ge=1.1;P=Ke=>{let ut=Or((Ke- -.6)/(Le- -.6)),je=Or(1-(Ke- -.6)/Ge);return kt(A,Fe,Pi(ut))-.035*A*Math.sin(Math.PI*ut)-Ge*(1-Math.sqrt(1-je*je))};let qe=-.27*n.len,He=-.6,nt=.56*_,xt=.1*n.len,Lt=.1*_,et=n.heel,$=Ke=>et&&Ke<-n.len+et?-.6+et-Math.sqrt(Math.max(0,et*et-Math.pow(Ke+n.len-et,2))):-.6,Tt=Ke=>Ke>=-xt?M:nt-(nt-M)*Math.sqrt(Math.max(0,1-Math.pow((Ke+xt)/(qe+xt),2))),Bt=Ke=>nt+(_-Lt-nt)*Math.sqrt(Math.max(0,1-Math.pow((Ke-He)/(qe-He),2))),dt=(Ke,ut,je,it)=>{let Be=[],ot=[],_t=[],gt=[[],[],[]];Ke.forEach(At=>{let zt=ut(At),Vt=it?Le:je(At),ae=[],be=[];for(let b=0;b<=ge;b++){let J=kt(zt,Vt,Math.pow(b/ge,1.8)),y=P(J);ae.push(mt(At,J,-y)),be.push(mt(At,J,y))}Be.push(ae),ot.push(be),_t.push([ae[0],be[0]].map(b=>b.clone())),it?(gt[0].push([ae[ge].clone(),mt(At,_,-ke)]),gt[1].push([mt(At,_,-ke),mt(At,_,ke)]),gt[2].push([mt(At,_,ke),be[ge].clone()])):gt[1].push([ae[ge].clone(),be[ge].clone()])}),[Be,ot,_t,...gt].forEach(At=>{At.length>1&&h("ebony").grid(At)}),[0,Ke.length-1].forEach(At=>h("ebony").grid(Be[At].map((zt,Vt)=>[zt.clone(),ot[At][Vt].clone()])))},Xt=(Ke,ut,je,it)=>{let Be=[];for(let ot=0;ot<=je;ot++){let _t=ot/je;Be.push(kt(Ke,ut,it?it(_t):_t))}return Be},jt=et?[...Xt(-n.len,-n.len+et,10,Ke=>1-Math.cos(Ke*Math.PI/2)),...Xt(-n.len+et,qe,4).slice(1)]:Xt(-n.len,qe,4);dt(jt,$,()=>_,!0),dt([...Xt(qe,-xt,18,Ke=>1-Math.cos(Ke*Math.PI/2)),0],()=>-.6,Tt,!1),dt(Xt(qe,He,18,Ke=>1-Math.cos(Ke*Math.PI/2)),Bt,()=>_,!0);{let Ke=-.8999999999999999,ut=M+.35,je=A+.3,it=Math.min(.45*(ut-Ke),.42*je),Be=.6,ot=[],_t=(be,b,J,y,T)=>{for(let V=0;V<=6;V++){let q=kt(y,T,V/6);ot.push([be+J*Math.cos(q),b+J*Math.sin(q)])}};_t(je-Be,Ke+Be,Be,-Math.PI/2,0),_t(je-it,ut-it,it,0,Math.PI/2),_t(-je+it,ut-it,it,Math.PI/2,Math.PI),_t(-je+Be,Ke+Be,Be,Math.PI,1.5*Math.PI);let gt=be=>ot.map(b=>mt(be,b[1],b[0])),At=.75,zt=(Ke+ut)/2,Vt=(ut-Ke)/2,ae=be=>ot.map(b=>mt(be,zt+(b[1]-zt)*(1-At/Vt),b[0]*(1-At/je)));h("silver").grid([gt(-xt),gt(.5)],!0).grid([gt(.5),ae(.5)],!0).fan(mt(-xt,zt,0),gt(-xt)),h("ebony").grid([ae(.5),ae(-.6)],!0).fan(mt(-.6,zt,0),ae(-.6))}if([1,-1].forEach(Ke=>h("silver").box(mt((He-n.len)/2,Le+.04,Ke*(Fe+.02)),u.clone().multiplyScalar((n.len+He)/2),d.clone().multiplyScalar(.2),p.clone().multiplyScalar(.16))),et){let Ke=[],ut=(je,it,Be,ot)=>{let _t=P(Math.max(-.6,it))+.03;Ke.push([mt(je+.1*Be,it+.1*ot,-_t),mt(je+.1*Be,it+.1*ot,_t)])};for(let je=0;je<=4;je++)ut(kt(-n.len+2.3*et,-n.len+et,je/4),-.6,0,-1);for(let je=1;je<=10;je++){let it=je/10*Math.PI/2;ut(-n.len+et-et*Math.sin(it),-.6+et-et*Math.cos(it),-Math.sin(it),-Math.cos(it))}for(let je=1;je<=4;je++)ut(-n.len,kt(-.6+et,Math.max(-.6+et,.5*_),je/4),-1,0);h("silver").grid(Ke)}if(!et){let Ke=[];for(let je=0;je<=6;je++){let it=kt(-.6599999999999999,.62*_,je/6);Ke.push([P(Math.max(-.6,it))+.04,it])}let ut=[...Ke,...Ke.slice().reverse().map(je=>[-je[0],je[1]])];h("silver").slab(ut,[],(je,it,Be)=>mt(-n.len-(Be>0?.12:-.1),it,je))}}let G=S-.07*S-(n.heel?n.heel:0),j=.16*S,O=G-.07*S-.2;h("pearl").box(mt(-(j+O)/2,-.75,0),u.clone().multiplyScalar((O-j)/2),d.clone().multiplyScalar(.22),p.clone().multiplyScalar(.62*A)),h("silver").box(mt(-(S-.07*S-(n.heel?n.heel:0)),-.75,0),u.clone().multiplyScalar(.07*S),d.clone().multiplyScalar(.12),p.clone().multiplyScalar(A-.5));let D=n.foot?[-.52*n.len,.42*_]:[-.54*n.len,.5*_],X=P(D[1]),K=P(D[1]+.5)-P(D[1]-.5);[1,-1].forEach(he=>{let ye=mt(0,-K,he).normalize(),Fe=mt(D[0],D[1],he*(X-.12));h("silver").rev(Fe,ye,u,[[0,1.36*e.eye],[.3,1.36*e.eye],[.34,1.26*e.eye]],28),h("pearl").rev(Fe,ye,u,[[.3,e.eye],[.46,e.eye],[.56,.7*e.eye],[.6,0]],24)});let H=mt(g,a,0),N=mt(-1,0,0),B=1.12*i,Q=e.button;n.foot?(h("silver").rev(H,N,d,[[0,B],[.12*Q,B]],20),h("ebony").rev(H,N,d,[[.12*Q,.96*B],[.5*Q,.86*B],[.6*Q,.7*B],[.7*Q,.86*B]],20),h("silver").rev(H,N,d,[[.7*Q,B],[.8*Q,B]],20),h("ebony").rev(H,N,d,[[.8*Q,.96*B],[.97*Q,.9*B],[Q,.5*B],[Q,0]],20)):(h("silver").rev(H,N,d,[[[0,B],[.27*Q,B]],[[.27*Q,.9*B],[.3*Q,.9*B]]],24),h("ebony").rev(H,N,d,[[.3*Q,.97*B],[.7*Q,.97*B]],24),h("silver").rev(H,N,d,[[[.7*Q,.9*B],[.73*Q,.9*B]],[[.73*Q,B],[.96*Q,B],[Q,.86*B]]],24),h("pearl").rev(H,N,d,[[Q,.5*B],[Q+.25,.42*B],[Q+.3,0]],16));let[ee,de]=e.grip;if(ee&&h("leather").tube(x(1,ee,12),he=>m(kt(1,ee,he))+.5+.22*Math.sin(Math.PI*he),16),de){let he=ee+.5,ye=ee+de;h("wire").tube(x(he,ye,24),Fe=>m(kt(he,ye,Fe))+.32,16)}let ve=e.head,re=ve.nose,pe=ve.back,Ee=l+s,me=l-s,fe=.45*s+.7,R=Ee+fe,E=me-.4,Y=.05*R,F=-.75*pe,U=F-1.5*pe,Z=.46*re,w=.15,z=he=>Pi((he-E)/1.2),k=he=>F-(F-U)*(1-Math.pow(1-Math.pow(Math.min(1,he/E),2.2),1/2.2))-.9*pe*z(he),oe=he=>kt(re,Z,Math.pow(he/R,.8))-(he>R-Y?Y*(1-Math.sqrt(Math.max(0,1-Math.pow((he-(R-Y))/Y,2)))):0),L=he=>(he<0?v(t+he)-l:0)-fe*Pi((Z-he)/(Z-.8*U)),te=he=>{let ye=kt(ve.wide/2,1.04*s,Pi(he/(.8*E)));return he>R-s&&(ye*=Math.sqrt(Math.max(0,1-Math.pow((he-(R-s))/s,2)))),ye},se=re-F,le=10,Re=(he,ye=0,Fe=0)=>{let Le=k(he)-ye,ke=oe(he)+ye*1.6,ge=te(he)+ye,Ge=he*(1-w/R)+w-Fe,qe=ke-Le,He=(Ke,ut)=>{let je=kt(Le,ke,Ke);return mt(t+je,Ge+L(je)*(he/R),ut)},nt=z(he),xt=kt(.62,.1,nt)*ge,Lt=kt(.1,.36,nt),et=ge*kt(1,.86,nt),$=kt(.9,2.3,Pi(he/R)),Tt=Math.min(.22,.5*ge),Bt=kt(.46*se,.3*se,Pi(he/(.5*R))),dt=Math.max(Lt+.05,1-Bt/qe),Xt=Math.max(dt+.02,1-$/qe),jt=Math.min(.92*ge,Tt+.85*$);return[He(0,xt),He(Lt,et),He(dt,ge),He(Xt,jt),He(1,Tt),He(1,-Tt),He(Xt,-jt),He(dt,-ge),He(Lt,-et),He(0,-xt)]};{let he=[];for(let Le=0;Le<=34;Le++)he.push(Re(R*Math.sin(Math.PI/2*(Le/34))));[[0,1],[1,2,3],[3,4],[4,5],[5,6],[6,7,8],[8,9],[9,0]].forEach(Le=>h("stick").grid(he.map(ke=>Le.map(ge=>ke[ge].clone())))),h("stick").fan(he[34][0].clone().lerp(he[34][4],.5),he[34]);let Fe=(Le,ke,ge)=>{let Ge=Re(0,.2,ke),qe=Re(0,.2,ge),He=mt(t+(F+re)/2,w-ge,0);for(let nt=0;nt<le;nt++)h(Le).grid([[Ge[nt].clone(),Ge[(nt+1)%le].clone()],[qe[nt].clone(),qe[(nt+1)%le].clone()]]);h(Le).fan(He,qe)};Fe("ebony",0,.4),Fe("ivory",.4,1.35),h("plug").box(mt(t+F+.34*se/2+2.2,w-1.38,0),u.clone().multiplyScalar(.17*se),d.clone().multiplyScalar(.06),p.clone().multiplyScalar(.36*ve.wide))}{let he=Math.max(e.band[0]/2,n.wide[0]/2-.7),ye=e.band[1]/2,Fe=.24,Le=-2,ke=t+F+2.3,ge=(He,nt)=>[mt(He,-Fe,-nt),mt(He,-Fe,nt),mt(He,Fe,nt),mt(He,Fe,-nt)],Ge=ge(Le,he),qe=ge(ke,ye);for(let He=0;He<4;He++)h("hair").grid([[Ge[He],Ge[(He+1)%4]],[qe[He],qe[(He+1)%4]]])}let ce=fp(),Me=new cn;Me.name=e.name,Object.keys(c).forEach(he=>{let ye=new Ct(c[he].geometry(),ce[he]);ye.name=he,Me.add(ye)});let Ve=-g+Q,Je=t+re;return Me.userData.bow={kind:r,name:e.name,hair:t,band:e.band,back:Ve,front:Je,total:Ve+Je,rise:e.rise,height:Math.max(a,l)+i,frogWide:n.wide[0]},Me.userData.dispose=()=>{Me.children.forEach(he=>he.geometry.dispose()),Object.values(ce).forEach(he=>he.dispose())},Me}var Ze=(r,e,t)=>r+(e-r)*t,Wt=r=>r<0?0:r>1?1:r,Ht=r=>(r=Wt(r),r*r*r*(r*(6*r-15)+10)),$s=(r,e,t)=>{let n=1-t,i=n*n*n,s=3*n*n*t,a=3*n*t*t,o=t*t*t;return[i*r[0]+s*e[0]+a*e[2]+o*e[4],i*r[1]+s*e[1]+a*e[3]+o*e[5]]},Il={violin:{name:"Violin",length:356,outline:[[15,0],[35,.5,52,5,64,16],[76,27,84,44,84,63],[84,80,78.5,94,72.8,106],[70.6,113.5,71.6,122.6,77.8,123.4],[77.2,129.9],[71.5,130.7,61.5,134.6,58.3,147],[55,157,54.5,172,57,184],[60.5,201,79,205.4,89.4,206.8],[89.8,213.6],[85.6,214.2,83,219.5,84.6,226.5],[87.6,240,104,262,104,288],[104,318,86,343,55,352],[38,356,18,356,0,356]],ribs:[28.5,30],archTop:15.5,archBack:15,edge:4,overhang:2.5,plate:3,scoop:.7,button:[10.5,12],neck:{length:130,overstand:6,tilt:6.3,width:[33,24],thick:[14.5,13],heel:24},board:{length:270,end:42.5,edge:[4.5,5.2],radius:[42,42],relief:.6,corner:.8},nut:[6,1],finish:{varnish:"#bc6a26",grain:[.8,2.3],flame:[8.5,.27,.86],purfling:[3.6,1.5,.5],shade:18},head:{length:109,box:[25.5,26,.12,19.5],wall:[5.2,4.2],depth:20.5,floor:5,chin:9,front:4,r0:24,turns:2.3,eye:[4.3,42],narrow:12.5,edge:1.1,flute:1.4},setup:{bridge:195,after:55,bow:170,spans:[16.4,33.6,25.5],clear:[5.5,3.5],gauge:[1.05,.95,.8,.4],bridgeFit:{kind:"low",edge:1,thick:[4.4,1.3]},pegs:{at:[18,47,61,32],side:[-1,-1,1,1],wind:[-5.5,-4,4,5.5],scale:1},tail:{top:4.5,end:6.5,width:[39.5,18],thick:[3,5.5],fret:1.5,gut:3,gutR:.9},saddle:[35,5.5,3.6],tuners:[3],tunerKind:"lever",chinrest:1,plain:[3],end:{kind:"button",r:8.3}},fhole:{line:[[[24.3,165],[24,157.5],[30.5,154],[35,160]],[[35,160],[39,165.5],[39.5,181],[41,195]],[[41,195],[42.5,209],[42.5,225],[46.5,231.5]],[[46.5,231.5],[51,238.5],[57.6,238],[57,230]]],width:[1,2.6],eyes:[[24.2,165.4,3.7],[57.2,229.6,5.4]],shrink:[.93,.955,-1.3],notches:[[[37.6,193.85],[35.75,195],[37.6,196.15]],[[44.7,194.05],[46.55,195.2],[44.7,196.35]]]}},viola:{name:"Viola",length:406,outline:[[17,0],[43,.5,64,5.5,78,18],[92,31,99.5,50,99.5,72],[99.5,91,93.2,107.5,86.6,121],[84.2,130,85.4,139.7,92.6,140.6],[91.9,148],[85.2,148.9,75.5,153.5,72.4,168],[69,179.5,68.5,196,70.5,210],[74.2,229,94.5,234,106.8,235.6],[107.2,243.2],[102.4,243.9,99.6,250,101.4,258],[105,274,124.5,299,124.5,328.5],[124.5,362.5,103,391,66,401.5],[46,406,22,406,0,406]],ribs:[38,40],archTop:19,archBack:18,edge:4.4,overhang:2.8,plate:3.2,scoop:.8,button:[12.5,14],neck:{length:148,overstand:7.5,tilt:6.5,width:[36,25.5],thick:[16.5,14.5],heel:28},board:{length:305,end:47,edge:[4.8,5.6],radius:[44,46],relief:.7,corner:.9},nut:[6.5,1.1],finish:{varnish:"#8e4a22",grain:[.9,2.6],flame:[9.5,.25,.86],purfling:[3.9,1.65,.55],shade:21},head:{length:130,box:[29.5,31.5,.16,24.5],wall:[6,5],depth:25,floor:5.8,chin:11,front:4.5,r0:29,turns:2.3,eye:[5,50],narrow:15.5,edge:1.25,flute:1.7},setup:{bridge:222,after:62,bow:192,spans:[17.4,37.5,29],clear:[6.5,4.5],gauge:[1.65,1.22,.98,.76],bridgeFit:{kind:"low",edge:1.3,thick:[5.2,1.6]},pegs:{at:[21.5,56,72.6,38],side:[-1,-1,1,1],wind:[-6.3,-4.6,4.2,6.3],scale:1.27},tail:{top:5,end:7,width:[45,20],thick:[3.3,6],fret:1.7,gut:3.4,gutR:1},saddle:[38,6,4],tuners:[3],tunerKind:"lever",chinrest:1.14,end:{kind:"button",r:9}},fhole:{line:[[[29.9,187.8],[29.6,179.3],[37.2,175.3],[42.4,182.1]],[[42.4,182.1],[47.1,188.4],[47.7,206],[49.5,222]],[[49.5,222],[51.2,238],[51.2,256.2],[55.9,263.6]],[[55.9,263.6],[61.2,271.6],[68.9,271],[68.2,261.9]]],width:[1.1,2.9],eyes:[[29.8,188.3,4.3],[68.4,261.4,6.2]],shrink:[.95,.96,-1,.86],notches:[[[45.5,220.7],[43.4,222],[45.5,223.3]],[[53.8,220.9],[55.9,222.2],[53.8,223.5]]]}},cello:{name:"Cello",length:755,outline:[[23,0],[60,1.5,100,11.5,128,35.5],[154,58.5,170,93,170,134],[170,170,160,201,148.5,224],[144,239,146,260.4,157.6,262],[156.4,273],[144,274.6,127.5,283,122.5,311],[115.5,333,115.5,365,119.5,391],[126.5,427,165,438,185.6,440.5],[186.4,451.5],[178,452.6,173,464,176,480],[182.5,510,220,556,220,611],[220,674,181.5,727,116.5,746.5],[80,755,38,755,0,755]],ribs:[113,118],archTop:27,archBack:26,edge:5,overhang:3.6,plate:4.5,scoop:1.2,button:[16,22],neck:{length:280,overstand:20,tilt:9,width:[45.5,31.5],thick:[24,20],heel:60},board:{length:580,end:61,edge:[7,9],radius:[68,72],relief:1.2,corner:1.3},nut:[9,1.5],finish:{varnish:"#ad5e26",grain:[1.3,3],flame:[17,.22,.74],purfling:[5.2,2,.6],shade:34},head:{length:200,box:[41,48,.16,31],swell:22,wall:[9,7],depth:42,floor:9,chin:18,front:8,r0:39,turns:2.3,eye:[7,68],narrow:22,edge:2,flute:2.6},setup:{bridge:405,after:118,bow:358,spans:[22.5,48,42],clear:[8,5.5],gauge:[2.4,2,1.6,1.25],bridgeFit:{kind:"tall",edge:6,thick:[11,2.6]},pegs:{at:[32,84,110,58],side:[-1,-1,1,1],wind:[-8.4,-6,5.4,8.4],scale:1.8},tail:{top:9,end:14,width:[70,33],thick:[5,9],fret:2.6,gut:6,gutR:1.5,flare:.25},saddle:[56,9,6],tuners:[0,1,2,3],tunerKind:"screw",end:{kind:"pin",plug:[15,11,28],rod:[4,140],tip:"point"}},fhole:{line:[[[48.8,355.4],[48.3,343.1],[61.4,337.3],[70.3,347.1]],[[70.3,347.1],[78.4,356.3],[79.5,381.8],[82.6,405]],[[82.6,405],[85.5,428.2],[85.5,454.6],[93.6,465.3]],[[93.6,465.3],[102.7,476.9],[115.9,476.1],[114.7,462.9]]],width:[1.9,3.6],eyes:[[48.7,356.2,7.1],[115,462.3,10.4]],notches:[[[77.6,402],[73.2,405],[77.6,408]],[[87.7,402.3],[92.1,405.3],[87.7,408.4]]]}},bass:{name:"Bass",length:1110,outline:[[31,0],[33.5,10,52,20,70,30],[124,60,255,190,255,314],[255,368,239,406,226,432],[220,452,222.5,469.4,238,471.5],[236.4,487.5],[218,490,195,500,190,528],[181,554,181,590,187,618],[197,668,254,685,283.5,689],[284.5,705],[272,706.5,264,722,267.5,744],[276,784,330,828,330,898],[330,986,271,1066,171,1097],[116,1110,56,1110,0,1110]],ribs:[150,205],breakAt:250,archTop:42,archBack:22,edge:7.5,overhang:5,plate:5,scoop:1.6,back:"round",button:[30,40],neck:{length:450,overstand:32,tilt:10.5,width:[60.5,42],thick:[36,30],heel:92},board:{length:880,end:78,edge:[10,12],radius:[85,95],relief:2,corner:1.8},nut:[13,2.2],finish:{varnish:"#763d1c",grain:[1.6,4],flame:[27,.18,.64],purfling:[7.6,2.7,.82],shade:55},head:{length:300,box:[58,68,.16,48],swell:30,wall:[14,12],depth:62,floor:15,chin:26,front:12,r0:48,turns:2.3,eye:[9,96],narrow:32,edge:3,flute:4},setup:{bridge:610,after:150,bow:532,spans:[30,78,62],clear:[11,7],gauge:[4,3.3,2.7,2.2],bridgeFit:{kind:"tall",edge:9,thick:[20,5]},machines:{at:[42,132,177,87],side:[-1,-1,1,1],wind:[-12,-8,8,12]},tail:{top:14,end:44,width:[105,46],thick:[7,13],fret:3.6,gut:9,gutR:2.6,flare:.25},saddle:[80,14,9],tuners:[],end:{kind:"pin",plug:[22,16,34],rod:[5,150],tip:"crutch",crutch:[14,38]}},fhole:{line:[[[72.4,540.2],[71.7,522.9],[91,514.7],[104.3,528.6]],[[104.3,528.6],[116.3,541.5],[117.8,577.4],[122.4,610]],[[122.4,610],[126.7,642.6],[126.7,679.8],[138.7,694.9]],[[138.7,694.9],[152.2,711.2],[171.9,710],[170.1,691.4]]],width:[3.2,6.6],eyes:[[72.2,541.4,10.6],[170.5,690.4,15.4]],notches:[[[114.8,605.6],[108.2,610],[114.8,614.4]],[[130.2,606],[136.8,610.4],[130.2,614.8]]]}}},di=["violin","viola","cello","bass"];function mp(r,e,t=[]){let n=[{w:r[0][0],y:r[0][1]}],i=r[0];for(let s=1;s<r.length;s++){let a=r[s],o=i.slice(-2);if(a.length===2){let l=Math.max(6,Math.ceil(Math.hypot(a[0]-o[0],a[1]-o[1])/e));for(let c=1;c<=l;c++)n.push({w:Ze(o[0],a[0],c/l),y:Ze(o[1],a[1],c/l)})}else{let l=0,c=o;for(let u=1;u<=12;u++){let d=$s(o,a,u/12);l+=Math.hypot(d[0]-c[0],d[1]-c[1]),c=d}let h=Math.max(4,Math.ceil(l/e));for(let u=1;u<=h;u++){let d=$s(o,a,u/h);n.push({w:d[0],y:d[1]})}}i=a}for(let s=1;s<n.length;s++)n[s].y=Math.max(n[s].y,n[s-1].y);return n[n.length-1].w=0,t.forEach(s=>{let a=n.findIndex(o=>o.y>=s);if(a>0&&n[a].y-s>1e-6){let o=n[a-1],l=n[a],c=(s-o.y)/(l.y-o.y);n.splice(a,0,{w:Ze(o.w,l.w,c),y:s})}}),n}function sh(r){let e=r.length-1,t=new Float64Array(e),n=new Float64Array(e),i=new Float64Array(e),s=new Float64Array(e),a=new Float64Array(e);for(let o=0;o<e;o++){t[o]=r[o][0],n[o]=r[o][1],i[o]=r[o+1][0]-t[o],s[o]=r[o+1][1]-n[o];let l=i[o]*i[o]+s[o]*s[o];a[o]=l>0?1/l:0}return(o,l)=>{o<0&&(o=-o);let c=1/0;for(let h=0;h<e;h++){let u=o-t[h],d=l-n[h],p=(u*i[h]+d*s[h])*a[h];p=p<0?0:p>1?1:p;let f=u-i[h]*p,v=d-s[h]*p,m=f*f+v*v;m<c&&(c=m)}return Math.sqrt(c)}}function gp(r,e,t){let i=new Float64Array(241),s=1;for(let c=0;c<=240;c++){let h=c/240*e;for(;s<r.length-1&&r[s].y<h;)s++;let u=r[s-1],d=r[s],p=d.y>u.y?Wt((h-u.y)/(d.y-u.y)):1;i[c]=Ze(u.w,d.w,p)}let a=.03*240,o=Math.ceil(a*3),l=new Float64Array(241);for(let c=0;c<=240;c++){let h=0,u=0;for(let d=-o;d<=o;d++){let p=i[Math.min(240,Math.max(0,c+d))],f=Math.exp(-(d*d)/(2*a*a));h+=p*f,u+=f}l[c]=Math.max(1,h/u-t)}return c=>{let h=Wt(c/e)*240,u=Math.min(239,Math.floor(h));return Ze(l[u],l[u+1],h-u)}}function ah(r,e,t,n,i){let s=i.edge/2,a=[0,.12,.3,.55,.8,1,1.3,1.8,2.6,3.8,5.5].map(D=>D*s),o=a.length,l=i.columns||41,c=2*o+l,h=r.length,u=a[o-1],d=(D,X)=>{let K=Math.min(u,.45*D),H=K/u;return X<o?-(D-a[X]*H):X>=c-o?D-a[c-1-X]*H:Ze(-(D-K),D-K,(X-o+1)/(l+1))},p=[],f=[],v=[],m=[],g=new Float64Array(h*c),x=new Int32Array(h*c),_=i.back?-1:1,M=i.base||(()=>0),A=i.finish||(()=>[-1,1,1]),S=(D,X,K)=>{f.push(Math.abs(D),X),v.push(...i.mask?i.mask(D,X):[0,0]),m.push(...K)};for(let D=0;D<h;D++){let{y:X,w:K}=r[D];for(let H=0;H<c;H++){let N=d(K,H),B=D===0||D===h-1||H===0||H===c-1?0:e(N,X);g[D*c+H]=B,p.push(N,-X,M(X)+_*t(N,X,B)),S(N,X,A(N,X,B))}}let P=h*c;for(let D=0;D<h;D++){let{y:X,w:K}=r[D];for(let H=0;H<c;H++){let N=D*c+H;if(g[N]<1e-4){x[N]=N;continue}x[N]=P++;let B=d(K,H),Q=A(B,X,g[N]);p.push(B,-X,M(X)+_*n(g[N])),S(B,X,[-1-g[N],Q[1],Q[2]])}}let G=[],j=i.overhang+3*s;for(let D=0;D<h-1;D++)for(let X=0;X<c-1;X++){let K=D*c+X,H=K+1,N=K+c,B=N+1;if(i.back?G.push(K,H,N,H,B,N):G.push(K,N,H,H,N,B),Math.min(g[K],g[H],g[N],g[B])<j){let Q=x[K],ee=x[H],de=x[N],ve=x[B];i.back?G.push(Q,de,ee,ee,de,ve):G.push(Q,ee,de,ee,ve,de)}}let O=new Et;return O.setAttribute("position",new Xe(p,3)),O.setAttribute("uv",new Xe(f,2)),O.setAttribute("uv1",new Xe(v,2)),O.setAttribute("finish",new Xe(m,3)),O.setIndex(G),O.computeVertexNormals(),O}function vp(r,e){let t=r.attributes.position.count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n.set(e,i*3);return r.setAttribute("finish",new an(n,3)),r}function lh(){let r=[],e=[],t=[],n=(i,s,a,o,l,c,h,u,d)=>{let p=s[0]-i[0],f=s[1]-i[1],v=s[2]-i[2],m=a[0]-i[0],g=a[1]-i[1],x=a[2]-i[2],_=f*x-v*g,M=v*m-p*x,A=p*g-f*m;if(_*o[0]+M*o[1]+A*o[2]<0){let S=s;s=a,a=S,S=l,l=c,c=S,S=u,u=d,d=S}r.push(...i,...s,...a),e.push(...o,...l,...c),h&&t.push(...h,...u,...d)};return{tri:n,quad(i,s,a,o,l,c,h,u,d,p,f,v){n(i,s,a,l,c,h,d,p,f),n(i,a,o,l,h,u,d,f,v)},geometry(i){let s=new Et;return s.setAttribute("position",new Xe(r,3)),s.setAttribute("normal",new Xe(e,3)),t.length&&s.setAttribute("uv",new Xe(t,2)),i?vp(s,i):s}}}function _p(r,e,t){let n=[],i=t*.2;return r.forEach(s=>{let a=s.w,o=!1;for(;a>0;){if(e(a,s.y)>=t){o=!0;break}a-=i}if(!o){if(e(0,s.y)<t)return;a=0}let l=a,c=Math.min(s.w,a+i);for(let u=0;u<16;u++){let d=(l+c)/2;e(d,s.y)>=t?l=d:c=d}let h=n[n.length-1];(!h||Math.hypot(l-h[0],s.y-h[1])>t*.12)&&n.push([l,s.y])}),n}function xp(r,e){let t=[0];for(let l=1;l<r.length;l++)t.push(t[l-1]+Math.hypot(r[l][0]-r[l-1][0],r[l][1]-r[l-1][1]));let n=r.map((l,c)=>[l[0],l[1],t[c]]);for(let l=r.length-1;l>=0;l--)r[l][0]>1e-6&&n.push([-r[l][0],r[l][1],t[l]]);let i=n.length,s=l=>n[(l+i)%i],a=l=>{let c=s(l),h=s(l+1),u=h[0]-c[0],d=-(h[1]-c[1]),p=Math.hypot(u,d)||1;return[-d/p,u/p]},o=lh();for(let l=0;l<i;l++){let c=s(l),h=s(l+1),u=a(l),d=a(l-1),p=a(l+1),f=(g,x)=>{if(g[0]*x[0]+g[1]*x[1]<.82)return[u[0],u[1],0];let _=g[0]+x[0],M=g[1]+x[1],A=Math.hypot(_,M)||1;return[_/A,M/A,0]},v=f(d,u),m=f(u,p);o.quad([c[0],-c[1],0],[h[0],-h[1],0],[h[0],-h[1],-e(h[1])],[c[0],-c[1],-e(c[1])],v,m,m,v,[0,c[2]],[0,h[2]],[e(h[1]),h[2]],[e(c[1]),c[2]])}return o.geometry([-1,1,1])}function yp(r){if(r.shrink){let[g,x,_=0,M=1]=r.shrink,A=r.line[1][3],S=P=>[A[0]+(P[0]-A[0])*g*M+_,A[1]+(P[1]-A[1])*g];r={...r,shrink:null,line:r.line.map(P=>P.map(S)),eyes:r.eyes.map(P=>[...S(P),P[2]*g*x]),notches:r.notches.map(P=>P.map(S))}}let e=[];r.line.forEach((g,x)=>{for(let _=x?1:0;_<=16;_++)e.push($s(g[0],[...g[1],...g[2],...g[3]],_/16))});let t=[0];for(let g=1;g<e.length;g++)t.push(t[g-1]+Math.hypot(e[g][0]-e[g-1][0],e[g][1]-e[g-1][1]));let n=t[t.length-1],i=t.map(g=>{let x=Wt((Math.min(g,n-g)/n-.07)/.4);return r.width[0]+r.width[1]*x*x*(3-2*x)}),s=r.notches.map(g=>(g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[2][0]-g[0][0])*(g[1][1]-g[0][1])<0?[g[0],g[2],g[1]]:g),a=(g,x)=>{let _=1/0;for(let M=0;M<e.length-1;M++){let A=e[M],S=e[M+1],P=S[0]-A[0],G=S[1]-A[1],j=Wt(((g-A[0])*P+(x-A[1])*G)/(P*P+G*G)),O=Math.hypot(g-A[0]-P*j,x-A[1]-G*j)-Ze(i[M],i[M+1],j);O<_&&(_=O)}return r.eyes.forEach(M=>{_=Math.min(_,Math.hypot(g-M[0],x-M[1])-M[2])}),s.forEach(M=>{let A=-1/0;for(let S=0;S<3;S++){let P=M[S],G=M[(S+1)%3],j=G[0]-P[0],O=G[1]-P[1],D=Math.hypot(j,O);A=Math.max(A,((g-P[0])*O-(x-P[1])*j)/D)}_=Math.min(_,A)}),_},o=1/0,l=-1/0,c=1/0,h=-1/0,u=(g,x,_)=>{o=Math.min(o,g-_),l=Math.max(l,g+_),c=Math.min(c,x-_),h=Math.max(h,x+_)};e.forEach((g,x)=>u(g[0],g[1],i[x])),r.eyes.forEach(g=>u(g[0],g[1],g[2]));let d=.09*(h-c),p=r.eyes[1],f=r.line[3][0],v=Math.hypot(p[0]-f[0],p[1]-f[1]),m=[(p[0]+f[0])/2,(p[1]+f[1])/2-.55*v,.75*v];return{field:a,wing:m,box:[o-d,c-d,l+d,h+d]}}function Mp(r,e,t){let[n,i,s,a]=r.box,o=256,l=512,c=(s-n)/(o-1),h=(a-i)/(l-1),u=new Float32Array(o*l),d=6*Math.max(c,h),p=new Uint8Array(o*l*4);for(let O=0;O<l;O++)for(let D=0;D<o;D++){let X=r.field(n+D*c,i+O*h),K=O*o+D;u[K]=X;let H=Math.round(Wt(.5+X/(2*d))*255);p[K*4]=p[K*4+1]=p[K*4+2]=p[K*4+3]=H}let f=new Is(p,o,l,Sn);f.magFilter=Cn,f.minFilter=ai,f.generateMipmaps=!0,f.needsUpdate=!0;let v=(O,D)=>[(Math.abs(O)-n)/(s-n),(D-i)/(a-i)],m=lh(),g=(O,D,X,K)=>{let H=u[D*o+O],N=u[K*o+X],B=H/(H-N);return[n+(O+(X-O)*B)*c,i+(D+(K-D)*B)*h]},x=.4*c,_=O=>{let D=r.field(O[0]+x,O[1])-r.field(O[0]-x,O[1]),X=r.field(O[0],O[1]+x)-r.field(O[0],O[1]-x),K=Math.hypot(D,X)||1,H=e(O[0],O[1]);return{p:O,z:H,n:[-D/K,X/K,0]}};for(let O=0;O<l-1;O++)for(let D=0;D<o-1;D++){let X=u[O*o+D]<0,K=u[O*o+D+1]<0,H=u[(O+1)*o+D+1]<0,N=u[(O+1)*o+D]<0;if(X===K&&K===H&&H===N)continue;let B=[];X!==K&&B.push(g(D,O,D+1,O)),K!==H&&B.push(g(D+1,O,D+1,O+1)),H!==N&&B.push(g(D,O+1,D+1,O+1)),N!==X&&B.push(g(D,O,D,O+1));for(let Q=0;Q+1<B.length;Q+=2){let ee=_(B[Q]),de=_(B[Q+1]);[1,-1].forEach(ve=>{let re=[ee.n[0]*ve,ee.n[1],0],pe=[de.n[0]*ve,de.n[1],0],Ee=[ee.p[0],ee.p[1]],me=[de.p[0],de.p[1]];m.quad([ee.p[0]*ve,-ee.p[1],ee.z],[de.p[0]*ve,-de.p[1],de.z],[de.p[0]*ve,-de.p[1],de.z-t],[ee.p[0]*ve,-ee.p[1],ee.z-t],re,pe,pe,re,Ee,me,me,Ee)})}}let M=40,A=80,S=[],P=[],G=1.2*t;[1,-1].forEach((O,D)=>{let X=D*(M+1)*(A+1);for(let K=0;K<=A;K++)for(let H=0;H<=M;H++){let N=Ze(n,s,H/M),B=Ze(i,a,K/A);S.push(N*O,-B,e(N,B)-t-.02)}for(let K=0;K<A;K++)for(let H=0;H<M;H++){let N=X+K*(M+1)+H,B=N+1,Q=N+M+1,ee=Q+1;r.field(Ze(n,s,(H+.5)/M),Ze(i,a,(K+.5)/A))<G&&P.push(N,Q,B,B,Q,ee)}});let j=new Et;return j.setAttribute("position",new Xe(S,3)),j.setIndex(P),f.channel=1,{mask:f,uv:v,wall:m.geometry([-1,.3,.9]),floor:j}}var Ln=Math.PI*2;function oh(){let r=[],e=[],t=[];return{add(n,i=1){let s=r.length/3,a=n[0].length,o=typeof i=="function";n.forEach((l,c)=>l.forEach((h,u)=>{r.push(h[0],h[1],h[2]),t.push(o?i(c,u):i)}));for(let l=0;l<n.length-1;l++)for(let c=0;c<a-1;c++){let h=s+l*a+c,u=h+1,d=h+a,p=d+1;e.push(h,d,u,u,d,p)}},geometry(n){let i=new Et;if(i.setAttribute("position",new Xe(r,3)),n){let s=r.length/3,a=new Float32Array(s*2),o=new Float32Array(s*3);for(let l=0;l<s;l++){let c=n(r[l*3],r[l*3+1],r[l*3+2],t[l]);a[l*2]=c[0],a[l*2+1]=c[1],o[l*3]=c[2],o[l*3+1]=c[3],o[l*3+2]=c[4]}i.setAttribute("uv",new an(a,2)),i.setAttribute("finish",new an(o,3))}return i.setIndex(e),i.computeVertexNormals(),i}}}function bp(r,e){let t=r.neck,n=r.head,i=t.tilt*Math.PI/180,s=Math.cos(i),a=Math.sin(i),o=t.length,l=-o*s,c=r.edge+t.overstand-o*a,h=(C,_e,xe)=>[C,-(l-_e*s-xe*a),c-_e*a+xe*s],u=(C,_e)=>[-(C-l)*s-(_e-c)*a,-(C-l)*a+(_e-c)*s],d=C=>(C=Wt(C),C*C*(3-2*C)),p=n.turns*Ln,f=n.pitch||-.04,v=(n.r0-n.eye[0])/(1-Math.exp(f*p)),m=n.r0-v,g=v*f/n.r0,x=C=>v*Math.exp(f*Math.min(C,p))+m,_=n.length-x(Math.PI/2),M=n.front-x(Math.PI),A=C=>{let _e=x(C);return[_+_e*Math.sin(C),M-_e*Math.cos(C)]},S=C=>{let _e=x(C),xe=C<p?v*f*Math.exp(f*C):0,We=xe*Math.sin(C)+_e*Math.cos(C),ze=-xe*Math.cos(C)+_e*Math.sin(C),Qe=Math.hypot(We,ze);return[ze/Qe,-We/Qe]},P=(n.throat||288)*Math.PI/180,G=A(P),j=n.edge,O=1.3*n.chin,D=.9*n.chin,X=C=>C<=0?0:G[1]*Math.pow(C/G[0],1.12),K=M-n.r0,H=_-D,N=1.45*(K+n.depth)/H,B=-g,Q=C=>{if(C<=D)return-n.depth+N*(C-D);let _e=Math.min(1,(C-D)/H),xe=_e*_e,We=xe*_e;return(2*We-3*xe+1)*-n.depth+(We-2*xe+_e)*H*N+(3*xe-2*We)*K+(We-xe)*H*B},ee=C=>Ze(t.thick[0],t.thick[1],Wt((C+o)/o)),de=C=>Ze(t.width[0],t.width[1],Wt((C+o)/o))/2,ve=n.box[0]/2,re=n.box[1]/2,pe=n.box[3]/2,Ee=n.narrow/2,me=n.eye[1]/2,fe=C=>{let _e=Wt(C/_);return _e<=n.box[2]?Ze(ve,re,d(_e/n.box[2])):Ze(re,pe,Math.pow((_e-n.box[2])/(1-n.box[2]),1.2))},R=C=>C<=-O?0:C>=D?1:Ht((C+O)/(O+D)),E=C=>Ze(-ee(C),Q(C),R(C)),Y=n.swell||D,F=C=>C<=0?de(C):Ze(de(C),fe(C),Ht(C/Y)),U=-e-.04*r.edge,Z=r.overhang+.3*r.edge,[w,z]=r.button,k=u(-.995*z,U),oe=u(Z,U),L=-o-Z/s,te=k[0]+t.heel,se=[te,-ee(te)],le=se[1]-k[1],Re=.995*w,ce=[k[0]-a*.55*le,k[1]+s*.55*le,te-.55*t.heel,se[1],...se],Me=P-.1,Ve=P+.07,Je=Ln/120,he=(n.narrowAt||112)*Math.PI/180,ye=Ze(fe(G[0]),me,.33),Fe=C=>C<=he?Ze(pe,Ee,d(C/he)):C<=P?Ze(Ee,ye,Math.pow((C-he)/(P-he),1.5)):Ze(ye,Ee,d((C-P)/.3)),Le=C=>Ze(ye,me,Math.pow(Wt((C-P)/(p-P)),1.2)),ke=C=>Ht((C-Me)/(Ve-Me)),ge=C=>Ze(Fe(C),Le(Math.max(C,P)),ke(C)),Ge=C=>ge(C)+Math.max(0,ge(C+Ln)-j-ge(C))*Ht(C/.9),qe=C=>Math.min(1.2*n.flute,.19*(x(C)-x(C+Ln)))*Ht(C),He=[],nt=26,xt=Math.hypot(k[0]-oe[0],k[1]-oe[1]);for(let C=0;C<=nt;C++){let _e=$s(k,ce,C/nt),xe=Ht(C/nt),We=Ze(Re,de(te),Wt((_e[1]-k[1])/le)),ze=Ze(L,te,Wt((_e[0]-k[0])/t.heel));He.push({P:_e,Q:[ze,0],E:We,F:de(ze),cx:We*Ze(.995,.94,xe),cv:Ze(xt,.82*ee(te),xe),n:C?null:[s,a]})}let Lt=C=>.8*j*Ht(C/(.06*n.length)),et=C=>{let _e=R(C),xe=X(C)-Lt(C),We=E(C),ze=F(C);return{P:[C,We],Q:[C,xe],E:ze,F:ze,cx:Ze(.94*ze,j,_e),cv:Ze(.82*(xe-We),j,_e),fb:n.flute*Ht((C-D)/(.3*_)),dk:.5*Ht((C-.6*_)/(.4*_))}};for(let C=1;C<=10;C++)He.push(et(Ze(te,-O,C/10)));let $=Math.ceil((G[0]+O)/(n.length/70));for(let C=1;C<=$;C++)He.push(et(Ze(-O,G[0],C/$)));for(let C=1;C<=14;C++){let _e=A(Ze(P,Ln,C/14)),xe=et(_e[0]);xe.Q=_e,He.push(xe)}for(let C=Je;C<P+1+1e-6;C+=Je){let _e=Fe(C);He.push({P:A(C),Q:A(C+Ln),n:S(C),E:_e,F:Ze(Ge(C),_e,ke(C)),cx:j,cv:j,fb:n.flute*(1-.6*Ht((C-4.1)/(P-4.1))),ff:qe(C)})}He.forEach((C,_e)=>{if(C.n)return;let xe=He[Math.max(0,_e-1)].P,We=He[Math.min(He.length-1,_e+1)].P,ze=We[0]-xe[0],Qe=We[1]-xe[1],Mt=Math.hypot(ze,Qe)||1;C.n=[Qe/Mt,-ze/Mt]});let Tt=6,Bt=10,dt=14,Xt=[.03,.06,.12,.3,.5,.7,.88,.94,.97,1],jt=(C,_e,xe,We,ze,Qe,Mt,It,Jt)=>{for(let wt=It;wt<=Bt;wt++){if(Jt){let vn=wt?Xt[wt-1]:0;C.push([_e*(ze-Qe+Qe*vn),xe[0]-We[0]*Mt*vn,xe[1]-We[1]*Mt*vn]);continue}let bt=wt/Bt*Math.PI/2,lt=Mt*(1-Math.cos(bt));C.push([_e*(ze-Qe+Qe*Math.sin(bt)),xe[0]-We[0]*lt,xe[1]-We[1]*lt])}},Ke=(C,_e,xe,We,ze,Qe,Mt,It,Jt)=>{let wt=[xe[0]-We[0]*It,xe[1]-We[1]*It];for(let bt=1;bt<=dt;bt++){let lt=1-Math.pow(1-bt/dt,1.8),vn=.22*Math.pow(lt,1.3)+.78*(1-Math.pow(1-Math.pow(lt,3),1/2.2)),_n=Jt?Jt*Math.pow(Math.sin(Math.PI*Math.pow(lt,.85)),1.2):0;C.push([_e*(Qe+(Mt-Qe)*vn-_n),Ze(wt[0],ze[0],lt),Ze(wt[1],ze[1],lt)])}},ut=C=>{let _e=[],xe=C.E-C.cx;for(let We=0;We<=Tt;We++){let ze=We/Tt,Qe=C.fb?C.fb*Math.pow(Math.sin(Math.PI*ze),2):0;_e.push([xe*ze,C.P[0]-C.n[0]*Qe,C.P[1]-C.n[1]*Qe])}return jt(_e,1,C.P,C.n,C.E,C.cx,C.cv,1,C.cx<=1.01*j),Ke(_e,1,C.P,C.n,C.Q,C.E,C.F,C.cv,C.ff),_e},je=C=>h(C[0],C[1],C[2]),it=.4,Be=C=>1-Math.pow(1-C/dt,1.8),ot=C=>1-.32*Math.pow(Math.sin(Math.PI*Math.pow(C,1.3)),.8)-.12*C,_t=Tt+1+Bt+dt,gt=oh();gt.add(He.map(C=>{let _e=ut(C);return[..._e.slice(1).reverse().map(xe=>h(-xe[0],xe[1],xe[2])),..._e.map(je)]}),(C,_e)=>{let xe=He[C],We=Math.abs(_e-(_t-1));return We>Tt&&We<Tt+Bt&&xe.cx<=1.01*j?Ze(1,it,xe.dk==null?1:xe.dk):We>Tt+Bt&&xe.ff!=null&&xe.F>xe.E+.2?ot(Be(We-Tt-Bt)):1}),gt.add([[h(-He[0].F,L,0),h(He[0].F,L,0)],[h(-Re,...oe),h(Re,...oe)]]);let At=.035*n.length,zt=_-.15*n.r0,Vt=.5*n.r0,ae=C=>Math.max(0,X(C)-Q(C)-n.floor)*Ht((C-At)/At)*(1-Ht((C-(zt-Vt))/Vt)),be=[L,-o];for(let C=0;C<=96;C++)be.push(Ze(-O,zt,C/96));let b=[[],[]],J=[[],[]],y=[[],[]],T=[];be.forEach(C=>{let _e=X(C),xe=F(C),We=Math.max(.3*xe,xe-Ze(n.wall[0],n.wall[1],Wt(C/G[0]))),ze=ae(C),Qe=Lt(C);[1,-1].forEach((Mt,It)=>{J[It].push([h(Mt*xe,C,_e-Qe),h(Mt*(xe-Qe),C,_e)]),b[It].push([h(Mt*(xe-Qe),C,_e),h(Mt*We,C,_e)]),y[It].push([h(Mt*We,C,_e),h(Mt*We,C,_e-ze)])}),T.push([h(We,C,_e-ze),h(0,C,_e-ze),h(-We,C,_e-ze)])}),b.forEach(C=>gt.add(C)),J.forEach(C=>gt.add(C,_e=>Ze(1,it,Ht(be[_e]/(.1*n.length))))),[...y,T].forEach(C=>gt.add(C,.34)),[1,-1].forEach(C=>{let _e=[],xe=[],We=[];for(let wt=0;;wt++){let bt=Math.min(p,Me+wt*Je),lt=A(bt),vn=S(bt),_n=ge(bt),zr=Math.min(_n-j,bt<=Ln?fe(lt[0])-.04*pe:Ge(bt-Ln)),ur=[[C*zr,lt[0],lt[1]]];jt(ur,C,lt,vn,_n,j,j,0),Ke(ur,C,lt,vn,A(bt+Ln),_n,Ge(bt),j,qe(bt));let dr=ur.map(je);if(_e.push([dr[0],dr[1]]),xe.push([dr[1],dr[Bt+1]]),We.push(dr.slice(Bt+1)),bt>=p)break}gt.add(_e,.75),gt.add(xe,it),gt.add(We,(wt,bt)=>ot(bt?Be(bt):0));let ze=[],Qe=[],Mt=[],It=n.eye[0],Jt=Le(p-Ln)-.1*pe;for(let wt=0;wt<=48;wt++){let bt=wt/48*Ln,lt=Math.sin(bt),vn=-Math.cos(bt),_n=(zr,ur)=>h(C*ur,_+zr*lt,M+zr*vn);ze.push([_n(It,Jt),_n(It,me-.8*j)]),Qe.push([_n(It,me-.8*j),_n(It-.8*j,me)]),Mt.push([_n(It-.8*j,me),_n(It*.4,me),_n(0,me)])}gt.add(ze,.7),gt.add(Qe,it),gt.add(Mt)});let V=-O-.06*o,q=C=>1-Ht((C-te)/(.14*t.heel))*(1-Ht((C-V)/(.018*o))),W=gt.geometry((C,_e,xe,We)=>{let[ze,Qe]=u(-_e,xe);return[Qe,-ze,-1,We,q(ze)]});W.computeBoundingBox();let ne=r.board,ie=ne.length,[ue,Te]=r.nut,Se=C=>Wt(-C/ie),Ae=C=>Math.max(Ze(t.width[1],ne.end,Se(C))/2,C>-o?F(C):0),Ie=C=>Ze(ne.radius[0],ne.radius[1],Se(C)),Ye=(C,_e)=>{let xe=Ie(C);return xe-Math.sqrt(Math.max(0,xe*xe-_e*_e))},st=C=>Ze(ne.edge[0],ne.edge[1],Se(C)),Ne=(C,_e)=>st(C)+Ye(C,Ae(C))-Ye(C,_e)-ne.relief*Math.sin(Math.PI*Se(C)),ft=C=>C>=L?0:(.9*Ye(C,Ae(C))+.15*st(C))*Ht((L-C)/(.1*ie)),Ce=(C,_e)=>{let xe=_e/(.84*Ae(C));return xe*xe<1?ft(C)*(1-xe*xe):0},Oe=ne.corner,$e=5,tt=28,Pe=96,De=24,yt=C=>{let _e=Ae(C),xe=_e-Oe,We=Ne(C,xe),ze=[];for(let Qe=$e;Qe>=1;Qe--){let Mt=Qe/$e*Math.PI/2;ze.push([-(xe+Oe*Math.sin(Mt)),C,We-Oe*(1-Math.cos(Mt))])}for(let Qe=0;Qe<=tt;Qe++){let Mt=Ze(-xe,xe,Qe/tt);ze.push([Mt,C,Ne(C,Mt)])}for(let Qe=1;Qe<=$e;Qe++){let Mt=Qe/$e*Math.PI/2;ze.push([xe+Oe*Math.sin(Mt),C,We-Oe*(1-Math.cos(Mt))])}return ze},St=C=>C.map(_e=>h(_e[0],_e[1],_e[2])),Ot=oh(),en=[];for(let C=0;C<=Pe;C++)en.push(-ie*C/Pe);let un=en.map(yt);Ot.add(un.map(St)),[0,$e*2+tt].forEach(C=>Ot.add(un.map(_e=>{let xe=_e[C];return[h(xe[0],xe[1],xe[2]),h(xe[0],xe[1],0)]}))),Ot.add([L+2,...en.filter(C=>C<L+2)].map(C=>{let _e=Ae(C),xe=[];for(let We=0;We<=De;We++){let ze=Ze(-_e,_e,We/De);xe.push(h(ze,C,Ce(C,ze)))}return xe}));let Zt=un[Pe];Ot.add([St(Zt),Zt.map(C=>h(C[0],C[1],Ce(-ie,C[0])))]);let Mn=Ne(0,0),nn=Ae(0),Vn=14,Ii=20,Dn=[],ra=(C,_e)=>{let xe=Wt(_e/ue),We=xe<.3?Ze(.55,1,d(xe/.3)):1,ze=Ht((xe-.3)/.7);return Ne(0,C/F(_e)*nn)+Te*We-(.5*Mn+Te)*ze};for(let C=0;C<=Vn;C++){let _e=C/Vn*ue,xe=F(_e),We=[];for(let ze=0;ze<=Ii;ze++){let Qe=Ze(-xe,xe,ze/Ii);We.push([Qe,_e,ra(Qe,_e)])}Dn.push(We)}Ot.add(Dn.map(St)),[0,Ii].forEach(C=>Ot.add(Dn.map(_e=>{let xe=_e[C];return[h(xe[0],xe[1],xe[2]),h(xe[0],xe[1],X(xe[1]))]}))),Ot.add([St(Dn[0]),Dn[0].map(C=>h(C[0],0,0))]),Ot.add([St(Dn[Vn]),Dn[Vn].map(C=>h(C[0],ue,X(ue)-ae(ue)))]);let pt=Ot.geometry((C,_e,xe)=>[C,-u(-_e,xe)[0],-1,1,1]),gn={at:h,toNeck:u,crown:Ne,hB:Ae,half:F,inner:C=>{let _e=F(C);return Math.max(.3*_e,_e-Ze(n.wall[0],n.wall[1],Wt(C/G[0])))},vTop:X,vBox:Q,hollow:ae,L:o,Lf:ie,cs:s,sn:a,nl:ue,nh:Te,uC:_,uB:zt,floor:n.floor};return{geometry:W,board:pt,K:gn,nut:h(0,0,0),boardEnd:h(0,-ie,Ne(-ie,0)),top:W.boundingBox.max.y,back:-W.boundingBox.min.z}}var Sp=`
uniform vec3 uWoodA, uWoodB, uTint, uBare, uPale;
uniform vec4 uFig, uPurf;
uniform vec2 uCut;
varying vec2 vWood;
varying vec3 vFinish;
varying float vSideX;
float wHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float wNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + vec2(1., 1.)), u.x), u.y);
}
float wFbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * wNoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float wBand(float x, float lo, float hi, float fw) { return clamp((x - lo) / fw + .5, 0., 1.) * clamp((hi - x) / fw + .5, 0., 1.); }
`,wp=`
{
  float a = vWood.x, b = vWood.y;
  vec3 wood;
#if WOOD == 1
  // spruce: count the year rings out from the centre joint (they widen toward the flanks), let them wander a little
  float k = (uFig.y - uFig.x) / uFig.z, ph = a / uFig.x;
  if (k > 1e-4) ph = log(1. + k * a / uFig.x) / k;
  // the rings are not evenly spaced: a run of tight years, then a run of wide ones; and the lines wander a little
  ph += 5.2 * (wFbm(vec2(a * .05, b * .003)) - .5) + 1.2 * (wFbm(vec2(a * .012, b * .004) + 3.1) - .5) + .3 * (wNoise(vec2(a * .15, b * .02)) - .5);
  float f = fract(ph), late = smoothstep(.45, .85, f) * (1. - smoothstep(.88, .985, f));     // the late wood: a darker line
  late *= .5 + 1.05 * wHash(vec2(floor(ph), 3.7));                                           // some years darker than others
  late *= .78 + .44 * wFbm(vec2(a * .022, b * .008) + 8.3);                                  // and the grain shows a little more strongly in places
  // quiet on the plate's rounded edge and on the glue face under it, where ruled lines read as a twisted rope
  // (vFinish.x there is how far in from the edge, or -1 - that on the glue face)
  late *= mix(.08, 1., smoothstep(1.5, 5., vFinish.x >= 0. ? vFinish.x : -1. - vFinish.x));
  late = mix(late, .3, smoothstep(.16, .5, fwidth(ph)));                                     // too fine to see (far off, or seen at a slant): their average
  wood = mix(uWoodA, uWoodB, clamp(late * uFig.w, 0., 1.));
  wood *= 1. + .07 * smoothstep(.72, .95, wNoise(vec2(a * .18, b * 1.6)));                   // the silk: short flecks across
  wood *= 1. - .075 * smoothstep(.42, .75, wFbm(vec2(a * 2.2 / uFig.y, b * .0035) + 4.4));     // runs of darker years: streaks that still show from across the room
#elif WOOD == 2
  // maple: the flame
  vec2 w = vWood / uFig.x;                                     // in band widths, so a bass's flame is a violin's, grown
#ifdef JOINT
  w.y += 2.6 * step(vSideX, 0.);                               // a two-piece plate: the halves are book-matched, alike but not the same
#endif
  // the bands run nearly straight across (they slope out from the joint) but no two are the same width
  float ph = (b + uFig.y * a) / uFig.x
    + .5 * (wFbm(vec2(w.x * .02, w.y * .035) + 5.3) - .5)      // they bend only a little
    + 1.7 * (wNoise(vec2(w.x * .025, w.y * .33) + 1.7) - .5)   // crowd together and spread apart
    + 2.6 * (wFbm(vec2(w.x * .012, w.y * .05) + 9.4) - .5)     // and over a longer stretch run wide, then narrow
    + .1 * (wNoise(vec2(w.x * .6, w.y * .45)) - .5);           // and ripple a little
  float s = sin(6.2832 * ph);
  s = sign(s) * pow(abs(s), .85) * (1. - smoothstep(.22, .5, fwidth(ph)));      // soft-edged bands
  // the figure comes and goes: strong in places, quiet in others, each flame a little different
  float str = uFig.z * (.4 + .6 * smoothstep(.3, .62, wFbm(vec2(w.x * .06, w.y * .04) + 2.7)))      // (it fades and returns, never quite gone)
    * (.35 + .65 * smoothstep(.2, .75, wNoise(vec2(w.x * .22, w.y * .15) + 4.1)))
    * (.6 + .6 * wHash(vec2(floor(ph * 2.), 9.1)));
  // the curl's fibres dip in and out of the surface, so a band is light or dark by where the light and the eye are
  // along the grain: G = the way the grain runs here (the cotangent of uv.y), H = halfway between light and eye
  vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
  vec2 s0 = dFdx(vWood), s1 = dFdy(vWood);
  vec3 G = cross(q1, normal) * s0.y + cross(normal, q0) * s1.y, V = normalize(vViewPosition), H = V;
#if NUM_DIR_LIGHTS > 0
  H = normalize(directionalLights[0].direction + V);
#endif
  float gl = length(G), tilt = gl > 1e-12 ? -dot(G / gl, H) : 0.;
  float fl = s * str * mix(1., clamp(tilt * 3., -1., 1.), uFig.w);
  wood = mix(uWoodA * 1.08, uWoodB, clamp(.42 * (1. - fl), 0., 1.));
  wood *= 1. - .07 * smoothstep(.5, .9, wNoise(vec2(a * 1.3, b * .012)));                    // the straight grain, faint
#else
  // ebony
  wood = mix(uWoodA, uWoodB, smoothstep(.42, .85, wFbm(vec2(a * .25, b * .006))));
  wood *= .8 + .4 * wNoise(vec2(a * 2.5, b * .2));
#endif
#ifdef JOINT
  wood *= 1. - .2 * (1. - smoothstep(.05, .22, a));                 // the centre joint: a hairline down the middle
#endif
  float paleStrip = 0.;
#ifdef PURFLING
  float d = vFinish.x, fd = max(fwidth(d), 1e-3);
  if (d > 0. && (a >= uCut.x || b >= uCut.y)) {
    wood = mix(wood, vec3(.006, .005, .004), wBand(d, uPurf.x, uPurf.x + uPurf.y, fd));
    paleStrip = wBand(d, uPurf.x + uPurf.z, uPurf.x + uPurf.y - uPurf.z, fd);
    wood = mix(wood, uPale, paleStrip);
  }
#endif
  vec3 tint = mix(uBare, uTint * vFinish.y, vFinish.z);
  tint = mix(tint, pow(tint, vec3(.62)), .7 * paleStrip);          // the purfling's pale strip shows a little paler through the varnish (bright, it read as a white binding)
  diffuseColor.rgb *= wood * tint;
  roughnessFactor = mix(.62, roughnessFactor, vFinish.z);
}
`;function Ep(r,e){let t=r.finish,n=c=>new rt(c),i=(c,h,u={})=>{let d=c===3,p=new Hn({color:16777215,roughness:d?.44:.46,specularIntensity:d?.16:.32,specularColor:d?16777215:16763274,clearcoat:d?0:.32,clearcoatRoughness:.13,envMapIntensity:d?.25:.9,side:u.side||vl});p.defines={WOOD:c},u.purfling&&(p.defines.PURFLING=""),u.joint&&(p.defines.JOINT=""),u.mask&&(p.alphaMap=u.mask,p.alphaTest=.5);let f={uWoodA:{value:n(h.a)},uWoodB:{value:n(h.b)},uTint:{value:n(d?"#ffffff":t.varnish)},uBare:{value:n("#c99e70").lerp(n(t.varnish),.3)},uPale:{value:n("#d6c296")},uFig:{value:new Pt(...h.fig)},uPurf:{value:new Pt(...t.purfling,0)},uCut:{value:new we(...u.cut||[0,0])}};return p.onBeforeCompile=v=>{Object.assign(v.uniforms,f),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 finish;
varying vec2 vWood;
varying vec3 vFinish;
varying float vSideX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWood = uv; vFinish = finish; vSideX = position.x;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
`+Sp).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+wp).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= vFinish.z;
#endif`)},p.customProgramCacheKey=()=>"wood"+c+(u.purfling?"p":"")+(u.joint?"j":""),p.userData.uniforms=f,p},s=Math.max(...r.outline.map(c=>c[c.length-2])),a={a:"#e9cd95",b:"#9a6a3a",fig:[t.grain[0],t.grain[1],s,.6]},o=c=>({a:"#eed6a8",b:"#7a5028",fig:[t.flame[0],t.flame[1]*c[0],t.flame[2]*c[1],.75]}),l=[r.neck.width[0]/2+.3,t.purfling[0]+t.purfling[1]+.25*r.edge+4];return{top:i(1,a,{purfling:!0,joint:!0,mask:e,cut:l}),walls:i(1,a),back:i(2,o([1,1]),{purfling:!0,joint:!0,cut:[1e5,0]}),ribs:i(2,o([.3,1.3])),neck:i(2,o([.5,.7]),{side:Dt}),board:i(3,{a:"#0c0a09",b:"#1b1511",fig:[0,0,0,0]},{side:Dt})}}function Qs(r,e={}){let t=Il[r],n=t.length,i=t.edge/2,s=r==="bass"&&(e.bassBack||t.back)==="flat",a=n/250,o=mp(t.outline,a,t.breakAt?[t.breakAt]:[]),l=[[0,0],...o.map(L=>[L.w,L.y])],c=sh(l),[h,u]=t.button,d=[];for(let L=0;L<=14;L++){let te=L/14*Math.PI/2;d.push({w:h*Math.sin(te),y:-u*Math.cos(te)})}let p=[...d,...o],f=sh(p.map(L=>[L.w,L.y])),v=L=>{if(!t.breakAt)return Ze(t.ribs[0],t.ribs[1],Wt(L/n));if(s)return Ze(t.ribs[0],t.ribs[1],Wt(L/t.breakAt));let te=Wt(L/(t.breakAt*1.7));return Ze(t.ribs[0],t.ribs[1],te*te*(3-2*te))},m=t.overhang+.008*n,g=m+.085*n,x=m*.95,_=m*.78,M=gp(o,n,t.overhang+.012*n),A=yp(t.fhole),[S,P,G]=A.wing,j=(L,te,se,le)=>(Re,ce,Me)=>{let Ve=le&&ce<2*i?Ze(.18*i,i,Ht((ce+i)/(3*i))):i,Je=Me<Ve?t.edge-Ve+Math.sqrt(Math.max(0,Ve*Ve-(Ve-Me)*(Ve-Me))):t.edge;if(!L||ce<=0)return Je;let he=ce/n,ye=he<te?(te-he)/te:(he-te)/(1-te),Fe=Math.pow(1-Math.pow(ye,2.5),1.05),Le=Math.min(1,Math.abs(Re)/M(ce)),ke=Math.pow(1-Math.pow(Le,se),1.5),ge=(Me-x)/_;if(ge>-1&&ge<1&&(Je-=t.scoop*(1-ge*ge)*(1-ge*ge)),!le){let Ge=((Math.abs(Re)-S)*(Math.abs(Re)-S)+(ce-P)*(ce-P))/(G*G);Ge<4&&(Je-=.085*G*Math.exp(-2*Ge))}return Je+(L-t.edge)*Fe*ke*Ht((Me-m)/(g-m))},O=L=>L<i?i-Math.sqrt(Math.max(0,i*i-(i-L)*(i-L))):0,D=j(t.archTop,.53,2.3),X=j(s?0:t.archBack,.48,2.5,!0),K=(L,te)=>D(L,te,c(L,te)),H=Mp(A,K,t.plate),N={edge:t.edge,overhang:t.overhang},B=L=>Ze(Ze(.5,1,Ht((L-.22*t.finish.shade)/t.finish.shade)),.95,.7*(1-Ht(L/(.55*t.edge)))),Q=ah(o,c,D,O,{...N,mask:H.uv,finish:(L,te,se)=>[se,B(se),1]}),ee=ah(p,f,X,O,{...N,back:!0,base:L=>-v(Math.max(0,L)),finish:(L,te,se)=>[te<.01?-1:c(L,te),B(se),1]}),de=xp(_p(o,c,t.overhang),v),ve=e.neck!==!1&&t.neck?bp(t,v(0)):null,re=ve&&t.setup&&e.fittings!==!1?Ks(r,t,{topZ:K,depth:v,dTop:c,neck:ve.K}):null,pe=e.material||new mn({color:13144924,roughness:.5}),Ee=pe.clone(),me=pe.clone();Ee.alphaMap=H.mask,Ee.alphaTest=.5,me.side=Dt;let fe={top:Ee,back:pe,ribs:pe,walls:pe,neck:me,board:me},R=null,E=new on({color:1511692,side:Dt}),Y=new cn,F=[];Y.name=r;let U=(L,te,se)=>{let le=new Ct(L,E);return le.name=se,le.userData.part=te,Y.add(le),F.push(le),le};U(Q,"top","top"),U(ee,"back","back"),U(de,"ribs","ribs"),U(H.wall,"walls","f-hole walls"),U(H.floor,null,"inside"),ve&&(U(ve.geometry,"neck","neck and head"),U(ve.board,"board","fingerboard and nut")),re&&re.meshes.forEach(L=>Y.add(L));let Z=L=>{let te=L==="plain"?fe:R=R||Ep(t,H.mask);F.forEach(se=>{se.userData.part&&(se.material=te[se.userData.part])}),re&&re.meshes.forEach(se=>{se.material=L==="plain"&&!se.userData.keep?me:se.userData.own}),Y.userData.finish=L==="plain"?"plain":"wood"};Z(e.finish||"wood");let w=2*Math.max(...o.map(L=>L.w)),z=t.ribs[1]+(s?t.edge:t.archBack),k=ve?ve.top:u,oe=re?re.below:0;return Y.userData.box={width:w,length:n,above:k,below:oe,long:n+k,total:n+k+oe,top:u,front:t.archTop,back:z,depth:t.archTop+z,flatBack:s,nut:ve&&ve.nut,boardEnd:ve&&ve.boardEnd},Y.userData.setFinish=Z,Y.userData.rig=re?re.rig:null,Y.userData.dispose=()=>{[Q,ee,de,H.wall,H.floor].forEach(L=>L.dispose()),ve&&(ve.geometry.dispose(),ve.board.dispose()),H.mask.dispose(),Ee.dispose(),E.dispose(),me.dispose(),R&&Object.values(R).forEach(L=>L.dispose()),re&&(re.meshes.forEach(L=>L.geometry.dispose()),Object.values(re.materials).forEach(L=>L.dispose()))},Y}var ea=1;function ta(r){let e=new Ti,t=(a,o=0)=>new on({color:new rt(a,a*(1-.07*o),a*(1-.17*o)),side:Dt,toneMapped:!1});e.add(new Ct(new ci(24,24,24),t(.06)));let n=(a,o,l,c,h,u,d)=>{let p=new Ct(new Ei(a,o),t(u,d));p.position.set(l,c,h),p.lookAt(0,0,0),e.add(p)};n(3.8,3,-7,7,8,13,1),n(2.5,14,10,0,5,1.5),n(14,4,0,10,-7,1.9),n(2.5,14,-10,0,-6,1.3),n(22,22,0,-11,0,.4);let i=new ir(r),s=i.fromScene(e,.035).texture;return i.dispose(),s}var Br={front:[0,0],angle:[-.62,.1],side:[-Math.PI/2,0],back:[Math.PI,0],lying:[-.3,-1.12]};function Tp(r,e={}){let t={show:"all",size:"true",bassBack:"round",finish:"wood",bows:"show",yaw:Br.angle[0],pitch:Br.angle[1],zoom:1,spin:!1,...e},n=new rr({antialias:!0,alpha:!0,preserveDrawingBuffer:!!e.shot});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.appendChild(n.domElement),n.domElement.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline:none",n.domElement.tabIndex=0;let i=new Ti,s=new tn(9,1,10,9e4);i.environment=ta(n),i.add(new ar(16777215,9273203,ea));let a=(N,B,Q,ee)=>{let de=new or(16777215,ee);de.position.set(N,B,Q),i.add(de)};a(-.9,.8,.75,1.9),a(.9,.1,.5,.35);let o=new mn({color:e.color||13144924,roughness:.36,envMapIntensity:.9}),l={},c=document.createElement("div");c.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",r.style.position=r.style.position||"relative",r.appendChild(c);function h(N){let B=l[N];B&&(i.remove(B.holder),B.body.userData.dispose(),B.bows.forEach(me=>me.userData.dispose()),B.label.remove());let Q=Qs(N,{material:o,bassBack:t.bassBack,finish:t.finish}),ee=Q.userData.box,de=new cn,ve=new cn;Q.position.set(0,(ee.length+ee.below-ee.above)/2,(ee.back-ee.front)/2),ve.add(Q),de.add(ve),i.add(de);let re=(N==="bass"?["french","german"]:[N]).map(me=>Fr(me)),pe=re.map(me=>{let fe=me.userData.bow,R=new cn;return me.rotation.z=Math.PI/2,me.position.set(fe.height/2,-(fe.front-fe.back)/2,0),R.add(me),de.add(R),R}),Ee=document.createElement("div");Ee.className="s3d-label",c.appendChild(Ee),l[N]={name:N,body:Q,box:ee,holder:de,turn:ve,label:Ee,bows:re,bowTurns:pe}}di.forEach(h);let u={w:1,h:1,cx:0,cy:0,tall:1};function d(){let N=di.filter(me=>t.show==="all"||t.show===me),B=t.size==="same"&&N.length>1,Q=700,ee=0,de=0,ve=N.map(me=>B?Q/l[me].box.total:1),re=t.bows!=="hide";di.forEach(me=>{let fe=l[me],R=me==="bass"?95:me==="cello"?80:70;fe.wide=fe.box.width+(re?fe.bows.length*R:0),fe.tall=Math.max(fe.box.total,re?Math.max(...fe.bows.map(E=>E.userData.bow.total)):0),fe.turn.position.set(-(fe.wide-fe.box.width)/2,(fe.box.total-fe.tall)/2,0),fe.bowTurns.forEach((E,Y)=>{E.visible=re,E.position.set(-fe.wide/2+fe.box.width+(Y+.5)*R,(fe.bows[Y].userData.bow.total-fe.tall)/2,0)})});let pe=Math.max(...N.map((me,fe)=>l[me].wide*ve[fe])),Ee=N.length>1?pe*.16:0;di.forEach(me=>{l[me].holder.visible=N.includes(me),l[me].label.style.display=N.includes(me)?"":"none"}),N.forEach((me,fe)=>{let R=l[me],E=ve[fe],Y=R.wide*E,F=R.tall*E;R.scale=E,R.holder.position.set(ee+Y/2,F/2,0),R.holder.scale.setScalar(E),ee+=Y+Ee,de=Math.max(de,F)}),ee-=Ee,N.forEach(me=>{l[me].holder.position.x-=ee/2}),u={w:ee,h:de*1.14,cx:0,cy:de*.46,tall:de},p()}function p(){let N=Math.tan(s.fov*Math.PI/360),B=1.13,Q=Math.max(u.h*B/2/N,u.w*B/2/(N*s.aspect))/t.zoom;s.position.set(u.cx,u.cy,Q),s.lookAt(u.cx,u.cy,0),s.near=Q/20,s.far=Q*4,s.updateProjectionMatrix(),g()}let f=!1,v=0,m=0,g=()=>{f||(f=!0,v=requestAnimationFrame(_),m=setTimeout(_,120))},x=new I;function _(){f=!1,cancelAnimationFrame(v),clearTimeout(m);let N=r.clientWidth,B=r.clientHeight;di.forEach(Q=>{let ee=l[Q];ee.turn.rotation.set(t.pitch,t.yaw,0,"XYZ"),ee.bowTurns.forEach(de=>de.rotation.set(t.pitch,t.yaw,0,"XYZ")),ee.holder.visible&&(x.set(ee.holder.position.x,-u.tall*.02,0).project(s),ee.label.style.left=(x.x+1)/2*N+"px",ee.label.style.top=(1-x.y)/2*B+"px")}),n.render(i,s)}let M="";function A(){let N=r.clientWidth||1,B=r.clientHeight||1;M!==N+"x"+B&&(M=N+"x"+B,n.setSize(N,B,!1),s.aspect=N/B,p(),_())}function S(){di.forEach(N=>{let B=l[N],Q=Il[N],ee=ve=>Math.round(ve),de=ve=>(ve/25.4).toFixed(ve<254?1:0);B.label.innerHTML=`<b>${Q.name}</b><span>${ee(B.box.long)} mm long</span><span>ribs ${ee(Q.ribs[1])} mm</span>`,B.label.title=`${de(B.box.long)} in long; the body ${de(Q.length)} in long, its ribs ${de(Q.ribs[1])} in deep; the fingerboard ${ee(Q.board.length)} mm (${de(Q.board.length)} in)`})}let P=0,G=0;function j(N,B){cancelAnimationFrame(P);let Q=[t.yaw,t.pitch],ee=Math.PI*2,de=(N-Q[0])%ee;if(de>Math.PI&&(de-=ee),de<-Math.PI&&(de+=ee),document.hidden||e.shot){t.yaw=Q[0]+de,t.pitch=B,g();return}let ve=performance.now(),re=pe=>{let Ee=Ht((pe-ve)/420);t.yaw=Q[0]+de*Ee,t.pitch=Ze(Q[1],B,Ee),_(),Ee<1&&(P=requestAnimationFrame(re))};P=requestAnimationFrame(re)}function O(N){t.spin&&(t.yaw+=Math.min(.05,(N-G)/1e3)*.7,G=N,_(),requestAnimationFrame(O))}let D=n.domElement,X=new Map,K=0;D.addEventListener("pointerdown",N=>{if(D.setPointerCapture(N.pointerId),X.set(N.pointerId,[N.clientX,N.clientY]),D.style.cursor="grabbing",cancelAnimationFrame(P),X.size===2){let[B,Q]=[...X.values()];K=Math.hypot(B[0]-Q[0],B[1]-Q[1])}}),D.addEventListener("pointermove",N=>{let B=X.get(N.pointerId);if(B){if(X.set(N.pointerId,[N.clientX,N.clientY]),X.size===2){let[Q,ee]=[...X.values()],de=Math.hypot(Q[0]-ee[0],Q[1]-ee[1]);K&&(t.zoom=Math.min(6,Math.max(.6,t.zoom*de/K)),p()),K=de;return}t.yaw+=(N.clientX-B[0])*.009,t.pitch=Math.min(1.45,Math.max(-1.45,t.pitch+(N.clientY-B[1])*.009)),g()}});let H=N=>{X.delete(N.pointerId),K=0,X.size||(D.style.cursor="grab")};return D.addEventListener("pointerup",H),D.addEventListener("pointercancel",H),D.addEventListener("wheel",N=>{N.preventDefault(),t.zoom=Math.min(6,Math.max(.6,t.zoom*Math.exp(-N.deltaY*.0016))),p()},{passive:!1}),D.addEventListener("dblclick",()=>{t.zoom=1,p(),j(0,0)}),D.addEventListener("keydown",N=>{let B={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[N.key];B?(t.yaw+=B[0],t.pitch=Math.min(1.45,Math.max(-1.45,t.pitch+B[1])),g(),N.preventDefault()):N.key==="Home"&&(t.zoom=1,p(),j(0,0))}),S(),A(),d(),window.ResizeObserver&&new ResizeObserver(A).observe(r),{state:t,resize:A,items:l,renderer:n,scene:i,camera:s,set(N){let B=N.bassBack&&N.bassBack!==t.bassBack;Object.assign(t,N),B&&(h("bass"),S()),"finish"in N&&di.forEach(Q=>l[Q].body.userData.setFinish(t.finish)),"show"in N&&(t.zoom=1),d()},setView(N){let B=Br[N]||Br.front;j(B[0],B[1])},setTurn(N,B){t.yaw=N,t.pitch=B,g()},setSpin(N){t.spin=!!N,N&&(G=performance.now(),requestAnimationFrame(O))},renderNow:_}}var na=(r,e,t)=>r+(e-r)*t,Un=(r,e,t)=>r<e?e:r>t?t:r,Ll=r=>(r=Un(r,0,1),r*r*r*(r*(6*r-15)+10)),Ul=r=>{let e=parseInt(r.slice(1),16);return[e>>16&255,e>>8&255,e&255]},ia=(r,e,t)=>{let n=Ul(r),i=Ul(e);return"#"+n.map((s,a)=>Math.round(s+(i[a]-s)*t).toString(16).padStart(2,"0")).join("")},Ap=r=>{let[e,t,n]=Ul(r).map(i=>(i/=255,i<=.03928?i/12.92:Math.pow((i+.055)/1.055,2.4)));return .2126*e+.7152*t+.0722*n},Rp=["front","angle","side","back","fingers","bow"],ch=18,Cp=.25,Pp=.45;function Ip(r,e,t={}){let n=t.frog==="left"?-1:1,i=new rr({antialias:!0,alpha:!0,preserveDrawingBuffer:!!t.shot}),s=t.scale||1,a=t.centre==null?.5:t.centre,o=()=>i.setPixelRatio(Un((window.devicePixelRatio||1)*s,1,2.5));o();let l=i.domElement;l.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline:none",l.tabIndex=0,r.appendChild(l);let c=new Ti,h=new tn(ch,1,10,6e4);c.environment=ta(i),c.add(new ar(16777215,9273203,ea));let u=(ae,be,b,J)=>{let y=new or(16777215,J);y.position.set(ae,be,b),c.add(y)};u(-.9,.8,.75,1.9),u(.9,.1,.5,.35);let d=Qs(e,{finish:t.finish||"wood"}),p=d.userData.box,f=d.userData.rig,v=new cn,m=(p.above-p.length-p.below)/2,g=new I(0,m,-(p.back-p.front)/2);d.position.copy(g).negate(),v.add(d),c.add(v);let x=p.total*(1+(t.pad==null?.07:t.pad)),_=f.stringLength[1],M={front:{yaw:0,pitch:0,zoom:1},angle:{yaw:-.38*n,pitch:.05,zoom:1},side:{yaw:-Math.PI/2*n,pitch:0,zoom:1},back:{yaw:Math.PI,pitch:0,zoom:1},fingers:{yaw:-.2*n,pitch:-.1,zoom:x/(.62*_),focus:f.fingers},bow:{yaw:-.5*n,pitch:-.6,zoom:x/(.62*_),focus:f.bowing}},A=M[t.view]?t.view:"angle",S={yaw:M[A].yaw,pitch:M[A].pitch,zoom:M[A].zoom,focus:(M[A].focus||g).clone(),name:A},P=null,G=()=>{};function j(){let ae=r.clientWidth||1,be=r.clientHeight||1;v.rotation.set(S.pitch,S.yaw,0,"XYZ"),v.updateMatrixWorld(!0);let b=d.localToWorld(S.focus.clone()),J=x/2/Math.tan(ch*Math.PI/360)/S.zoom;h.position.set(b.x,b.y,b.z+J),h.lookAt(b),h.near=Math.max(5,J/25),h.far=J*4+3e3,h.aspect=ae/be,h.setViewOffset(ae,be,(.5-a)*ae,0,ae,be)}let O=.0113*p.long,D=new Pr(1,48),X=new Dr(.7,1,48),K=new Map,H=new at().makeBasis(f.across,f.neckUp,f.neckOut),N=new wn().setFromRotationMatrix(H);function B(ae,be,b){let J=ae+"|"+(be||"")+"|"+b;if(K.has(J))return K.get(J);let y=document.createElement("canvas"),T=y.getContext("2d"),V=be?ia(ae,be,.5):ae;y.width=y.height=160,T.fillStyle="rgba(0,0,0,0.55)",T.beginPath(),T.arc(80,80,79,0,7),T.fill();let q=ae;be&&(q=T.createLinearGradient(0,140,0,20),q.addColorStop(.15,ae),q.addColorStop(.85,be)),T.fillStyle=q,T.beginPath(),T.arc(80,80,66,0,7),T.fill(),T.lineWidth=10,T.strokeStyle="#ffffff",T.stroke(),T.fillStyle=Ap(V)>.3?"#1f2937":"#ffffff",T.font="800 96px Arial, Helvetica, sans-serif",T.textAlign="center",T.textBaseline="alphabetic",T.fillText(String(b),80,114);let W=new Ls(y);return W.colorSpace=pn,W.anisotropy=4,K.set(J,W),W}let Q=new Et;{let ae=[],be=[];for(let J=0;J<=20;J++){let y=J/20,T=Math.sin(Math.PI*y);ae.push(y,T,0,y,-T,0)}for(let J=0;J<20;J++){let y=2*J;be.push(y,y+1,y+2,y+1,y+3,y+2)}Q.setAttribute("position",new Xe(ae,3)),Q.setIndex(be)}let ee=ae=>Math.max(1.6*f.strings[ae].gauge,.0034*p.long),de=Math.min(.0039*p.long,.3*Math.abs(f.strings[1].bridge.x-f.strings[0].bridge.x)),ve=f.strings.map((ae,be)=>{let b=new Ct(D,new on({transparent:!0,depthWrite:!1,toneMapped:!1}));b.quaternion.copy(N),b.visible=!1,b.renderOrder=5;let J=new on({toneMapped:!1}),y=new Ct(Ci().tube([ae.nut,ae.bridge,ae.fret],ee(be),10).geometry(),new on({transparent:!0,opacity:.36,depthWrite:!1,toneMapped:!1}));y.visible=!1,y.renderOrder=3;let T=new Ct(Q,new on({transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1,side:Dt}));T.visible=!1,T.matrixAutoUpdate=!1,T.renderOrder=4;let V=new Ct(X,new on({transparent:!0,depthWrite:!1,toneMapped:!1,side:Dt}));return V.quaternion.copy(N),V.position.copy(ae.bridge).lerp(ae.nut,Cp).addScaledVector(f.neckOut,1.5*ae.gauge),V.visible=!1,V.renderOrder=6,d.add(y,T,b,V),{mark:b,glow:J,halo:y,vib:T,ripple:V,on:!1,entry:null,from:null,pluck:null}}),re=[],pe=[1,2],Ee=0;function me(ae){let be=[null,null,null,null];(ae||[]).forEach(b=>{b&&b.s>=0&&b.s<4&&(!be[b.s]||b.sounding)&&(be[b.s]=b)}),re=[],ve.forEach((b,J)=>{let y=be[J],T=f.strings[J],V=!!(y&&y.sounding);if(b.entry=y,b.on=V,b.mark.visible=!!y,b.halo.visible=b.vib.visible=V,b.pluck=V&&y.plucked?{at:performance.now()/1e3-y.plucked.age,ring:y.plucked.ring}:null,b.pluck||(b.ripple.visible=!1,b.halo.material.opacity=.36,b.vib.material.opacity=.62),T.mesh.material=V?b.glow:T.mesh.userData.own,!y)return;let q=y.color2?ia(y.color,y.color2,.5):y.color;b.mark.material.map=B(y.color,y.color2,y.num),b.mark.material.needsUpdate=!0,b.at=f.stop(J,y.n),V&&(b.glow.color.set(ia(q,"#ffffff",.6)),b.halo.material.color.set(q),b.vib.material.color.set(ia(q,"#ffffff",.35)),b.ripple.material.color.set(q),b.from=y.n?b.at:T.nut,re.push(J))}),re.length&&(pe=re.slice()),$()}let fe=new I,R=new I,E=new I;function Y(){let ae=O*Math.max(.47,Math.pow(S.zoom,-.55)),be=de*(.22+.78*Math.abs(1-2*(Ee/.13%1)));ve.forEach((b,J)=>{let y=f.strings[J];b.entry&&(b.mark.scale.setScalar(ae),b.mark.position.copy(b.at).addScaledVector(f.neckOut,y.gauge/2+.2*ae));let T=1;if(b.pluck){let V=performance.now()/1e3-b.pluck.at,q=V/Pp;T=Math.exp(-3.2*V/b.pluck.ring),b.halo.material.opacity=.06+.4*T,b.vib.material.opacity=.2+.55*T,b.ripple.visible=q<1,q<1&&(b.ripple.scale.setScalar(ae*(.35+1.9*Math.sqrt(Math.max(0,q)))),b.ripple.material.opacity=.95*(1-q))}if(b.on){fe.copy(y.bridge).sub(b.from);let V=fe.length();R.copy(f.across).addScaledVector(fe,-f.across.dot(fe)/(V*V)).normalize(),E.crossVectors(fe,R).normalize(),b.vib.matrix.makeBasis(fe,R.multiplyScalar(be*T*(b.pluck?1.35:1)),E).setPosition(b.from),b.vib.matrixWorldNeedsUpdate=!0}})}let F=null,U=new on({color:15984564,transparent:!0,opacity:.8,side:Dt,toneMapped:!1});function Z(ae){if(F&&(d.remove(F),F.geometry.dispose(),F=null),ae&&ae.length){let be=Ci(),b=.0013*p.long;ae.forEach(J=>{let y=f.tape(J);be.grid([y.map(T=>T.clone().addScaledVector(f.neckUp,-b)),y.map(T=>T.clone().addScaledVector(f.neckUp,b))])}),F=new Ct(be.geometry(),U),d.add(F)}$()}let w=f.across,z=f.out,k=f.bowPoints.map(ae=>[ae.dot(w),ae.dot(z)]),oe=f.bowPoints.reduce((ae,be)=>ae+be.dot(f.along),0)/4,L=(t.lean==null?12:t.lean)*Math.PI/180,te=null,se=null,le=.12,Re=!0,ce=0,Me={dir:null,pt:null};function Ve(ae){te&&(d.remove(te),te.userData.dispose()),te=Fr(Pl(e,ae)),se=te.userData.bow,te.matrixAutoUpdate=!1,d.add(te),$()}function Je(){let ae=(re.length?re:pe).slice().sort((W,ne)=>W-ne),be=ae[0],b=ae[ae.length-1],J,y,T;if(be===b){let W=Un(be,1,2),[ne,ie,ue]=[k[W-1],k[W],k[W+1]],Te=2*(ne[0]*(ie[1]-ue[1])+ie[0]*(ue[1]-ne[1])+ue[0]*(ne[1]-ie[1])),Se=ne[0]*ne[0]+ne[1]*ne[1],Ae=ie[0]*ie[0]+ie[1]*ie[1],Ie=ue[0]*ue[0]+ue[1]*ue[1],Ye=(Se*(ie[1]-ue[1])+Ae*(ue[1]-ne[1])+Ie*(ne[1]-ie[1]))/Te,st=(Se*(ue[0]-ie[0])+Ae*(ne[0]-ue[0])+Ie*(ie[0]-ne[0]))/Te;J=[k[be][1]-st,-(k[be][0]-Ye)],y=k[be],T=f.strings[be].gauge}else J=[k[b][0]-k[be][0],k[b][1]-k[be][1]],y=[(k[be][0]+k[b][0])/2,(k[be][1]+k[b][1])/2],T=(f.strings[be].gauge+f.strings[b].gauge)/2;let V=Math.hypot(J[0],J[1])||1,q=J[0]*-n<0?-1:1;return{dir:[J[0]/V*q,J[1]/V*q],pt:y,g:T}}let he=new I,ye=new I,Fe=new I,Le=new I,ke=new I;function ge(ae){if(!te)return!1;let be=Je(),b=!1;if(!Me.dir)Me.dir=be.dir.slice(),Me.pt=be.pt.slice();else{let J=1-Math.exp(-ae*14);for(let T=0;T<2;T++)Me.dir[T]=na(Me.dir[T],be.dir[T],J),Me.pt[T]=na(Me.pt[T],be.pt[T],J);let y=Math.hypot(Me.dir[0],Me.dir[1])||1;Me.dir[0]/=y,Me.dir[1]/=y,b=Math.abs(Me.dir[0]-be.dir[0])+Math.abs(Me.dir[1]-be.dir[1])>2e-4||Math.abs(Me.pt[0]-be.pt[0])+Math.abs(Me.pt[1]-be.pt[1])>.01}return he.copy(w).multiplyScalar(Me.dir[0]).addScaledVector(z,Me.dir[1]),Le.copy(w).multiplyScalar(-Me.dir[1]).addScaledVector(z,Me.dir[0]),Le.dot(z)<0&&Le.negate(),ye.copy(Le).multiplyScalar(Math.cos(L)).addScaledVector(f.along,-Math.sin(L)),Fe.crossVectors(he,ye),ce!==(Re?0:1)&&(ce=Un(ce+(Re?-ae:ae)/.55,0,1),b=!0),te.visible=ce<1,ke.copy(w).multiplyScalar(Me.pt[0]).addScaledVector(z,Me.pt[1]).addScaledVector(f.along,oe).addScaledVector(Le,be.g/2+.4).addScaledVector(he,-le*se.hair).addScaledVector(Le,Ll(ce/.4)*.05*p.long).addScaledVector(he,-Ll((ce-.15)/.85)*1.9*se.hair),te.matrix.makeBasis(he,ye,Fe).setPosition(ke),te.matrixWorldNeedsUpdate=!0,b}function Ge(ae){le=Un(ae,0,1),$()}function qe(ae,be){Re=!!ae,be&&(ce=Re?0:1),$()}let He=!1,nt=0,xt=0,Lt=0,et=!1;function $(){He||et||(He=!0,nt=requestAnimationFrame(Bt),xt=setTimeout(()=>Bt(performance.now()),160))}function Tt(ae){let be=!1;if(P){P.t=Math.min(1,P.t+ae/.45);let b=Ll(P.t),J=P.from,y=P.to;S.yaw=J.yaw+P.dyaw*b,S.pitch=na(J.pitch,y.pitch,b),S.zoom=Math.exp(na(Math.log(J.zoom),Math.log(y.zoom),b)),S.focus.lerpVectors(J.focus,y.focus,b),P.t>=1?P=null:be=!0}return re.length&&(Ee+=ae,be=!0),j(),ge(ae)&&(be=!0),Y(),be}function Bt(ae){if(et)return;He=!1,cancelAnimationFrame(nt),clearTimeout(xt);let be=Un((ae-Lt)/1e3,0,.05);Lt=ae;let b=Tt(be);i.render(c,h),b&&$()}function dt(){Tt(0),i.render(c,h)}let Xt="";function jt(){let ae=r.clientWidth||1,be=r.clientHeight||1,b=ae+"x"+be+"@"+i.getPixelRatio();Xt!==b&&(Xt=b,i.setSize(ae,be,!1),dt())}function Ke(ae,be){let b=typeof ae=="string"?M[ae]||M[A]:ae,J={yaw:b.yaw,pitch:b.pitch,zoom:b.zoom||1,focus:(b.focus||g).clone()},y=Math.PI*2,T=(J.yaw-S.yaw)%y;T>Math.PI&&(T-=y),T<-Math.PI&&(T+=y),S.name=typeof ae=="string"?ae:null,be||t.shot?(S.yaw+=T,S.pitch=J.pitch,S.zoom=J.zoom,S.focus.copy(J.focus),P=null):P={t:0,from:{yaw:S.yaw,pitch:S.pitch,zoom:S.zoom,focus:S.focus.clone()},to:J,dyaw:T},$()}let ut=new Map,je=0,it=()=>{P=null,S.name=null,G(),$()},Be=ae=>{if(l.setPointerCapture(ae.pointerId),ut.set(ae.pointerId,[ae.clientX,ae.clientY]),l.style.cursor="grabbing",ut.size===2){let[be,b]=[...ut.values()];je=Math.hypot(be[0]-b[0],be[1]-b[1])}},ot=ae=>{let be=ut.get(ae.pointerId);if(!be)return;if(ut.set(ae.pointerId,[ae.clientX,ae.clientY]),ut.size===2){let[y,T]=[...ut.values()],V=Math.hypot(y[0]-T[0],y[1]-T[1]);je&&(S.zoom=Un(S.zoom*V/je,.6,9),it()),je=V;return}let b=ae.clientX-be[0],J=ae.clientY-be[1];!b&&!J||(S.yaw+=b*.009,S.pitch=Un(S.pitch+J*.009,-1.45,1.45),it())},_t=ae=>{ut.delete(ae.pointerId),je=0,ut.size||(l.style.cursor="grab")},gt=ae=>{ae.preventDefault(),S.zoom=Un(S.zoom*Math.exp(-ae.deltaY*.0016),.6,9),it()},At=()=>{Ke(A),G(A)},zt=ae=>{let be={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[ae.key];be?(S.yaw+=be[0],S.pitch=Un(S.pitch+be[1],-1.45,1.45),it(),ae.preventDefault()):ae.key==="Home"?At():(ae.key==="PageUp"||ae.key==="PageDown")&&(S.zoom=Un(S.zoom*(ae.key==="PageUp"?1.2:1/1.2),.6,9),it(),ae.preventDefault())};l.addEventListener("pointerdown",Be),l.addEventListener("pointermove",ot),l.addEventListener("pointerup",_t),l.addEventListener("pointercancel",_t),l.addEventListener("wheel",gt,{passive:!1}),l.addEventListener("dblclick",At),l.addEventListener("keydown",zt);let Vt=window.ResizeObserver?new ResizeObserver(jt):null;return Vt&&Vt.observe(r),Ve(t.bow),t.tapes&&Z(t.tapes),jt(),$(),{name:e,rig:f,body:d,box:p,scene:c,camera:h,renderer:i,view:S,home:A,setLit:me,setBow:Ge,setBowing:qe,setBowKind:Ve,setTapes:Z,setView:Ke,resize:jt,renderNow:dt,setCentre(ae){ae!==a&&(a=ae,$())},setScale(ae){ae>0&&Math.abs(ae-s)>.01&&(s=ae,o(),jt())},onViewChange(ae){G=ae||(()=>{})},dispose(){et=!0,cancelAnimationFrame(nt),clearTimeout(xt),Vt&&Vt.disconnect(),d.userData.dispose(),te&&te.userData.dispose(),ve.forEach(ae=>{ae.mark.material.dispose(),ae.glow.dispose(),ae.halo.geometry.dispose(),ae.halo.material.dispose(),ae.vib.material.dispose(),ae.ripple.material.dispose()}),K.forEach(ae=>ae.dispose()),D.dispose(),X.dispose(),Q.dispose(),U.dispose(),F&&F.geometry.dispose(),c.environment&&c.environment.dispose(),i.dispose(),l.remove()}}}return mh(Lp);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
Strings3D.builtFrom=189424;
