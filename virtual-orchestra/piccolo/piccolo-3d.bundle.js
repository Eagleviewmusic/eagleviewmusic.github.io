var Piccolo3D=(()=>{var Rh=Object.create;var is=Object.defineProperty;var Ch=Object.getOwnPropertyDescriptor;var Ph=Object.getOwnPropertyNames;var Ih=Object.getPrototypeOf,Lh=Object.prototype.hasOwnProperty;var Dh=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Uh=(i,e)=>{for(var t in e)is(i,t,{get:e[t],enumerable:!0})},Vl=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ph(e))!Lh.call(i,r)&&r!==t&&is(i,r,{get:()=>e[r],enumerable:!(n=Ch(e,r))||n.enumerable});return i};var Nh=(i,e,t)=>(t=i!=null?Rh(Ih(i)):{},Vl(e||!i||!i.__esModule?is(t,"default",{value:i,enumerable:!0}):t,i)),Oh=i=>Vl(is({},"__esModule",{value:!0}),i);var bh=Dh((jm,fa)=>{(function(i){"use strict";let e={},t=Math.PI/180;e.about="Piccolo in C, Boehm system, conical grenadilla body, silver head joint, closed G sharp, split E",e.x0=-48.5,e.x1=261.4,e.at=(a,o,l)=>({x:a,u:l*Math.sin(o*t),z:l*Math.cos(o*t)}),e.head=[[-48.5,0],[-48.4,1.6],[-48.2,2.85],[-47.7,4.4],[-47.2,5.15],[-46.7,5.58],[-46.1,5.88],[-45.6,6,1],[-45.4,6.18,1],[-44.7,6.46],[-44,6.74],[-43.6,6.82],[-43.25,6.68],[-43.02,6.3],[-42.95,5.95,1],[45.8,5.95,1],[45.86,6.16,1],[46.6,6.18],[47.8,6.22],[48.9,6.32],[49.9,6.5],[50.8,6.78],[51.6,7.14],[52.3,7.51],[52.8,7.8],[53.15,7.95,1],[69.9,7.95,1],[70.15,7.75,1]],e.crownRing=[-45.35,-43.95],e.body=[[70.2,8.25,1],[70.5,8.4,1],[71.6,8.48],[72.6,8.62],[73.6,8.78],[74.1,8.82,1],[74.26,8.7,1],[74.3,8.78,1],[88.5,8.62],[105,8.47],[122,8.33],[139,8.2],[156,8.08],[172,7.98],[189,7.88],[206,7.76],[223,7.6],[240,7.47],[257,7.37,1],[257.05,7.37,1],[258.35,7.37,1],[258.5,7.2,1],[258.65,7.37,1],[259.75,7.37,1],[259.9,7.2,1],[260.05,7.35,1],[260.7,7.1],[261.2,6.5],[261.4,5.6,1],[261.35,4.3,1]],e.wood=[74.3,257],e.bore={head:5.5,foot:4.2},e.tenon=[[52.8,54,6.85,"silver"],[54,62.5,6.95,"cork"],[62.5,70.2,7,"silver"]],e.joints={head:[-48.5,70.2],body:[70.2,261.4]},e.jointOf=a=>a<70.18?"head":"body";let n=(a,o)=>{if(o<=a[0][0])return a[0][1];for(let l=1;l<a.length;l++)if(o<=a[l][0]){let c=a[l-1],h=a[l],u=(o-c[0])/(h[0]-c[0]||1);return c[1]+(h[1]-c[1])*u}return a[a.length-1][1]};e.R=a=>a<70.18?n(e.head,a):n(e.body,a),e.lip={r:10.4,zc:-1.5,hole:{x:0,u:-.8,hx:5.6,hu:4.6},outline:[[-19.8,-1.5],[-19.7,-3.9],[-19,-6.2],[-17.6,-8.05],[-15.6,-9.15],[-12.3,-9.65],[-5.5,-9.8],[0,-9.85],[7.9,-9.95],[12.9,-10],[16.3,-9.75],[18.65,-8.9],[20.3,-7.4],[21.05,-5],[21.1,-2.35],[20.3,.7],[19.3,3.7],[17.3,6.55],[14.3,8.4],[10.25,9.45],[5.4,9.95],[0,10.05],[-5.5,9.8],[-10.25,9.05],[-13.9,7.75],[-16.6,5.75],[-18.6,2.85],[-19.6,.5]],back:{x0:-13.5,x1:14.5,z:-4.4}},e.rods=[{id:"main",x0:95.3,x1:234.4,u:-15.6,z:4.65,r:1.9},{id:"trill",x0:85.5,x1:227.8,u:-16.5,z:-1.45,r:1.5},{id:"split",x0:166.2,x1:195.6,u:-19.5,z:1.3,r:1},{id:"thumb",x0:118,x1:159.1,u:-11.7,z:-5.4,r:1.3},{id:"foot",x0:234.4,x1:254.5,u:0,z:12,r:2.3}],e.rod=a=>e.rods.find(o=>o.id===a),e.posts=[["main",95.3,2.05],["main",117.9,2.05],["main",177.1,1.95],["main",234.4,2.1],["trill",85.5,2],["trill",227.8,1.95],["thumb",118,1.9],["thumb",159.1,1.9],["foot",234.4,2.3],["foot",254.5,2.3]],e.ribs=[{x0:76.8,x1:240.6,th:-62,w:4.4},{x0:113.5,x1:163.5,th:-118,w:4.2},{x0:230.6,x1:258,th:0,w:5}];let r=3.1,s=4.6;e.cups=[{id:"L1",x:112.2,th:-11,r:5.4,rod:"main",rest:"open",hole:"C\u266F",name:"C key",disc:5.45},{id:"Th",x:122.2,th:-147,r:5.3,rod:"thumb",rest:"open",hole:"C",name:"Thumb key"},{id:"Bb",x:133.9,th:-10.6,r:5.5,rod:"main",rest:"open",hole:"B",name:"B\u266D key"},{id:"A",x:144.6,th:-10.4,r:5.45,rod:"main",rest:"open",hole:"B\u266D",name:"A key"},{id:"G1",x:157.2,th:-5,r:5.45,rod:"main",rest:"open",hole:"A",name:"G key"},{id:"G2",x:166,th:-8.4,r:5.45,rod:"split",rest:"open",hole:"G\u266F",name:"Lower G key"},{id:"GsP",x:168.5,th:-119,r:4.9,rod:"main",rest:"closed",hole:"G\u266F",name:"G\u266F pad"},{id:"Fs",x:179.9,th:-13,r:5.45,rod:"main",rest:"open",hole:"G",name:"F\u266F key"},{id:"F",x:192.4,th:-10.3,r:5.5,rod:"main",rest:"open",hole:"F\u266F",name:"F key"},{id:"E",x:207,th:-11.8,r:5.5,rod:"main",rest:"open",hole:"F",name:"E key",disc:5.6},{id:"D",x:221.8,th:-11.6,r:5.5,rod:"main",rest:"open",hole:"E",name:"D key",disc:5.6},{id:"EbP",x:235.2,th:56,r:5.6,h:1.6,rod:"foot",rest:"closed",hole:"D\u266F",name:"E\u266D pad"},{id:"trDsP",x:96.2,th:-134,r:4.2,rod:"trill",rest:"closed",hole:"D\u266F trill",name:"D\u266F trill pad"},{id:"trDP",x:106.1,th:-134,r:4.2,rod:"trill",rest:"closed",hole:"D trill",name:"D trill pad"}];for(let a of e.cups){a.R=e.R(a.x)+(a.h||r);let o=e.at(a.x,a.th,a.R);a.u=o.u,a.z=o.z}e.cup=a=>e.cups.find(o=>o.id===a),e.discs=[{id:"L1",x:112.2,th:-11,r:5.45,on:"L1",finger:"L1"},{id:"L2",x:139.4,th:-11.2,r:5.4,on:"A",over:"Bb",finger:"L2"},{id:"L3",x:161.8,th:5,r:5.6,on:"G1",over:"G2",finger:"L3"},{id:"R1",x:186,th:-11.6,r:5.45,on:"F",over:"Fs",finger:"R1"},{id:"R2",x:207,th:-10,r:5.6,on:"E",finger:"R2"},{id:"R3",x:221.8,th:-10,r:5.6,on:"D",finger:"R3"}];for(let a of e.discs){a.R=e.R(a.x)+s;let o=e.at(a.x,a.th,a.R);a.u=o.u,a.z=o.z}e.disc=a=>e.discs.find(o=>o.id===a),e.arms=[{cup:"L1",x:112.2,tip:-18.6},{cup:"Bb",x:133.1,tip:-17.7},{cup:"A",x:144.6,tip:-18.1},{cup:"G1",x:156.1,tip:-18.4},{cup:"G2",x:166,tip:-22.5},{cup:"Fs",x:180.3,tip:-17.5},{cup:"F",x:192,tip:-17.4},{cup:"E",x:206.1,tip:-17.5},{cup:"D",x:221.4,tip:-17.5}],e.collars=[["trill",96.6,-18.7],["trill",106.2,-18.8],["main",148.7,-18.1],["main",173.9,-17.5],["main",186,-17.4]],e.clamps=[{x:183,u0:-21.1,u1:-9.2,w:2.2},{x:194.9,u0:-21.1,u1:-12,w:2.2}],e.touches={Gs:{name:"G\u266F lever",finger:"L4",hint:"left little finger",rod:"main",at:[165.4,17.6],bar:[[172.9,-9.1],[173,-5.7],[173,1],[173,6.9]],barW:2.2,spoon:[[172,6.9],[171.35,8.05],[169.7,9.05],[166.65,10.55],[162.45,12.7],[159.4,15.2],[158.25,17.7],[158.1,19.75],[159.1,21.6],[161.3,22.95],[163.3,23.3],[166.15,22.65],[169.2,20.8],[171.55,18.3],[173.05,15.3],[173.9,11.9],[174.1,6.9]],z:[[-15.6,4.65],[-14,6.9],[-12,8.1],[-10,9.1],[-7,10.2],[-4,10.9],[0,11.3],[7,10.8],[14,9.3],[23.3,7.2]]},BbL:{name:"B\u266D side lever",finger:"R1",hint:"right first finger, rolled over",rod:"main",at:[172.8,-12.7],outline:[[169.15,-15.35],[169,-14.45],[169.95,-14.1],[170.45,-12.7],[171.4,-11.1],[172.95,-10.25],[174.6,-10.55],[175.7,-11.95],[175.6,-13.6],[174.3,-14.75],[172.4,-15.1],[170.6,-15.05],[169.9,-15.65]],arm:[[169.7,-17.4],[169.6,-14.6]],z:10.7},trD:{name:"D trill key",finger:"R2",hint:"right second finger",rod:"trill",at:[199.7,-17],x:199.7,w:3.3,u0:-20.1,u1:-11.6,z:8.2},trDs:{name:"D\u266F trill key",finger:"R3",hint:"right third finger",rod:"trill",at:[214.6,-17],x:214.6,w:3.6,u0:-19.7,u1:-11.8,z:8.2},Eb:{name:"E\u266D key",finger:"R4",hint:"right little finger",rod:"foot",at:[247.2,-9.4],outline:[[253.45,-9.28],[253.36,-8],[253.09,-7.16],[252.64,-6.47],[252.02,-5.91],[251.23,-5.47],[250.25,-5.15],[249.06,-4.96],[247.25,-4.9],[245.44,-4.96],[244.25,-5.15],[243.27,-5.47],[242.48,-5.91],[241.86,-6.47],[241.41,-7.16],[241.14,-8],[241.05,-9.28],[241.16,-10.24],[241.49,-11.07],[242.03,-11.82],[242.76,-12.45],[243.66,-12.97],[244.71,-13.35],[245.89,-13.58],[247.25,-13.66],[248.61,-13.58],[249.79,-13.35],[250.84,-12.97],[251.74,-12.45],[252.47,-11.82],[253.01,-11.07],[253.34,-10.24]],pad:[[237.47,2.77],[236.38,3.77],[234.7,4.44],[232.51,5.27],[230.83,6.1],[229.74,7.1],[229.57,7.94],[230.16,8.95],[231.67,9.8],[234.02,10.23],[236.21,10.16],[238.22,9.66],[239.65,8.83],[240.49,7.65],[240.74,6.65],[240.07,5.8],[239.32,4.96],[238.9,3.78],[238.81,2.77]],face:-51,R:11.9,len:13.2,wid:12.6,armX:247.8},T:{name:"Thumb B key",finger:"LT",hint:"left thumb",rod:"thumb",back:!0,at:[134.7,.3],th:-153,R:13.2,x0:126.6,x1:142.8,v0:-4.5,v1:5,armX:140.5},Tb:{name:"Thumb B\u266D key",finger:"LT",hint:"left thumb, slid toward the head",rod:"thumb",back:!0,at:[121.2,3.6],th:-153,R:14.6,armX:122.1,outline:[[121.2,9.4],[120.6,8.7],[119.4,7.8],[118,6.8],[117.3,5.4],[117.8,3.8],[119.1,2],[120.7,.2],[122.3,-1.3],[123.8,-2.4],[125.1,-2.6],[126,-1.7],[126.1,.2],[125.5,2.8],[124.6,5.6],[123.7,8.2],[123,9.4]]}},e.linkage=function(a){let o=c=>a.has(c),l=new Set(["GsP","EbP","trDP","trDsP"]);return o("L1")&&l.add("L1"),(o("T")||o("Tb"))&&l.add("Th"),o("L2")&&l.add("A"),(o("L2")||o("Tb")||o("BbL")||o("R1"))&&l.add("Bb"),o("L3")&&l.add("G1"),(o("L3")||o("R2"))&&l.add("G2"),(o("R1")||o("R2")||o("R3"))&&l.add("Fs"),o("R1")&&l.add("F"),o("R2")&&l.add("E"),o("R3")&&l.add("D"),o("Gs")&&l.delete("GsP"),o("Eb")&&l.delete("EbP"),o("trD")&&l.delete("trDP"),o("trDs")&&l.delete("trDsP"),l},e.keys=["T","Tb","L1","L2","L3","Gs","BbL","R1","trD","R2","trDs","R3","Eb"],e.chart=[["D4","T 123 123"],["D#4","T 123 123 Eb"],["E4","T 123 12- Eb"],["F4","T 123 1-- Eb"],["F#4","T 123 --3 Eb"],["G4","T 123 --- Eb"],["G#4","T 123 --- G# Eb"],["A4","T 12- --- Eb"],["A#4","T 1-- 1-- Eb","Tb 1-- --- Eb","T 1-- --- BbL Eb"],["B4","T 1-- --- Eb"],["C5","- 1-- --- Eb"],["C#5","- --- --- Eb"],["D5","T -23 123"],["D#5","T -23 123 Eb"],["E5","T 123 12- Eb"],["F5","T 123 1-- Eb"],["F#5","T 123 --3 Eb"],["G5","T 123 --- Eb"],["G#5","T 123 --- G# Eb"],["A5","T 12- --- Eb"],["A#5","T 1-- 1-- Eb","Tb 1-- --- Eb","T 1-- --- BbL Eb"],["B5","T 1-- --- Eb"],["C6","- 1-- --- Eb"],["C#6","- --- --- Eb"],["D6","T -23 --- Eb"],["D#6","T 123 123 G# Eb"],["E6","T 12- 12- Eb"],["F6","T 1-3 1-- Eb"],["F#6","T 1-3 --3 Eb","T 1-3 -23"],["G6","- 123 --- Eb"],["G#6","- -23 -23 G# Eb","- -23 --- G# Eb"],["A6","T -2- 1-- Eb"],["A#6","T --- 1-- D"],["B6","T 1-3 --- D#"],["C7","- 123 1-- G#"]],typeof fa<"u"&&fa.exports&&(fa.exports=e),i.PiccoloShape=e})(typeof window<"u"?window:globalThis)});var nf={};Uh(nf,{createPiccolo:()=>tf});var An={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Fh=0,wl=1,di=2;var qc=5,Ai=100,Bh=101,zh=102;var Yc=104,kh=200,aa=201,Hh=202,Vh=203,Qa=204,eo=205,Gh=206,Wh=207,Xh=208,jh=209,qh=210,Yh=211,Zh=212,Jh=213,Kh=214,$h=0,Qh=1,eu=2,tu=3,nu=4,iu=5,ru=6,su=7;var Zc=0;var Jc=5;var Kc=7;var $c=300,rr=301,sr=302,to=303,no=304,oa=306,Ur=1e3,Nr=1001,io=1002,Sn=1003,au=1004;var rs=1005;var bn=1006,ya=1007;var ai=1008;var li=1009,Qc=1010,eh=1011,Or=1012,Al=1013,Pi=1014,jn=1015,Zr=1016,Rl=1017,Cl=1018,ar=1020,th=35902,nh=1021,ih=1022,fn=1023,rh=1024,sh=1025,Fr=1026,or=1027,ah=1028,Pl=1029,oh=1030,Il=1031;var Ll=1033,Ls=33776,Ds=33777,Us=33778,Ns=33779,ro=35840,so=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37808,po=37809,fo=37810,mo=37811,go=37812,vo=37813,_o=37814,xo=37815,yo=37816,Mo=37817,bo=37818,So=37819,Eo=37820,To=37821,Os=36492,wo=36494,Ao=36495,lh=36283,Ro=36284,Co=36285,Po=36286;var Fs=2300,Io=2301,Ma=2302,Gl=2400,Wl=2401,Xl=2402;var $i="",Jt="srgb",mr="srgb-linear",la="linear",dt="srgb";var zi=7680;var ou=512,lu=513,cu=514,hu=515,uu=516,du=517,pu=518,fu=519,jl=35044;var ql="300 es",lr=2e3,Bs=2001,Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,tr=Math.PI/180,Br=180/Math.PI;function Ni(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Wt[255&i]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[255&e]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[63&t|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[255&n]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Lo(i,e){return(i%e+e)%e}function Pr(i,e,t){return(1-t)*i+t*e}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var ca={DEG2RAD:tr,RAD2DEG:Br,generateUUID:Ni,clamp:Lt,euclideanModulo:Lo,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Pr,damp:function(i,e,t,n){return Pr(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(Lo(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*tr},radToDeg:function(i){return i*Br},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Yt,denormalize:Qi},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=r[0],m=r[3],_=r[6],x=r[1],v=r[4],b=r[7],w=r[2],T=r[5],N=r[8];return s[0]=a*g+o*x+l*w,s[3]=a*m+o*v+l*T,s[6]=a*_+o*b+l*N,s[1]=c*g+h*x+u*w,s[4]=c*m+h*v+u*T,s[7]=c*_+h*b+u*N,s[2]=d*g+p*x+f*w,s[5]=d*m+p*v+f*T,s[8]=d*_+p*b+f*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ba.makeScale(e,t)),this}rotate(e){return this.premultiply(ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Je;function ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){let i=zs("canvas");return i.style.display="block",i}var Zl={};function Cr(i){i in Zl||(Zl[i]=!0,console.warn(i))}var nt={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===dt&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?la:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function nr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Jl=[.64,.33,.3,.6,.15,.06],Kl=[.2126,.7152,.0722],$l=[.3127,.329],Ql=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ki;nt.define({[mr]:{primaries:Jl,whitePoint:$l,transfer:la,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:Kl,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Jl,whitePoint:$l,transfer:dt,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:Kl,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Do=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=zs("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*qn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*qn(t[n]/255)):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gu=0,ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Sa(r[a].image)):s.push(Sa(r[a]))}else s=Sa(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vu=0,an=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Ni(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null,an.DEFAULT_MAPPING=$c,an.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,w=(_+1)/2,T=(h+d)/4,N=(u+g)/4,z=(f+m)/4;return v>b&&v>w?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=N/n):b>w?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=z/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=N/s,r=z/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends Yn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new an(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ks(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hs=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,_=l*d+c*p+h*f+u*g,x=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,_*x);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let b=o*x;if(l=l*m+d*b,c=c*m+p*b,h=h*m+f*b,u=u*m+g*b,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new U,tc=new $t,dn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),as.subVectors(this.max,Sr),Hi.subVectors(e.a,Sr),Vi.subVectors(e.b,Sr),Gi.subVectors(e.c,Sr),Qn.subVectors(Vi,Hi),ei.subVectors(Gi,Vi),yi.subVectors(Hi,Gi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-yi.y,yi.x,0];return!!Ta(t,Hi,Vi,Gi,as)&&(t=[1,0,0,0,1,0,0,0,1],!!Ta(t,Hi,Vi,Gi,as)&&(os.crossVectors(Qn,ei),t=[os.x,os.y,os.z],Ta(t,Hi,Vi,Gi,as)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,ss=new dn,Hi=new U,Vi=new U,Gi=new U,Qn=new U,ei=new U,yi=new U,Sr=new U,as=new U,os=new U,Mi=new U;function Ta(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mi.fromArray(i,s);let o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _u=new dn,Er=new U,wa=new U,Nn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_u.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Er,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(wa)),this.expandByPoint(Er.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new U,Aa=new U,ls=new U,ti=new U,Ra=new U,cs=new U,Ca=new U,Zn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Aa.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(Aa);let s=.5*e.distanceTo(t),a=-this.direction.dot(ls),o=ti.dot(this.direction),l=-ti.dot(ls),c=ti.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Aa).addScaledVector(ls,d),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),r=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,r,s){Ra.subVectors(t,e),cs.subVectors(n,e),Ca.crossVectors(Ra,cs);let a,o=this.direction.dot(Ca);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ti.subVectors(this.origin,e);let l=a*this.direction.dot(cs.crossVectors(ti,cs));if(l<0)return null;let c=a*this.direction.dot(Ra.cross(ti));if(c<0||l+c>o)return null;let h=-a*ti.dot(Ca);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=f,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Wi.setFromMatrixColumn(e,0).length(),s=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xu,e,yu)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ni.crossVectors(n,hn),ni.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ni.crossVectors(n,hn)),ni.normalize(),hs.crossVectors(hn,ni),r[0]=ni.x,r[4]=hs.x,r[8]=hn.x,r[1]=ni.y,r[5]=hs.y,r[9]=hn.y,r[2]=ni.z,r[6]=hs.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],_=n[14],x=n[3],v=n[7],b=n[11],w=n[15],T=r[0],N=r[4],z=r[8],G=r[12],X=r[1],$=r[5],J=r[9],ne=r[13],q=r[2],oe=r[6],ce=r[10],ge=r[14],pe=r[3],_e=r[7],y=r[11],A=r[15];return s[0]=a*T+o*X+l*q+c*pe,s[4]=a*N+o*$+l*oe+c*_e,s[8]=a*z+o*J+l*ce+c*y,s[12]=a*G+o*ne+l*ge+c*A,s[1]=h*T+u*X+d*q+p*pe,s[5]=h*N+u*$+d*oe+p*_e,s[9]=h*z+u*J+d*ce+p*y,s[13]=h*G+u*ne+d*ge+p*A,s[2]=f*T+g*X+m*q+_*pe,s[6]=f*N+g*$+m*oe+_*_e,s[10]=f*z+g*J+m*ce+_*y,s[14]=f*G+g*ne+m*ge+_*A,s[3]=x*T+v*X+b*q+w*pe,s[7]=x*N+v*$+b*oe+w*_e,s[11]=x*z+v*J+b*ce+w*y,s[15]=x*G+v*ne+b*ge+w*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],_=e[15],x=u*m*c-g*d*c+g*l*p-o*m*p-u*l*_+o*d*_,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*_-a*d*_,b=h*g*c-f*u*c+f*o*p-a*g*p-h*o*_+a*u*_,w=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,T=t*x+n*v+r*b+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return e[0]=x*N,e[1]=(g*d*s-u*m*s-g*r*p+n*m*p+u*r*_-n*d*_)*N,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*_+n*l*_)*N,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*N,e[4]=v*N,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*_+t*d*_)*N,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*_-t*l*_)*N,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*N,e[8]=b*N,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*_-t*u*_)*N,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*_+t*o*_)*N,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*N,e[12]=w*N,e[13]=(h*g*r-f*u*r+f*n*d-t*g*d-h*n*m+t*u*m)*N,e[14]=(f*o*r-a*g*r-f*n*l+t*g*l+a*n*m-t*o*m)*N,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,_=o*u,x=l*c,v=l*h,b=l*u,w=n.x,T=n.y,N=n.z;return r[0]=(1-(g+_))*w,r[1]=(p+b)*w,r[2]=(f-v)*w,r[3]=0,r[4]=(p-b)*T,r[5]=(1-(d+_))*T,r[6]=(m+x)*T,r[7]=0,r[8]=(f+v)*N,r[9]=(m-x)*N,r[10]=(1-(d+g))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Wi.set(r[0],r[1],r[2]).length(),a=Wi.set(r[4],r[5],r[6]).length(),o=Wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xn.copy(this);let l=1/s,c=1/a,h=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=c,xn.elements[5]*=c,xn.elements[6]*=c,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===lr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Bs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,g;if(o===lr)f=(a+s)*u,g=-2*u;else{if(o!==Bs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new U,xn=new qe,xu=new U(0,0,0),yu=new U(1,1,1),ni=new U,hs=new U,hn=new U,nc=new qe,ic=new $t,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Mu=0,rc=new U,Xi=new $t,Gn=new qe,us=new U,Tr=new U,bu=new U,Su=new $t,sc=new U(1,0,0),ac=new U(0,1,0),oc=new U(0,0,1),lc={type:"added"},Eu={type:"removed"},ji={type:"childadded",child:null},Pa={type:"childremoved",child:null},En=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new On,n=new $t,r=new U(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?us.copy(e):us.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Tr,us,this.up):Gn.lookAt(us,Tr,this.up),this.quaternion.setFromRotationMatrix(Gn),r&&(Gn.extractRotation(r.matrixWorld),Xi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eu),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};En.DEFAULT_UP=new U(0,1,0),En.DEFAULT_MATRIX_AUTO_UPDATE=!0,En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new U,Wn=new U,Ia=new U,Xn=new U,qi=new U,Yi=new U,cc=new U,La=new U,Da=new U,Ua=new U,Na=new ft,Oa=new ft,Fa=new ft,si=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yn.subVectors(r,t),Wn.subVectors(n,t),Ia.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Wn),l=yn.dot(Ia),c=Wn.dot(Wn),h=Wn.dot(Ia),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Na.setScalar(0),Oa.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Na,s.x),a.addScaledVector(Oa,s.y),a.addScaledVector(Fa,s.z),a}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),Wn.subVectors(e,t),yn.cross(Wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),.5*yn.cross(Wn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;qi.subVectors(r,n),Yi.subVectors(s,n),La.subVectors(e,n);let l=qi.dot(La),c=Yi.dot(La);if(l<=0&&c<=0)return t.copy(n);Da.subVectors(e,r);let h=qi.dot(Da),u=Yi.dot(Da);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);Ua.subVectors(e,s);let p=qi.dot(Ua),f=Yi.dot(Ua);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Yi,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return cc.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(cc,o);let _=1/(m+g+d);return a=g*_,o=d*_,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Lo(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ba(a,s,e+1/3),this.g=Ba(a,s,e),this.b=Ba(a,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return nt.fromWorkingColorSpace(Xt.copy(this),e),65536*Math.round(Lt(255*Xt.r,0,255))+256*Math.round(Lt(255*Xt.g,0,255))+Math.round(Lt(255*Xt.b,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,r=Xt.g,s=Xt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Jt){nt.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,r=Xt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(ds);let n=Pr(ii.h,ds.h,t),r=Pr(ii.s,ds.s,t),s=Pr(ii.l,ds.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Xe;Xe.NAMES=hh;var Tu=0,Ii=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Ni(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=eo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jn=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=wu();function wu(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var It=new U,ps=new me,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var Vs=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Le=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Au=0,pn=new qe,za=new En,Zi=new U,un=new dn,wr=new dn,zt=new U,ht=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ch(e)?Gs:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(un.min,wr.min),un.expandByPoint(zt),zt.addVectors(un.max,wr.max),un.expandByPoint(zt)):(un.expandByPoint(wr.min),un.expandByPoint(wr.max))}un.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(zt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),zt.add(Zi)),r=Math.max(r,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new U,l[z]=new U;let c=new U,h=new U,u=new U,d=new me,p=new me,f=new me,g=new U,m=new U;function _(z,G,X){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,G),u.fromBufferAttribute(n,X),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,G),f.fromBufferAttribute(s,X),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let $=1/(p.x*f.y-f.x*p.y);isFinite($)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar($),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar($),o[z].add(g),o[G].add(g),o[X].add(g),l[z].add(m),l[G].add(m),l[X].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let z=0,G=x.length;z<G;++z){let X=x[z],$=X.start;for(let J=$,ne=$+X.count;J<ne;J+=3)_(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let v=new U,b=new U,w=new U,T=new U;function N(z){w.fromBufferAttribute(r,z),T.copy(w);let G=o[z];v.copy(G),v.sub(w.multiplyScalar(w.dot(G))).normalize(),b.crossVectors(T,G);let X=b.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,X)}for(let z=0,G=x.length;z<G;++z){let X=x[z],$=X.start;for(let J=$,ne=$+X.count;J<ne;J+=3)N(e.getX(J+0)),N(e.getX(J+1)),N(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let _=0;_<h;_++)d[f++]=c[p++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=new qe,bi=new Zn,fs=new Nn,uc=new U,ms=new U,gs=new U,vs=new U,ka=new U,_s=new U,dc=new U,xs=new U,Tt=class extends En{constructor(e=new ht,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ka.fromBufferAttribute(u,e),a?_s.addScaledVector(ka,h):_s.addScaledVector(ka.sub(t),h))}t.add(_s)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(s),bi.copy(e.ray).recast(e.near),fs.containsPoint(bi.origin)===!1&&(bi.intersectSphere(fs,uc)===null||bi.origin.distanceToSquared(uc)>(e.far-e.near)**2))return;hc.copy(s).invert(),bi.copy(e.ray).applyMatrix4(hc),n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,bi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=ys(this,_,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=ys(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)r=ys(this,_,e,n,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=ys(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function ys(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ms),i.getVertexPosition(l,gs),i.getVertexPosition(c,vs);let h=(function(u,d,p,f,g,m,_,x){let v;if(v=d.side===1?f.intersectTriangle(_,m,g,!0,x):f.intersectTriangle(g,m,_,d.side===0,x),v===null)return null;xs.copy(x),xs.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(xs);return b<p.near||b>p.far?null:{distance:b,point:xs.clone(),object:u}})(i,e,t,n,ms,gs,vs,dc);if(h){let u=new U;si.getBarycoord(dc,ms,gs,vs,u),r&&(h.uv=si.getInterpolatedAttribute(r,o,l,c,u,new me)),s&&(h.uv1=si.getInterpolatedAttribute(s,o,l,c,u,new me)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};si.getNormal(ms,gs,vs,d.normal),h.face=d,h.barycoord=u}return h}var ci=class i extends ht{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,_,x,v,b,w,T,N,z,G){let X=b/N,$=w/z,J=b/2,ne=w/2,q=T/2,oe=N+1,ce=z+1,ge=0,pe=0,_e=new U;for(let y=0;y<ce;y++){let A=y*$-ne;for(let C=0;C<oe;C++){let F=C*X-J;_e[g]=F*x,_e[m]=A*v,_e[_]=q,c.push(_e.x,_e.y,_e.z),_e[g]=0,_e[m]=0,_e[_]=T>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(C/N),u.push(1-y/z),ge+=1}}for(let y=0;y<z;y++)for(let A=0;A<N;A++){let C=d+A+oe*y,F=d+A+oe*(y+1),W=d+(A+1)+oe*(y+1),V=d+(A+1)+oe*y;l.push(C,F,V),l.push(F,W,V),pe+=6}o.addGroup(p,pe,G),p+=pe,d+=ge}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let r in n)e[r]=n[r]}return e}function uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ru={clone:cr,merge:Zt},Qt=class extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Li=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=lr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new U,pc=new me,fc=new me,Kt=class extends Li{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Br*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*tr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Br*Math.atan(Math.tan(.5*tr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,pc,fc),t.subVectors(fc,pc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*tr*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,Oo=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Ji,1,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Ji,1,e,t);s.layers=this.layers,this.add(s);let a=new Kt(Ji,1,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ji,1,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ji,1,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ji,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===lr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Bs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ws=class extends an{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:rr,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=bn),new Oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ha=new U,Cu=new U,Pu=new Je,Mn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ha.subVectors(n,t).cross(Cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ha),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pu.getNormalMatrix(e),r=this.coplanarPoint(Ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Nn,Ms=new U,kr=class{constructor(e=new Mn,t=new Mn,n=new Mn,r=new Mn,s=new Mn,a=new Mn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],g=r[10],m=r[11],_=r[12],x=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,m-p,b-_).normalize(),n[1].setComponents(l+s,d+c,m+p,b+_).normalize(),n[2].setComponents(l+a,d+h,m+f,b+x).normalize(),n[3].setComponents(l-a,d-h,m-f,b-x).normalize(),n[4].setComponents(l-o,d-u,m-g,b-v).normalize(),t===lr)n[5].setComponents(l+o,d+u,m+g,b+v).normalize();else{if(t!==Bs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ms.x=r.normal.x>0?e.max.x:e.min.x,Ms.y=r.normal.y>0?e.max.y:e.min.y,Ms.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ms)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Iu(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var hi=class i extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let _=0;_<h;_++){let x=_*d-a;for(let v=0;v<c;v++){let b=v*u-s;f.push(b,-x,0),g.push(0,0,1),m.push(v/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<o;x++){let v=x+c*_,b=x+c*(_+1),w=x+1+c*(_+1),T=x+1+c*_;p.push(v,b,T),p.push(b,w,T)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ee={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Dn={basic:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Zt([Ee.points,Ee.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Zt([Ee.common,Ee.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Zt([Ee.sprite,Ee.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Zt([Ee.lights,Ee.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Dn.physical={uniforms:Zt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var bs={r:0,b:0,g:0},Ei=new On,Lu=new qe;function Du(i,e,t,n,r,s,a){let o=new Xe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_}function g(m,_){m.getRGB(bs,uh(i)),n.buffers.color.setClear(bs.r,bs.g,bs.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),h=_,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let _=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,_){let x=f(_);x&&(x.isCubeTexture||x.mapping===oa)?(c===void 0&&(c=new Tt(new ci(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:cr(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lu.makeRotationFromEuler(Ei)),c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new hi(2,2),new Qt({name:"BackgroundMaterial",uniforms:cr(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Uu(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function c(_){let x=[],v=[],b=[];for(let w=0;w<t;w++)x[w]=0,v[w]=0,b[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:b,object:_,attributes:{},index:null}}function h(){let _=s.newAttributes;for(let x=0,v=_.length;x<v;x++)_[x]=0}function u(_){d(_,0)}function d(_,x){let v=s.newAttributes,b=s.enabledAttributes,w=s.attributeDivisors;v[_]=1,b[_]===0&&(i.enableVertexAttribArray(_),b[_]=1),w[_]!==x&&(i.vertexAttribDivisor(_,x),w[_]=x)}function p(){let _=s.newAttributes,x=s.enabledAttributes;for(let v=0,b=x.length;v<b;v++)x[v]!==_[v]&&(i.disableVertexAttribArray(v),x[v]=0)}function f(_,x,v,b,w,T,N){N===!0?i.vertexAttribIPointer(_,x,v,w,T):i.vertexAttribPointer(_,x,v,b,w,T)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(_,x,v,b,w){let T=!1,N=(function(z,G,X){let $=X.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let ne=J[G.id];ne===void 0&&(ne={},J[G.id]=ne);let q=ne[$];return q===void 0&&(q=c(i.createVertexArray()),ne[$]=q),q})(b,v,x);s!==N&&(s=N,o(s.object)),T=(function(z,G,X,$){let J=s.attributes,ne=G.attributes,q=0,oe=X.getAttributes();for(let ce in oe)if(oe[ce].location>=0){let ge=J[ce],pe=ne[ce];if(pe===void 0&&(ce==="instanceMatrix"&&z.instanceMatrix&&(pe=z.instanceMatrix),ce==="instanceColor"&&z.instanceColor&&(pe=z.instanceColor)),ge===void 0||ge.attribute!==pe||pe&&ge.data!==pe.data)return!0;q++}return s.attributesNum!==q||s.index!==$})(_,b,v,w),T&&(function(z,G,X,$){let J={},ne=G.attributes,q=0,oe=X.getAttributes();for(let ce in oe)if(oe[ce].location>=0){let ge=ne[ce];ge===void 0&&(ce==="instanceMatrix"&&z.instanceMatrix&&(ge=z.instanceMatrix),ce==="instanceColor"&&z.instanceColor&&(ge=z.instanceColor));let pe={};pe.attribute=ge,ge&&ge.data&&(pe.data=ge.data),J[ce]=pe,q++}s.attributes=J,s.attributesNum=q,s.index=$})(_,b,v,w),w!==null&&e.update(w,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(z,G,X,$){h();let J=$.attributes,ne=X.getAttributes(),q=G.defaultAttributeValues;for(let oe in ne){let ce=ne[oe];if(ce.location>=0){let ge=J[oe];if(ge===void 0&&(oe==="instanceMatrix"&&z.instanceMatrix&&(ge=z.instanceMatrix),oe==="instanceColor"&&z.instanceColor&&(ge=z.instanceColor)),ge!==void 0){let pe=ge.normalized,_e=ge.itemSize,y=e.get(ge);if(y===void 0)continue;let A=y.buffer,C=y.type,F=y.bytesPerElement,W=C===i.INT||C===i.UNSIGNED_INT||ge.gpuType===Al;if(ge.isInterleavedBufferAttribute){let V=ge.data,S=V.stride,M=ge.offset;if(V.isInstancedInterleavedBuffer){for(let D=0;D<ce.locationSize;D++)d(ce.location+D,V.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let D=0;D<ce.locationSize;D++)u(ce.location+D);i.bindBuffer(i.ARRAY_BUFFER,A);for(let D=0;D<ce.locationSize;D++)f(ce.location+D,_e/ce.locationSize,C,pe,S*F,(M+_e/ce.locationSize*D)*F,W)}else{if(ge.isInstancedBufferAttribute){for(let V=0;V<ce.locationSize;V++)d(ce.location+V,ge.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let V=0;V<ce.locationSize;V++)u(ce.location+V);i.bindBuffer(i.ARRAY_BUFFER,A);for(let V=0;V<ce.locationSize;V++)f(ce.location+V,_e/ce.locationSize,C,pe,_e*F,_e/ce.locationSize*V*F,W)}}else if(q!==void 0){let pe=q[oe];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(ce.location,pe);break;case 3:i.vertexAttrib3fv(ce.location,pe);break;case 4:i.vertexAttrib4fv(ce.location,pe);break;default:i.vertexAttrib1fv(ce.location,pe)}}}}p()})(_,x,v,b),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let _ in n){let x=n[_];for(let v in x){let b=x[v];for(let w in b)l(b[w].object),delete b[w];delete x[v]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let x=n[_.id];for(let v in x){let b=x[v];for(let w in b)l(b[w].object),delete b[w];delete x[v]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let x in n){let v=n[x];if(v[_.id]===void 0)continue;let b=v[_.id];for(let w in b)l(b[w].object),delete b[w];delete v[_.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Nu(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Ou(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===fn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==li&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==jn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Fu(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Mn,o=new Je,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==f;++x,v+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,x=4*_,v=m.clippingState||null;l.value=v,v=c(p,u,x,d);for(let b=0;b!==x;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function Bu(i){let e=new WeakMap;function t(r,s){return s===to?r.mapping=rr:s===no&&(r.mapping=sr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===to||s===no){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Fo(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Hr=class extends Li{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=[.125,.215,.35,.446,.526,.582],Ar=20,Va=new Hr,gc=new Xe,Ga=null,Wa=0,Xa=0,ja=!1,wi=(1+Math.sqrt(5))/2,Ki=1/wi,vc=[new U(-wi,Ki,0),new U(wi,Ki,0),new U(-Ki,0,wi),new U(Ki,0,wi),new U(0,wi,-Ki),new U(0,wi,Ki),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Wa,Xa),this._renderer.xr.enabled=ja,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Zr,format:fn,colorSpace:mr,depthBuffer:!1},r=_c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+mc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=mc[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,_=1+g,x=[m,m,_,m,_,_,m,m,_,_,m,_],v=6,b=6,w=3,T=2,N=1,z=new Float32Array(w*b*v),G=new Float32Array(T*b*v),X=new Float32Array(N*b*v);for(let J=0;J<v;J++){let ne=J%3*2/3-1,q=J>2?0:-1,oe=[ne,q,0,ne+2/3,q,0,ne+2/3,q+1,0,ne,q,0,ne+2/3,q+1,0,ne,q+1,0];z.set(oe,w*b*J),G.set(x,T*b*J);let ce=[J,J,J,J,J,J];X.set(ce,N*b*J)}let $=new ht;$.setAttribute("position",new yt(z,w)),$.setAttribute("uv",new yt(G,T)),$.setAttribute("faceIndex",new yt(X,N)),o.push($),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ar),h=new U(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,n,r){let s=new Kt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(gc),l.toneMapping=0,l.autoClear=!1;let u=new Jn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Tt(new ci,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(gc),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let _=this._cubeSize;Ss(r,m*_,g>2?_:0,_,_),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===rr||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ss(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Va)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vc[(r-s-1)%vc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Tt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ar;g>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],_=0;for(let b=0;b<Ar;++b){let w=b/f,T=Math.exp(-w*w/2);m.push(T),b===0?_+=T:b<g&&(_+=2*T)}for(let b=0;b<m.length;b++)m[b]=m[b]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let v=this._sizeLods[r];Ss(t,3*v*(r>x-4?r-x+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,Va)}};function _c(i,e,t){let n=new mn(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function xc(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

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
	`}function zu(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===to||s===no,o=s===rr||s===sr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new hr(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new hr(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function ku(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Hu(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,_=g.length;m<_;m+=3){let x=g[m+0],v=g[m+1],b=g[m+2];c.push(x,v,v,b,b,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,_=g.length/3-1;m<_;m+=3){let x=m+0,v=m+1,b=m+2;c.push(x,v,v,b,b,x)}}}let p=new(ch(c)?Gs:Vs)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Vu(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Gu(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Wu(i,e,t){let n=new WeakMap,r=new ft;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let z=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let v=a.attributes.position.count*x,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*b*4*h),T=new Hs(w,v,b,h);T.type=jn,T.needsUpdate=!0;let N=4*x;for(let G=0;G<h;G++){let X=g[G],$=m[G],J=_[G],ne=v*b*4*G;for(let q=0;q<X.count;q++){let oe=q*N;d===!0&&(r.fromBufferAttribute(X,q),w[ne+oe+0]=r.x,w[ne+oe+1]=r.y,w[ne+oe+2]=r.z,w[ne+oe+3]=0),p===!0&&(r.fromBufferAttribute($,q),w[ne+oe+4]=r.x,w[ne+oe+5]=r.y,w[ne+oe+6]=r.z,w[ne+oe+7]=0),f===!0&&(r.fromBufferAttribute(J,q),w[ne+oe+8]=r.x,w[ne+oe+9]=r.y,w[ne+oe+10]=r.z,w[ne+oe+11]=J.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new me(v,b)},n.set(a,u),a.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Xu(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Xs=class extends an{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==Fr&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fr&&(n=Pi),n===void 0&&h===or&&(n=ar),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ph=new an,Mc=new Xs(1,1),fh=new Hs,mh=new No,gh=new Ws,bc=[],Sc=[],Ec=new Float32Array(16),Tc=new Float32Array(9),wc=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=bc[r];if(s===void 0&&(s=new Float32Array(r),bc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ha(i,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ju(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Yu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Zu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Ju(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),Nt(t,n)}}function Ku(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Tc.set(n),i.uniformMatrix3fv(this.addr,!1,Tc),Nt(t,n)}}function $u(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Ec.set(n),i.uniformMatrix4fv(this.addr,!1,Ec),Nt(t,n)}}function Qu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ed(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function td(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function nd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function id(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function sd(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function ad(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function od(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=515,s=Mc):s=ph,t.setTexture2D(e||s,r)}function ld(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||mh,r)}function cd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||gh,r)}function hd(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fh,r)}function ud(i,e){i.uniform1fv(this.addr,e)}function dd(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function pd(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function fd(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function md(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gd(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vd(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _d(i,e){i.uniform1iv(this.addr,e)}function xd(i,e){i.uniform2iv(this.addr,e)}function yd(i,e){i.uniform3iv(this.addr,e)}function Md(i,e){i.uniform4iv(this.addr,e)}function bd(i,e){i.uniform1uiv(this.addr,e)}function Sd(i,e){i.uniform2uiv(this.addr,e)}function Ed(i,e){i.uniform3uiv(this.addr,e)}function Td(i,e){i.uniform4uiv(this.addr,e)}function wd(i,e,t){let n=this.cache,r=e.length,s=ha(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ph,s[a])}function Ad(i,e,t){let n=this.cache,r=e.length,s=ha(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||mh,s[a])}function Rd(i,e,t){let n=this.cache,r=e.length,s=ha(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||gh,s[a])}function Cd(i,e,t){let n=this.cache,r=e.length,s=ha(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fh,s[a])}var Bo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return ju;case 35664:return qu;case 35665:return Yu;case 35666:return Zu;case 35674:return Ju;case 35675:return Ku;case 35676:return $u;case 5124:case 35670:return Qu;case 35667:case 35671:return ed;case 35668:case 35672:return td;case 35669:case 35673:return nd;case 5125:return id;case 36294:return rd;case 36295:return sd;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return od;case 35679:case 36299:case 36307:return ld;case 35680:case 36300:case 36308:case 36293:return cd;case 36289:case 36303:case 36311:case 36292:return hd}})(t.type)}},zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ud;case 35664:return dd;case 35665:return pd;case 35666:return fd;case 35674:return md;case 35675:return gd;case 35676:return vd;case 5124:case 35670:return _d;case 35667:case 35671:return xd;case 35668:case 35672:return yd;case 35669:case 35673:return Md;case 5125:return bd;case 36294:return Sd;case 36295:return Ed;case 36296:return Td;case 35678:case 36198:case 36298:case 36306:case 35682:return wd;case 35679:case 36299:case 36307:return Ad;case 35680:case 36300:case 36308:case 36293:return Rd;case 36289:case 36303:case 36311:case 36292:return Cd}})(t.type)}},ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Ac(i,e){i.seq.push(e),i.map[e.id]=e}function Pd(i,e,t){let n=i.name,r=n.length;for(qa.lastIndex=0;;){let s=qa.exec(n),a=qa.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ac(t,c===void 0?new Bo(o,i,e):new zo(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new ko(o),Ac(t,h)),t=h}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);Pd(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Rc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Id=0,Cc=new Je;function Pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Ld(i,e){let t=(function(n){nt._getMatrix(Cc,nt.workingColorSpace,n);let r=`mat3( ${Cc.elements.map((s=>s.toFixed(4)))} )`;switch(nt.getTransfer(n)){case la:return[r,"LinearTransferOETF"];case dt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dd(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Es=new U;function Ud(){return nt.getLuminanceCoefficients(Es),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Es.x.toFixed(4)}, ${Es.y.toFixed(4)}, ${Es.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rr(i){return i!==""}function Ic(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(i){return i.replace(Nd,Fd)}var Od=new Map;function Fd(i,e){let t=We[e];if(t===void 0){let n=Od.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ho(t)}var Bd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(Bd,zd)}function zd(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kd(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function($){let J="SHADOWMAP_TYPE_BASIC";return $.shadowMapType===1?J="SHADOWMAP_TYPE_PCF":$.shadowMapType===2?J="SHADOWMAP_TYPE_PCF_SOFT":$.shadowMapType===3&&(J="SHADOWMAP_TYPE_VSM"),J})(t),c=(function($){let J="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case rr:case sr:J="ENVMAP_TYPE_CUBE";break;case oa:J="ENVMAP_TYPE_CUBE_UV"}return J})(t),h=(function($){let J="ENVMAP_MODE_REFLECTION";return $.envMap&&$.envMapMode===sr&&(J="ENVMAP_MODE_REFRACTION"),J})(t),u=(function($){let J="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case 0:J="ENVMAP_BLENDING_MULTIPLY";break;case 1:J="ENVMAP_BLENDING_MIX";break;case 2:J="ENVMAP_BLENDING_ADD"}return J})(t),d=(function($){let J=$.envMapCubeUVHeight;if(J===null)return null;let ne=Math.log2(J)-2,q=1/J;return{texelWidth:1/(3*Math.max(Math.pow(2,ne),112)),texelHeight:q,maxMip:ne}})(t),p=(function($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)})(t),f=(function($){let J=[];for(let ne in $){let q=$[ne];q!==!1&&J.push("#define "+ne+" "+q)}return J.join(`
`)})(s),g=r.createProgram(),m,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),_.length>0&&(_+=`
`)):(m=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),_=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?We.tonemapping_pars_fragment:"",t.toneMapping!==0?Dd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Ld("linearToOutputTexel",t.outputColorSpace),Ud(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Ho(a),a=Ic(a,t),a=Lc(a,t),o=Ho(o),o=Ic(o,t),o=Lc(o,t),a=Dc(a),o=Dc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=x+m+a,b=x+_+o,w=Rc(r,r.VERTEX_SHADER,v),T=Rc(r,r.FRAGMENT_SHADER,b);function N($){if(i.debug.checkShaderErrors){let J=r.getProgramInfoLog(g).trim(),ne=r.getShaderInfoLog(w).trim(),q=r.getShaderInfoLog(T).trim(),oe=!0,ce=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,T);else{let ge=Pc(r,w,"vertex"),pe=Pc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+J+`
`+ge+`
`+pe)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):ne!==""&&q!==""||(ce=!1);ce&&($.diagnostics={runnable:oe,programLog:J,vertexShader:{log:ne,prefix:m},fragmentShader:{log:q,prefix:_}})}r.deleteShader(w),r.deleteShader(T),z=new ir(r,g),G=(function(J,ne){let q={},oe=J.getProgramParameter(ne,J.ACTIVE_ATTRIBUTES);for(let ce=0;ce<oe;ce++){let ge=J.getActiveAttrib(ne,ce),pe=ge.name,_e=1;ge.type===J.FLOAT_MAT2&&(_e=2),ge.type===J.FLOAT_MAT3&&(_e=3),ge.type===J.FLOAT_MAT4&&(_e=4),q[pe]={type:ge.type,location:J.getAttribLocation(ne,pe),locationSize:_e}}return q})(r,g)}let z,G;r.attachShader(g,w),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return z===void 0&&N(this),z},this.getAttributes=function(){return G===void 0&&N(this),G};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(g,37297)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Id++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Hd=0,Vo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Go(e),t.set(e,n)),n}},Go=class{constructor(e){this.id=Hd++,this.code=e,this.usedTimes=0}};function Vd(i,e,t,n,r,s,a){let o=new zr,l=new Vo,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,_,x,v,b){let w=v.fog,T=b.geometry,N=m.isMeshStandardMaterial?v.environment:null,z=(m.isMeshStandardMaterial?t:e).get(m.envMap||N),G=z&&z.mapping===oa?z.image.height:null,X=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let $=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,J=$!==void 0?$.length:0,ne,q,oe,ce,ge=0;if(T.morphAttributes.position!==void 0&&(ge=1),T.morphAttributes.normal!==void 0&&(ge=2),T.morphAttributes.color!==void 0&&(ge=3),X){let at=Dn[X];ne=at.vertexShader,q=at.fragmentShader}else ne=m.vertexShader,q=m.fragmentShader,l.update(m),oe=l.getVertexShaderID(m),ce=l.getFragmentShaderID(m);let pe=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),y=b.isInstancedMesh===!0,A=b.isBatchedMesh===!0,C=!!m.map,F=!!m.matcap,W=!!z,V=!!m.aoMap,S=!!m.lightMap,M=!!m.bumpMap,D=!!m.normalMap,L=!!m.displacementMap,R=!!m.emissiveMap,P=!!m.metalnessMap,E=!!m.roughnessMap,O=m.anisotropy>0,H=m.clearcoat>0,Z=m.dispersion>0,B=m.iridescence>0,Y=m.sheen>0,Q=m.transmission>0,se=O&&!!m.anisotropyMap,te=H&&!!m.clearcoatMap,ue=H&&!!m.clearcoatNormalMap,Me=H&&!!m.clearcoatRoughnessMap,xe=B&&!!m.iridescenceMap,Oe=B&&!!m.iridescenceThicknessMap,Ue=Y&&!!m.sheenColorMap,Ae=Y&&!!m.sheenRoughnessMap,Ke=!!m.specularMap,Qe=!!m.specularColorMap,st=!!m.specularIntensityMap,Re=Q&&!!m.transmissionMap,Ce=Q&&!!m.thicknessMap,Ne=!!m.gradientMap,Ye=!!m.alphaMap,wt=m.alphaTest>0,Ct=!!m.alphaHash,Vt=!!m.extensions,rn=0;m.toneMapped&&(pe!==null&&pe.isXRRenderTarget!==!0||(rn=i.toneMapping));let j={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:ne,fragmentShader:q,defines:m.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:A,batchingColor:A&&b._colorsTexture!==null,instancing:y,instancingColor:y&&b.instanceColor!==null,instancingMorph:y&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:mr,alphaToCoverage:!!m.alphaToCoverage,map:C,matcap:F,envMap:W,envMapMode:W&&z.mapping,envMapCubeUVHeight:G,aoMap:V,lightMap:S,bumpMap:M,normalMap:D,displacementMap:d&&L,emissiveMap:R,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:P,roughnessMap:E,anisotropy:O,anisotropyMap:se,clearcoat:H,clearcoatMap:te,clearcoatNormalMap:ue,clearcoatRoughnessMap:Me,dispersion:Z,iridescence:B,iridescenceMap:xe,iridescenceThicknessMap:Oe,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:Ae,specularMap:Ke,specularColorMap:Qe,specularIntensityMap:st,transmission:Q,transmissionMap:Re,thicknessMap:Ce,gradientMap:Ne,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ye,alphaTest:wt,alphaHash:Ct,combine:m.combine,mapUv:C&&g(m.map.channel),aoMapUv:V&&g(m.aoMap.channel),lightMapUv:S&&g(m.lightMap.channel),bumpMapUv:M&&g(m.bumpMap.channel),normalMapUv:D&&g(m.normalMap.channel),displacementMapUv:L&&g(m.displacementMap.channel),emissiveMapUv:R&&g(m.emissiveMap.channel),metalnessMapUv:P&&g(m.metalnessMap.channel),roughnessMapUv:E&&g(m.roughnessMap.channel),anisotropyMapUv:se&&g(m.anisotropyMap.channel),clearcoatMapUv:te&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(m.sheenRoughnessMap.channel),specularMapUv:Ke&&g(m.specularMap.channel),specularColorMapUv:Qe&&g(m.specularColorMap.channel),specularIntensityMapUv:st&&g(m.specularIntensityMap.channel),transmissionMapUv:Re&&g(m.transmissionMap.channel),thicknessMapUv:Ce&&g(m.thicknessMap.channel),alphaMapUv:Ye&&g(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(D||O),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!T.attributes.uv&&(C||Ye),fog:!!w,useFog:m.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:b.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:rn,decodeVideoTexture:C&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===dt,decodeVideoTextureEmissive:R&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Vt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&m.extensions.multiDraw===!0||A)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)_.push(x),_.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)})(_,m),(function(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)})(_,m),_.push(i.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],x;if(_){let v=Dn[_];x=Ru.clone(v.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,_){let x;for(let v=0,b=h.length;v<b;v++){let w=h[v];if(w.cacheKey===_){x=w,++x.usedTimes;break}}return x===void 0&&(x=new kd(i,_,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let _=h.indexOf(m);h[_]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Gd(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oc(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Wd),n.length>1&&n.sort(o||Nc),r.length>1&&r.sort(o||Nc)}}}function Xd(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Oc,i.set(e,[r])):t>=n.length?(r=new Oc,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function jd(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U}}return i[e.id]=t,t}}}var qd=0;function Yd(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zd(i){let e=new jd,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new U);let r=new U,s=new qe,a=new qe;return{setup:function(o){let l=0,c=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,_=0,x=0,v=0,b=0,w=0;o.sort(Yd);for(let N=0,z=o.length;N<z;N++){let G=o[N],X=G.color,$=G.intensity,J=G.distance,ne=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)l+=X.r*$,c+=X.g*$,h+=X.b*$;else if(G.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(G.sh.coefficients[q],$);w++}else if(G.isDirectionalLight){let q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let oe=G.shadow,ce=t.get(G);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.directionalShadow[u]=ce,n.directionalShadowMap[u]=ne,n.directionalShadowMatrix[u]=G.shadow.matrix,m++}n.directional[u]=q,u++}else if(G.isSpotLight){let q=e.get(G);q.position.setFromMatrixPosition(G.matrixWorld),q.color.copy(X).multiplyScalar($),q.distance=J,q.coneCos=Math.cos(G.angle),q.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),q.decay=G.decay,n.spot[p]=q;let oe=G.shadow;if(G.map&&(n.spotLightMap[v]=G.map,v++,oe.updateMatrices(G),G.castShadow&&b++),n.spotLightMatrix[p]=oe.matrix,G.castShadow){let ce=t.get(G);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,n.spotShadow[p]=ce,n.spotShadowMap[p]=ne,x++}p++}else if(G.isRectAreaLight){let q=e.get(G);q.color.copy(X).multiplyScalar($),q.halfWidth.set(.5*G.width,0,0),q.halfHeight.set(0,.5*G.height,0),n.rectArea[f]=q,f++}else if(G.isPointLight){let q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),q.distance=G.distance,q.decay=G.decay,G.castShadow){let oe=G.shadow,ce=t.get(G);ce.shadowIntensity=oe.intensity,ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,ce.shadowCameraNear=oe.camera.near,ce.shadowCameraFar=oe.camera.far,n.pointShadow[d]=ce,n.pointShadowMap[d]=ne,n.pointShadowMatrix[d]=G.shadow.matrix,_++}n.point[d]=q,d++}else if(G.isHemisphereLight){let q=e.get(G);q.skyColor.copy(G.color).multiplyScalar($),q.groundColor.copy(G.groundColor).multiplyScalar($),n.hemi[g]=q,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===p&&T.rectAreaLength===f&&T.hemiLength===g&&T.numDirectionalShadows===m&&T.numPointShadows===_&&T.numSpotShadows===x&&T.numSpotMaps===v&&T.numLightProbes===w||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=u,T.pointLength=d,T.spotLength=p,T.rectAreaLength=f,T.hemiLength=g,T.numDirectionalShadows=m,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=v,T.numLightProbes=w,n.version=qd++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let _=o[g];if(_.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(_.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(_.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(_.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*_.width,0,0),x.halfHeight.set(0,.5*_.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),h++}else if(_.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function Fc(i){let e=new Zd(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Jd(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Fc(i),e.set(t,[s])):n>=r.length?(s=new Fc(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Wo=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kd(i,e,t){let n=new kr,r=new me,s=new me,a=new ft,o=new Wo({depthPacking:3201}),l=new Xo,c={},h=t.maxTextureSize,u={[Fh]:1,[wl]:0,[di]:2},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ht;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Tt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function x(T,N){let z=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mn(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(N,null,z,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(N,null,z,p,g,null)}function v(T,N,z,G){let X=null,$=z.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if($!==void 0)X=$;else if(X=z.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let J=X.uuid,ne=N.uuid,q=c[J];q===void 0&&(q={},c[J]=q);let oe=q[ne];oe===void 0&&(oe=X.clone(),q[ne]=oe,N.addEventListener("dispose",w)),X=oe}return X.visible=N.visible,X.wireframe=N.wireframe,X.side=G===3?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:u[N.side],X.alphaMap=N.alphaMap,X.alphaTest=N.alphaTest,X.map=N.map,X.clipShadows=N.clipShadows,X.clippingPlanes=N.clippingPlanes,X.clipIntersection=N.clipIntersection,X.displacementMap=N.displacementMap,X.displacementScale=N.displacementScale,X.displacementBias=N.displacementBias,X.wireframeLinewidth=N.wireframeLinewidth,X.linewidth=N.linewidth,z.isPointLight===!0&&X.isMeshDistanceMaterial===!0&&(i.properties.get(X).light=z),X}function b(T,N,z,G,X){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&X===3)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld);let J=e.update(T),ne=T.material;if(Array.isArray(ne)){let q=J.groups;for(let oe=0,ce=q.length;oe<ce;oe++){let ge=q[oe],pe=ne[ge.materialIndex];if(pe&&pe.visible){let _e=v(T,pe,G,X);T.onBeforeShadow(i,T,N,z,J,_e,ge),i.renderBufferDirect(z,null,J,_e,T,ge),T.onAfterShadow(i,T,N,z,J,_e,ge)}}}else if(ne.visible){let q=v(T,ne,G,X);T.onBeforeShadow(i,T,N,z,J,q,null),i.renderBufferDirect(z,null,J,q,T,null),T.onAfterShadow(i,T,N,z,J,q,null)}}let $=T.children;for(let J=0,ne=$.length;J<ne;J++)b($[J],N,z,G,X)}function w(T){T.target.removeEventListener("dispose",w);for(let N in c){let z=c[N],G=T.target.uuid;G in z&&(z[G].dispose(),delete z[G])}}this.render=function(T,N,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let G=i.getRenderTarget(),X=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),J=i.state;J.setBlending(0),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ne=_!==3&&this.type===3,q=_===3&&this.type!==3;for(let oe=0,ce=T.length;oe<ce;oe++){let ge=T[oe],pe=ge.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;r.copy(pe.mapSize);let _e=pe.getFrameExtents();if(r.multiply(_e),s.copy(pe.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/_e.x),r.x=s.x*_e.x,pe.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/_e.y),r.y=s.y*_e.y,pe.mapSize.y=s.y)),pe.map===null||ne===!0||q===!0){let A=this.type!==3?{minFilter:Sn,magFilter:Sn}:{};pe.map!==null&&pe.map.dispose(),pe.map=new mn(r.x,r.y,A),pe.map.texture.name=ge.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();let y=pe.getViewportCount();for(let A=0;A<y;A++){let C=pe.getViewport(A);a.set(s.x*C.x,s.y*C.y,s.x*C.z,s.y*C.w),J.viewport(a),pe.updateMatrices(ge,A),n=pe.getFrustum(),b(N,z,pe.camera,ge,this.type)}pe.isPointLightShadow!==!0&&this.type===3&&x(pe,z),pe.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(G,X,$)}}var $d={[$h]:1,[eu]:6,[nu]:7,[tu]:5,[Qh]:0,[ru]:2,[su]:4,[iu]:3};function Qd(i,e){let t=new function(){let E=!1,O=new ft,H=null,Z=new ft(0,0,0,0);return{setMask:function(B){H===B||E||(i.colorMask(B,B,B,B),H=B)},setLocked:function(B){E=B},setClear:function(B,Y,Q,se,te){te===!0&&(B*=se,Y*=se,Q*=se),O.set(B,Y,Q,se),Z.equals(O)===!1&&(i.clearColor(B,Y,Q,se),Z.copy(O))},reset:function(){E=!1,H=null,Z.set(-1,0,0,0)}}},n=new function(){let E=!1,O=!1,H=null,Z=null,B=null;return{setReversed:function(Y){if(O!==Y){let Q=e.get("EXT_clip_control");O?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);let se=B;B=null,this.setClear(se)}O=Y},getReversed:function(){return O},setTest:function(Y){Y?W(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Y){H===Y||E||(i.depthMask(Y),H=Y)},setFunc:function(Y){if(O&&(Y=$d[Y]),Z!==Y){switch(Y){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}Z=Y}},setLocked:function(Y){E=Y},setClear:function(Y){B!==Y&&(O&&(Y=1-Y),i.clearDepth(Y),B=Y)},reset:function(){E=!1,H=null,Z=null,B=null,O=!1}}},r=new function(){let E=!1,O=null,H=null,Z=null,B=null,Y=null,Q=null,se=null,te=null;return{setTest:function(ue){E||(ue?W(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(ue){O===ue||E||(i.stencilMask(ue),O=ue)},setFunc:function(ue,Me,xe){H===ue&&Z===Me&&B===xe||(i.stencilFunc(ue,Me,xe),H=ue,Z=Me,B=xe)},setOp:function(ue,Me,xe){Y===ue&&Q===Me&&se===xe||(i.stencilOp(ue,Me,xe),Y=ue,Q=Me,se=xe)},setLocked:function(ue){E=ue},setClear:function(ue){te!==ue&&(i.clearStencil(ue),te=ue)},reset:function(){E=!1,O=null,H=null,Z=null,B=null,Y=null,Q=null,se=null,te=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,_=null,x=null,v=null,b=new Xe(0,0,0),w=0,T=!1,N=null,z=null,G=null,X=null,$=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,q=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ne=q>=1):oe.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ne=q>=2);let ce=null,ge={},pe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),y=new ft().fromArray(pe),A=new ft().fromArray(_e);function C(E,O,H,Z){let B=new Uint8Array(4),Y=i.createTexture();i.bindTexture(E,Y),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<H;Q++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(O+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return Y}let F={};function W(E){o[E]!==!0&&(i.enable(E),o[E]=!0)}function V(E){o[E]!==!1&&(i.disable(E),o[E]=!1)}F[i.TEXTURE_2D]=C(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=C(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=C(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=C(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),W(i.DEPTH_TEST),n.setFunc(3),L(!1),R(1),W(i.CULL_FACE),D(0);let S={[Ai]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};S[103]=i.MIN,S[104]=i.MAX;let M={[kh]:i.ZERO,[aa]:i.ONE,[Hh]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(E,O,H,Z,B,Y,Q,se,te,ue){if(E!==0){if(d===!1&&(W(i.BLEND),d=!0),E===5)B=B||O,Y=Y||H,Q=Q||Z,O===f&&B===_||(i.blendEquationSeparate(S[O],S[B]),f=O,_=B),H===g&&Z===m&&Y===x&&Q===v||(i.blendFuncSeparate(M[H],M[Z],M[Y],M[Q]),g=H,m=Z,x=Y,v=Q),se.equals(b)!==!1&&te===w||(i.blendColor(se.r,se.g,se.b,te),b.copy(se),w=te),p=E,T=!1;else if(E!==p||ue!==T){if(f===Ai&&_===Ai||(i.blendEquation(i.FUNC_ADD),f=Ai,_=Ai),ue)switch(E){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}g=null,m=null,x=null,v=null,b.set(0,0,0),w=0,p=E,T=ue}}else d===!0&&(V(i.BLEND),d=!1)}function L(E){N!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),N=E)}function R(E){E!==0?(W(i.CULL_FACE),E!==z&&(E===1?i.cullFace(i.BACK):E===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),z=E}function P(E,O,H){E?(W(i.POLYGON_OFFSET_FILL),X===O&&$===H||(i.polygonOffset(O,H),X=O,$=H)):V(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:W,disable:V,bindFramebuffer:function(E,O){return l[E]!==O&&(i.bindFramebuffer(E,O),l[E]=O,E===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=O),E===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(E,O){let H=h,Z=!1;if(E){H=c.get(O),H===void 0&&(H=[],c.set(O,H));let B=E.textures;if(H.length!==B.length||H[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,Q=B.length;Y<Q;Y++)H[Y]=i.COLOR_ATTACHMENT0+Y;H.length=B.length,Z=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,Z=!0);Z&&i.drawBuffers(H)},useProgram:function(E){return u!==E&&(i.useProgram(E),u=E,!0)},setBlending:D,setMaterial:function(E,O){E.side===2?V(i.CULL_FACE):W(i.CULL_FACE);let H=E.side===1;O&&(H=!H),L(H),E.blending===1&&E.transparent===!1?D(0):D(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),n.setFunc(E.depthFunc),n.setTest(E.depthTest),n.setMask(E.depthWrite),t.setMask(E.colorWrite);let Z=E.stencilWrite;r.setTest(Z),Z&&(r.setMask(E.stencilWriteMask),r.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),r.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),P(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:R,setLineWidth:function(E){E!==G&&(ne&&i.lineWidth(E),G=E)},setPolygonOffset:P,setScissorTest:function(E){E?W(i.SCISSOR_TEST):V(i.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=i.TEXTURE0+J-1),ce!==E&&(i.activeTexture(E),ce=E)},bindTexture:function(E,O,H){H===void 0&&(H=ce===null?i.TEXTURE0+J-1:ce);let Z=ge[H];Z===void 0&&(Z={type:void 0,texture:void 0},ge[H]=Z),Z.type===E&&Z.texture===O||(ce!==H&&(i.activeTexture(H),ce=H),i.bindTexture(E,O||F[E]),Z.type=E,Z.texture=O)},unbindTexture:function(){let E=ge[ce];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,O){let H=a.get(O);H===void 0&&(H=new WeakMap,a.set(O,H));let Z=H.get(E);Z===void 0&&(Z=i.getUniformBlockIndex(O,E.name),H.set(E,Z))},uniformBlockBinding:function(E,O){let H=a.get(O).get(E);s.get(O)!==H&&(i.uniformBlockBinding(O,H,E.__bindingPointIndex),s.set(O,H))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){y.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),y.copy(E))},viewport:function(E){A.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),A.copy(E))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},ce=null,ge={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,_=null,x=null,v=null,b=new Xe(0,0,0),w=0,T=!1,N=null,z=null,G=null,X=null,$=null,y.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Bc(i,e,t,n){let r=(function(s){switch(s){case li:case Qc:return{byteLength:1,components:1};case Or:case eh:case Zr:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Pi:case Al:case jn:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case nh:case rh:return i*e;case sh:return i*e*2;case ah:case Pl:return i*e/r.components*r.byteLength;case oh:case Il:return i*e*2/r.components*r.byteLength;case ih:return i*e*3/r.components*r.byteLength;case fn:case Ll:return i*e*4/r.components*r.byteLength;case Ls:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Us:case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:case oo:return Math.max(i,16)*Math.max(e,8)/4;case ro:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Os:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ep(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,M){return p?new OffscreenCanvas(S,M):zs("canvas")}function g(S,M,D){let L=1,R=V(S);if((R.width>D||R.height>D)&&(L=D/Math.max(R.width,R.height)),L<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let P=Math.floor(L*R.width),E=Math.floor(L*R.height);u===void 0&&(u=f(P,E));let O=M?f(P,E):u;return O.width=P,O.height=E,O.getContext("2d").drawImage(S,0,0,P,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+P+"x"+E+")."),O}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),S}return S}function m(S){return S.generateMipmaps}function _(S){i.generateMipmap(S)}function x(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(S,M,D,L,R=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let P=M;if(M===i.RED&&(D===i.FLOAT&&(P=i.R32F),D===i.HALF_FLOAT&&(P=i.R16F),D===i.UNSIGNED_BYTE&&(P=i.R8)),M===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(P=i.R8UI),D===i.UNSIGNED_SHORT&&(P=i.R16UI),D===i.UNSIGNED_INT&&(P=i.R32UI),D===i.BYTE&&(P=i.R8I),D===i.SHORT&&(P=i.R16I),D===i.INT&&(P=i.R32I)),M===i.RG&&(D===i.FLOAT&&(P=i.RG32F),D===i.HALF_FLOAT&&(P=i.RG16F),D===i.UNSIGNED_BYTE&&(P=i.RG8)),M===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(P=i.RG8UI),D===i.UNSIGNED_SHORT&&(P=i.RG16UI),D===i.UNSIGNED_INT&&(P=i.RG32UI),D===i.BYTE&&(P=i.RG8I),D===i.SHORT&&(P=i.RG16I),D===i.INT&&(P=i.RG32I)),M===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(P=i.RGB8UI),D===i.UNSIGNED_SHORT&&(P=i.RGB16UI),D===i.UNSIGNED_INT&&(P=i.RGB32UI),D===i.BYTE&&(P=i.RGB8I),D===i.SHORT&&(P=i.RGB16I),D===i.INT&&(P=i.RGB32I)),M===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),D===i.UNSIGNED_INT&&(P=i.RGBA32UI),D===i.BYTE&&(P=i.RGBA8I),D===i.SHORT&&(P=i.RGBA16I),D===i.INT&&(P=i.RGBA32I)),M===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),M===i.RGBA){let E=R?la:nt.getTransfer(L);D===i.FLOAT&&(P=i.RGBA32F),D===i.HALF_FLOAT&&(P=i.RGBA16F),D===i.UNSIGNED_BYTE&&(P=E===dt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return P!==i.R16F&&P!==i.R32F&&P!==i.RG16F&&P!==i.RG32F&&P!==i.RGBA16F&&P!==i.RGBA32F||e.get("EXT_color_buffer_float"),P}function b(S,M){let D;return S?M===null||M===Pi||M===ar?D=i.DEPTH24_STENCIL8:M===jn?D=i.DEPTH32F_STENCIL8:M===Or&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===ar?D=i.DEPTH_COMPONENT24:M===jn?D=i.DEPTH_COMPONENT32F:M===Or&&(D=i.DEPTH_COMPONENT16),D}function w(S,M){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Sn&&S.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function T(S){let M=S.target;M.removeEventListener("dispose",T),(function(D){let L=n.get(D);if(L.__webglInit===void 0)return;let R=D.source,P=d.get(R);if(P){let E=P[L.__cacheKey];E.usedTimes--,E.usedTimes===0&&z(D),Object.keys(P).length===0&&d.delete(R)}n.remove(D)})(M),M.isVideoTexture&&h.delete(M)}function N(S){let M=S.target;M.removeEventListener("dispose",N),(function(D){let L=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(L.__webglFramebuffer[P]))for(let E=0;E<L.__webglFramebuffer[P].length;E++)i.deleteFramebuffer(L.__webglFramebuffer[P][E]);else i.deleteFramebuffer(L.__webglFramebuffer[P]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[P])}else{if(Array.isArray(L.__webglFramebuffer))for(let P=0;P<L.__webglFramebuffer.length;P++)i.deleteFramebuffer(L.__webglFramebuffer[P]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let P=0;P<L.__webglColorRenderbuffer.length;P++)L.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[P]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let R=D.textures;for(let P=0,E=R.length;P<E;P++){let O=n.get(R[P]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(R[P])}n.remove(D)})(M)}function z(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let D=S.source;delete d.get(D)[M.__cacheKey],a.memory.textures--}let G=0;function X(S,M){let D=n.get(S);if(S.isVideoTexture&&(function(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let L=S.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void ce(D,S,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+M)}let $={[Ur]:i.REPEAT,[Nr]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},J={[Sn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[rs]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},ne={[ou]:i.NEVER,[fu]:i.ALWAYS,[lu]:i.LESS,[hu]:i.LEQUAL,[cu]:i.EQUAL,[pu]:i.GEQUAL,[uu]:i.GREATER,[du]:i.NOTEQUAL};function q(S,M){if(M.type!==jn||e.has("OES_texture_float_linear")!==!1||M.magFilter!==bn&&M.magFilter!==ya&&M.magFilter!==rs&&M.magFilter!==ai&&M.minFilter!==bn&&M.minFilter!==ya&&M.minFilter!==rs&&M.minFilter!==ai||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,$[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,$[M.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,$[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Sn||M.minFilter!==rs&&M.minFilter!==ai||M.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function oe(S,M){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",T));let L=M.source,R=d.get(L);R===void 0&&(R={},d.set(L,R));let P=(function(E){let O=[];return O.push(E.wrapS),O.push(E.wrapT),O.push(E.wrapR||0),O.push(E.magFilter),O.push(E.minFilter),O.push(E.anisotropy),O.push(E.internalFormat),O.push(E.format),O.push(E.type),O.push(E.generateMipmaps),O.push(E.premultiplyAlpha),O.push(E.flipY),O.push(E.unpackAlignment),O.push(E.colorSpace),O.join()})(M);if(P!==S.__cacheKey){R[P]===void 0&&(R[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),R[P].usedTimes++;let E=R[S.__cacheKey];E!==void 0&&(R[S.__cacheKey].usedTimes--,E.usedTimes===0&&z(M)),S.__cacheKey=P,S.__webglTexture=R[P].texture}return D}function ce(S,M,D){let L=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(L=i.TEXTURE_3D);let R=oe(S,M),P=M.source;t.bindTexture(L,S.__webglTexture,i.TEXTURE0+D);let E=n.get(P);if(P.version!==E.__version||R===!0){t.activeTexture(i.TEXTURE0+D);let O=nt.getPrimaries(nt.workingColorSpace),H=M.colorSpace===$i?null:nt.getPrimaries(M.colorSpace),Z=M.colorSpace===$i||O===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let B=g(M.image,!1,r.maxTextureSize);B=W(M,B);let Y=s.convert(M.format,M.colorSpace),Q=s.convert(M.type),se,te=v(M.internalFormat,Y,Q,M.colorSpace,M.isVideoTexture);q(L,M);let ue=M.mipmaps,Me=M.isVideoTexture!==!0,xe=E.__version===void 0||R===!0,Oe=P.dataReady,Ue=w(M,B);if(M.isDepthTexture)te=b(M.format===or,M.type),xe&&(Me?t.texStorage2D(i.TEXTURE_2D,1,te,B.width,B.height):t.texImage2D(i.TEXTURE_2D,0,te,B.width,B.height,0,Y,Q,null));else if(M.isDataTexture)if(ue.length>0){Me&&xe&&t.texStorage2D(i.TEXTURE_2D,Ue,te,ue[0].width,ue[0].height);for(let Ae=0,Ke=ue.length;Ae<Ke;Ae++)se=ue[Ae],Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Y,Q,se.data):t.texImage2D(i.TEXTURE_2D,Ae,te,se.width,se.height,0,Y,Q,se.data);M.generateMipmaps=!1}else Me?(xe&&t.texStorage2D(i.TEXTURE_2D,Ue,te,B.width,B.height),Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,Y,Q,B.data)):t.texImage2D(i.TEXTURE_2D,0,te,B.width,B.height,0,Y,Q,B.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Me&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,te,ue[0].width,ue[0].height,B.depth);for(let Ae=0,Ke=ue.length;Ae<Ke;Ae++)if(se=ue[Ae],M.format!==fn)if(Y!==null)if(Me){if(Oe)if(M.layerUpdates.size>0){let Qe=Bc(se.width,se.height,M.format,M.type);for(let st of M.layerUpdates){let Re=se.data.subarray(st*Qe/se.data.BYTES_PER_ELEMENT,(st+1)*Qe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,st,se.width,se.height,1,Y,Re)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,se.width,se.height,B.depth,Y,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,te,se.width,se.height,B.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,se.width,se.height,B.depth,Y,Q,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,te,se.width,se.height,B.depth,0,Y,Q,se.data)}else{Me&&xe&&t.texStorage2D(i.TEXTURE_2D,Ue,te,ue[0].width,ue[0].height);for(let Ae=0,Ke=ue.length;Ae<Ke;Ae++)se=ue[Ae],M.format!==fn?Y!==null?Me?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Y,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,te,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Y,Q,se.data):t.texImage2D(i.TEXTURE_2D,Ae,te,se.width,se.height,0,Y,Q,se.data)}else if(M.isDataArrayTexture)if(Me){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,te,B.width,B.height,B.depth),Oe)if(M.layerUpdates.size>0){let Ae=Bc(B.width,B.height,M.format,M.type);for(let Ke of M.layerUpdates){let Qe=B.data.subarray(Ke*Ae/B.data.BYTES_PER_ELEMENT,(Ke+1)*Ae/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,B.width,B.height,1,Y,Q,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,Y,Q,B.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,B.width,B.height,B.depth,0,Y,Q,B.data);else if(M.isData3DTexture)Me?(xe&&t.texStorage3D(i.TEXTURE_3D,Ue,te,B.width,B.height,B.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,Y,Q,B.data)):t.texImage3D(i.TEXTURE_3D,0,te,B.width,B.height,B.depth,0,Y,Q,B.data);else if(M.isFramebufferTexture){if(xe)if(Me)t.texStorage2D(i.TEXTURE_2D,Ue,te,B.width,B.height);else{let Ae=B.width,Ke=B.height;for(let Qe=0;Qe<Ue;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,te,Ae,Ke,0,Y,Q,null),Ae>>=1,Ke>>=1}}else if(ue.length>0){if(Me&&xe){let Ae=V(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ue,te,Ae.width,Ae.height)}for(let Ae=0,Ke=ue.length;Ae<Ke;Ae++)se=ue[Ae],Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Y,Q,se):t.texImage2D(i.TEXTURE_2D,Ae,te,Y,Q,se);M.generateMipmaps=!1}else if(Me){if(xe){let Ae=V(B);t.texStorage2D(i.TEXTURE_2D,Ue,te,Ae.width,Ae.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,Q,B)}else t.texImage2D(i.TEXTURE_2D,0,te,Y,Q,B);m(M)&&_(L),E.__version=P.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ge(S,M,D,L,R,P){let E=s.convert(D.format,D.colorSpace),O=s.convert(D.type),H=v(D.internalFormat,E,O,D.colorSpace),Z=n.get(M),B=n.get(D);if(B.__renderTarget=M,!Z.__hasExternalTextures){let Y=Math.max(1,M.width>>P),Q=Math.max(1,M.height>>P);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?t.texImage3D(R,P,H,Y,Q,M.depth,0,E,O,null):t.texImage2D(R,P,H,Y,Q,0,E,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),F(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,R,B.__webglTexture,0,C(M)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,R,B.__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(S,M,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer){let L=M.depthTexture,R=L&&L.isDepthTexture?L.type:null,P=b(M.stencilBuffer,R),E=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=C(M);F(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,P,M.width,M.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,P,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,P,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,S)}else{let L=M.textures;for(let R=0;R<L.length;R++){let P=L[R],E=s.convert(P.format,P.colorSpace),O=s.convert(P.type),H=v(P.internalFormat,E,O,P.colorSpace),Z=C(M);D&&F(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,H,M.width,M.height):F(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(S){let M=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let L=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),L){let R=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,L.removeEventListener("dispose",R)};L.addEventListener("dispose",R),M.__depthDisposeCallback=R}M.__boundDepthTexture=L}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(R.depthTexture);P.__renderTarget=R,P.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),X(R.depthTexture,0);let E=P.__webglTexture,O=C(R);if(R.depthTexture.format===Fr)F(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,E,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,E,0);else{if(R.depthTexture.format!==or)throw new Error("Unknown depthTexture format");F(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,E,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,E,0)}})(M.__webglFramebuffer,S)}else if(D){M.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[L]),M.__webglDepthbuffer[L]===void 0)M.__webglDepthbuffer[L]=i.createRenderbuffer(),pe(M.__webglDepthbuffer[L],S,!1);else{let R=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=M.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,P)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pe(M.__webglDepthbuffer,S,!1);else{let L=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,R)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let y=[],A=[];function C(S){return Math.min(r.maxSamples,S.samples)}function F(S){let M=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function W(S,M){let D=S.colorSpace,L=S.format,R=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==mr&&D!==$i&&(nt.getTransfer(D)===dt?L===fn&&R===li||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}function V(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=G;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),G+=1,S},this.resetTextureUnits=function(){G=0},this.setTexture2D=X,this.setTexture2DArray=function(S,M){let D=n.get(S);S.version>0&&D.__version!==S.version?ce(D,S,M):t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+M)},this.setTexture3D=function(S,M){let D=n.get(S);S.version>0&&D.__version!==S.version?ce(D,S,M):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+M)},this.setTextureCube=function(S,M){let D=n.get(S);S.version>0&&D.__version!==S.version?(function(L,R,P){if(R.image.length!==6)return;let E=oe(L,R),O=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+P);let H=n.get(O);if(O.version!==H.__version||E===!0){t.activeTexture(i.TEXTURE0+P);let Z=nt.getPrimaries(nt.workingColorSpace),B=R.colorSpace===$i?null:nt.getPrimaries(R.colorSpace),Y=R.colorSpace===$i||Z===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Q=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,te=[];for(let Re=0;Re<6;Re++)te[Re]=Q||se?se?R.image[Re].image:R.image[Re]:g(R.image[Re],!0,r.maxCubemapSize),te[Re]=W(R,te[Re]);let ue=te[0],Me=s.convert(R.format,R.colorSpace),xe=s.convert(R.type),Oe=v(R.internalFormat,Me,xe,R.colorSpace),Ue=R.isVideoTexture!==!0,Ae=H.__version===void 0||E===!0,Ke=O.dataReady,Qe,st=w(R,ue);if(q(i.TEXTURE_CUBE_MAP,R),Q){Ue&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Oe,ue.width,ue.height);for(let Re=0;Re<6;Re++){Qe=te[Re].mipmaps;for(let Ce=0;Ce<Qe.length;Ce++){let Ne=Qe[Ce];R.format!==fn?Me!==null?Ue?Ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce,0,0,Ne.width,Ne.height,Me,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce,Oe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce,0,0,Ne.width,Ne.height,Me,xe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce,Oe,Ne.width,Ne.height,0,Me,xe,Ne.data)}}}else{if(Qe=R.mipmaps,Ue&&Ae){Qe.length>0&&st++;let Re=V(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Oe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(se){Ue?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,te[Re].width,te[Re].height,Me,xe,te[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,te[Re].width,te[Re].height,0,Me,xe,te[Re].data);for(let Ce=0;Ce<Qe.length;Ce++){let Ne=Qe[Ce].image[Re].image;Ue?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce+1,0,0,Ne.width,Ne.height,Me,xe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce+1,Oe,Ne.width,Ne.height,0,Me,xe,Ne.data)}}else{Ue?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Me,xe,te[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,Me,xe,te[Re]);for(let Ce=0;Ce<Qe.length;Ce++){let Ne=Qe[Ce];Ue?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce+1,0,0,Me,xe,Ne.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ce+1,Oe,Me,xe,Ne.image[Re])}}}m(R)&&_(i.TEXTURE_CUBE_MAP),H.__version=O.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version})(D,S,M):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M)},this.rebindTextures=function(S,M,D){let L=n.get(S);M!==void 0&&ge(L.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&_e(S)},this.setupRenderTarget=function(S){let M=S.texture,D=n.get(S),L=n.get(M);S.addEventListener("dispose",N);let R=S.textures,P=S.isWebGLCubeRenderTarget===!0,E=R.length>1;if(E||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=M.version,a.memory.textures++),P){D.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[O]=[];for(let H=0;H<M.mipmaps.length;H++)D.__webglFramebuffer[O][H]=i.createFramebuffer()}else D.__webglFramebuffer[O]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)D.__webglFramebuffer[O]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(E)for(let O=0,H=R.length;O<H;O++){let Z=n.get(R[O]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&F(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let O=0;O<R.length;O++){let H=R[O];D.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[O]);let Z=s.convert(H.format,H.colorSpace),B=s.convert(H.type),Y=v(H.internalFormat,Z,B,H.colorSpace,S.isXRRenderTarget===!0),Q=C(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,D.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),q(i.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ge(D.__webglFramebuffer[O][H],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,H);else ge(D.__webglFramebuffer[O],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(M)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(E){for(let O=0,H=R.length;O<H;O++){let Z=R[O],B=n.get(Z);t.bindTexture(i.TEXTURE_2D,B.__webglTexture),q(i.TEXTURE_2D,Z),ge(D.__webglFramebuffer,S,Z,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),m(Z)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(O=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,L.__webglTexture),q(O,M),M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ge(D.__webglFramebuffer[H],S,M,i.COLOR_ATTACHMENT0,O,H);else ge(D.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,O,0);m(M)&&_(O),t.unbindTexture()}S.depthBuffer&&_e(S)},this.updateRenderTargetMipmap=function(S){let M=S.textures;for(let D=0,L=M.length;D<L;D++){let R=M[D];if(m(R)){let P=x(S),E=n.get(R).__webglTexture;t.bindTexture(P,E),_(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(F(S)===!1){let M=S.textures,D=S.width,L=S.height,R=i.COLOR_BUFFER_BIT,P=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=n.get(S),O=M.length>1;if(O)for(let H=0;H<M.length;H++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let H=0;H<M.length;H++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,E.__webglColorRenderbuffer[H]);let Z=n.get(M[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,D,L,0,0,D,L,R,i.NEAREST),l===!0&&(y.length=0,A.length=0,y.push(i.COLOR_ATTACHMENT0+H),S.depthBuffer&&S.resolveDepthBuffer===!1&&(y.push(P),A.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let H=0;H<M.length;H++){t.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,E.__webglColorRenderbuffer[H]);let Z=n.get(M[H]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=F}function tp(i,e){return{convert:function(t,n=""){let r,s=nt.getTransfer(n);if(t===li)return i.UNSIGNED_BYTE;if(t===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(t===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Qc)return i.BYTE;if(t===eh)return i.SHORT;if(t===Or)return i.UNSIGNED_SHORT;if(t===Al)return i.INT;if(t===Pi)return i.UNSIGNED_INT;if(t===jn)return i.FLOAT;if(t===Zr)return i.HALF_FLOAT;if(t===nh)return i.ALPHA;if(t===ih)return i.RGB;if(t===fn)return i.RGBA;if(t===rh)return i.LUMINANCE;if(t===sh)return i.LUMINANCE_ALPHA;if(t===Fr)return i.DEPTH_COMPONENT;if(t===or)return i.DEPTH_STENCIL;if(t===ah)return i.RED;if(t===Pl)return i.RED_INTEGER;if(t===oh)return i.RG;if(t===Il)return i.RG_INTEGER;if(t===Ll)return i.RGBA_INTEGER;if(t===Ls||t===Ds||t===Us||t===Ns)if(s===dt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Ls)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Ls)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ro||t===so||t===ao||t===oo){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===lo||t===co||t===ho){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===lo||t===co)return s===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===ho)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===uo||t===po||t===fo||t===mo||t===go||t===vo||t===_o||t===xo||t===yo||t===Mo||t===bo||t===So||t===Eo||t===To){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===uo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===po)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===fo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===mo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===go)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===vo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===_o)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===xo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===yo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Mo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===bo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===So)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Eo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===To)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Os||t===wo||t===Ao){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Os)return s===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lh||t===Ro||t===Co||t===Po){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Os)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ar?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var jo=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Un=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new an;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yo=class extends Yn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new qo,m=t.getContextAttributes(),_=null,x=null,v=[],b=[],w=new me,T=null,N=new Kt;N.viewport=new ft;let z=new Kt;z.viewport=new ft;let G=[N,z],X=new jo,$=null,J=null;function ne(A){let C=b.indexOf(A.inputSource);if(C===-1)return;let F=v[C];F!==void 0&&(F.update(A.inputSource,A.frame,c||a),F.dispatchEvent({type:A.type,data:A.inputSource}))}function q(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",oe);for(let A=0;A<v.length;A++){let C=b[A];C!==null&&(b[A]=null,v[A].disconnect(C))}$=null,J=null,g.reset(),e.setRenderTarget(_),p=null,d=null,u=null,r=null,x=null,y.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function oe(A){for(let C=0;C<A.removed.length;C++){let F=A.removed[C],W=b.indexOf(F);W>=0&&(b[W]=null,v[W].disconnect(F))}for(let C=0;C<A.added.length;C++){let F=A.added[C],W=b.indexOf(F);if(W===-1){for(let S=0;S<v.length;S++){if(S>=b.length){b.push(F),W=S;break}if(b[S]===null){b[S]=F,W=S;break}}if(W===-1)break}let V=v[W];V&&V.connect(F)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let C=v[A];return C===void 0&&(C=new Ir,v[A]=C),C.getTargetRaySpace()},this.getControllerGrip=function(A){let C=v[A];return C===void 0&&(C=new Ir,v[A]=C),C.getGripSpace()},this.getHand=function(A){let C=v[A];return C===void 0&&(C=new Ir,v[A]=C),C.getHandSpace()},this.setFramebufferScaleFactor=function(A){s=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(A){if(r=A,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",q),r.addEventListener("inputsourceschange",oe),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){let C={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,C),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new mn(p.framebufferWidth,p.framebufferHeight,{format:fn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,F=null,W=null;m.depth&&(W=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,C=m.stencil?or:Fr,F=m.stencil?ar:Pi);let V={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(V),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new mn(d.textureWidth,d.textureHeight,{format:fn,type:li,depthTexture:new Xs(d.textureWidth,d.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),y.setContext(r),y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let ce=new U,ge=new U;function pe(A,C){C===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(C.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(r===null)return;let C=A.near,F=A.far;g.texture!==null&&(g.depthNear>0&&(C=g.depthNear),g.depthFar>0&&(F=g.depthFar)),X.near=z.near=N.near=C,X.far=z.far=N.far=F,$===X.near&&J===X.far||(r.updateRenderState({depthNear:X.near,depthFar:X.far}),$=X.near,J=X.far),N.layers.mask=2|A.layers.mask,z.layers.mask=4|A.layers.mask,X.layers.mask=N.layers.mask|z.layers.mask;let W=A.parent,V=X.cameras;pe(X,W);for(let S=0;S<V.length;S++)pe(V[S],W);V.length===2?(function(S,M,D){ce.setFromMatrixPosition(M.matrixWorld),ge.setFromMatrixPosition(D.matrixWorld);let L=ce.distanceTo(ge),R=M.projectionMatrix.elements,P=D.projectionMatrix.elements,E=R[14]/(R[10]-1),O=R[14]/(R[10]+1),H=(R[9]+1)/R[5],Z=(R[9]-1)/R[5],B=(R[8]-1)/R[0],Y=(P[8]+1)/P[0],Q=E*B,se=E*Y,te=L/(-B+Y),ue=te*-B;if(M.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(ue),S.translateZ(te),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),R[10]===-1)S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let Me=E+te,xe=O+te,Oe=Q-ue,Ue=se+(L-ue),Ae=H*O/xe*Me,Ke=Z*O/xe*Me;S.projectionMatrix.makePerspective(Oe,Ue,Ae,Ke,Me,xe),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(X,N,z):X.projectionMatrix.copy(N.projectionMatrix),(function(S,M,D){D===null?S.matrix.copy(M.matrixWorld):(S.matrix.copy(D.matrixWorld),S.matrix.invert(),S.matrix.multiply(M.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Br*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(A,X,W)},this.getCamera=function(){return X},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=A)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)};let _e=null,y=new dh;y.setAnimationLoop((function(A,C){if(h=C.getViewerPose(c||a),f=C,h!==null){let F=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let W=!1;F.length!==X.cameras.length&&(X.cameras.length=0,W=!0);for(let S=0;S<F.length;S++){let M=F[S],D=null;if(p!==null)D=p.getViewport(M);else{let R=u.getViewSubImage(d,M);D=R.viewport,S===0&&(e.setRenderTargetTextures(x,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(x))}let L=G[S];L===void 0&&(L=new Kt,L.layers.enable(S),L.viewport=new ft,G[S]=L),L.matrix.fromArray(M.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(M.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(D.x,D.y,D.width,D.height),S===0&&(X.matrix.copy(L.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),W===!0&&X.cameras.push(L)}let V=r.enabledFeatures;if(V&&V.includes("depth-sensing")){let S=u.getDepthInformation(F[0]);S&&S.isValid&&S.texture&&g.init(e,S,r.renderState)}}for(let F=0;F<v.length;F++){let W=b[F],V=v[F];W!==null&&V!==void 0&&V.update(W,C,c||a)}_e&&_e(A,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),f=null})),this.setAnimationLoop=function(A){_e=A},this.dispose=function(){}}},Ti=new On,ip=new qe;function rp(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Ti.copy(l),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),r.envMapRotation.value.setFromMatrix4(ip.makeRotationFromEuler(Ti)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,uh(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function sp(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let _=f[m];if(typeof g=="number"||typeof g=="boolean"){if(_!==g)return f[m]=g,!0}else if(_.equals(g)===!1)return _.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let _=m.uniforms,x=0,v=16;for(let w=0,T=_.length;w<T;w++){let N=Array.isArray(_[w])?_[w]:[_[w]];for(let z=0,G=N.length;z<G;z++){let X=N[z],$=Array.isArray(X.value)?X.value:[X.value];for(let J=0,ne=$.length;J<ne;J++){let q=c($[J]),oe=x%v,ce=oe%q.boundary,ge=oe+ce;x+=ce,ge!==0&&v-ge<q.storage&&(x+=v-ge),X.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=q.storage}}}let b=x%v;b>0&&(x+=v-b),m.__size=x,m.__cache={}})(u),p=(function(m){let _=(function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let x=i.createBuffer(),v=m.__size,b=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let _=r[m.id],x=m.uniforms,v=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,w=x.length;b<w;b++){let T=Array.isArray(x[b])?x[b]:[x[b]];for(let N=0,z=T.length;N<z;N++){let G=T[N];if(l(G,b,N,v)===!0){let X=G.__offset,$=Array.isArray(G.value)?G.value:[G.value],J=0;for(let ne=0;ne<$.length;ne++){let q=$[ne],oe=c(q);typeof q=="number"||typeof q=="boolean"?(G.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,X+J,G.__data)):q.isMatrix3?(G.__data[0]=q.elements[0],G.__data[1]=q.elements[1],G.__data[2]=q.elements[2],G.__data[3]=0,G.__data[4]=q.elements[3],G.__data[5]=q.elements[4],G.__data[6]=q.elements[5],G.__data[7]=0,G.__data[8]=q.elements[6],G.__data[9]=q.elements[7],G.__data[10]=q.elements[8],G.__data[11]=0):(q.toArray(G.__data,J),J+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var js=class{constructor(e={}){let{canvas:t=mu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,_=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=0,this.toneMappingExposure=1;let b=this,w=!1,T=0,N=0,z=null,G=-1,X=null,$=new ft,J=new ft,ne=null,q=new Xe(0),oe=0,ce=t.width,ge=t.height,pe=1,_e=null,y=null,A=new ft(0,0,ce,ge),C=new ft(0,0,ce,ge),F=!1,W=new kr,V=!1,S=!1,M=new qe,D=new qe,L=new U,R=new ft,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function O(){return z===null?pe:1}let H,Z,B,Y,Q,se,te,ue,Me,xe,Oe,Ue,Ae,Ke,Qe,st,Re,Ce,Ne,Ye,wt,Ct,Vt,rn,j=n;function at(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",es,!1),t.addEventListener("webglcontextrestored",ln,!1),t.addEventListener("webglcontextcreationerror",ts,!1),j===null){let K="webgl2";if(j=at(K,I),j===null)throw at(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Qr(){H=new ku(j),H.init(),Ct=new tp(j,H),Z=new Ou(j,H,e,Ct),B=new Qd(j,H),Z.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),Y=new Gu(j),Q=new Gd,se=new ep(j,H,B,Q,Z,Ct,Y),te=new Bu(b),ue=new zu(b),Me=new Iu(j),Vt=new Uu(j,Me),xe=new Hu(j,Me,Y,Vt),Oe=new Xu(j,xe,Me,Y),Ne=new Wu(j,Z,se),st=new Fu(Q),Ue=new Vd(b,te,ue,H,Z,Vt,st),Ae=new rp(b,Q),Ke=new Xd,Qe=new Jd(H),Ce=new Du(b,te,ue,B,Oe,p,l),Re=new Kd(b,Oe,Z),rn=new sp(j,Y,Z,B),Ye=new Nu(j,H,Y),wt=new Vu(j,H,Y),Y.programs=Ue.programs,b.capabilities=Z,b.extensions=H,b.properties=Q,b.renderLists=Ke,b.shadowMap=Re,b.state=B,b.info=Y}Qr();let Pt=new Yo(b,j);function es(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ln(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Y.autoReset,K=Re.enabled,ie=Re.autoUpdate,de=Re.needsUpdate,ee=Re.type;Qr(),Y.autoReset=I,Re.enabled=K,Re.autoUpdate=ie,Re.needsUpdate=de,Re.type=ee}function ts(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function cn(I){let K=I.target;K.removeEventListener("dispose",cn),(function(ie){(function(de){let ee=Q.get(de).programs;ee!==void 0&&(ee.forEach((function(ve){Ue.releaseProgram(ve)})),de.isShaderMaterial&&Ue.releaseShaderCache(de))})(ie),Q.remove(ie)})(K)}function xr(I,K,ie){I.transparent===!0&&I.side===2&&I.forceSinglePass===!1?(I.side=1,I.needsUpdate=!0,_i(I,K,ie),I.side=0,I.needsUpdate=!0,_i(I,K,ie),I.side=2):_i(I,K,ie)}this.xr=Pt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let I=H.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=H.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(I){I!==void 0&&(pe=I,this.setSize(ce,ge,!1))},this.getSize=function(I){return I.set(ce,ge)},this.setSize=function(I,K,ie=!0){Pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ce=I,ge=K,t.width=Math.floor(I*pe),t.height=Math.floor(K*pe),ie===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K))},this.getDrawingBufferSize=function(I){return I.set(ce*pe,ge*pe).floor()},this.setDrawingBufferSize=function(I,K,ie){ce=I,ge=K,pe=ie,t.width=Math.floor(I*ie),t.height=Math.floor(K*ie),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(A)},this.setViewport=function(I,K,ie,de){I.isVector4?A.set(I.x,I.y,I.z,I.w):A.set(I,K,ie,de),B.viewport($.copy(A).multiplyScalar(pe).round())},this.getScissor=function(I){return I.copy(C)},this.setScissor=function(I,K,ie,de){I.isVector4?C.set(I.x,I.y,I.z,I.w):C.set(I,K,ie,de),B.scissor(J.copy(C).multiplyScalar(pe).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(I){B.setScissorTest(F=I)},this.setOpaqueSort=function(I){_e=I},this.setTransparentSort=function(I){y=I},this.getClearColor=function(I){return I.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(I=!0,K=!0,ie=!0){let de=0;if(I){let ee=!1;if(z!==null){let ve=z.texture.format;ee=ve===Ll||ve===Il||ve===Pl}if(ee){let ve=z.texture.type,we=ve===li||ve===Pi||ve===Or||ve===ar||ve===Rl||ve===Cl,De=Ce.getClearColor(),Be=Ce.getClearAlpha(),Ve=De.r,je=De.g,ze=De.b;we?(f[0]=Ve,f[1]=je,f[2]=ze,f[3]=Be,j.clearBufferuiv(j.COLOR,0,f)):(g[0]=Ve,g[1]=je,g[2]=ze,g[3]=Be,j.clearBufferiv(j.COLOR,0,g))}else de|=j.COLOR_BUFFER_BIT}K&&(de|=j.DEPTH_BUFFER_BIT),ie&&(de|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",es,!1),t.removeEventListener("webglcontextrestored",ln,!1),t.removeEventListener("webglcontextcreationerror",ts,!1),Ke.dispose(),Qe.dispose(),Q.dispose(),te.dispose(),ue.dispose(),Oe.dispose(),Vt.dispose(),rn.dispose(),Ue.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",gi),Pt.removeEventListener("sessionend",yr),kn.stop()},this.renderBufferDirect=function(I,K,ie,de,ee,ve){K===null&&(K=P);let we=ee.isMesh&&ee.matrixWorld.determinant()<0,De=(function(et,Rt,St,Ge,ke){Rt.isScene!==!0&&(Rt=P),se.resetTextureUnits();let k=Rt.fog,ae=Ge.isMeshStandardMaterial?Rt.environment:null,ye=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mr,he=(Ge.isMeshStandardMaterial?ue:te).get(Ge.envMap||ae),Se=Ge.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,le=!!St.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),be=!!St.morphAttributes.position,fe=!!St.morphAttributes.normal,He=!!St.morphAttributes.color,Ze=0;Ge.toneMapped&&(z!==null&&z.isXRRenderTarget!==!0||(Ze=b.toneMapping));let Te=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,Fe=Te!==void 0?Te.length:0,Ie=Q.get(Ge),tt=_.state.lights;if(V===!0&&(S===!0||et!==X)){let Ht=et===X&&Ge.id===G;st.setState(Ge,et,Ht)}let it=!1;Ge.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==tt.state.version||Ie.outputColorSpace!==ye||ke.isBatchedMesh&&Ie.batching===!1?it=!0:ke.isBatchedMesh||Ie.batching!==!0?ke.isBatchedMesh&&Ie.batchingColor===!0&&ke.colorTexture===null||ke.isBatchedMesh&&Ie.batchingColor===!1&&ke.colorTexture!==null||ke.isInstancedMesh&&Ie.instancing===!1?it=!0:ke.isInstancedMesh||Ie.instancing!==!0?ke.isSkinnedMesh&&Ie.skinning===!1?it=!0:ke.isSkinnedMesh||Ie.skinning!==!0?ke.isInstancedMesh&&Ie.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&Ie.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&Ie.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&Ie.instancingMorph===!1&&ke.morphTexture!==null||Ie.envMap!==he||Ge.fog===!0&&Ie.fog!==k?it=!0:Ie.numClippingPlanes===void 0||Ie.numClippingPlanes===st.numPlanes&&Ie.numIntersection===st.numIntersection?(Ie.vertexAlphas!==Se||Ie.vertexTangents!==le||Ie.morphTargets!==be||Ie.morphNormals!==fe||Ie.morphColors!==He||Ie.toneMapping!==Ze||Ie.morphTargetsCount!==Fe)&&(it=!0):it=!0:it=!0:it=!0:it=!0:(it=!0,Ie.__version=Ge.version);let Et=Ie.currentProgram;it===!0&&(Et=_i(Ge,Rt,ke));let Dt=!1,Gt=!1,vn=!1,ct=Et.getUniforms(),sn=Ie.uniforms;if(B.useProgram(Et.program)&&(Dt=!0,Gt=!0,vn=!0),Ge.id!==G&&(G=Ge.id,Gt=!0),Dt||X!==et){B.buffers.depth.getReversed()?(M.copy(et.projectionMatrix),(function(xi){let _t=xi.elements;_t[2]=.5*_t[2]+.5*_t[3],_t[6]=.5*_t[6]+.5*_t[7],_t[10]=.5*_t[10]+.5*_t[11],_t[14]=.5*_t[14]+.5*_t[15]})(M),(function(xi){let _t=xi.elements;_t[11]===-1?(_t[10]=-_t[10]-1,_t[14]=-_t[14]):(_t[10]=-_t[10],_t[14]=1-_t[14])})(M),ct.setValue(j,"projectionMatrix",M)):ct.setValue(j,"projectionMatrix",et.projectionMatrix),ct.setValue(j,"viewMatrix",et.matrixWorldInverse);let Ht=ct.map.cameraPosition;Ht!==void 0&&Ht.setValue(j,L.setFromMatrixPosition(et.matrixWorld)),Z.logarithmicDepthBuffer&&ct.setValue(j,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&ct.setValue(j,"isOrthographic",et.isOrthographicCamera===!0),X!==et&&(X=et,Gt=!0,vn=!0)}if(ke.isSkinnedMesh){ct.setOptional(j,ke,"bindMatrix"),ct.setOptional(j,ke,"bindMatrixInverse");let Ht=ke.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),ct.setValue(j,"boneTexture",Ht.boneTexture,se))}ke.isBatchedMesh&&(ct.setOptional(j,ke,"batchingTexture"),ct.setValue(j,"batchingTexture",ke._matricesTexture,se),ct.setOptional(j,ke,"batchingIdTexture"),ct.setValue(j,"batchingIdTexture",ke._indirectTexture,se),ct.setOptional(j,ke,"batchingColorTexture"),ke._colorsTexture!==null&&ct.setValue(j,"batchingColorTexture",ke._colorsTexture,se));let Ln=St.morphAttributes;Ln.position===void 0&&Ln.normal===void 0&&Ln.color===void 0||Ne.update(ke,St,Et),(Gt||Ie.receiveShadow!==ke.receiveShadow)&&(Ie.receiveShadow=ke.receiveShadow,ct.setValue(j,"receiveShadow",ke.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(sn.envMap.value=he,sn.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&Rt.environment!==null&&(sn.envMapIntensity.value=Rt.environmentIntensity),Gt&&(ct.setValue(j,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&(qt=vn,(kt=sn).ambientLightColor.needsUpdate=qt,kt.lightProbe.needsUpdate=qt,kt.directionalLights.needsUpdate=qt,kt.directionalLightShadows.needsUpdate=qt,kt.pointLights.needsUpdate=qt,kt.pointLightShadows.needsUpdate=qt,kt.spotLights.needsUpdate=qt,kt.spotLightShadows.needsUpdate=qt,kt.rectAreaLights.needsUpdate=qt,kt.hemisphereLights.needsUpdate=qt),k&&Ge.fog===!0&&Ae.refreshFogUniforms(sn,k),Ae.refreshMaterialUniforms(sn,Ge,pe,ge,_.state.transmissionRenderTarget[et.id]),ir.upload(j,Mr(Ie),sn,se));var kt,qt;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(ir.upload(j,Mr(Ie),sn,se),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&ct.setValue(j,"center",ke.center),ct.setValue(j,"modelViewMatrix",ke.modelViewMatrix),ct.setValue(j,"normalMatrix",ke.normalMatrix),ct.setValue(j,"modelMatrix",ke.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let Ht=Ge.uniformsGroups;for(let xi=0,_t=Ht.length;xi<_t;xi++){let Hl=Ht[xi];rn.update(Hl,Et),rn.bind(Hl,Et)}}return Et})(I,K,ie,de,ee);B.setMaterial(de,we);let Be=ie.index,Ve=1;if(de.wireframe===!0){if(Be=xe.getWireframeAttribute(ie),Be===void 0)return;Ve=2}let je=ie.drawRange,ze=ie.attributes.position,$e=je.start*Ve,gt=(je.start+je.count)*Ve;ve!==null&&($e=Math.max($e,ve.start*Ve),gt=Math.min(gt,(ve.start+ve.count)*Ve)),Be!==null?($e=Math.max($e,0),gt=Math.min(gt,Be.count)):ze!=null&&($e=Math.max($e,0),gt=Math.min(gt,ze.count));let lt=gt-$e;if(lt<0||lt===1/0)return;let bt;Vt.setup(ee,de,De,ie,Be);let ut=Ye;if(Be!==null&&(bt=Me.get(Be),ut=wt,ut.setIndex(bt)),ee.isMesh)de.wireframe===!0?(B.setLineWidth(de.wireframeLinewidth*O()),ut.setMode(j.LINES)):ut.setMode(j.TRIANGLES);else if(ee.isLine){let et=de.linewidth;et===void 0&&(et=1),B.setLineWidth(et*O()),ee.isLineSegments?ut.setMode(j.LINES):ee.isLineLoop?ut.setMode(j.LINE_LOOP):ut.setMode(j.LINE_STRIP)}else ee.isPoints?ut.setMode(j.POINTS):ee.isSprite&&ut.setMode(j.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)ut.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))ut.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let et=ee._multiDrawStarts,Rt=ee._multiDrawCounts,St=ee._multiDrawCount,Ge=Be?Me.get(Be).bytesPerElement:1,ke=Q.get(de).currentProgram.getUniforms();for(let k=0;k<St;k++)ke.setValue(j,"_gl_DrawID",k),ut.render(et[k]/Ge,Rt[k])}else if(ee.isInstancedMesh)ut.renderInstances($e,lt,ee.count);else if(ie.isInstancedBufferGeometry){let et=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Rt=Math.min(ie.instanceCount,et);ut.renderInstances($e,lt,Rt)}else ut.render($e,lt)},this.compile=function(I,K,ie=null){ie===null&&(ie=I),_=Qe.get(ie),_.init(K),v.push(_),ie.traverseVisible((function(ee){ee.isLight&&ee.layers.test(K.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))})),I!==ie&&I.traverseVisible((function(ee){ee.isLight&&ee.layers.test(K.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))})),_.setupLights();let de=new Set;return I.traverse((function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ve=ee.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){let De=ve[we];xr(De,ie,ee),de.add(De)}else xr(ve,ie,ee),de.add(ve)})),v.pop(),_=null,de},this.compileAsync=function(I,K,ie=null){let de=this.compile(I,K,ie);return new Promise((ee=>{function ve(){de.forEach((function(we){Q.get(we).currentProgram.isReady()&&de.delete(we)})),de.size!==0?setTimeout(ve,10):ee(I)}H.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)}))};let In=null;function gi(){kn.stop()}function yr(){kn.start()}let kn=new dh;function vi(I,K,ie,de){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ie=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){de&&R.setFromMatrixPosition(I.matrixWorld).applyMatrix4(D);let ve=Oe.update(I),we=I.material;we.visible&&m.push(I,ve,we,ie,R.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){let ve=Oe.update(I),we=I.material;if(de&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),R.copy(I.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),R.copy(ve.boundingSphere.center)),R.applyMatrix4(I.matrixWorld).applyMatrix4(D)),Array.isArray(we)){let De=ve.groups;for(let Be=0,Ve=De.length;Be<Ve;Be++){let je=De[Be],ze=we[je.materialIndex];ze&&ze.visible&&m.push(I,ve,ze,ie,R.z,je)}}else we.visible&&m.push(I,ve,we,ie,R.z,null)}}let ee=I.children;for(let ve=0,we=ee.length;ve<we;ve++)vi(ee[ve],K,ie,de)}function ns(I,K,ie,de){let ee=I.opaque,ve=I.transmissive,we=I.transparent;_.setupLightsView(ie),V===!0&&st.setGlobalState(b.clippingPlanes,ie),de&&B.viewport($.copy(de)),ee.length>0&&Fi(ee,K,ie),ve.length>0&&Fi(ve,K,ie),we.length>0&&Fi(we,K,ie),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function At(I,K,ie,de){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[de.id]===void 0&&(_.state.transmissionRenderTarget[de.id]=new mn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Zr:li,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ee=_.state.transmissionRenderTarget[de.id],ve=de.viewport||$;ee.setSize(ve.z,ve.w);let we=b.getRenderTarget();b.setRenderTarget(ee),b.getClearColor(q),oe=b.getClearAlpha(),oe<1&&b.setClearColor(16777215,.5),b.clear(),E&&Ce.render(ie);let De=b.toneMapping;b.toneMapping=0;let Be=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),_.setupLightsView(de),V===!0&&st.setGlobalState(b.clippingPlanes,de),Fi(I,ie,de),se.updateMultisampleRenderTarget(ee),se.updateRenderTargetMipmap(ee),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let je=0,ze=K.length;je<ze;je++){let $e=K[je],gt=$e.object,lt=$e.geometry,bt=$e.material,ut=$e.group;if(bt.side===2&&gt.layers.test(de.layers)){let et=bt.side;bt.side=1,bt.needsUpdate=!0,Bi(gt,ie,de,lt,bt,ut),bt.side=et,bt.needsUpdate=!0,Ve=!0}}Ve===!0&&(se.updateMultisampleRenderTarget(ee),se.updateRenderTargetMipmap(ee))}b.setRenderTarget(we),b.setClearColor(q,oe),Be!==void 0&&(de.viewport=Be),b.toneMapping=De}function Fi(I,K,ie){let de=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,ve=I.length;ee<ve;ee++){let we=I[ee],De=we.object,Be=we.geometry,Ve=de===null?we.material:de,je=we.group;De.layers.test(ie.layers)&&Bi(De,K,ie,Be,Ve,je)}}function Bi(I,K,ie,de,ee,ve){I.onBeforeRender(b,K,ie,de,ee,ve),I.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(b,K,ie,de,I,ve),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=!0,b.renderBufferDirect(ie,K,de,ee,I,ve),ee.side=0,ee.needsUpdate=!0,b.renderBufferDirect(ie,K,de,ee,I,ve),ee.side=2):b.renderBufferDirect(ie,K,de,ee,I,ve),I.onAfterRender(b,K,ie,de,ee,ve)}function _i(I,K,ie){K.isScene!==!0&&(K=P);let de=Q.get(I),ee=_.state.lights,ve=_.state.shadowsArray,we=ee.state.version,De=Ue.getParameters(I,ee.state,ve,K,ie),Be=Ue.getProgramCacheKey(De),Ve=de.programs;de.environment=I.isMeshStandardMaterial?K.environment:null,de.fog=K.fog,de.envMap=(I.isMeshStandardMaterial?ue:te).get(I.envMap||de.environment),de.envMapRotation=de.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",cn),Ve=new Map,de.programs=Ve);let je=Ve.get(Be);if(je!==void 0){if(de.currentProgram===je&&de.lightsStateVersion===we)return br(I,De),je}else De.uniforms=Ue.getUniforms(I),I.onBeforeCompile(De,b),je=Ue.acquireProgram(De,Be),Ve.set(Be,je),de.uniforms=De.uniforms;let ze=de.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(ze.clippingPlanes=st.uniform),br(I,De),de.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(I),de.lightsStateVersion=we,de.needsLights&&(ze.ambientLightColor.value=ee.state.ambient,ze.lightProbe.value=ee.state.probe,ze.directionalLights.value=ee.state.directional,ze.directionalLightShadows.value=ee.state.directionalShadow,ze.spotLights.value=ee.state.spot,ze.spotLightShadows.value=ee.state.spotShadow,ze.rectAreaLights.value=ee.state.rectArea,ze.ltc_1.value=ee.state.rectAreaLTC1,ze.ltc_2.value=ee.state.rectAreaLTC2,ze.pointLights.value=ee.state.point,ze.pointLightShadows.value=ee.state.pointShadow,ze.hemisphereLights.value=ee.state.hemi,ze.directionalShadowMap.value=ee.state.directionalShadowMap,ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ze.spotShadowMap.value=ee.state.spotShadowMap,ze.spotLightMatrix.value=ee.state.spotLightMatrix,ze.spotLightMap.value=ee.state.spotLightMap,ze.pointShadowMap.value=ee.state.pointShadowMap,ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),de.currentProgram=je,de.uniformsList=null,je}function Mr(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=ir.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function br(I,K){let ie=Q.get(I);ie.outputColorSpace=K.outputColorSpace,ie.batching=K.batching,ie.batchingColor=K.batchingColor,ie.instancing=K.instancing,ie.instancingColor=K.instancingColor,ie.instancingMorph=K.instancingMorph,ie.skinning=K.skinning,ie.morphTargets=K.morphTargets,ie.morphNormals=K.morphNormals,ie.morphColors=K.morphColors,ie.morphTargetsCount=K.morphTargetsCount,ie.numClippingPlanes=K.numClippingPlanes,ie.numIntersection=K.numClipIntersection,ie.vertexAlphas=K.vertexAlphas,ie.vertexTangents=K.vertexTangents,ie.toneMapping=K.toneMapping}kn.setAnimationLoop((function(I){In&&In(I)})),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(I){In=I,Pt.setAnimationLoop(I),I===null?kn.stop():kn.start()},Pt.addEventListener("sessionstart",gi),Pt.addEventListener("sessionend",yr),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(K),K=Pt.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,K,z),_=Qe.get(I,v.length),_.init(K),v.push(_),D.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(D),S=this.localClippingEnabled,V=st.init(this.clippingPlanes,S),m=Ke.get(I,x.length),m.init(),x.push(m),Pt.enabled===!0&&Pt.isPresenting===!0){let ve=b.xr.getDepthSensingMesh();ve!==null&&vi(ve,K,-1/0,b.sortObjects)}vi(I,K,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(_e,y),E=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,E&&Ce.addToRenderList(m,I),this.info.render.frame++,V===!0&&st.beginShadows();let ie=_.state.shadowsArray;Re.render(ie,I,K),V===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,ee=m.transmissive;if(_.setupLights(),K.isArrayCamera){let ve=K.cameras;if(ee.length>0)for(let we=0,De=ve.length;we<De;we++)At(de,ee,I,ve[we]);E&&Ce.render(I);for(let we=0,De=ve.length;we<De;we++){let Be=ve[we];ns(m,I,Be,Be.viewport)}}else ee.length>0&&At(de,ee,I,K),E&&Ce.render(I),ns(m,I,K);z!==null&&(se.updateMultisampleRenderTarget(z),se.updateRenderTargetMipmap(z)),I.isScene===!0&&I.onAfterRender(b,I,K),Vt.resetDefaultState(),G=-1,X=null,v.pop(),v.length>0?(_=v[v.length-1],V===!0&&st.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(I,K,ie){Q.get(I.texture).__webglTexture=K,Q.get(I.depthTexture).__webglTexture=ie;let de=Q.get(I);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=ie===void 0,de.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,K){let ie=Q.get(I);ie.__webglFramebuffer=K,ie.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ie=0){z=I,T=K,N=ie;let de=!0,ee=null,ve=!1,we=!1;if(I){let De=Q.get(I);if(De.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(j.FRAMEBUFFER,null),de=!1;else if(De.__webglFramebuffer===void 0)se.setupRenderTarget(I);else if(De.__hasExternalTextures)se.rebindTextures(I,Q.get(I.texture).__webglTexture,Q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(De.__boundDepthTexture!==je){if(je!==null&&Q.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(I)}}let Be=I.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(we=!0);let Ve=Q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ee=Array.isArray(Ve[K])?Ve[K][ie]:Ve[K],ve=!0):ee=I.samples>0&&se.useMultisampledRTT(I)===!1?Q.get(I).__webglMultisampledFramebuffer:Array.isArray(Ve)?Ve[ie]:Ve,$.copy(I.viewport),J.copy(I.scissor),ne=I.scissorTest}else $.copy(A).multiplyScalar(pe).floor(),J.copy(C).multiplyScalar(pe).floor(),ne=F;if(B.bindFramebuffer(j.FRAMEBUFFER,ee)&&de&&B.drawBuffers(I,ee),B.viewport($),B.scissor(J),B.setScissorTest(ne),ve){let De=Q.get(I.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+K,De.__webglTexture,ie)}else if(we){let De=Q.get(I.texture),Be=K||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,De.__webglTexture,ie||0,Be)}G=-1},this.readRenderTargetPixels=function(I,K,ie,de,ee,ve,we){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){B.bindFramebuffer(j.FRAMEBUFFER,De);try{let Be=I.texture,Ve=Be.format,je=Be.type;if(!Z.textureFormatReadable(Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=I.width-de&&ie>=0&&ie<=I.height-ee&&j.readPixels(K,ie,de,ee,Ct.convert(Ve),Ct.convert(je),ve)}finally{let Be=z!==null?Q.get(z).__webglFramebuffer:null;B.bindFramebuffer(j.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(I,K,ie,de,ee,ve,we){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){let Be=I.texture,Ve=Be.format,je=Be.type;if(!Z.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=I.width-de&&ie>=0&&ie<=I.height-ee){B.bindFramebuffer(j.FRAMEBUFFER,De);let ze=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ze),j.bufferData(j.PIXEL_PACK_BUFFER,ve.byteLength,j.STREAM_READ),j.readPixels(K,ie,de,ee,Ct.convert(Ve),Ct.convert(je),0);let $e=z!==null?Q.get(z).__webglFramebuffer:null;B.bindFramebuffer(j.FRAMEBUFFER,$e);let gt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(lt,bt,ut){return new Promise((function(et,Rt){setTimeout((function St(){switch(lt.clientWaitSync(bt,lt.SYNC_FLUSH_COMMANDS_BIT,0)){case lt.WAIT_FAILED:Rt();break;case lt.TIMEOUT_EXPIRED:setTimeout(St,ut);break;default:et()}}),ut)}))})(j,gt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ze),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,ve),j.deleteBuffer(ze),j.deleteSync(gt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,ie=0){I.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,I=arguments[1]);let de=Math.pow(2,-ie),ee=Math.floor(I.image.width*de),ve=Math.floor(I.image.height*de),we=K!==null?K.x:0,De=K!==null?K.y:0;se.setTexture2D(I,0),j.copyTexSubImage2D(j.TEXTURE_2D,ie,0,0,we,De,ee,ve),B.unbindTexture()},this.copyTextureToTexture=function(I,K,ie=null,de=null,ee=0){let ve,we,De,Be,Ve,je,ze,$e,gt;I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,I=arguments[1],K=arguments[2],ee=arguments[3]||0,ie=null);let lt=I.isCompressedTexture?I.mipmaps[ee]:I.image;ie!==null?(ve=ie.max.x-ie.min.x,we=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,Be=ie.min.x,Ve=ie.min.y,je=ie.isBox3?ie.min.z:0):(ve=lt.width,we=lt.height,De=lt.depth||1,Be=0,Ve=0,je=0),de!==null?(ze=de.x,$e=de.y,gt=de.z):(ze=0,$e=0,gt=0);let bt=Ct.convert(K.format),ut=Ct.convert(K.type),et;K.isData3DTexture?(se.setTexture3D(K,0),et=j.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(se.setTexture2DArray(K,0),et=j.TEXTURE_2D_ARRAY):(se.setTexture2D(K,0),et=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,K.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,K.unpackAlignment);let Rt=j.getParameter(j.UNPACK_ROW_LENGTH),St=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Ge=j.getParameter(j.UNPACK_SKIP_PIXELS),ke=j.getParameter(j.UNPACK_SKIP_ROWS),k=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,lt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,lt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Be),j.pixelStorei(j.UNPACK_SKIP_ROWS,Ve),j.pixelStorei(j.UNPACK_SKIP_IMAGES,je);let ae=I.isDataArrayTexture||I.isData3DTexture,ye=K.isDataArrayTexture||K.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let he=Q.get(I),Se=Q.get(K),le=Q.get(he.__renderTarget),be=Q.get(Se.__renderTarget);B.bindFramebuffer(j.READ_FRAMEBUFFER,le.__webglFramebuffer),B.bindFramebuffer(j.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let fe=0;fe<De;fe++)ae&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Q.get(I).__webglTexture,ee,je+fe),I.isDepthTexture?(ye&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Q.get(K).__webglTexture,ee,gt+fe),j.blitFramebuffer(Be,Ve,ve,we,ze,$e,ve,we,j.DEPTH_BUFFER_BIT,j.NEAREST)):ye?j.copyTexSubImage3D(et,ee,ze,$e,gt+fe,Be,Ve,ve,we):j.copyTexSubImage2D(et,ee,ze,$e,gt+fe,Be,Ve,ve,we);B.bindFramebuffer(j.READ_FRAMEBUFFER,null),B.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ye?I.isDataTexture||I.isData3DTexture?j.texSubImage3D(et,ee,ze,$e,gt,ve,we,De,bt,ut,lt.data):K.isCompressedArrayTexture?j.compressedTexSubImage3D(et,ee,ze,$e,gt,ve,we,De,bt,lt.data):j.texSubImage3D(et,ee,ze,$e,gt,ve,we,De,bt,ut,lt):I.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,ee,ze,$e,ve,we,bt,ut,lt.data):I.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,ee,ze,$e,lt.width,lt.height,bt,lt.data):j.texSubImage2D(j.TEXTURE_2D,ee,ze,$e,ve,we,bt,ut,lt);j.pixelStorei(j.UNPACK_ROW_LENGTH,Rt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,St),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),j.pixelStorei(j.UNPACK_SKIP_ROWS,ke),j.pixelStorei(j.UNPACK_SKIP_IMAGES,k),ee===0&&K.generateMipmaps&&j.generateMipmap(et),B.unbindTexture()},this.copyTextureToTexture3D=function(I,K,ie=null,de=null,ee=0){return I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,de=arguments[1]||null,I=arguments[2],K=arguments[3],ee=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,K,ie,de,ee)},this.initRenderTarget=function(I){Q.get(I).__webglFramebuffer===void 0&&se.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?se.setTextureCube(I,0):I.isData3DTexture?se.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?se.setTexture2DArray(I,0):se.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){T=0,N=0,z=null,B.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var ur=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var af=new U;var of=new U,lf=new U,cf=new U,hf=new me,uf=new me,df=new qe,pf=new U,ff=new U,mf=new U,gf=new me,vf=new me,_f=new me;var xf=new U,yf=new U;var Mf=new U,bf=new ft,Sf=new ft,Ef=new U,Tf=new qe,wf=new U,Af=new Nn,Rf=new qe,Cf=new Zn;var qs=class extends an{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pf=new qe,If=new qe;var Lf=new qe,Df=new qe;var Uf=new dn,Nf=new qe,Of=new Tt,Ff=new Nn;var Zo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Bf=new qe,zf=new Xe(1,1,1),kf=new kr,Hf=new dn,Vf=new Nn,Gf=new U,Wf=new U,Xf=new U,jf=new Zo,qf=new Tt;var Yf=new U,Zf=new U,Jf=new qe,Kf=new Zn,$f=new Nn,Qf=new U,em=new U;var tm=new U,nm=new U;var im=new qe,rm=new Zn,sm=new Nn,am=new U;var Vr=class extends an{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new me:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],s=[],a=[],o=new U,l=new qe;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends gn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends Gr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Ts=new U,Ya=new Ul,Za=new Ul,Ja=new Ul,wn=class extends gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ts.subVectors(r[0],r[1]).add(r[0]),o=Ts);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ts.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ts),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Ya.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Za.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),Ja.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Za.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ja.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Ya.calc(h),Za.calc(h),Ja.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zc(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Lr(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Dr(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var Ys=class extends gn{constructor(e=new me,t=new me,n=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,r.x,s.x,a.x,o.x),Dr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends gn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,r.x,s.x,a.x,o.x),Dr(e,r.y,s.y,a.y,o.y),Dr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends gn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends gn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends gn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Lr(e,r.x,s.x,a.x),Lr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends gn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Lr(e,r.x,s.x,a.x),Lr(e,r.y,s.y,a.y),Lr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(zc(o,l.x,c.x,h.x,u.x),zc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},Qs=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:wn,CubicBezierCurve:Ys,CubicBezierCurve3:Ko,EllipseCurve:Gr,LineCurve:Zs,LineCurve3:$o,QuadraticBezierCurve:Js,QuadraticBezierCurve3:Ks,SplineCurve:$s}),Qo=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Qs[r.type]().fromJSON(r))}return this}},Wr=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Js(this.currentPoint.clone(),new me(e,t),new me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ys(this.currentPoint.clone(),new me(e,t),new me(n,r),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $s(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Gr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ea=class i extends ht{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Lt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new me,p=new U,f=new U,g=new U,m=0,_=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,p.x=1*_,p.y=-m,p.z=0*_,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let v=n+x*h*r,b=Math.sin(v),w=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*b,u.y=e[T].y,u.z=e[T].x*w,a.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),o.push(d.x,d.y);let N=l[3*T+0]*b,z=l[3*T+1],G=l[3*T+0]*w;c.push(N,z,G)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let b=v+x*e.length,w=b,T=b+e.length,N=b+e.length+1,z=b+1;s.push(w,T,z),s.push(N,z,T)}this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},el=class i extends ea{constructor(e=1,t=1,n=4,r=8){let s=new Wr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},dr=class i extends ht{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ta=class i extends ht{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,_=0;function x(v){let b=f,w=new me,T=new U,N=0,z=v===!0?e:t,G=v===!0?1:-1;for(let $=1;$<=r;$++)u.push(0,m*G,0),d.push(0,G,0),p.push(.5,.5),f++;let X=f;for(let $=0;$<=r;$++){let J=$/r*l+o,ne=Math.cos(J),q=Math.sin(J);T.x=z*q,T.y=m*G,T.z=z*ne,u.push(T.x,T.y,T.z),d.push(0,G,0),w.x=.5*ne+.5,w.y=.5*q*G+.5,p.push(w.x,w.y),f++}for(let $=0;$<r;$++){let J=b+$,ne=X+$;v===!0?h.push(ne,ne+1,J):h.push(ne+1,ne,J),N+=3}c.addGroup(_,N,v===!0?1:2),_+=N}(function(){let v=new U,b=new U,w=0,T=(t-e)/n;for(let N=0;N<=s;N++){let z=[],G=N/s,X=G*(t-e)+e;for(let $=0;$<=r;$++){let J=$/r,ne=J*l+o,q=Math.sin(ne),oe=Math.cos(ne);b.x=X*q,b.y=-G*n+m,b.z=X*oe,u.push(b.x,b.y,b.z),v.set(q,T,oe).normalize(),d.push(v.x,v.y,v.z),p.push(J,1-G),z.push(f++)}g.push(z)}for(let N=0;N<r;N++)for(let z=0;z<s;z++){let G=g[z][N],X=g[z+1][N],$=g[z+1][N+1],J=g[z][N+1];(e>0||z!==0)&&(h.push(G,X,J),w+=3),(t>0||z!==s-1)&&(h.push(X,$,J),w+=3)}c.addGroup(_,w,0),_+=w})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class i extends ta{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class i extends ht{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,g){let m=g+1,_=[];for(let x=0;x<=m;x++){_[x]=[];let v=d.clone().lerp(f,x/m),b=p.clone().lerp(f,x/m),w=m-x;for(let T=0;T<=w;T++)_[x][T]=T===0&&x===m?v:v.clone().lerp(b,T/w)}for(let x=0;x<m;x++)for(let v=0;v<2*(m-x)-1;v++){let b=Math.floor(v/2);v%2==0?(l(_[x][b+1]),l(_[x+1][b]),l(_[x][b])):(l(_[x][b+1]),l(_[x+1][b+1]),l(_[x+1][b]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,f=new U,g=new U;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(r),(function(d){let p=new U;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new U;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new U,g=new U,m=new U,_=new U,x=new me,v=new me,b=new me;for(let w=0,T=0;w<s.length;w+=9,T+=6){f.set(s[w+0],s[w+1],s[w+2]),g.set(s[w+3],s[w+4],s[w+5]),m.set(s[w+6],s[w+7],s[w+8]),x.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),_.copy(f).add(g).add(m).divideScalar(3);let N=u(_);h(x,T+0,f,N),h(v,T+2,g,N),h(b,T+4,m,N)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],_=a[f+4],x=Math.max(g,m,_),v=Math.min(g,m,_);x>.9&&v<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},nl=class i extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=new U,As=new U,Ka=new U,Rs=new si,il=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(tr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:_}=Rs;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Rs.getNormal(Ka),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let v=(x+1)%3,b=u[x],w=u[v],T=Rs[h[x]],N=Rs[h[v]],z=`${b}_${w}`,G=`${w}_${b}`;G in d&&d[G]?(Ka.dot(d[G].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(N.x,N.y,N.z)),d[G]=null):z in d||(d[z]={index0:c[x],index1:c[v],normal:Ka.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];ws.fromBufferAttribute(o,g),As.fromBufferAttribute(o,m),p.push(ws.x,ws.y,ws.z),p.push(As.x,As.y,As.z)}this.setAttribute("position",new Le(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},na=class extends Wr{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Wr().fromJSON(r))}return this}},ap=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=kc(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,g,m,_){let x=[],v,b,w,T,N;for(v=0,b=g.length;v<b;v++)w=g[v]*_,T=v<b-1?g[v+1]*_:f.length,N=kc(f,w,T,_,!1),N===N.next&&(N.steiner=!0),x.push(fp(N));for(x.sort(up),v=0;v<x.length;v++)m=dp(x[v],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Xr(s,a,t,o,l,p,0),a};function kc(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Hc(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Hc(s,i[s],i[s+1],a);return a&&ua(a,a.next)&&(qr(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ua(n,n.next)&&Mt(n.prev,n,n.next)!==0)n=n.next;else{if(qr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Xr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=rl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,_,x,v,b,w,T,N,z=1;do{for(_=g,g=null,b=null,w=0;_;){for(w++,x=_,T=0,m=0;m<z&&(T++,x=x.nextZ,x);m++);for(N=z;T>0||N>0&&x;)T!==0&&(N===0||!x||_.z<=x.z)?(v=_,_=_.nextZ,T--):(v=x,x=x.nextZ,N--),b?b.nextZ=v:g=v,v.prevZ=b,b=v;_=x}b.nextZ=null,z*=2}while(w>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?lp(i,n,r,s):op(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),qr(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Xr(i=cp(Ui(i),e,t),e,t,n,r,s,2):a===2&&hp(i,e,t,n,r,s):Xr(Ui(i),e,t,n,r,s,1);break}}function op(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&er(r,o,s,l,a,c,f.x,f.y)&&Mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function lp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,_=rl(p,f,e,t,n),x=rl(g,m,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=_&&b&&b.z<=x;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&er(o,h,l,u,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=g&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&er(o,h,l,u,c,d,b.x,b.y)&&Mt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&er(o,h,l,u,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=g&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&er(o,h,l,u,c,d,b.x,b.y)&&Mt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cp(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ua(r,s)&&vh(r,n,n.next,s)&&jr(r,s)&&jr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),qr(n),qr(n.next),n=i=s),n=n.next}while(n!==i);return Ui(n)}function hp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mp(a,o)){let l=_h(a,o);return a=Ui(a,a.next),l=Ui(l,l.next),Xr(a,e,t,n,r,s,0),void Xr(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function up(i,e){return i.x-e.x}function dp(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&er(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),jr(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&pp(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=_h(t,i);return Ui(n,n.next),Ui(t,t.next)}function pp(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function rl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function er(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&vh(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(jr(i,e)&&jr(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||ua(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function vh(i,e,t,n){let r=Ps(Mt(i,e,t)),s=Ps(Mt(i,e,n)),a=Ps(Mt(t,n,i)),o=Ps(Mt(t,n,e));return r!==s&&a!==o||!(r!==0||!Cs(i,t,e))||!(s!==0||!Cs(i,n,e))||!(a!==0||!Cs(t,i,n))||!(o!==0||!Cs(t,e,n))}function Cs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ps(i){return i>0?1:i<0?-1:0}function jr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function _h(i,e){let t=new sl(i.i,i.x,i.y),n=new sl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Hc(i,e,t,n){let r=new sl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var oi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Vc(e),Gc(n,e);let a=e.length;t.forEach(Vc);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Gc(n,t[l]);let o=ap(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Vc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var al=class i extends ht{constructor(e=new na([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gp,v,b,w,T,N,z=!1;_&&(v=_.getSpacedPoints(h),z=!0,d=!1,b=_.computeFrenetFrames(h,!1),w=new U,T=new U,N=new U),d||(m=0,p=0,f=0,g=0);let G=o.extractPoints(c),X=G.shape,$=G.holes;if(!oi.isClockWise(X)){X=X.reverse();for(let L=0,R=$.length;L<R;L++){let P=$[L];oi.isClockWise(P)&&($[L]=P.reverse())}}let J=oi.triangulateShape(X,$),ne=X;for(let L=0,R=$.length;L<R;L++){let P=$[L];X=X.concat(P)}function q(L,R,P){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(R,P)}let oe=X.length,ce=J.length;function ge(L,R,P){let E,O,H,Z=L.x-R.x,B=L.y-R.y,Y=P.x-L.x,Q=P.y-L.y,se=Z*Z+B*B,te=Z*Q-B*Y;if(Math.abs(te)>Number.EPSILON){let ue=Math.sqrt(se),Me=Math.sqrt(Y*Y+Q*Q),xe=R.x-B/ue,Oe=R.y+Z/ue,Ue=((P.x-Q/Me-xe)*Q-(P.y+Y/Me-Oe)*Y)/(Z*Q-B*Y);E=xe+Z*Ue-L.x,O=Oe+B*Ue-L.y;let Ae=E*E+O*O;if(Ae<=2)return new me(E,O);H=Math.sqrt(Ae/2)}else{let ue=!1;Z>Number.EPSILON?Y>Number.EPSILON&&(ue=!0):Z<-Number.EPSILON?Y<-Number.EPSILON&&(ue=!0):Math.sign(B)===Math.sign(Q)&&(ue=!0),ue?(E=-B,O=Z,H=Math.sqrt(se)):(E=Z,O=B,H=Math.sqrt(se/2))}return new me(E/H,O/H)}let pe=[];for(let L=0,R=ne.length,P=R-1,E=L+1;L<R;L++,P++,E++)P===R&&(P=0),E===R&&(E=0),pe[L]=ge(ne[L],ne[P],ne[E]);let _e=[],y,A=pe.concat();for(let L=0,R=$.length;L<R;L++){let P=$[L];y=[];for(let E=0,O=P.length,H=O-1,Z=E+1;E<O;E++,H++,Z++)H===O&&(H=0),Z===O&&(Z=0),y[E]=ge(P[E],P[H],P[Z]);_e.push(y),A=A.concat(y)}for(let L=0;L<m;L++){let R=L/m,P=p*Math.cos(R*Math.PI/2),E=f*Math.sin(R*Math.PI/2)+g;for(let O=0,H=ne.length;O<H;O++){let Z=q(ne[O],pe[O],E);W(Z.x,Z.y,-P)}for(let O=0,H=$.length;O<H;O++){let Z=$[O];y=_e[O];for(let B=0,Y=Z.length;B<Y;B++){let Q=q(Z[B],y[B],E);W(Q.x,Q.y,-P)}}}let C=f+g;for(let L=0;L<oe;L++){let R=d?q(X[L],A[L],C):X[L];z?(T.copy(b.normals[0]).multiplyScalar(R.x),w.copy(b.binormals[0]).multiplyScalar(R.y),N.copy(v[0]).add(T).add(w),W(N.x,N.y,N.z)):W(R.x,R.y,0)}for(let L=1;L<=h;L++)for(let R=0;R<oe;R++){let P=d?q(X[R],A[R],C):X[R];z?(T.copy(b.normals[L]).multiplyScalar(P.x),w.copy(b.binormals[L]).multiplyScalar(P.y),N.copy(v[L]).add(T).add(w),W(N.x,N.y,N.z)):W(P.x,P.y,u/h*L)}for(let L=m-1;L>=0;L--){let R=L/m,P=p*Math.cos(R*Math.PI/2),E=f*Math.sin(R*Math.PI/2)+g;for(let O=0,H=ne.length;O<H;O++){let Z=q(ne[O],pe[O],E);W(Z.x,Z.y,u+P)}for(let O=0,H=$.length;O<H;O++){let Z=$[O];y=_e[O];for(let B=0,Y=Z.length;B<Y;B++){let Q=q(Z[B],y[B],E);z?W(Q.x,Q.y+v[h-1].y,v[h-1].x+P):W(Q.x,Q.y,u+P)}}}function F(L,R){let P=L.length;for(;--P>=0;){let E=P,O=P-1;O<0&&(O=L.length-1);for(let H=0,Z=h+2*m;H<Z;H++){let B=oe*H,Y=oe*(H+1);S(R+E+B,R+O+B,R+O+Y,R+E+Y)}}}function W(L,R,P){l.push(L),l.push(R),l.push(P)}function V(L,R,P){M(L),M(R),M(P);let E=r.length/3,O=x.generateTopUV(n,r,E-3,E-2,E-1);D(O[0]),D(O[1]),D(O[2])}function S(L,R,P,E){M(L),M(R),M(E),M(R),M(P),M(E);let O=r.length/3,H=x.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);D(H[0]),D(H[1]),D(H[3]),D(H[1]),D(H[2]),D(H[3])}function M(L){r.push(l[3*L+0]),r.push(l[3*L+1]),r.push(l[3*L+2])}function D(L){s.push(L.x),s.push(L.y)}(function(){let L=r.length/3;if(d){let R=0,P=oe*R;for(let E=0;E<ce;E++){let O=J[E];V(O[2]+P,O[1]+P,O[0]+P)}R=h+2*m,P=oe*R;for(let E=0;E<ce;E++){let O=J[E];V(O[0]+P,O[1]+P,O[2]+P)}}else{for(let R=0;R<ce;R++){let P=J[R];V(P[2],P[1],P[0])}for(let R=0;R<ce;R++){let P=J[R];V(P[0]+oe*h,P[1]+oe*h,P[2]+oe*h)}}n.addGroup(L,r.length/3-L,0)})(),(function(){let L=r.length/3,R=0;F(ne,R),R+=ne.length;for(let P=0,E=$.length;P<E;P++){let O=$[P];F(O,R),R+=O.length}n.addGroup(L,r.length/3-L,1)})()}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Qs[r.type]().fromJSON(r)),new i(n,e.options)}},gp={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-f),new me(g,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-f),new me(m,1-_)]}},ol=class i extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ll=class i extends Di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cl=class i extends ht{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new U,f=new me;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let _=s+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<r;g++){let m=g*(n+1);for(let _=0;_<n;_++){let x=_+m,v=x,b=x+n+1,w=x+n+2,T=x+1;o.push(v,b,T),o.push(b,w,T)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hl=class i extends ht{constructor(e=new na([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;oi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=f.length;m<_;m++){let x=f[m];oi.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=oi.triangulateShape(p,f);for(let m=0,_=f.length;m<_;m++){let x=f[m];p=p.concat(x)}for(let m=0,_=p.length;m<_;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,_=g.length;m<_;m++){let x=g[m],v=x[0]+u,b=x[1]+u,w=x[2]+u;n.push(v,b,w),l+=3}}this.setIndex(n),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(s,3)),this.setAttribute("uv",new Le(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},pr=class i extends ht{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],f=[],g=[],m=[];for(let _=0;_<=n;_++){let x=[],v=_/n,b=0;_===0&&a===0?b=.5/t:_===n&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+b,1-v),x.push(c++)}h.push(x)}for(let _=0;_<n;_++)for(let x=0;x<t;x++){let v=h[_][x+1],b=h[_][x],w=h[_+1][x],T=h[_+1][x+1];(_!==0||a>0)&&p.push(v,b,T),(_!==n-1||l<Math.PI)&&p.push(b,w,T)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ul=class i extends Di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},dl=class i extends ht{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,_=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(g,m,x),a.push(m,_,x)}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},pl=class i extends ht{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,f=new U,g=new U,m=new U,_=new U;for(let v=0;v<=n;++v){let b=v/n*s*Math.PI*2;x(b,s,a,e,p),x(b+.01,s,a,e,f),m.subVectors(f,p),_.addVectors(f,p),g.crossVectors(m,_),_.crossVectors(g,m),g.normalize(),_.normalize();for(let w=0;w<=r;++w){let T=w/r*Math.PI*2,N=-t*Math.cos(T),z=t*Math.sin(T);u.x=p.x+(N*_.x+z*g.x),u.y=p.y+(N*_.y+z*g.y),u.z=p.z+(N*_.z+z*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(w/r)}}for(let v=1;v<=n;v++)for(let b=1;b<=r;b++){let w=(r+1)*(v-1)+(b-1),T=(r+1)*v+(b-1),N=(r+1)*v+b,z=(r+1)*(v-1)+b;o.push(w,T,z),o.push(T,N,z)}function x(v,b,w,T,N){let z=Math.cos(v),G=Math.sin(v),X=w/b*v,$=Math.cos(X);N.x=T*(2+$)*.5*z,N.y=T*(2+$)*G*.5,N.z=T*Math.sin(X)*.5}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fl=class i extends ht{constructor(e=new Ks(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new me,h=new U,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let _=a.normals[m],x=a.binormals[m];for(let v=0;v<=r;v++){let b=v/r*Math.PI*2,w=Math.sin(b),T=-Math.cos(b);l.x=T*_.x+w*x.x,l.y=T*_.y+w*x.y,l.z=T*_.z+w*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=r;_++)c.x=m/t,c.y=_/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=r;_++){let x=(r+1)*(m-1)+(_-1),v=(r+1)*m+(_-1),b=(r+1)*m+_,w=(r+1)*(m-1)+_;f.push(x,v,w),f.push(v,b,w)}})()})(),this.setIndex(f),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ml=class extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,_),Wc(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Wc(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Wc(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var om=Object.freeze({__proto__:null,BoxGeometry:ci,CapsuleGeometry:el,CircleGeometry:dr,ConeGeometry:tl,CylinderGeometry:ta,DodecahedronGeometry:nl,EdgesGeometry:il,ExtrudeGeometry:al,IcosahedronGeometry:ol,LatheGeometry:ea,OctahedronGeometry:ll,PlaneGeometry:hi,PolyhedronGeometry:Di,RingGeometry:cl,ShapeGeometry:hl,SphereGeometry:pr,TetrahedronGeometry:ul,TorusGeometry:dl,TorusKnotGeometry:pl,TubeGeometry:fl,WireframeGeometry:ml});var Kn=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends Kn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Is(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:s=e,o=2*t-n;break;case Xl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,l=2*n-t;break;case Xl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),g=f*f,m=g*f,_=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*g+.5*f,b=p*m-p*g;for(let w=0;w!==o;++w)s[w]=_*a[h+w]+x*a[c+w]+v*a[l+w]+b*a[u+w];return s}},vl=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},_l=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&vp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ma,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Tn.prototype.TimeBufferType=Float32Array,Tn.prototype.ValueBufferType=Float32Array,Tn.prototype.DefaultInterpolation=Io;var Ri=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool",Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=Fs,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Tn{};xl.prototype.ValueTypeName="color";var yl=class extends Tn{};yl.prototype.ValueTypeName="number";var Ml=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)$t.slerpFlat(s,0,a,c-o,a,c,l);return s}},ia=class extends Tn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion",ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string",Ci.prototype.ValueBufferType=Array,Ci.prototype.DefaultInterpolation=Fs,Ci.prototype.InterpolantFactoryMethodLinear=void 0,Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Tn{};bl.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},_p=new Sl,El=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var lm=new qe,cm=new U,hm=new U;var um=new qe,dm=new U,pm=new U;var fm=new qe,mm=new qe,gm=new qe;var vm=new U,_m=new $t,xm=new U,ym=new U;var Mm=new U,bm=new $t,Sm=new U,Em=new U;var Nl="\\[\\]\\.:\\/",xp=new RegExp("["+Nl+"]","g"),$a="[^"+Nl+"]",yp="[^"+Nl.replace("\\.","")+"]",Mp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",$a)+/(WCOD+)?/.source.replace("WCOD",yp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a)+"$"),bp=["material","materials","bones","map"],xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);bp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=class{constructor(i,e,t){let n=t||xt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray],xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tm=new Float32Array(1);var Xc=new qe,ra=class{constructor(e,t,n=0,r=1/0){this.ray=new Zn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return Tl(e,this,n,t),n.sort(jc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Tl(e[r],this,n,t);return n.sort(jc),n}};function jc(i,e){return i.distance-e.distance}function Tl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Tl(s[a],e,t,!0)}}var Yr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wm=new me;var Am=new U,Rm=new U;var Cm=new U;var Pm=new U,Im=new qe,Lm=new qe;var Dm=new U,Um=new Xe,Nm=new Xe;var Om=new U,Fm=new U,Bm=new U;var zm=new U,km=new Li;var Hm=new dn;var Vm=new U;var sa=class extends Yn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xh={type:"change"},Fl={type:"start"},Mh={type:"end"},da=new Zn,yh=new Mn,Ep=Math.cos(70*ca.DEG2RAD),Ot=new U,on=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ol=1e-6,pa=class extends sa{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:An.ROTATE,MIDDLE:An.DOLLY,RIGHT:An.PAN},this.touches={ONE:Fn.ROTATE,TWO:Fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new $t,this._lastTargetPosition=new U,this._quat=new $t().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new U,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new U,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wp.bind(this),this._onPointerDown=Tp.bind(this),this._onPointerUp=Ap.bind(this),this._onContextMenu=Up.bind(this),this._onMouseWheel=Pp.bind(this),this._onKeyDown=Ip.bind(this),this._onTouchStart=Lp.bind(this),this._onTouchMove=Dp.bind(this),this._onMouseDown=Rp.bind(this),this._onMouseMove=Cp.bind(this),this._interceptControlDown=Np.bind(this),this._interceptControlUp=Op.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xh),this.update(),this.state=pt.NONE}update(e=null){let t=this.object.position;Ot.copy(t).sub(this.target),Ot.applyQuaternion(this._quat),this._spherical.setFromVector3(Ot),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),r<-Math.PI?r+=on:r>Math.PI&&(r-=on),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ot.setFromSpherical(this._spherical),Ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ot.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(da.origin.copy(this.object.position),da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(da.direction))<Ep?this.object.lookAt(this.target):(yh.setFromNormalAndCoplanarPoint(this.object.up,this.target),da.intersectPlane(yh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ol||this._lastTargetPosition.distanceToSquared(this.target)>Ol?(this.dispatchEvent(xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ot.setFromMatrixColumn(t,0),Ot.multiplyScalar(-e),this._panOffset.add(Ot)}_panUp(e,t){this.screenSpacePanning===!0?Ot.setFromMatrixColumn(t,1):(Ot.setFromMatrixColumn(t,0),Ot.crossVectors(this.object.up,Ot)),Ot.multiplyScalar(e),this._panOffset.add(Ot)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ot.copy(r).sub(this.target);let s=Ot.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Tp(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wp(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ap(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mh),this.state=pt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rp(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case An.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case An.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case An.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Fl)}function Cp(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pp(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(Fl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mh))}function Ip(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Lp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case Fn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case Fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Fl)}function Dp(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function Up(i){this.enabled!==!1&&i.preventDefault()}function Np(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Op(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ym=Nh(bh()),re=(i,e,t)=>new U(i,e,t),vt=ca.clamp,Pe=(i,e,t)=>{let n=vt((t-i)/(e-i),0,1);return n*n*(3-2*n)},Bt=re(1,0,0),_a=re(0,1,0),Zm=re(0,0,1),rt=Math.PI/180,Fp=(()=>{let i="vec3 CustomToneMapping( vec3 color ) { return color; }",e=We.tonemapping_pars_fragment||"";return e.includes("vtFilm")?!0:e.includes(i)?(We.tonemapping_pars_fragment=e.replace(i,"vec3 CustomToneMapping( vec3 color ) { /* vtFilm */ color *= toneMappingExposure; return min( color, 0.72 ) + 0.28 * ( 1.0 - exp( - max( color - 0.72, 0.0 ) / 0.28 ) ); }"),!0):!1})();function Bn(i,e){return new wn(i,!1,"centripetal").getPoints(e)}function mt(i,e={}){let t=e.segs||48,n=Math.cos((e.crease||32)*Math.PI/180),r=i.filter((f,g)=>g===0||Math.hypot(f[0]-i[g-1][0],f[1]-i[g-1][1])>1e-6),s=[];for(let f=0;f<r.length-1;f++){let g=r[f+1][0]-r[f][0],m=r[f+1][1]-r[f][1],_=Math.hypot(g,m);s.push([-m/_,g/_])}let a=[],o=0;for(let f=0;f<r.length;f++){f>0&&(o+=Math.hypot(r[f][0]-r[f-1][0],r[f][1]-r[f-1][1]));let g=s[f-1],m=s[f];if(g&&m&&g[0]*m[0]+g[1]*m[1]>=n){let _=g[0]+m[0],x=g[1]+m[1],v=Math.hypot(_,x);a.push({y:r[f][0],r:r[f][1],ny:_/v,nr:x/v,v:o,brk:!1})}else g&&a.push({y:r[f][0],r:r[f][1],ny:g[0],nr:g[1],v:o,brk:!0}),m&&a.push({y:r[f][0],r:r[f][1],ny:m[0],nr:m[1],v:o,brk:!1})}let l=[],c=[],h=[],u=[],d=t+1;for(let f of a)for(let g=0;g<=t;g++){let m=g/t*Math.PI*2,_=Math.cos(m),x=Math.sin(m);l.push(f.r*_,f.y,f.r*x),c.push(f.nr*_,f.ny,f.nr*x),h.push(g/t,f.v/(o||1))}for(let f=0;f<a.length-1;f++)if(!a[f].brk)for(let g=0;g<t;g++){let m=f*d+g,_=m+1,x=m+d,v=x+1;u.push(m,x,_,x,v,_)}let p=new ht;return p.setAttribute("position",new Le(l,3)),p.setAttribute("normal",new Le(c,3)),p.setAttribute("uv",new Le(h,2)),p.setIndex(u),p}function nn(i,e,t=_a){let n=new qe().makeRotationFromQuaternion(new $t().setFromUnitVectors(_a,t.clone().normalize()));return n.setPosition(e),i.applyMatrix4(n)}function Sh(i){let e=0,t=0;for(let u of i)e+=u.attributes.position.count,t+=u.index.count;let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*2),a=new Float32Array(e*3).fill(1),o=new Uint32Array(t),l=0,c=0;for(let u of i){n.set(u.attributes.position.array,l*3),r.set(u.attributes.normal.array,l*3),u.attributes.uv&&s.set(u.attributes.uv.array,l*2),u.attributes.color&&a.set(u.attributes.color.array,l*3);let d=u.index.array;for(let p=0;p<d.length;p++)o[c+p]=d[p]+l;l+=u.attributes.position.count,c+=d.length,u.dispose()}let h=new ht;return h.setAttribute("position",new yt(n,3)),h.setAttribute("normal",new yt(r,3)),h.setAttribute("uv",new yt(s,2)),h.setAttribute("color",new yt(a,3)),h.setIndex(new yt(o,1)),h}var pi=re(),fi=re(),vr=re();function Bp(i,e,t,n){pi.subVectors(e,i),fi.subVectors(n,t),vr.subVectors(i,t);let r=pi.dot(pi),s=fi.dot(fi),a=fi.dot(vr),o=pi.dot(vr),l=pi.dot(fi),c=0,h=0;if(r>1e-9&&s>1e-9){let f=r*s-l*l;c=f>1e-9?vt((l*a-o*s)/f,0,1):0,h=(l*c+a)/s,h<0?(h=0,c=vt(-o/r,0,1)):h>1&&(h=1,c=vt((l-o)/r,0,1))}else r>1e-9?c=vt(-o/r,0,1):s>1e-9&&(h=vt(a/s,0,1));let u=vr.x+pi.x*c-fi.x*h,d=vr.y+pi.y*c-fi.y*h,p=vr.z+pi.z*c-fi.z*h;return u*u+d*d+p*p}var ot=globalThis.PiccoloShape,tn=i=>ot.R(i),Bl=2.9,Pn=(i,e,t)=>re(i,t*Math.sin(e*rt),t*Math.cos(e*rt)),en=i=>re(0,Math.sin(i*rt),Math.cos(i*rt)),ma=i=>re(0,Math.cos(i*rt),-Math.sin(i*rt)),Ft={};for(let i of ot.rods)Ft[i.id]=Object.assign({},i,{p:e=>re(e,i.u,i.z),th:Math.atan2(i.u,i.z)/rt,R:Math.hypot(i.u,i.z)});var wh=`
  float fsBand(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float fsUp(float r){
    const float X[13] = float[13](0.0, 12.5, 17.0, 24.0, 40.0, 52.0, 72.0, 90.0, 106.0, 118.0, 126.0, 146.0, 180.0);
    const float V[13] = float[13](0.003, 0.003, 0.2, 0.72, 0.78, 0.56, 0.55, 0.78, 0.96, 0.62, 0.17, 0.12, 0.2);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  float fsDown(float r){
    const float X[13] = float[13](0.0, 2.5, 6.0, 18.0, 33.0, 53.0, 77.0, 98.0, 118.0, 130.0, 142.0, 156.0, 180.0);
    const float V[13] = float[13](0.003, 0.04, 0.36, 0.72, 1.05, 1.34, 1.72, 1.6, 0.78, 0.24, 0.2, 0.42, 0.24);
    float v = V[0];
    for (int i = 0; i < 12; i++) v = mix(v, V[i + 1], clamp((r - X[i]) / (X[i + 1] - X[i]), 0.0, 1.0));
    return v;
  }
  // Black wood is lit the way a photographer lights anything dark and satin: the room dark, one long soft light above the
  // instrument and a fainter, warmer one below it, so the body shows a soft cool streak along its upper half, a broad warm
  // one along its lower, and stays black between them.
  vec3 fsWood(vec3 d, float rough){
    d = normalize(d);
    float a = degrees(asin(clamp(d.y, -1.0, 1.0))), front = smoothstep(-0.2, 0.3, d.z), e = 7.0 + 46.0 * rough;
    float key = 0.4 * fsBand(a, 30.0, 70.0, e + 6.0) + 0.7 * fsBand(a, 44.0, 54.0, 0.7 * e);
    float low = 0.62 * fsBand(a, -80.0, -26.0, e + 10.0) + 0.6 * fsBand(a, -64.0, -46.0, e);
    float edge = smoothstep(0.5, 0.97, -d.z);
    return vec3(0.03) + front * (1.35 * key * vec3(0.98, 0.97, 1.02) + 1.5 * low * vec3(1.05, 0.96, 0.93)) + 0.2 * edge;
  }
  vec3 fsStudio(vec3 d, float rough){
    d = normalize(d);
    float e = 1.0 + 70.0 * rough * rough + 25.0 * max(0.0, rough - 0.045);
    float u = degrees(atan(d.y, d.z));                                   // 0 = toward the camera, 90 = up, \xB1180 = behind, -90 = down
    float s = degrees(asin(clamp(d.x, -1.0, 1.0)));                       // left / right
    float rho = degrees(acos(clamp(d.z, -1.0, 1.0)));                     // the angle away from the camera
    float fu = clamp(fwidth(u), 0.0, 40.0), fr = clamp(fwidth(rho), 0.0, 40.0);
    float up = smoothstep(-0.4 - fu * 0.5, 0.4 + fu * 0.5, u);
    float au = abs(u);
    #ifdef FS_KEYS
    // The keys' flat faces look a little down, at the table: a wide even sweep there, light to the right, greyer to the lower
    // left, so a disc is satin grey with no edge across it. Only what really curves shows the card, the ceiling and the floor
    float cv = smoothstep(0.3, 1.6, max(fu, fr));
    #ifdef FS_SOFT
    cv *= 0.35;                                                          // (small flat touches: their bevels are only a pixel or two, and mirrored the black card)
    #endif
    float flatV = clamp(1.0 - 0.0024 * clamp(s, -60.0, 60.0) - 0.0012 * (clamp(u, -90.0, 90.0) + 34.0), 0.78, 1.12) + 0.42 * smoothstep(8.0, 46.0, u); flatV *= 1.0 - 0.74 * smoothstep(64.0, 70.0, abs(s)) * (1.0 - smoothstep(80.0, 88.0, abs(s))); flatV = mix(flatV, 1.12, smoothstep(96.0, 140.0, rho));
    float v = mix(flatV, mix(fsDown(au), fsUp(au), up), cv);
    // (seen whole, a rod is two or three pixels wide and its line, its outline and its white fall into one grey, where a
    // photograph of that size still shows silver: the smaller a part is on the screen, the lighter the room)
    v = mix(v, max(v, 0.95), 0.55 * smoothstep(12.0, 34.0, fu));
    #else
    float v = mix(fsDown(au), fsUp(au), up);
    float cv = 1.0;
    #endif
    v = mix(v, 0.62, smoothstep(0.12, 0.6, rough));                       // a rough surface sees the room's average
    vec3 c = v * mix(vec3(1.0, 0.985, 0.965), mix(vec3(0.975, 1.0, 1.035), vec3(1.02, 0.995, 0.975), smoothstep(70.0, 110.0, u)), smoothstep(0.0, 18.0, u));
    c *= mix(vec3(1.0), vec3(1.0, 0.94, 0.87), smoothstep(110.0, 150.0, -u));
    #ifdef FS_KEYS
    c = mix(vec3(v) * vec3(1.0, 0.997, 0.99), c, cv);                    // (a flat face stays neutral: cream and grey discs side by side looked like painted card)
    #endif
    // the walls: left lit, right dark, each with a soft edge
    float elev = degrees(asin(clamp(d.y, -1.0, 1.0))), side = fsBand(elev, -58.0, 62.0, e + 8.0);
    c = mix(c, vec3(1.02, 1.03, 1.05), cv * 0.9 * side * smoothstep(38.0, 60.0 + e, -s) * (1.0 - smoothstep(70.0, 84.0, -s)));
    c = mix(c, vec3(0.13, 0.125, 0.12), cv * 0.88 * side * smoothstep(36.0, 56.0 + e, s) * (1.0 - 0.75 * smoothstep(70.0, 84.0, s)));
    c = mix(c, vec3(0.1, 0.1, 0.105), cv * 0.8 * side * smoothstep(74.0, 88.0, abs(s)));
    #ifdef FS_KEYS
    c = mix(c, max(c, vec3(0.8)), 0.45 * smoothstep(14.0, 36.0, max(fu, fr)));
    #endif
    return c;
  }`,zp=`
  #ifdef FS_TRACE
  uniform vec4 fsA[ FS_N ];
  uniform vec4 fsB[ FS_N ];
  vec3 fsRadiance( vec3 P, vec3 D, float rough ) {
    float tBest = 1e9, under = 0.0, wBest = 0.0, wood = 0.0; vec3 nBest = vec3( 0.0, 0.0, 1.0 );
    for ( int i = 0; i < FS_N; i ++ ) {
      vec3 A = fsA[ i ].xyz; float r = fsA[ i ].w; vec3 U = fsB[ i ].xyz; float L = fsB[ i ].w;
      vec3 oc = P - A; float dU = dot( D, U ), oU = dot( oc, U );
      vec3 d2 = D - dU * U, o2 = oc - oU * U;
      float a = dot( d2, d2 ), b = dot( o2, d2 ), c = dot( o2, o2 ) - r * r, h = b * b - a * c;
      if ( h > 0.0 && a > 1e-6 ) {
        float t = ( - b - sqrt( h ) ) / a, sU = oU + t * dU;
        if ( t > 0.15 && t < tBest && sU > 0.0 && sU < L ) {
          float dmin = sqrt( max( 0.0, c + r * r - b * b / a ) );                 // how close the ray passes to the axis: soft near the outline
          tBest = t; nBest = ( o2 + t * d2 ) / r; under = 0.0; wood = i == 0 ? 1.0 : 0.0; wBest = smoothstep( r, r * 0.82 - 0.2, dmin ) * smoothstep( 0.0, 0.4, sU ) * smoothstep( L, L - 0.4, sU ); }
      }
      if ( L < 6.0 && abs( dU ) > 1e-4 ) {
        float t0 = - oU / dU; vec3 q0 = o2 + t0 * d2;
        if ( dU > 0.0 && t0 > 0.15 && t0 < tBest && dot( q0, q0 ) < r * r ) { tBest = t0; nBest = - U; under = 1.0; wood = 0.0; wBest = smoothstep( r, r - 0.6, length( q0 ) ); }
        float t1 = ( L - oU ) / dU; vec3 q1 = o2 + t1 * d2;
        if ( dU < 0.0 && t1 > 0.15 && t1 < tBest && dot( q1, q1 ) < r * r ) { tBest = t1; nBest = U; under = 0.0; wood = 0.0; wBest = smoothstep( r, r - 0.6, length( q1 ) ); }
      }
    }
    vec3 miss = fsStudio( D, rough );
    if ( tBest > 1e8 ) return miss;
    vec3 col = vec3( 0.86 ) * fsStudio( reflect( D, nBest ), rough + 0.05 );
    col = mix( col, vec3( 0.16, 0.15, 0.13 ), 0.85 * under );
    col = mix( col, vec3( 0.035, 0.03, 0.03 ) + 0.07 * fsStudio( reflect( D, nBest ), 0.3 ), wood );      // the body: black, with a trace of light
    return mix( miss, col, wBest * exp( - tBest / 80.0 ) * ( 1.0 - smoothstep( 0.15, 0.45, rough ) ) );
  }
  #endif`;function kp(){let i=new ur;return i.add(new Tt(new pr(60,64,32),new Qt({side:wl,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 d;"+wh+" void main(){ gl_FragColor = vec4(fsStudio(d, 0.0), 1.0); }"}))),i}var $n=i=>(i.attributes.uv||i.setAttribute("uv",new Le(new Float32Array(i.attributes.position.count*2),2)),i.index||i.setIndex([...Array(i.attributes.position.count).keys()]),i);function zn(i,e,t,n,r,s=20){return nn(mt([[i,0],[i,r],[e,r],[e,0]],{segs:s,crease:30}),re(0,t,n),Bt)}function xa(i,e,t=28){let n=new pr(e,t,Math.max(8,t>>1));return n.translate(i.x,i.y,i.z),n}var Rn=i=>nn(i,re(0,0,0),Bt),Ah=i=>{let e=i.index.array;for(let t=0;t<e.length;t+=3){let n=e[t+1];e[t+1]=e[t+2],e[t+2]=n}return i.computeVertexNormals(),i};function Jr(i,e,t,n,r=14,s=.18){let a=i.length,o=[],l=[],c=re(),h=re(),u=re();for(let f=0;f<a;f++){c.subVectors(i[Math.min(a-1,f+1)],i[Math.max(0,f-1)]).normalize(),h.copy(n[f]).addScaledVector(c,-n[f].dot(c)).normalize(),u.crossVectors(c,h);for(let g=0;g<r;g++){let m=g/r*Math.PI*2,_=Math.cos(m),x=Math.sin(m),v=Math.sign(_)*Math.pow(Math.abs(_),.62),b=Math.sign(x)*Math.pow(Math.abs(x),.5),w=t[f]*(v>0?1+s*(1-b*b):1);o.push(i[f].x+h.x*v*w+u.x*b*e[f],i[f].y+h.y*v*w+u.y*b*e[f],i[f].z+h.z*v*w+u.z*b*e[f])}}for(let f=0;f<a-1;f++)for(let g=0;g<r;g++){let m=f*r+g,_=f*r+(g+1)%r,x=m+r,v=_+r;l.push(m,_,x,_,v,x)}for(let[f,g]of[[0,!0],[a-1,!1]]){let m=o.length/3;o.push(i[f].x,i[f].y,i[f].z);for(let _=0;_<r;_++){let x=f*r+_,v=f*r+(_+1)%r;g?l.push(m,v,x):l.push(m,x,v)}}let d=new ht;if(d.setAttribute("position",new Le(o,3)),d.setIndex(l),d.computeVertexNormals(),re().fromBufferAttribute(d.attributes.normal,0).dot(n[0])<0){let f=d.index.array;for(let g=0;g<f.length;g+=3){let m=f[g+1];f[g+1]=f[g+2],f[g+2]=m}d.computeVertexNormals()}return $n(d)}function mi(i,e,t,n,r,s=null,a=.44,o=null){let l=i.length,c=[],h=[],u=re(),d=re(),p=re(),f=[];for(let v of[-1,-.93,-.8,-.6,-.4,-.2,-.035])f.push([v,1]);for(let v of[.035,.2,.4,.6,.8,.93,1])f.push([v,1]);for(let v of[.96,.6,0,-.6,-.96])f.push([v,-1]);let g=f.length;for(let v=0;v<l;v++){if(u.subVectors(i[Math.min(l-1,v+1)],i[Math.max(0,v-1)]).normalize(),d.copy(n[v]).addScaledVector(u,-n[v].dot(u)).normalize(),p.crossVectors(u,d),o){let b=p.dot(o[v])<0?-1:1;p.copy(o[v]).multiplyScalar(b),d.addScaledVector(p,-d.dot(p)).normalize()}for(let[b,w]of f){let T=Math.abs(b),N=r[v],z=1-Math.pow(T,7)*.55,G=1-T,X=w>0?t[v]*(z*(1-.55*N))+N*e[v]*.62*G-(s?s[v]*(1-T*T)*(1-N):0):-t[v]*(T>.9?.55:1);c.push(i[v].x+d.x*X+p.x*b*e[v],i[v].y+d.y*X+p.y*b*e[v],i[v].z+d.z*X+p.z*b*e[v])}}for(let v=0;v<l-1;v++)for(let b=0;b<g;b++){let w=v*g+b,T=v*g+(b+1)%g,N=w+g,z=T+g;h.push(w,T,N,T,z,N)}for(let[v,b]of[[0,!0],[l-1,!1]]){let w=c.length/3;c.push(i[v].x,i[v].y,i[v].z);for(let T=0;T<g;T++){let N=v*g+T,z=v*g+(T+1)%g;b?h.push(w,z,N):h.push(w,N,z)}}let m=new ht;m.setAttribute("position",new Le(c,3)),m.setIndex(h),m.computeVertexNormals();let _=(l>>1)*g+6;re().fromBufferAttribute(m.attributes.normal,_).dot(n[l>>1])<0&&Ah(m);{let v=m.attributes.normal,b=re();for(let w=0;w<l;w++)if(r[w]>.2)for(let[T,N]of[[6,4],[7,9]])b.fromBufferAttribute(v,w*g+N),v.setXYZ(w*g+T,b.x,b.y,b.z)}{let v=[];for(let b=0;b<l;b++){if(u.subVectors(i[Math.min(l-1,b+1)],i[Math.max(0,b-1)]).normalize(),d.copy(n[b]).addScaledVector(u,-n[b].dot(u)).normalize(),p.crossVectors(u,d),o){let T=p.dot(o[b])<0?-1:1;p.copy(o[b]).multiplyScalar(T),d.addScaledVector(p,-d.dot(p)).normalize()}let w=p.x>=0?1:-1;for(let[T,N]of f){let z=T*w>0?1:0,G=1-a*r[b]*z*(N>0?1:.7);v.push(G,G*(1-.03*r[b]*z),G*(1-.07*r[b]*z))}}for(;v.length<c.length;)v.push(.7);m.setAttribute("color",new Le(v,3))}return $n(m)}function jt(i,e){let t=i.attributes.position,n=i.attributes.color,r=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let a=e(t.getX(s),t.getY(s),t.getZ(s)),o=Array.isArray(a)?a:[a,a,a];for(let l=0;l<3;l++)r[s*3+l]=o[l]*(n?n.array[s*3+l]:1)}return i.setAttribute("color",new yt(r,3)),i}var ga=(i,e,t,n,r,s=-.95)=>(a,o)=>{let l=(a-i)/t,c=(o-e)/t,h=vt(.5+.5*(l*.6+c*.8),0,1),u=Math.atan2(c,l)-2.5,d=Math.min(1,Math.hypot(l,c));return n+(r-n)*(h*h*(3-2*h))+.09*d*Math.exp(-((Math.atan2(Math.sin(u),Math.cos(u))/.55)**2))+0*s};function Eh(i,e,t){let n=new wn(i,!1,"centripetal"),r=n.getPoints(t),s=i.length-1,a=e.map(o=>r.map((l,c)=>{let h=c/t*s,u=Math.min(s-1,Math.floor(h)),d=h-u,p=o[Math.max(0,u-1)],f=o[u],g=o[u+1],m=o[Math.min(s,u+2)],_=.5*(2*f+(g-p)*d+(2*p-5*f+4*g-m)*d*d+(3*f-p-3*g+m)*d*d*d);return vt(_,Math.min(f,g)-.15*Math.abs(g-f),Math.max(f,g)+.15*Math.abs(g-f))}));return[r,...a]}var _r=(i,e)=>i.map((t,n)=>{let r=i[Math.min(i.length-1,n+1)].clone().sub(i[Math.max(0,n-1)]).normalize(),s=e(t,n);return s.clone().addScaledVector(r,-s.dot(r)).normalize()});function va(i,e,t,n={}){let r=n.NT||112,s=n.NR||9,a=n.NE||7,o=n.thick||1.4,l=n.dome||0,c=n.edge||.12,h=new wn(i.map(([w,T])=>re(w,T,0)),!0,"centripetal").getSpacedPoints(r).slice(0,r),u=[];if(n.pillow){let w=o/2+l,T=-o/2+.3*o,N=s+5;for(let z=1;z<=N;z++){let G=z/N*Math.PI/2;u.push([Math.sin(G),T+(w-T)*Math.cos(G)])}u.push([.985,-o/2+.1*o],[.93,-o/2]);for(let z=s-1;z>=1;z--)u.push([.93*z/s,-o/2])}else{for(let w=1;w<=s;w++){let T=w/s;u.push([T*(1-c),o/2+l*(1-T*T)])}for(let w=1;w<a;w++){let T=w/a*Math.PI;u.push([1-c+c*Math.sin(T),o/2*Math.cos(T)])}for(let w=s;w>=1;w--){let T=w/s;u.push([T*(1-c),-o/2])}}let d=[],p=[],f=w=>d.push(w.x,w.y,w.z);f(t(e[0],e[1],o/2+l+(n.top?n.top(e[0],e[1],0):0)));for(let[w,T]of u)for(let N=0;N<r;N++){let z=e[0]+(h[N].x-e[0])*w,G=e[1]+(h[N].y-e[1])*w;f(t(z,G,T+(n.top&&T>0?n.top(z,G,w)*Math.min(1,T/(o/2)):0)))}f(t(e[0],e[1],-o/2));let g=w=>1+w*r,m=1+u.length*r,_=u.length;for(let w=0;w<r;w++){let T=(w+1)%r;p.push(0,g(0)+w,g(0)+T,m,g(_-1)+T,g(_-1)+w)}for(let w=0;w<_-1;w++)for(let T=0;T<r;T++){let N=(T+1)%r,z=g(w)+T,G=g(w)+N,X=g(w+1)+T,$=g(w+1)+N;p.push(z,X,G,G,X,$)}let x=new ht;x.setAttribute("position",new Le(d,3)),x.setIndex(p),x.computeVertexNormals();let v=t(e[0],e[1],1).sub(t(e[0],e[1],0));if(re().fromBufferAttribute(x.attributes.normal,0).dot(v)<0){let w=x.index.array;for(let T=0;T<w.length;T+=3){let N=w[T+1];w[T+1]=w[T+2],w[T+2]=N}x.computeVertexNormals()}return x}var Hp=i=>i+.4;function Vp(i,e){let t=mt([[.3,0],[.3,i-.6],[.05,i-.42],[0,i-.2],[.1,i-.04],[.26,i],[e+.12,i],[e+.26,i-.05],[e+.34,i-.15],[e+.375,i-.27],[e+.39,i-.4],[e+.392,i-.55],[e+.394,i*.8],[e+.4,i*.5],[e+.4,i*.25],[e+.4,0]],{segs:88,crease:46}),n=t.attributes.position,r=[];for(let s=0;s<n.count;s++){let a=.5+.5*Pe(.1,e*.95,n.getY(s));r.push(a,a,a)}return t.setAttribute("color",new Le(r,3)),t}var Gp=(i,e)=>e?mt([[-.2,0],[-.2,i-1.5],[-.12,i-1.1],[.1,i-.9],[.32,i-.9],[.32,0]],{segs:48,crease:60}):mt([[-.42,0],[-.42,i-.95],[-.36,i-.62],[-.16,i-.34],[.12,i-.3],[.32,i-.4],[.32,0]],{segs:48,crease:60}),Wp=i=>mt([[-3.2,i*.86],[-1.3,i*.82],[-.62,i*.78],[-.46,i*.74],[-.44,i*.66],[-.6,i*.62],[-2.2,i*.6]],{segs:48,crease:30}),Xp=i=>mt([[-1.5,0],[-1.5,i*.62],[-1.45,i*.62]],{segs:32}),Kr=1.05,jp=i=>mt([[0,0],[0,i-.4],[.06,i-.16],[.2,i-.03],[.4,i],[.78,i],[.92,i-.04],[1.01,i-.13],[1.05,i-.27],...Array.from({length:20},(e,t)=>{let n=1-(t+1)/20;return[1.05-.36*(1-n*n),(i-.27)*n]})],{segs:112,crease:50}),Cn=(i,e,t,n=1.15)=>{let r=Ft[i].p(0),s=Ft[i].r;return nn(mt([[e-n,0],[e-n,s+.2],[e-n*.86,s+.46],[e-n*.2,t-.12],[e,t],[e+n*.2,t-.12],[e+n*.86,s+.46],[e+n,s+.2],[e+n,0]],{segs:36,crease:24}),r,Bt)},$r=(i,e,t,n=.1)=>{let r=Ft[i].p(0),s=Ft[i].r+n;return nn(mt([[e,0],[e,s-.22],[e+.22,s],[t-.22,s],[t,s-.22],[t,0]],{segs:26,crease:40}),r,Bt)};function qp(i,e,t){let n=e.clone().sub(i),r=n.length();n.normalize();let s=Math.min(1,r/6),a=[[-.3,0],[-.3,2*s+.2],[.25,1.95*s+.2],[.55,1.5*s+.1],[r*.2,1],[r*.3,1.02],[r*.4,1.36],[r*.48,1.44],[r*.56,1.32],[r*.66,.98],[r-t*.7,1.02],[r,.9],[r,0]].filter((l,c,h)=>c===0||l[0]>h[c-1][0]-1e-6),o=[nn(mt(a,{segs:24,crease:55}),i,n),xa(e,t,32)];return r>t+3.4&&o.push(xa(i.clone().addScaledVector(n,r-t-1.25),Math.min(1.55,t*.74),28)),o}function zl(i,e,t,n,r,s=!0){let a=n/2,o=s?[[i,0],[i+2.6,a],[i+6,a],[(i+e)/2,a],[e-6,a],[e-2.6,a],[e,0],[e-2.6,-a],[e-6,-a],[(i+e)/2,-a],[i+6,-a],[i+2.6,-a]]:[[i,a-.8],[i+.8,a],[(i+e)/2,a],[e-.8,a],[e,a-.8],[e,-a+.8],[e-.8,-a],[(i+e)/2,-a],[i+.8,-a],[i,-a+.8]],l=(x,v,b)=>{let w=tn(x)+r/2-.05;return Pn(x,t+v/w/rt,w+b)},c=Math.max(8,Math.round((e-i)/2)),h=10,u=x=>s?a*Math.min(1,Math.min(x-i,e-x)/2.8+.02):a*Math.min(1,.72+Math.min(x-i,e-x)/2.2),d=[],p=[],f=2*h+2;for(let x=0;x<=c;x++){let v=x/c,b=s?i+(e-i)*(v<.1?v/.1*3/(e-i):v>.9?1-(1-v)/.1*3/(e-i):3/(e-i)+(v-.1)/.8*(1-6/(e-i))):i+(e-i)*v,w=u(b);for(let T=0;T<=h;T++){let N=-w+2*w*T/h,z=1-Math.pow(Math.abs(2*T/h-1),8)*.35,G=l(b,N,r/2*z);d.push(G.x,G.y,G.z)}for(let T=h;T>=0;T--){let N=-w+2*w*T/h,z=l(b,N,-r/2);d.push(z.x,z.y,z.z)}}for(let x=0;x<c;x++)for(let v=0;v<f;v++){let b=x*f+v,w=x*f+(v+1)%f,T=b+f,N=w+f;p.push(b,w,T,w,N,T)}let g=new ht;g.setAttribute("position",new Le(d,3)),g.setIndex(p),g.computeVertexNormals();let m=(c>>1)*f+(h>>1);re().fromBufferAttribute(g.attributes.normal,m).dot(en(t))<0&&Ah(g);{let x=g.attributes.position.count,v=new Float32Array(x*3).fill(.6);g.setAttribute("color",new yt(v,3))}return $n(g)}function kl(i,e,t,n=.6){let r=nn(mt([[0,0],[0,t],[.18,t],[.3,t-.14],[.32,0]],{segs:28,crease:40}),i,e),s=Math.abs(e.x)>.9?_a.clone():re().crossVectors(e,Bt).normalize(),a=re().crossVectors(e,s),o=s.clone().multiplyScalar(Math.cos(n)).addScaledVector(a,Math.sin(n)),l=re().crossVectors(e,o),c=new ci(1,1,1);return c.applyMatrix4(new qe().makeBasis(o.multiplyScalar(1.86*t),e.clone().multiplyScalar(.12),l.multiplyScalar(.24))),c.translate(i.x+e.x*.3,i.y+e.y*.3,i.z+e.z*.3),[r,c]}function Th(i){let e=i.attributes.position,t=i.attributes.normal;if(!t)return i;let n=i.attributes.color,r=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){let a=e.getX(s),o=e.getY(s),l=e.getZ(s),c=Math.hypot(o,l),h=tn(a),u=1;if(c>.001){let d=Math.max(0,-(t.getY(s)*o+t.getZ(s)*l)/c),p=1-Pe(h+.2,h+3.4,c);u=Math.max(.06,1-.6*p*(.4+.6*d)-.55*d*(1-Pe(h+4,h+9,c)))}n?(r[s*3]=u*n.getX(s),r[s*3+1]=u*n.getY(s),r[s*3+2]=u*n.getZ(s)):r[s*3]=r[s*3+1]=r[s*3+2]=u}return i.setAttribute("color",new yt(r,3)),i}function Yp(){let t=new Float32Array(262144).fill(0),n=new Float32Array(512*512).fill(0),r=7,s=()=>(r=r*16807%2147483647)/2147483647,a=(c,h,u,d,p,f)=>{let g=Math.floor(c-u),m=Math.ceil(c+u),_=Math.min(512,Math.ceil(d));for(let x=0;x<_;x++){let v=x/d,b=Math.min(1,v/.28,(1-v)/.28),w=b<=0?0:b*b*(3-2*b),T=(Math.floor(h)+x)%512*512;for(let N=g;N<=m;N++){let z=(N-c)/u;if(z<=-1||z>=1)continue;let G=w*.5*(1+Math.cos(Math.PI*z)),X=T+(N%512+512)%512;t[X]+=p*G,n[X]+=f*G}}};for(let c=0;c<70;c++){let h=s()<.5;a(s()*512,s()*512,12+s()*34,70+s()*260,(h?1:-1)*(18+s()*30),h?6:-2)}for(let c=0;c<170;c++){let h=s()<.32;a(s()*512,s()*512,2.2+s()*s()*7,26+s()*s()*230,(h?1:-1.25)*(11+s()*26),h?5:0)}for(let c=0;c<230;c++)a(s()*512,s()*512,1+s()*1.3,8+s()*s()*60,-(10+s()*30),0);let o=new Uint8Array(512*512*4);for(let c=0;c<512*512;c++){let h=vt(172+1.7*t[c],26,252);o[c*4]=vt(h+1.6*n[c],0,255),o[c*4+1]=h,o[c*4+2]=vt(h-.5*n[c],0,255),o[c*4+3]=255}let l=new qs(o,512,512,fn);return l.wrapS=l.wrapT=Ur,l.anisotropy=4,l.magFilter=bn,l.minFilter=ai,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Zp(){let i=document.createElement("canvas");i.width=560,i.height=460;let e=i.getContext("2d"),t=40;e.translate(280,230),e.scale(t,-t);let n=e.createLinearGradient(-6,0,6,0);n.addColorStop(0,"#7d7267"),n.addColorStop(.35,"#a79b8e"),n.addColorStop(1,"#8d8277"),e.fillStyle=n,e.fillRect(-7,-6,14,12);let r=(l,c,h,u,d)=>{e.fillStyle=d,e.beginPath(),e.moveTo(l,c),e.bezierCurveTo(l+.7,c+(h-c)*.75,l+2,h,l+3.6,h),e.lineTo(7,h*1.03),e.lineTo(7,u*1.03),e.lineTo(l+3.6,u),e.bezierCurveTo(l+2,u,l+.7,c+(u-c)*.75,l,c),e.fill()},s=5,a=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<46;l++){let c=-4.8+a()*9.6;e.strokeStyle=a()<.5?"rgba(74,64,56,.5)":"rgba(228,218,206,.5)",e.lineWidth=.05+a()*.16,e.beginPath(),e.moveTo(-6,c*.8),e.quadraticCurveTo(-3.5,c,-.5+a()*3,c*1.04),e.stroke()}for(let l of[[-2.9,3,4,2.1,"#83786d"],[-2.2,2.95,3.6,2.5,"#efeae4"],[-1.2,2.9,3.15,2.75,"#4d453e"],[-3,.15,2.15,-1.75,"#ddd7cf"],[-2.75,.15,1.85,-1.5,"#5f564e"],[-2.5,.15,1.6,-1.25,"#f2f0ed"],[-2.3,.2,1.05,-.75,"#6d6964"],[-2.15,.3,.85,-.25,"#0a0909"],[-.4,-.6,-.45,-.95,"#fbfbfb"],[-2.9,-2.9,-2.05,-4,"#6f645a"],[-2.4,-2.85,-2.3,-3.5,"#f4f1ed"],[-1.7,-2.85,-2.65,-3.1,"#332d29"],[-1.9,-4.1,-3.85,-4.45,"#e3ddd6"]])r(...l);let o=new Vr(i);return o.colorSpace=Jt,o.anisotropy=4,o}function Jp(){let i=ot.lip,e=10.1,t=8.9-e,n=i.hole,r=Math.asin(n.u/e)/rt,s=n.hu/e/rt,a=[[-19.85,-8],[-19.95,-22],[-19.95,-36],[-19.5,-50],[-18.7,-62],[-17.2,-73],[-15,-83],[-12,-91],[-8.4,-96.5],[-4.2,-99.5],[.6,-100],[5,-99.5],[8.9,-96.5],[12.3,-91],[15.2,-83],[17.6,-73],[19.4,-62],[20.5,-50],[21,-36],[21.25,-20],[21.1,-5],[20.4,5],[19.3,21.5],[17.3,40.4],[14.3,56],[10.25,69],[5.4,78],[0,80.5],[-5.5,75],[-10.25,63.5],[-13.9,50],[-16.6,34.6],[-18.6,16.4],[-19.6,3]],o=160,l=34,c=.8,h=.9,u=y=>-h*Math.pow(Math.max(0,(y-.84)/.16),2),d=new wn(a.map(([y,A])=>re(y,A*e*rt,0)),!0,"centripetal").getSpacedPoints(720).slice(0,720),p=d.map(y=>Math.atan2(y.y-n.u,y.x-n.x)),f=y=>{let A=0,C=9;for(let F=0;F<720;F++){let W=Math.abs(p[F]-y);W>Math.PI&&(W=2*Math.PI-W),W<C&&(C=W,A=F)}return[d[A].x,d[A].y/e/rt]},g=(y,A)=>Math.sign(y)*Math.pow(Math.abs(y),2/A),m=y=>[n.x+n.hx*g(Math.cos(y),2.35),r+s*g(Math.sin(y),2.35)],_=y=>y*y/620,x=(y,A,C=0)=>re(y,(e+C)*Math.sin(A*rt),t-_(y)+(e+C)*Math.cos(A*rt)),v=(y,A)=>re(2*y/620*Math.cos(A*rt),Math.sin(A*rt),Math.cos(A*rt)).normalize(),b=[],w=[];for(let y=0;y<=o;y++){let A=(y/o*2-1)*Math.PI;b.push(f(A)),w.push(m(A))}b[o]=b[0],w[o]=w[0];for(let y=0;y<2;y++)for(let A=0;A<o;A++){let C=b[(A-1+o)%o],F=b[(A+1)%o];b[A]=[(C[0]+2*b[A][0]+F[0])/4,(C[1]+2*b[A][1]+F[1])/4]}b[o]=b[0];let T=(y,A,C)=>{let F=[],W=[];for(let L=0;L<=o;L++)for(let R=0;R<y;R++){let P=A(L,R);F.push(P.x,P.y,P.z)}for(let L=0;L<o;L++)for(let R=0;R<y-1;R++){let P=L*y+R,E=P+1,O=P+y,H=O+1;W.push(P,O,E,E,O,H)}let V=new ht;V.setAttribute("position",new Le(F,3)),V.setIndex(W),V.computeVertexNormals();let S=V.attributes.normal,M=re(),D=re();if(C!==!1)for(let L=0;L<y;L++){let R=o*y+L;M.fromBufferAttribute(S,L).add(D.fromBufferAttribute(S,R)).normalize(),S.setXYZ(L,M.x,M.y,M.z),S.setXYZ(R,M.x,M.y,M.z)}return $n(V)},N=y=>.12*y*y*(3-2*y)+.88*y,z=(y,A)=>[w[y][0]+(b[y][0]-w[y][0])*N(A),w[y][1]+(b[y][1]-w[y][1])*N(A)],G=(y,A)=>{if(re().fromBufferAttribute(y.attributes.normal,A.i).dot(A.n)<0){let F=y.index.array,W=y.attributes.normal;for(let V=0;V<F.length;V+=3){let S=F[V+1];F[V+1]=F[V+2],F[V+2]=S}for(let V=0;V<W.count;V++)W.setXYZ(V,-W.getX(V),-W.getY(V),-W.getZ(V))}return y},X=y=>-.12*Math.pow(Math.max(0,1-y/.06),2),$=T(l+1,(y,A)=>{let C=A/l,F=z(y,C);return x(F[0],F[1],X(C)+u(C))}),J=T(l+1,(y,A)=>{let C=z(y,A/l);return x(C[0],C[1],-c+u(A/l))}),ne=T(7,(y,A)=>{let C=A/6*Math.PI,F=b[y],W=b[(y+1)%o],V=W[0]-F[0],S=(W[1]-F[1])*e*rt,M=Math.hypot(V,S)||1,D=S/M,L=-V/M,R=x(F[0],F[1],-h-c*(1-Math.cos(C))/2),P=Math.sin(C)*c*.5;return R.addScaledVector(Bt,D*P).addScaledVector(re(0,Math.cos(F[1]*rt),-Math.sin(F[1]*rt)),L*P)}),q=y=>{let A=e*Math.sin(y[1]*rt)*.97;return Math.sqrt(Math.max(.2,6.08*6.08-A*A))},oe=T(4,(y,A)=>{let C=w[y],F=x(C[0],C[1],X(0));return re(F.x,F.y,F.z-1.15*A/3)}),ce=T(7,(y,A)=>{let C=w[y],F=x(C[0],C[1],X(0)),W=F.z-1.15;return re(F.x*(1+.02*A/6),F.y,W+(q(C)-W)*A/6)});{let y=ce.attributes.position,A=[];for(let C=0;C<y.count;C++){let F=C%7/6,W=Pe(-.6,.9,(y.getY(C)-n.u)/n.hu),V=.03+(.5-.34*W)*(1-Pe(.05,.95,F));A.push(V,V*.93,V*.84)}ce.setAttribute("color",new Le(A,3))}let ge=T(5,(y,A)=>{let C=[n.x+(w[y][0]-n.x)*1.22,r+(w[y][1]-r)*1.22],F=x(C[0],C[1],-c*.7),W=Math.sqrt(Math.max(0,35.2-F.y*F.y));return re(F.x,F.y,F.z+(W-F.z)*A/4)}),pe=T(34,(y,A)=>{let C=w[y],F=A/33*1.03,W=n.u+(e*Math.sin(C[1]*rt)-n.u)*F;return re(n.x+(C[0]-n.x)*F,W,Math.sqrt(Math.max(.2,6.12*6.12-W*W)))});{let y=pe.attributes.position,A=[],C=[];for(let F=0;F<y.count;F++){let W=y.getX(F)-n.x,V=y.getY(F)-n.u,S=Math.hypot(W/n.hx,V/n.hu),M=.92*(1-.8*Pe(.72,1.02,S))*(1-.28*Pe(1,4.5,V));A.push(M,M,M),C.push(.5+W/14,.5+V/11.5)}pe.setAttribute("color",new Le(A,3)),pe.setAttribute("uv",new Le(C,2))}let _e=(y,A)=>y*(l+1)+A;G($,{i:_e(o>>2,l>>1),n:v(0,-50)}),G(J,{i:_e(o>>2,l>>1),n:v(0,-50).negate()});{let y=(o>>2)*7+3,A=b[o>>2];G(ne,{i:y,n:re(0,Math.cos(A[1]*rt),-Math.sin(A[1]*rt)).negate()})}{let y=(o>>2)*4+1;G(oe,{i:y,n:re(0,1,0)}),G(ge,{i:(o>>2)*5+2,n:re(0,-1,0)})}return{top:$,bot:J,rim:ne,wallTop:oe,wallLow:ce,outer:ge,floor:pe}}function Kp(){let i=new Un;i.name="piccolo";let e=Yp(),t={silver:new ui({color:15526888,metalness:1,roughness:.045,vertexColors:!0}),rod:new ui({color:15526888,metalness:1,roughness:.05,vertexColors:!0}),satin:new ui({color:14606305,metalness:1,roughness:.2}),wood:new ui({color:4140328,vertexColors:!0,metalness:0,roughness:.56,map:e,bumpMap:e,bumpScale:1.6,clearcoat:.3,clearcoatRoughness:.2,envMapIntensity:1.25}),pad:new Kn({color:13220468,roughness:.65,metalness:0,envMapIntensity:.62}),dark:new Kn({color:394501,roughness:.95,metalness:0,envMapIntensity:.14,side:di}),rim:new Jn({color:1182988,side:di}),riser:new ui({color:14606305,metalness:1,roughness:.28,side:di}),bore:new Jn({color:16777215,vertexColors:!0,side:di}),down:new Jn({color:16777215,vertexColors:!0,side:di,map:typeof document<"u"?Zp():null}),cork:new Kn({color:12160866,roughness:.95,metalness:0,envMapIntensity:.75,vertexColors:!0}),spring:new Kn({color:12172482,roughness:.3,metalness:1,envMapIntensity:1.2})};t.silver.name="silver";let n=["head","body"],r={},s={};for(let y of n){r[y]=new Un,r[y].name="joint:"+y,i.add(r[y]),s[y]={};for(let A of Object.keys(t))s[y][A]=[]}let a=(y,A,...C)=>{for(let F of C)$n(F),(A==="silver"||A==="rod")&&!F.userData.plain&&Th(F),s[y][A].push(F)},o=y=>(y.userData.plain=!0,y),l=(y,A)=>{let C=[y[0]];for(let F=1;F<y.length;F++){let[W,V]=y[F-1],[S,M]=y[F],D=Math.max(1,Math.ceil(Math.abs(S-W)/A));for(let L=1;L<=D;L++)C.push([W+(S-W)*L/D,V+(M-V)*L/D])}return C},c=y=>{let A=y.attributes.position,C=new Float32Array(A.count*3);for(let F=0;F<A.count;F++){let W=A.getX(F),V=Math.atan2(A.getY(F),A.getZ(F))/rt,S=Pe(-22.5,-18,W)*Pe(23.5,19,W),M=Pe(-138,-112,V)*Pe(-30,-60,V)+Pe(118,92,V)*Pe(35,60,V);C[F*3]=C[F*3+1]=C[F*3+2]=1-.72*S*M}return y.setAttribute("color",new yt(C,3)),o(y)},h=ot.head.map(([y,A])=>[y,A]),u=h.findIndex(y=>y[0]>=-45.45),d=h.findIndex(y=>y[0]>=-43.65);a("head","silver",o(Rn(mt($p(h.slice(0,u),26).concat([[-45.4,6]]),{segs:88,crease:35}))));{let A=Rn(mt([[-45.42,5.8],[-45.36,6.05],[-45.16,6.32],[-44.95,6.44],[-44.6,6.62],[-44.25,6.74],[-43.95,6.8],[-43.85,6.6]],{segs:184,crease:20})),C=A.attributes.position;for(let W=0;W<C.count;W++){let V=C.getX(W),S=C.getY(W),M=C.getZ(W);V<-45.1||V>-43.9||Math.round(Math.atan2(S,M)/(Math.PI/92)+(V+45)*.9)&1&&(C.setY(W,S*.982),C.setZ(W,M*.982))}let F=A.toNonIndexed();F.computeVertexNormals(),a("head","silver",o(F))}a("head","silver",o(Rn(mt([[-43.95,6.4],[-43.92,6.76],[-43.75,6.86],[-43.5,6.88],[-43.25,6.8],[-43.07,6.58],[-42.98,6.25],[-42.98,5.9]],{segs:96,crease:60}))));let p=[[-43.1,5.95],...[-30,-15,0,15,30].map(y=>[y,5.95]),[45.8,5.95],[45.82,6.1],[45.95,6.17],...ot.head.filter(y=>y[0]>48&&y[0]<53).map(y=>[y[0],y[1]]),[53.2,7.95],[69.6,7.95],[69.95,7.9],[70.12,7.7],[70.12,7.12],[52.5,7.12],[52.4,5.5]];a("head","silver",c(Rn(mt(l(p,1.2),{segs:112,crease:28})))),a("head","dark",(()=>{let y=new dr(7.1,40);return y.rotateY(Math.PI/2),y.translate(52.7,0,0),$n(y)})());let f=Jp();a("head","silver",o(f.top),o(f.bot),o(f.rim),o(f.outer)),a("head","riser",f.wallTop),a("head","bore",f.wallLow),a("head","down",f.floor);let g=ot.tenon;a("body","satin",Rn(mt([[g[0][0],5.55],[g[0][0],g[0][2]-.2],[g[0][0]+.2,g[0][2]],[g[0][1],g[0][2]],[g[0][1],6.2]],{segs:72,crease:40})),Rn(mt([[g[2][0],6.3],[g[2][0],g[2][2]-.15],[g[2][0]+.15,g[2][2]],[70.4,g[2][2]]],{segs:72,crease:40})));{let y=[[g[1][0],6.3],[g[1][0],6.75]];for(let M=g[1][0]+.7;M<g[1][1]-.6;M+=.14)y.push([M,6.98]);y.push([g[1][1],6.8],[g[1][1],6.3]);let A=Rn(mt(y,{segs:150,crease:40})),C=A.attributes.position,F=new Float32Array(C.count*3),W=[],V=41,S=()=>(V=V*16807%2147483647)/2147483647;for(let M=0;M<260;M++)W.push([g[1][0]+S()*(g[1][1]-g[1][0]),S()*Math.PI*2-Math.PI,.12+S()*S()*.42,S()<.72?-.5:.16]);for(let M=0;M<C.count;M++){let D=C.getX(M),L=Math.atan2(C.getZ(M),C.getY(M)),R=.96;for(let[P,E,O,H]of W){let Z=Math.abs(L-E);Z>Math.PI&&(Z=2*Math.PI-Z);let B=Math.hypot((D-P)*.7,Z*6.9)/O;B<1&&(R+=H*(1-B*B))}R=vt(R,.4,1.15),F[M*3]=R,F[M*3+1]=R*.97,F[M*3+2]=R*.92}A.setAttribute("color",new yt(F,3)),a("body","cork",A)}a("body","dark",(()=>{let y=new dr(5.6,40);return y.rotateY(-Math.PI/2),y.translate(g[0][0]+.6,0,0),$n(y)})()),a("body","silver",o(Rn(mt([[70.18,6.9],[70.18,8.1],[70.3,8.3],[70.55,8.42],[71.6,8.48],[72.6,8.62],[73.6,8.78],[73.95,8.86],[74.15,8.82],[74.3,8.7],[74.3,7.5]],{segs:104,crease:40}))));let[m,_]=ot.wood,x=[[m,7],[m,tn(m+.01)],...ot.body.filter(y=>y[0]>m+.1&&y[0]<_-.1).map(y=>[y[0],y[1]]),[_,tn(_)],[_,6]],v=Rn(mt(l(x,.5),{segs:224,crease:40}));{let y=v.attributes.position,A=new Float32Array(y.count*3),C=re(),F=re(),W=ot.cups.map(M=>({c:M,n:en(M.th),seat:Pn(M.x,M.th,tn(M.x))})),V=ot.touches,S=[["main",-66,11],["trill",-92,10],["thumb",-118,9]].map(([M,D,L])=>({r:Ft[M],th:D,w:L}));for(let M=0;M<y.count;M++){C.fromBufferAttribute(y,M);let D=1,L=Math.atan2(C.y,C.z)/rt,R=Math.hypot(C.y,C.z);if(R>6.9){for(let E of W){if(Math.abs(C.x-E.c.x)>E.c.r+6||Math.abs((L-E.c.th+540)%360-180)>75)continue;F.subVectors(C,E.seat);let O=F.dot(E.n),H=Math.sqrt(Math.max(0,F.lengthSq()-O*O));D*=1-.72*Pe(E.c.r+.55,E.c.r-1.5,H)-.08*Pe(E.c.r+2.4,E.c.r+.55,H)}for(let E of S)C.x>E.r.x0-3&&C.x<E.r.x1+3&&(D*=1-.55*Pe(E.w+10,E.w-2,Math.abs((L-E.th+540)%360-180)));C.x>V.T.x0-5&&C.x<V.T.x1+3&&(D*=1-.55*Pe(44,24,Math.abs((L+153+540)%360-180))*Pe(V.T.x0-5,V.T.x0,C.x)*Pe(V.T.x1+3,V.T.x1-1,C.x)),D*=1-.5*Pe(3.2,1.4,Math.abs(C.x-172.95))*Pe(-95,-60,L)*Pe(100,70,L),D*=1-.5*Pe(26,16,Math.abs(L))*Pe(228,232,C.x)}let P=R>6.9?Pe(3.5,-5.5,C.y)*Pe(-6,1,C.z):0;R>6.9&&C.z>0&&(D*=1-.34*Pe(-.5,1.6,C.y)*Pe(6.6,4.4,C.y)),A[M*3]=D*(1+.42*P),A[M*3+1]=D*(1+.1*P),A[M*3+2]=D*(1+.02*P)}v.setAttribute("color",new yt(A,3))}if(a("body","wood",v),a("body","silver",o(Rn(mt([[257,6.6],[257,7.3],[257.12,7.4],[258.3,7.4],[258.42,7.22],[258.58,7.22],[258.7,7.4],[259.7,7.4],[259.82,7.22],[259.98,7.22],[260.1,7.38],[260.6,7.2],[261,6.85],[261.28,6.3],[261.4,5.6],[261.3,4.9],[261,4.45],[260.4,4.2]],{segs:104,crease:40})))),a("body","dark",Rn(mt([[244,0],[244,4.2],[260.45,4.2]],{segs:48}))),typeof document<"u"){let W=document.createElement("canvas");W.width=Math.round(15.5*48),W.height=Math.round(528);let V=W.getContext("2d");V.fillStyle="#000",V.fillRect(0,0,W.width,W.height),V.translate(W.width/2,W.height/2),V.scale(48,48),V.fillStyle=V.strokeStyle="#fff",V.textAlign="center";let S=(B,Y,Q,se,te)=>{V.font=(te?"700 ":"")+Q+'px "Times New Roman", Georgia, serif';let ue=se/V.measureText(B).width;V.save(),V.translate(0,Y),V.scale(ue,1),V.fillText(B,0,0),V.restore()};S("EAGLE VIEW",-2.3,3.1,13.2,!0),S("MUSIC",.65,2,6.6,!1),V.lineWidth=.3,V.beginPath(),V.moveTo(-1.5,2.3),V.lineTo(0,3.6),V.lineTo(1.5,2.3),V.moveTo(-.8,2),V.lineTo(0,2.7),V.lineTo(.8,2),V.stroke();let M=new Vr(W);M.anisotropy=8;let D=[],L=[],R=[],P=[],E=48,O=22;for(let B=0;B<=O;B++)for(let Y=0;Y<=E;Y++){let Q=80.9+11*B/O,se=tn(Q)+.04,te=(Y/E-.5)*15.5/se;D.push(Q,se*Math.sin(te),se*Math.cos(te)),L.push(0,Math.sin(te),Math.cos(te)),R.push(Y/E,1-B/O)}for(let B=0;B<O;B++)for(let Y=0;Y<E;Y++){let Q=B*(E+1)+Y,se=Q+1,te=Q+E+1,ue=te+1;P.push(Q,te,se,se,te,ue)}let H=new ht;H.setAttribute("position",new Le(D,3)),H.setAttribute("normal",new Le(L,3)),H.setAttribute("uv",new Le(R,2)),H.setIndex(P);let Z=new Tt(H,new Kn({alphaMap:M,transparent:!0,roughness:.5,metalness:.1,color:new Xe(13672530).multiplyScalar(1.7),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:di}));Z.name="stamp",Z.renderOrder=1,r.body.add(Z),t.stamp=Z.material}a("body","rod",zl(76.8,241.2,-73,3.3,1),zl(113,164,-118,3.5,.8),zl(230.9,257.2,0,5.2,.8,!1));for(let[y,A]of[[80.8,-73],[101.4,-73],[152,-73],[236.6,-73]]){let C=en(A),F=kl(Pn(y,A,tn(y)+1.02),C,1,y);a("body","rod",F[0]),a("body","dark",F[1])}for(let[y,A]of[[129.8,-118],[148,-118],[241.6,0],[251.2,0]]){let C=kl(Pn(y,A,tn(y)+.7),en(A),1.05,y);a("body","rod",C[0]),a("body","dark",C[1])}for(let y of ot.rods){let A=ot.posts.filter(C=>C[0]===y.id).map(C=>C[1]);if(!A.length){a("body","rod",zn(y.x0,y.x1,y.u,y.z,y.r,28));continue}for(let C=1;C<A.length;C++)a("body","rod",zn(A[C-1]+1.75,A[C]-1.75,y.u,y.z,y.r,28));a("body","satin",zn(A[0],A[A.length-1],y.u,y.z,y.r*.6,16))}let b={main:-66,trill:-90,thumb:-117,foot:0};for(let[y,A,C]of ot.posts){let F=Ft[y].p(A);a("body","rod",...qp(Pn(A,b[y],tn(A)+(y==="thumb"||y==="foot"?.72:1.02)),F,C+.36))}for(let[y,A,C]of[["main",95.3,-1],["main",234.4,1],["trill",85.5,-1],["trill",227.8,1],["thumb",118,-1],["thumb",159.1,1],["foot",234.4,-1],["foot",254.5,1]]){let F=ot.posts.find(M=>M[0]===y&&M[1]===A)[2],W=Ft[y].p(A+C*(F-.12)),V=Bt.clone().multiplyScalar(C),S=kl(W.addScaledVector(V,.2),V,.72,.5);a("body","rod",S[0]),a("body","dark",S[1])}a("body","rod",...ot.collars.filter(y=>y[0]==="main").map(([y,A,C])=>Cn(y,A,Math.abs(C-Ft[y].u),1)));for(let[y,A]of[[117.9,177.1],[177.1,234.4]])a("body","rod",zn(y,A,-12.35,2.5,.72,14));for(let y of[117.9,177.1,234.4])a("body","rod",xa(re(y,-12.35,2.5),1.25,20),zn(y-.9,y+.9,-12,3.3,1,16));for(let[y,A]of[[139.6,2.2],[151.4,2.2],[164,1.6],[181.6,1.6],[188.2,2],[201.9,2.2],[214.4,2.4]]){let C=[re(y,-14.8,4.5),re(y,-13.6,4.4),re(y,-12.4,3.6),re(y,-11.2,2.7)];a("body","rod",jt(Jr(Bn(C,10),Array(11).fill(A/2+.2),Array(11).fill(.72),Array(11).fill(re(0,.45,.89)),14,.1),()=>[.74,.7,.65]))}{let y=C=>()=>[.4*C,.345*C,.285*C],A=(C,F,W)=>re(C,F,W);for(let[C,F,W,V,S,M]of[[119.6,175.6,-9.75,1.3,.85,1.25],[119.6,160,-11.1,-.9,.75,.95],[160.5,176,-11.2,0,.7,1.25],[178.6,233,-10.2,.9,.6,1.5]])a("body","rod",jt(zn(C,F,W,V,S,14),y(M)));for(let[C,F,W,V,S,M]of[[122.5,-9.75,1.3,.95,.9,1.2],[129.4,-10.95,-.4,.85,.7,1],[137.6,-9.75,1.3,.95,1.2,1.2],[147.9,-9.75,1.3,.9,.8,1],[153.8,-10.95,-.4,.9,1.3,1.1],[163.6,-9.75,1.3,.95,1.1,1.3],[170.4,-11.1,.4,.85,.8,1],[187.5,-10.2,.9,.85,1,1.3],[226.8,-10.2,.9,.95,1.6,1.3]])a("body","rod",jt(zn(C-S/2,C+S/2,F,W,V+.32,20),y(M*1.2)));for(let[C,F,W]of[[120.4,.55,1.2],[131,.5,1],[141.6,.8,1.3],[155.6,.5,1],[167.4,.7,1.2],[203.4,.8,1.5],[226.8,1.3,1.4]]){let V=Bn([A(C,-13.5,3.4),A(C,-11.6,2.4),A(C,-9.6,.9),A(C,-8.3,-.6)],10);a("body","rod",jt(Jr(V,V.map(()=>F),V.map(()=>.4),V.map(()=>A(0,.5,.86)),12,.1),y(W)))}}let w={},T=(y,A,C={})=>{let F=Ft[A].p(C.xMid||0),W=new Un;W.name=y,W.position.copy(F),r.body.add(W);let V=t.silver.clone();return V.name="key:"+y,V.clearcoat=.001,V.roughness=.055,V.color.set(15526888),V.vertexColors=!0,w[y]={id:y,group:W,pivot:F,sign:1,angle:(C.angle||6.5)*rt,mat:V,meshes:[],x:0,v:0,to:0,paint:0,paintTo:0,colTo:new Xe(15790321),out:C.out||null,anchor:C.anchor||null,xMid:C.xMid,joint:r.body,axis:null,rot:0,rest:0}},N=(y,A,...C)=>{for(let F of C){let W=$n(F);A==="key"&&Th(W),W.translate(-y.pivot.x,-y.pivot.y,-y.pivot.z);let V=new Tt(W,A==="key"?y.mat:t[A]);V.name=y.id+":"+A,y.group.add(V),y.meshes.push(V)}},z=(y,A,C)=>{let F=A.clone().sub(y.pivot),W=F.clone().applyAxisAngle(Bt,.01).sub(F);y.sign=W.dot(C)>=0?1:-1},G=(y,A,C,F,W,V,S={})=>{let M=ma(y.th),D=Ft[S.rod||y.rod].p(A),L=C.clone().addScaledVector(F,W),R=D.clone().sub(L).dot(M)>=0?1:-1,P=y.r,E=.5,O=(Ce,Ne)=>L.clone().addScaledVector(M,R*Ce).addScaledVector(F,-E-Ne),H=V.map(([Ce,Ne])=>re(A,Ce,Ne)).concat([O(P+(S.reach||2.6),S.dip==null?.32:S.dip),O(P+.9,.04),O(P*.86,-.02),O(P*.3,-.03),O(-P*.4,-.03),O(-P*.7,-.03),O(-P*.86,-.03),O(-P*.92,-.03)]),Z=170,B=Bn(H,Z),Y=[],Q=[],se=[],te=[],ue=S.neck||.86,Me=55*rt,xe=P*Math.cos(Me),Oe=P+(S.flare||4.3),Ue=Math.min(.6*P,.52*(Oe-xe)),Ae=Math.min(.52,Ue/(Oe-xe)),Ke=[[xe,P*Math.sin(Me)],[xe+Math.sin(Me)*Ue,Math.sin(Me)*P-Math.cos(Me)*Ue],[Oe-(Oe-xe)*Ae,ue+.75*Math.min(1,(Oe-xe)/6)],[Oe,ue]],Qe=Array.from({length:41},(Ce,Ne)=>{let Ye=Ne/40,wt=1-Ye,Ct=[wt*wt*wt,3*wt*wt*Ye,3*wt*Ye*Ye,Ye*Ye*Ye];return[0,1].map(Vt=>Ct.reduce((rn,j,at)=>rn+j*Ke[at][Vt],0))}),st=Ce=>{for(let Ne=1;Ne<41;Ne++)if(Ce<=Qe[Ne][0]){let Ye=Qe[Ne-1],wt=Qe[Ne];return Ye[1]+(wt[1]-Ye[1])*(Ce-Ye[0])/(wt[0]-Ye[0]||1)}return ue},Re=S.up||en(y.th);for(let Ce=0;Ce<=Z;Ce++){let Ne=B[Ce],Ye=Ne.clone().sub(L).dot(M)*R;Ne.x=A+(y.x-A)*Pe(P+5,P*.8,Ye);let wt=Math.sqrt(Math.max(.01,P*P-Ye*Ye));Y.push(Ye<xe?Math.max(.1,wt-.03-.34*Pe(xe,xe*.35,Ye)):Ye>Oe?ue:st(Ye)),Q.push(E*(Ye>P?1+.35*Pe(P,P+3,Ye):1)),te.push(Pe(P+(S.flat||1.6),P+(S.flat||1.6)+3,Ye)),se.push(Re.clone())}{let Ce=Ye=>B[Math.min(Z,Ye+1)].clone().sub(B[Math.max(0,Ye-1)]).normalize(),Ne=re().crossVectors(Bt,Ce(Z)).dot(Re)<0?-1:1;for(let Ye=0;Ye<=Z;Ye++){let wt=re().crossVectors(Bt,Ce(Ye));wt.lengthSq()>.04&&(se[Ye]=wt.normalize().multiplyScalar(Ne))}}return mi(B,Y,Q,se,te)},X=(y,A,C,F,W,V,S)=>{let M=ma(y.th),D=C.clone().addScaledVector(F,W),L=Ft[y.rod].p(A).sub(D).dot(M)>=0?1:-1,R=y.r,P=52*rt,E=R*Math.cos(P),O=A-y.x,H=[];for(let Y=0;Y<=30;Y++){let Q=P+(2*Math.PI-2*P)*Y/30;H.push([R*Math.sin(Q),R*Math.cos(Q)])}let Z=Y=>{let Q=[Y*R*Math.sin(P),E],se=.45*(V-E),te=[Q[0]-Y*Math.cos(P)*se,Q[1]+Math.sin(P)*se],ue=[O+Y*S,V],Me=[ue[0],V-.5*(V-E)];return Array.from({length:9},(xe,Oe)=>{let Ue=(Oe+1)/9,Ae=1-Ue,Ke=[Ae*Ae*Ae,3*Ae*Ae*Ue,3*Ae*Ue*Ue,Ue*Ue*Ue];return[0,1].map(Qe=>Ke[0]*Q[Qe]+Ke[1]*te[Qe]+Ke[2]*Me[Qe]+Ke[3]*ue[Qe])})},B=(Y,Q,se)=>D.clone().addScaledVector(Bt,Y).addScaledVector(M,L*Q).addScaledVector(F,se-.36);return{geo:va([...H,...Z(-1),...Z(1).reverse()],[0,0],B,{thick:.8,dome:0,edge:.05,NT:200,NR:16}),at:(Y,Q)=>B(O,Y,Q)}},$=(y,A,C,F)=>{let W=Bn(y,60);return mi(W,W.map(()=>A),W.map(()=>C),_r(W,V=>V.clone().sub(F).setX(0)),W.map((V,S)=>.85*(1-Pe(34,52,S))))},J=[[-17.75,4.2],[-17.5,5.7],[-16.5,6.95],[-15,7.75],[-13.1,8.3]];for(let y of ot.cups){let A=Math.abs(y.th)>90,C=y.id==="EbP",F=en(y.th),W=C?1.35:A?1.7:2,V=tn(y.x)+(C?1.6:y.rest==="closed"?2.25:A?2.7:Bl),S=Hp(W),M=Pn(y.x,y.th,V-S),D=T(y.id,y.rod,{xMid:y.x,out:F.clone(),angle:C?9:y.rod==="trill"?7.5:y.id==="GsP"?7:y.id==="Th"?8:y.id==="G2"?5.6:6.6});D.cup=y,D.size=y.r,D.anchor=M.clone().addScaledVector(F,S),D.shut0=y.rest==="closed";let L=A?ga(y.x,y.u,y.r,1.02,.62):y.id==="EbP"?(P,E)=>.95-.55*Pe(y.u-y.r*.7,y.u+y.r*.6,E):ga(y.x,y.u,y.r,y.id[0]==="G"?.46:.58,y.id[0]==="G"?.94:1.04);N(D,"key",jt(nn(Vp(y.r,W),M.clone(),F),L)),N(D,"pad",nn(Gp(y.r,D.shut0),M.clone(),F)),a("body","rim",nn(Wp(y.r),M.clone(),F)),a("body","dark",nn(Xp(y.r),M.clone(),F));let R=ot.arms.find(P=>P.cup===y.id);if(R){let P=Math.abs(R.tip-Ft[y.rod].u),E=y.id==="G2"?[[-20.9,1],[-20.7,2.4],[-19.9,4.6],[-18.2,6.7],[-16,7.9],[-13.6,8.5]]:J;if(N(D,"key",jt(G(y,R.x,M,F,S,E),L),Cn(y.rod,R.x,P)),y.rod==="main"&&N(D,"key",$r("main",R.x-2,R.x+2)),["L1","Bb","A","G1","F","E","D"].includes(y.id)){let O=[[-14.6,3],[-13,.4],[-11,-1.8],[-8.7,-3.5]].map(([Z,B])=>re(R.x+(y.id==="E"||y.id==="D"?.8:0),Z,B)),H=Bn(O,18);N(D,"key",jt(Jr(H,H.map(()=>1),H.map(()=>.42),H.map(()=>re(0,-.62,-.78)),14,.1),()=>[.66,.63,.59]))}}else if(y.id==="GsP"){let P=y.r+2.7,E=X(y,168.5,M,F,S,P,1.05);N(D,"key",jt(E.geo,L),$([re(168.5,-17.4,3.6),re(168.5,-16.2,2.5),re(168.5,-14.6,2.2),E.at(P+.4,.05),E.at(P-1.6,-.25)],1,.5,re(0,-12,8)),Cn("main",168.5,2.3),$r("main",166.6,171.4))}else if(y.rod==="trill")N(D,"key",jt(G(y,y.id==="trDP"?106.2:96.6,M,F,S,[[-16.9,-2.9],[-16.2,-4.7],[-14.9,-6.1]],{reach:1.6,dip:.18,neck:.88,flare:2.5,flat:.8}),L),Cn("trill",y.id==="trDP"?106.2:96.6,2.25,1));else if(C){let P=y.r+2.3,E=X(y,238.2,M,F,S,P,1.15);N(D,"key",jt(E.geo,L),$([re(238.2,-.6,14.45),re(238.2,.9,14.5),re(238.2,2.3,13.8),E.at(P+.3,.1),E.at(P-1.7,-.25)],1.05,.5,re(0,0,9)),nn(mt([[237,0],[237,2.45],[237.3,2.6],[238.2,2.95],[239.1,2.6],[239.4,2.45],[239.4,0]],{segs:36,crease:24}),re(0,0,12),Bt))}z(D,M,F)}for(let y of ot.discs){let A=ot.cup(y.on),C=w[y.on],F=en(y.th),W=Pn(y.x,y.th,tn(y.x)+4.6-Kr),[V,S]={L1:[.52,1.08],L2:[.48,1.08],L3:[.27,.86],R1:[.44,1.06],R2:[.37,1.02],R3:[.31,.97]}[y.id];N(C,"key",jt(nn(jp(y.r),W.clone(),F),((D,L)=>(R,P,E)=>{let O=L.set(R,P,E).sub(W),H=O.dot(F),Z=Math.sqrt(Math.max(0,O.lengthSq()-H*H));return D(R,P)*(H>Kr-.08&&Math.abs(Z-y.r+.27)<.05?.5:1)*(y.id==="L3"?1-.8*Pe(-.62,-.84,(P-y.u)/y.r)*Pe(.62,.2,Math.abs(R-y.x)/y.r):1)})(ga(y.x,y.u,y.r,V,S),re()))),C.anchor=W.clone().addScaledVector(F,Kr),C.size=y.r,C.finger=y.id;let M=(D,L,R)=>{let P=Pn(D.x,D.th,tn(D.x)+Bl-.15),E=P.clone().lerp(W,y.over?.5:0);N(C,R,nn(mt([[-.5,0],[-.5,L],[1.05,L],[1.05,0]],{segs:32,crease:40}),E.addScaledVector(F,y.over?-.12:0),F))};M(A,y.over?1.9:3.1,"key"),y.over&&M(ot.cup(y.over),1.7,"cork")}for(let y of ot.clamps){let A=Bn([re(y.x,-20.3,.4),re(y.x,-21.05,2),re(y.x,-20.6,4),re(y.x,-19,6.1),re(y.x,-16.9,7.25),re(y.x,-14.6,7.3),re(y.x,-12.6,6.2),re(y.x,y.u1<-11?-11.6:-10.9,4.2)],60);a("body","rod",mi(A,A.map(()=>1.12),A.map(()=>.62),_r(A,C=>re(0,C.y+15.8,C.z-1.2)),A.map(()=>1),null,.58),Cn("split",y.x,1.6,1.05))}for(let y of[167.4,194.9])a("body","silver",xa(Ft.split.p(y<170?166.4:195.7),1.25,20));let ne=ot.touches,q=(y,A,C,F,W,V,S)=>{let M=T(y,A,{angle:V,out:W,anchor:F,xMid:S||F.x});return N(M,"key",...C),z(M,F,W.clone().negate()),M.touch=!0,M};{let y=ne.Gs,A=Z=>{let B=y.z;for(let Y=1;Y<B.length;Y++)if(Z<=B[Y][0]){let Q=B[Y-1],se=B[Y],te=(Z-Q[0])/(se[0]-Q[0]);return Q[1]+(se[1]-Q[1])*te}return B[B.length-1][1]},C=Z=>{let B=0;for(let Y=-3;Y<=3;Y++)B+=A(Z+Y*.8);return B/7},F=[[174.02,-15.7],[174,-13.8],[174.04,-8],[174.16,0],[174.24,4],[174.22,8],[173.85,11.9],[173.05,15.3],[171.55,18.3],[169.2,20.8],[166.15,22.65],[163.3,23.3],[160.9,22.75],[159.15,21.45],[158.3,20],[158.1,18.9]],W=[[171.88,-15.7],[171.9,-13.8],[171.84,-8],[171.66,-1],[171.4,3],[170.9,6],[169.9,8.25],[168.1,9.85],[165.2,11.2],[162.45,12.7],[160.4,14.3],[159,16.1],[158.3,17.6],[158.1,18.9]],V=([Z,B])=>B<-15?6.2:B<-13?7.1:C(B)-.05-.05*Math.max(0,164-Z),S=Z=>{let B=Y=>new wn(Y.map(Q=>re(Q[0],Q[1],V(Q))),!1,"centripetal");return B(Z.slice(0,5)).getSpacedPoints(50).slice(0,50).concat(B(Z).getSpacedPoints(900).filter(Y=>Y.y>4||Y.x<171.4))},M=Z=>{let B=Z.slice(0,50),Y=new wn(Z.slice(50),!1,"centripetal");return B.concat(Y.getSpacedPoints(120))},D=M(S(F)),L=M(S(W)),R=D.length,P=D.map((Z,B)=>Z.clone().add(L[B]).multiplyScalar(.5)),E=D.map((Z,B)=>Math.max(.06,Z.distanceTo(L[B])/2)),O=D.map((Z,B)=>B===R-1?D[B-1].clone().sub(L[B-1]).normalize():Z.clone().sub(L[B]).normalize()),H=mi(P,E,P.map((Z,B)=>.6-.12*Pe(60,120,B)),P.map(()=>re(0,.12,1)),P.map((Z,B)=>.95*(1-Pe(1.12,1.9,E[B]))*(B<80?1:0)),E.map(Z=>1.6*Math.pow(vt((Z-1.06)/4.2,0,1.2),1.15)),.44,O);q("Gs","main",[H,Cn("main",172.95,2.3,1.05)],re(165.6,17.4,8.6),re(0,.25,.97).normalize(),4.2)}{let y=(M,D,L)=>re(M,D,10.7+.1*(D+12.6)-.03*(M-172.5)+L),A=[[169.65,-16.6,5.6,.95,.8,0],[169.6,-17.3,7.2,.95,.8,0],[169.55,-16.9,9,1,.7,0],[169.8,-15.6,10.3,1.15,.3,0],[170.6,-14.4,10.7,1.7,.1,-.4],[171.8,-13.3,10.8,2.6,0,-.95],[173.2,-12.5,10.85,2.95,0,-1.15],[174.5,-12.05,10.75,2.65,0,-.95],[175.5,-11.8,10.6,1.85,0,-.5],[176.05,-11.7,10.45,.95,0,-.14],[176.22,-11.68,10.4,.15,0,0]],[C,F,W,V]=Eh(A.map(M=>re(M[0],M[1],M[2])),[A.map(M=>M[3]),A.map(M=>M[4]),A.map(M=>M[5])],90),S=mi(C,F,C.map(()=>.5),_r(C,(M,D)=>re(0,-.9+.9*Pe(20,40,D),.3+.7*Pe(10,34,D))),W.map(M=>vt(M,0,1)),V);q("BbL","main",[S,Cn("main",169.7,1.95,1)],y(172.8,-12.7,1),re(0,-.2,.98).normalize(),6)}for(let y of["trD","trDs"]){let A=ne[y],C=A.w/2+.5,F=A.x,W=[[-15.4,-1.2,.9],[-13.6,.4,.9],[-13.05,2.6,.9],[-12.95,5,.9],[-13,7.1,.88],[-13.6,8.35,.86],[-14.5,8.55,1.1],[-15.6,8.15,1.34*C/1.85],[-17,7.5,1.58*C/1.85],[-18.2,6.85,1.76*C/1.85],[-19.1,6.35,1.85*C/1.85],[-19.65,6,1.8*C/1.85],[-19.95,5.82,1.55*C/1.85],[-20.08,5.74,1.1*C/1.85],[-20.12,5.72,.3*C/1.85]],[V,S]=Eh(W.map(R=>re(F,R[0],R[1])),[W.map(R=>R[2])],100),M=mi(V,S,V.map((R,P)=>.44+.5*Pe(52,68,P)),_r(V,(R,P)=>re(0,1-1.35*Pe(34,56,P),.05+.95*Pe(30,50,P))),V.map(()=>0),V.map((R,P)=>-.16*Pe(56,70,P)));jt(M,(R,P,E)=>E<5.4||P>-13.4?.6:.98-.26*Pe(-17.6,-19.7,P)-.42*Pe(.62,.8,Math.abs(R-F)/(C*(.62+.4*Pe(-14.5,-19.3,P))))-.4*Pe(-19.05,-19.5,P)-.3*Pe(-14.6,-13.6,P));let D=nn(mt([[0,0],[0,.85],[.7,.85],[.7,0]],{segs:24,crease:40}),re(F-C*.36,-17.25,6.2),re(0,-.5,.86));jt(D,()=>[.62,.42,.34]);let L=q(y,"trill",[M],re(A.x,-17,8.3),re(0,-.45,.9).normalize(),6);N(L,"cork",D),N(L,"rod",Cn("trill",A.x,2.3,1.25),$r("trill",A.x-3.6,A.x+3.6))}{let y=ne.Eb,A=en(-17),C=ma(-17),F=re(0,-9.75,8.9),W=Math.cos(17*rt),V=y.outline.map(([L,R])=>[L,(R+9.3)/W*1.14]),S=(L,R,P)=>re(L,0,0).add(F).addScaledVector(C,R).addScaledVector(A,P-.3*Math.max(0,1-((L-247.2)/6.2)**2-(R/5.1)**2)),M=va(V,[247.2,0],S,{thick:1.15,dome:0,edge:.07,NT:140,NR:14}),D=Bn([re(247.8,-.4,14.5),re(247.8,-1.8,14.3),re(247.8,-3.1,13.1),re(247.8,-4,11.8),S(247.8,4.7,0),S(247.8,3,-.35)],40);jt(M,ga(247.2,-9.3,6.2,.7,1.02)),q("Eb","foot",[M,mi(D,D.map((L,R)=>.95+.35*Pe(20,34,R)),D.map((L,R)=>.55-.15*Pe(28,40,R)),_r(D,L=>re(0,L.y*.6-.6,6)),D.map((L,R)=>.9*(1-Pe(18,30,R)))),nn(mt([[246.6,0],[246.6,2.45],[246.9,2.6],[247.8,2.95],[248.7,2.6],[249,2.45],[249,0]],{segs:36,crease:24}),re(0,0,12),Bt)],S(247.2,-.4,1.2),A.clone(),8)}{let y=ne.T,A=en(y.th),C=ma(y.th),F=(te,ue,Me,xe)=>re(ue,0,0).addScaledVector(A,te+xe).addScaledVector(C,Me),W=w.Th,V=ot.cup("Th"),S=Array.from({length:44},(te,ue)=>{let Me=ue/44*2*Math.PI,xe=Oe=>Math.sign(Oe)*Math.pow(Math.abs(Oe),2/5.2);return[(y.x0+y.x1)/2+(y.x1-y.x0)/2*xe(Math.cos(Me)),(y.v0+y.v1)/2+(y.v1-y.v0)/2*xe(Math.sin(Me))]}),D=va(S,[134.7,.2],(te,ue,Me)=>F(y.R,te,ue,Me-.02*ue*ue-.006*(te-134.7)*(te-134.7)),{thick:1.2,dome:0,edge:.05,NT:140,NR:16}),L=Ft.thumb,R=te=>{let ue=Bn([re(te,L.u-1.4,L.z-.6),re(te,L.u-1.3,L.z-2.3),F(y.R,te,5.6,-.1),F(y.R,te,3.4,-.35)],16);return Jr(ue,ue.map((Me,xe)=>1.15+.7*Pe(8,16,xe)),ue.map(()=>.6),ue.map(()=>en(-128)),16,.2)},P=Pn(V.x,V.th,tn(V.x)+2.7),E=Bn([P.clone().addScaledVector(Bt,3.6).addScaledVector(en(V.th),-1.1),P.clone().addScaledVector(Bt,4.8).addScaledVector(en(V.th),-.5),F(y.R,y.x0+1.8,.6,-.7),F(y.R,y.x0+4,.4,-.7)],16),O=T("T","thumb",{xMid:134.7,out:A.clone(),anchor:F(y.R,134.7,.2,.7),angle:8});O.sign=W.sign,O.follow="Th",jt(D,(te,ue,Me)=>{let xe=re(te,ue,Me).dot(C);return 1.06-.44*Pe(-4.5,5.5,xe+.18*(134.7-te))}),N(O,"key",D,R(y.armX),R(133.7),Jr(E,E.map(()=>1.9),E.map(()=>.45),E.map(()=>A.clone()),14,.1),Cn("thumb",y.armX,1.9,1.1),Cn("thumb",133.7,1.9,1),$r("thumb",126.8,156.8));let H=ne.Tb,Z=(te,ue,Me)=>F(H.R,te,ue,Me-.016*(ue-3)*(ue-3)),B=(te,ue,Me)=>{let xe=te-121.7+.42*(ue-3.4),Oe=ue-3;return Z(te,ue,Me+.55-.011*xe*xe-.005*Oe*Oe)},Y=jt(va(H.outline,[121.9,3.4],B,{thick:1,dome:0,edge:.06,NT:150,NR:16}),(te,ue,Me)=>{let xe=re(te,ue,Me).dot(C);return 1.06-.5*Pe(-3,9.5,xe+.55*(te-121))}),Q=Bn([re(H.armX,L.u-1.3,L.z-.4),re(H.armX,L.u-1.9,L.z-2.2),F(H.R,H.armX,8.4,-.75),F(H.R,H.armX-.5,6,-.45)],24),se=mi(Q,Q.map((te,ue)=>1.05+.6*Pe(10,24,ue)),Q.map(()=>.5),_r(Q,()=>en(-128)),Q.map((te,ue)=>.7*(1-Pe(6,18,ue))));q("Tb","thumb",[Y,se,Cn("thumb",H.armX,1.9,1.1),$r("thumb",120.2,126.4)],Z(121,3.4,1),A.clone(),6)}let oe=[];for(let[y,A]of Object.entries(s))for(let[C,F]of Object.entries(A)){if(!F.length)continue;let W=new Tt(Sh(F),t[C]);W.name=y+":"+C,r[y].add(W),oe.push(W)}for(let y of Object.values(w)){let A=new Map;for(let F of y.meshes)A.has(F.material)||A.set(F.material,[]),A.get(F.material).push(F);let C=[];for(let[F,W]of A){let V=Sh(W.map(M=>M.geometry)),S=new Tt(V,F);S.name=W[0].name;for(let M of W)y.group.remove(M);y.group.add(S),C.push(S)}y.meshes=C,oe.push(...C)}let ce=[{id:"tube",a:re(-45,0,0),b:re(70,0,0),r:6},{id:"tube",a:re(72,0,0),b:re(260,0,0),r:7.8},{id:"plate",a:re(-16,0,6.8),b:re(17,0,6.8),r:2}];for(let y of["main","trill"])ce.push({id:y,a:Ft[y].p(Ft[y].x0),b:Ft[y].p(Ft[y].x1),r:1.6});let ge=[{obj:r.body,a:re(74,0,0),u:Bt.clone(),r:7.95,L:183},{obj:r.head,a:re(-43,0,0),u:Bt.clone(),r:5.95,L:89},{obj:r.head,a:re(53,0,0),u:Bt.clone(),r:7.95,L:17}];for(let y of ot.cups){let A=w[y.id],C=en(y.th),F=tn(y.x)+(y.id==="EbP"?1.6:y.rest==="closed"?2.25:Math.abs(y.th)>90?2.7:Bl),W=Pn(y.x,y.th,F-2.2);ge.push({obj:A.group,a:W.sub(A.pivot),u:C,r:y.r,L:2.15})}for(let y of ot.discs){let A=w[y.on],C=en(y.th),F=Pn(y.x,y.th,tn(y.x)+4.6-Kr);ge.push({obj:A.group,a:F.sub(A.pivot),u:C,r:y.r,L:Kr-.1})}let pe=new Jn({color:4478376,transparent:!0,opacity:0,depthWrite:!1});t.guide=pe;let _e=[["head",zn(-40,69,ot.lip.hole.u,8.2,.22,8)],["body",zn(74.6,79.6,ot.lip.hole.u,8.9,.22,8)],["body",zn(93.5,108,ot.lip.hole.u,8.75,.22,8)]].map(([y,A])=>{let C=new Tt($n(A),pe);return C.name="guide:"+y,C.renderOrder=2,C.visible=!1,r[y].add(C),C});return{root:i,M:t,parts:w,meshes:oe,capsules:ce,joints:r,jointOf:ot.jointOf,refl:ge,guides:_e}}function $p(i,e){return new wn(i.map(([t,n])=>re(t,n,0)),!1,"centripetal").getPoints(e).map(t=>[t.x,Math.max(0,t.y)])}var Qp=[["Crown",[-46.5,3.5,4.4],null],["Lip plate",[-13,-5.5,6.9],[0,-.5,.86]],["Embouchure hole",[0,-.5,8.4],[0,0,1]],["Head joint",[36,5.9,.4],null],["Socket",[62,7.9,.4],null],["Body",[120,8.3,.4],null],["Post",[117.9,-16.6,6.2],[0,-.9,.45]],["Rod",[128,-17.2,5.4],[0,-.9,.45]],["G\u266F lever",[163,18.5,8.4],[0,.2,1]],["Split E rod",[189,-20.4,1.6],[0,-.95,.2]],["Trill keys",[207,-16,9],[0,-.4,.9]],["B\u266D lever",[173,-13,9.7],[0,-.2,1]],["Thumb keys",[130,-6.4,-12.6],[0,-.45,-.89]],["E\u266D key",[247,-9.4,8.2],[0,-.78,.63]]],ef=`
.vp3d-root{position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.vp3d-canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;outline:none;cursor:grab;touch-action:none}
.vp3d-canvas.vp3d-drag{cursor:grabbing}
.vp3d-canvas:focus-visible{outline:2px solid #4455a8;outline-offset:-2px;border-radius:12px}
.vp3d-over{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.vp3d-over svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.vp3d-over line{stroke:#1f2937;stroke-width:1;stroke-opacity:.7;transition:opacity .16s}
.vp3d-over circle{fill:#1f2937;transition:opacity .16s}
.vp3d-tag{position:absolute;left:0;top:0;font:600 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;background:#fff;border:1px solid rgba(31,41,55,.28);border-radius:7px;padding:3px 7px 4px;white-space:nowrap;box-shadow:0 1px 3px rgba(31,41,55,.16);will-change:transform,opacity;transition:opacity .16s}
.vp3d-chip{position:absolute;left:0;top:0;min-width:22px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;font:700 12px/18px system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;color:#1f2937;background:rgba(255,255,255,.94);border:1.5px solid #4b5563;box-shadow:0 1px 3px rgba(31,41,55,.22);white-space:nowrap;will-change:transform,opacity;transition:opacity .14s}
.vp3d-chip.on{background:#1f2937;color:#fff;border-color:#1f2937}
.vp3d-chip.behind{border-style:dashed;box-shadow:none}
.vp3d-pick{z-index:2;font-weight:600;padding:0 9px;transition:none}
.vp3d-chip.on.behind{background:#4b5563;border-color:#1f2937}
`,Oi={front:{az:0,el:3},player:{az:-10,el:-46},top:{az:0,el:86},under:{az:0,el:-84},back:{az:180,el:-22},foot:{az:62,el:16},head:{az:-16,el:20,x:[-50,74],zoom:!0},left:{az:-8,el:10,x:[104,180],zoom:!0},right:{az:-6,el:8,x:[168,262],zoom:!0},thumb:{az:176,el:-24,x:[92,176],zoom:!0}};function tf(i,e={}){let t=Object.assign({labels:"off",view:"front",shot:!1},e);if(!document.getElementById("vp3d-style")){let k=document.createElement("style");k.id="vp3d-style",k.textContent=ef,document.head.appendChild(k)}i.classList.add("vp3d-root"),getComputedStyle(i).position==="static"&&(i.style.position="relative");let n=new js({antialias:!0,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!!t.shot,powerPreference:"high-performance"});n.setClearColor(0,0),n.outputColorSpace=Jt,n.toneMapping=Fp?Jc:Kc,n.toneMappingExposure=.9;let r=n.domElement;r.className="vp3d-canvas",r.setAttribute("aria-label","3D piccolo: drag to turn it, pinch or scroll to zoom; with the keyboard, arrows turn it, Page Up and Page Down zoom, Home puts it back"),i.appendChild(r);let s=document.createElement("div");s.className="vp3d-over",i.appendChild(s);let a=document.createElementNS("http://www.w3.org/2000/svg","svg");s.appendChild(a);let o=new ur,l=new hr(n),c=l.fromScene(kp(),.01,.1,200);o.environment=c.texture,l.dispose();let h=Kp();o.add(h.root);let u=Object.values(h.parts),d=h.parts,p=[h.M.silver,h.M.rod,h.M.satin,h.M.riser,h.M.wood,...u.map(k=>k.mat)],f=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;`,g=We.envmap_physical_pars_fragment||"",m=g.includes(f),_="plain",x=h.refl.length,v={fsA:{value:h.refl.map(()=>new ft)},fsB:{value:h.refl.map(()=>new ft)}},b=re(),w=re();function T(){let k=_e.matrixWorldInverse;h.refl.forEach((ae,ye)=>{b.copy(ae.a).applyMatrix4(ae.obj.matrixWorld).applyMatrix4(k),w.copy(ae.u).transformDirection(ae.obj.matrixWorld).transformDirection(k),v.fsA.value[ye].set(b.x,b.y,b.z,ae.r),v.fsB.value[ye].set(w.x,w.y,w.z,ae.L)})}function N(k){if(k=m&&(k==="high"||k==="low")?k:"plain",k!==_){_=k;for(let ae of p){delete ae.defines.FS_TRACE,delete ae.defines.FS_N;let ye=ae===h.M.wood,he=/^key:/.test(ae.name),Se=ae===h.M.rod;ye&&(ae.defines.FS_WOOD=1);let le=/^key:(Gs|BbL)$/.test(ae.name),be=/^key:(trD|trDs)$/.test(ae.name);delete ae.defines.FS_KEYS,delete ae.defines.FS_SOFT,be&&(ae.defines.FS_SOFT=1),(he&&!le||Se)&&(ae.defines.FS_KEYS=1),k==="plain"?(ae.onBeforeCompile=()=>{},ae.customProgramCacheKey=()=>"vp-plain"):(k==="high"&&!ye&&!Se&&(ae.defines.FS_TRACE=1,ae.defines.FS_N=x),ae.customProgramCacheKey=()=>"vp-"+k+(ye?"-w":"")+(he&&!le?"-k":"")+(be?"f":"")+(Se?"-s":""),ae.onBeforeCompile=fe=>{Object.assign(fe.uniforms,v),fe.fragmentShader=fe.fragmentShader.replace("#include <envmap_physical_pars_fragment>",wh+zp+`
#if defined( FS_WOOD ) && defined( USE_COLOR )
#define FS_OCC ( vColor.r * vColor.r )
#else
#define FS_OCC 1.0
#endif
`+g.replace(f,`vec3 fsV = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz );
			#ifdef FS_TRACE
			return fsRadiance( - vViewPosition + normal * 0.05, fsV, roughness ) * envMapIntensity;
			#else
			#ifdef FS_WOOD
			return fsWood( fsV, roughness ) * envMapIntensity * FS_OCC;
			#else
			return fsStudio( fsV, roughness ) * envMapIntensity;
			#endif
			#endif`))}),ae.needsUpdate=!0}}}let z=!1;n.debug.onShaderError=(k,ae,ye,he)=>{z||(z=!0,console.warn("Virtual Piccolo: the studio shader did not compile here; using plain reflections. "+(k.getProgramInfoLog(ae)||"")+" "+(k.getShaderInfoLog(he)||"").slice(0,600)))},N(t.reflections==="plain"?"plain":t.reflections==="low"?"low":"high");let G=[],X=new dn;h.root.updateMatrixWorld(!0);for(let k of h.meshes){let ae=k.parent;for(;ae&&!/^joint:/.test(ae.name);)ae=ae.parent;let ye=k.geometry.attributes.position,he=Math.max(1,Math.floor(ye.count/1500));for(let le=0;le<ye.count;le+=he){let be=re().fromBufferAttribute(ye,le).applyMatrix4(k.matrixWorld);be.j=ae,G.push(be),X.expandByPoint(be)}k.geometry.computeBoundingBox();let Se=k.geometry.boundingBox;for(let le of[Se.min.x,Se.max.x])for(let be of[Se.min.y,Se.max.y])for(let fe of[Se.min.z,Se.max.z]){let He=re(le,be,fe).applyMatrix4(k.matrixWorld);He.j=ae,G.push(He)}}let $=X.getCenter(re()),J={head:-36,body:0},ne={head:-38*rt,body:0},q=0,oe=0,ce=k=>{let ae=h.joints[h.jointOf(k.x)];return ae.updateMatrix(),k.applyMatrix4(ae.matrix)};X.min.x+=J.head;let ge=-27,pe=(()=>{let Se=$.x,le=0,be=new mn(1024,160,{depthBuffer:!1}),fe=new mn(1024,160,{depthBuffer:!1}),He=new Hr(-215,215,46,-46,1,600);He.position.set(Se,300,le),He.up.set(0,0,-1),He.lookAt(Se,0,le);let Ze=new Qt({uniforms:{y0:{value:ge}},depthTest:!1,depthWrite:!1,blending:qc,blendEquation:Yc,blendSrc:aa,blendDst:aa,vertexShader:"varying float h; uniform float y0; void main(){ vec4 w = modelMatrix * vec4(position,1.0); h = w.y - y0; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying float h; void main(){ float k = 1.0 - 0.6 * smoothstep(0.0, 52.0, h); gl_FragColor = vec4(k, k, k, 1.0); }"}),Te=new Tt(new hi(2,2),new Qt({uniforms:{tex:{value:null},dir:{value:new me}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 u; uniform sampler2D tex; uniform vec2 dir;
        void main(){ float s = 0.0, w = 0.0; for (int i = -8; i <= 8; i++){ float f = float(i); float g = exp(-f*f/18.0); s += texture2D(tex, u + dir * f).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.0); }`})),Fe=new ur;Fe.add(Te);let Ie=new Li,tt=new Tt(new hi(430,92),new Qt({uniforms:{tex:{value:be.texture},k:{value:.3}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 u; uniform sampler2D tex; uniform float k; void main(){ float a = texture2D(tex, u).r; a = a*a*(3.0-2.0*a); vec2 e = smoothstep(0.0, 0.1, u) * smoothstep(0.0, 0.1, 1.0 - u); gl_FragColor = vec4(0.05, 0.05, 0.06, a * k * e.x * e.y); }"}));return tt.rotation.x=-Math.PI/2,tt.position.set(Se,ge,le),tt.renderOrder=-1,tt.name="shadow",o.add(tt),{plane:tt,bake:()=>{let Et=n.toneMapping;n.toneMapping=Zc,tt.visible=!1,o.overrideMaterial=Ze,n.setRenderTarget(be),n.setClearColor(0,1),n.clear(),n.render(o,He),o.overrideMaterial=null,tt.visible=!0;let Dt=Te.material.uniforms;for(let Gt of[4,2,1])Dt.tex.value=be.texture,Dt.dir.value.set(Gt/1024,0),n.setRenderTarget(fe),n.render(Fe,Ie),Dt.tex.value=fe.texture,Dt.dir.value.set(0,Gt/160),n.setRenderTarget(be),n.render(Fe,Ie);n.setRenderTarget(null),n.setClearColor(0,0),n.toneMapping=Et},dispose(){be.dispose(),fe.dispose(),Ze.dispose(),Te.geometry.dispose(),Te.material.dispose(),tt.geometry.dispose(),tt.material.dispose()}}})();pe.bake();let _e=new Kt(20,2,8,4e3),y=new pa(_e,r);y.enableDamping=!0,y.dampingFactor=.09,y.minPolarAngle=.03,y.maxPolarAngle=Math.PI-.03,y.zoomSpeed=.9,y.screenSpacePanning=!0,y.mouseButtons={LEFT:An.ROTATE,MIDDLE:An.DOLLY,RIGHT:An.PAN},y.touches={ONE:Fn.ROTATE,TWO:Fn.DOLLY_PAN},y.target.copy($);let A=2,C=2,F=1,W=!1,V=0,S=null,M="off",D=!1,L=0,R=0,P=0,E=[],O=()=>t.insets||(M==="parts"?{l:14,r:14,t:58,b:84}:{l:12,r:12,t:M==="off"?10:32,b:50}),H=re(),Z=re(),B=re(),Y=re();function Q(k,ae,ye){let he=k*Math.PI/180,Se=ae*Math.PI/180;B.set(-Math.sin(he)*Math.cos(Se),-Math.sin(Se),-Math.cos(he)*Math.cos(Se)),H.crossVectors(B,_a).normalize(),Z.crossVectors(H,B).normalize();let le=O(),be=Math.max(40,A-le.l-le.r),fe=Math.max(40,C-le.t-le.b),He=Math.tan(_e.fov*Math.PI/360)*(fe/C),Ze=Math.tan(_e.fov*Math.PI/360)*(be/C),Te=(ye?G.filter(it=>it.x>=ye[0]&&it.x<=ye[1]):G).map(it=>{let Et=it.clone();return Et.x+=J[it.j.name.slice(6)]*oe,Et}),Fe=new dn;for(let it of Te)Fe.expandByPoint(it);let Ie=Fe.getCenter(re()),tt=1e3;for(let it=0;it<6;it++){let Et=0,Dt=1/0,Gt=-1/0,vn=1/0,ct=-1/0;for(let sn of Te){Y.subVectors(sn,Ie);let Ln=Y.dot(H),kt=Y.dot(Z),qt=Y.dot(B);Et=Math.max(Et,Math.abs(Ln)/Ze-qt,Math.abs(kt)/He-qt);let Ht=1/(tt+qt);Dt=Math.min(Dt,Ln*Ht),Gt=Math.max(Gt,Ln*Ht),vn=Math.min(vn,kt*Ht),ct=Math.max(ct,kt*Ht)}Ie.addScaledVector(H,(Dt+Gt)/2*tt).addScaledVector(Z,(vn+ct)/2*tt),tt=Et}return{dist:tt*1.04,target:Ie}}function se(){let k=O();_e.setViewOffset(A,C,-(k.l-k.r)/2,-(k.t-k.b)/2,A,C)}let te={az:0,el:0,dist:1e3,target:$.clone()};function ue(){let k=te.az*Math.PI/180,ae=te.el*Math.PI/180;_e.position.set(te.target.x+te.dist*Math.sin(k)*Math.cos(ae),te.target.y+te.dist*Math.sin(ae),te.target.z+te.dist*Math.cos(k)*Math.cos(ae)),y.target.copy(te.target),_e.lookAt(te.target)}function Me(){let k=_e.position.clone().sub(y.target);te.dist=k.length(),te.el=Math.asin(vt(k.y/te.dist,-1,1))*180/Math.PI,te.az=Math.atan2(k.x,k.z)*180/Math.PI,te.target.copy(y.target)}let xe=null;function Oe(){y.enableDamping=!1,y.update(),y.enableDamping=!0}function Ue(k,ae,ye,he,Se=650){Oe(),Me();let le=(k-te.az+540)%360-180;if(!Se){te.az=k,te.el=ae,te.dist=ye,te.target.copy(he),ue(),y.update(),xe=null,At();return}xe={t0:performance.now(),ms:Se,az0:te.az,daz:le,el0:te.el,el1:ae,d0:te.dist,d1:ye,tg0:te.target.clone(),tg1:he.clone()},At()}function Ae(){let k=Q(Oi.front.az,Oi.front.el);y.minDistance=k.dist*.06,y.maxDistance=k.dist*2.2}let Ke=new Xe(15526888),Qe=(k,ae)=>{k.rot=ae,k.axis?k.group.quaternion.setFromAxisAngle(k.axis,ae):k.group.rotation.x=ae},st=0;function Re(k){let ae=Math.min(.05,st?(k-st)/1e3:.016);st=k;let ye=!1;for(let he of u){if(Math.abs(he.to-he.x)>1e-4||Math.abs(he.v)>.001){let He=ae;for(;He>0;){let Ze=Math.min(He,.004);he.v+=(3364*(he.to-he.x)-2*.78*58*he.v)*Ze,he.x+=he.v*Ze,He-=Ze}Math.abs(he.to-he.x)<5e-4&&Math.abs(he.v)<.02&&(he.x=he.to,he.v=0),Qe(he,he.sign*he.angle*vt(he.x,-.06,1.06)),ye=!0}Math.abs(he.paintTo-he.paint)>.001&&(he.paint+=(he.paintTo-he.paint)*Math.min(1,ae*20),Math.abs(he.paintTo-he.paint)<.004&&(he.paint=he.paintTo),ye=!0);let Se=he.paint,le=he.mat;le.color.copy(Ke).lerp(he.colTo,Se),le.metalness=1-.62*Se,le.roughness=.055+.2*Se,le.clearcoat=Math.max(.001,Se),le.clearcoatRoughness=.06,le.emissive.copy(he.colTo).multiplyScalar(.3*Se),he===ve&&le.emissive.addScalar(.1)}if(q!==oe){let he=oe-q,Se=ae*2.2;q=Math.abs(he)<=Se?oe:q+Math.sign(he)*Se;let le=q*q*(3-2*q);for(let[be,fe]of Object.entries(h.joints))fe.position.x=J[be]*le,fe.rotation.x=ne[be]*Pe(0,.7,q),fe.updateMatrix();h.M.guide.opacity=.85*Pe(.05,.6,q);for(let be of h.guides)be.visible=q>.01;q===oe&&pe.bake(),ye=!0}if(xe){let he=vt((k-xe.t0)/xe.ms,0,1),Se=he<.5?4*he*he*he:1-Math.pow(-2*he+2,3)/2;te.az=xe.az0+xe.daz*Se,te.el=xe.el0+(xe.el1-xe.el0)*Se,te.dist=xe.d0+(xe.d1-xe.d0)*Se,te.target.lerpVectors(xe.tg0,xe.tg1,Se),ue(),he>=1&&(xe=null,Oe(),ue()),ye=!0}return ye}for(let k of u)k.to=k.x=k.cup&&!k.shut0||k.follow?1:0,Qe(k,k.sign*k.angle*k.x);let Ce=[],Ne=[];function Ye(){for(let k of Ce)k.el.remove(),k.line.remove(),k.dot.remove();Ce.length=0;for(let k of Ne)k.el.remove();Ne.length=0}let wt=[["L1","L1","B"],["A","L2","A"],["G1","L3","G"],["F","R1","F"],["E","R2","E"],["D","R3","D"],["Bb","","B\u266D"],["Fs","","F\u266F"],["Gs","L4","G\u266F"],["T","LT","thumb B"],["Tb","LT","thumb B\u266D",!0],["BbL","R1","B\u266D lever",!0],["trD","R2","D trill",!0],["trDs","R3","D\u266F trill",!0],["Eb","R4","E\u266D"],["EbP","","E\u266D"]],Ct=new Set,Vt={};Object.assign(Vt,{L1:["B key","L1"],Bb:["B\u266D key (shut by L2, R1, the thumb B\u266D or the B\u266D lever)",""],A:["A key","L2"],G1:["G key","L3"],G2:["Lower G key (shut by L3; by R2 alone, the split E)",""],Fs:["F\u266F key (shut by any right-hand finger)",""],F:["F key","R1"],E:["E key","R2"],D:["D key","R3"],Gs:["G\u266F lever","L4"],GsP:["G\u266F pad (opened by the G\u266F lever)",""],T:["Thumb B key","LT"],Th:["Thumb cup (shut by either thumb key)",""],Tb:["Thumb B\u266D key","LT"],BbL:["B\u266D side lever","R1"],trD:["D trill key","R2"],trDs:["D\u266F trill key","R3"],trDP:["D trill pad",""],trDsP:["D\u266F trill pad",""],Eb:["E\u266D key","R4"],EbP:["E\u266D pad (opened by the E\u266D key)",""]});let rn=new ra,j=new me,at=null;function Qr(k,ae){let ye=r.getBoundingClientRect();if(!ye.width)return;j.set((k-ye.left)/ye.width*2-1,-(ae-ye.top)/ye.height*2+1),rn.setFromCamera(j,_e);let he=rn.intersectObjects(h.meshes,!1)[0];if(at&&(at.el.remove(),at=null),!he){At();return}let[Se,le]=he.object.name.split(":"),be;if(Vt[Se]){let[Te,Fe]=Vt[Se];be=Fe?`${Te} \xB7 ${Fe}`:Te}else{let Te=h.joints[Se]?he.point.clone().applyMatrix4(h.joints[Se].matrix.clone().invert()):he.point,Fe=Te.x;be=Se==="head"?Fe<-42.9?"Crown":le==="bore"||le==="riser"?"Embouchure hole":Math.abs(Fe)<21.5&&Te.z>6.2?"Lip plate":Fe>53?"Head joint (its socket)":"Head joint":le==="spring"?"Needle spring":le==="cork"||le==="satin"?"Tenon":le==="wood"||Fe<74.4||Fe>256.9?"Body":"Rods and posts"}let fe=document.createElement("div");fe.className="vp3d-chip on vp3d-pick",fe.textContent=be,s.appendChild(fe);let He=he.point.clone(),Ze=he.object.parent;for(;Ze&&!/^joint:/.test(Ze.name);)Ze=Ze.parent;Ze&&(Ze.updateMatrix(),He.applyMatrix4(Ze.matrix.clone().invert())),at={el:fe,local:He,joint:Ze,until:performance.now()+2600,w:fe.offsetWidth,h:fe.offsetHeight},At()}function Pt(k){if(!at)return!1;if(k>at.until)return at.el.remove(),at=null,!1;let ae=In(at.joint?cn.copy(at.local).applyMatrix4(at.joint.matrix):cn.copy(at.local));return at.el.style.transform=`translate(${(ae.x-at.w/2).toFixed(1)}px,${(ae.y-at.h-16).toFixed(1)}px)`,at.el.style.opacity=Math.min(1,(at.until-k)/400).toFixed(2),!0}function es(){if(Ye(),M==="parts"){for(let[k,ae,ye]of Qp){let he=document.createElement("div");he.className="vp3d-tag",he.textContent=k,s.appendChild(he);let Se=document.createElementNS("http://www.w3.org/2000/svg","line"),le=document.createElementNS("http://www.w3.org/2000/svg","circle");le.setAttribute("r",2.4),a.appendChild(Se),a.appendChild(le),Ce.push({el:he,line:Se,dot:le,pos:re(...ae),out:ye?re(...ye).normalize():null,w:0,h:0,side:0,x:0,y:0,a:1})}for(let k of Ce)k.w=k.el.offsetWidth,k.h=k.el.offsetHeight}else if(M==="fingers"||M==="names"){for(let[k,ae,ye,he]of wt){let Se=M==="fingers"?ae:ye;if(!Se)continue;let le=k,be=d[k];if(!be||!be.anchor)continue;let fe=document.createElement("div");fe.className="vp3d-chip",fe.textContent=Se,s.appendChild(fe),Ne.push({el:fe,p:be,pid:le,only:M==="fingers"&&!!he,prio:ae?0:1,w:0,h:0})}for(let k of Ne)k.w=k.el.offsetWidth,k.h=k.el.offsetHeight}}let ln=re(),ts=re(),cn=re(),xr=re();function In(k){ln.copy(k);let ae=ln.clone().sub(_e.position).dot(_e.getWorldDirection(ts))<0;return ln.project(_e),{x:(ln.x*.5+.5)*A,y:(-ln.y*.5+.5)*C,behind:ae}}let gi=re();function yr(k,ae){gi.subVectors(k,_e.position);let ye=gi.length();if(ye<5)return!1;gi.multiplyScalar((ye-1.5)/ye).add(_e.position);for(let he of h.capsules){if(he.id===ae)continue;let Se=he.r*.92;if(Bp(_e.position,gi,he.a,he.b)<Se*Se)return!0}return!1}function kn(k,ae){return k.group.updateMatrixWorld(),ae.copy(k.anchor).sub(k.pivot).applyAxisAngle(k.axis||Bt,k.rot).add(k.pivot),k.joint.updateMatrix(),ae.applyMatrix4(k.joint.matrix)}let vi=!1;function ns(){if(Ne.length){let le=[];for(let fe of Ne){let He=fe.p,Ze=Ct.has(fe.pid)||Ct.has(He.id),Te=1;fe.only&&!Ze&&(Te=0),M==="fingers"&&fe.pid==="T"&&Ct.has("Tb")&&(Te=0),kn(He,cn);let Fe=In(cn),Ie=In(cn.clone().addScaledVector(He.out,3));ln.copy(_e.position).sub(cn).normalize();let tt=vt(ln.dot(He.out),0,1);Te*=Pe(-.15,.2,ln.dot(He.out)),Te>0&&yr(cn,null)&&(Te=0);let it=!1;Te<.5&&M==="fingers"&&fe.prio===0&&!fe.only&&(Te=.62,it=!0),M==="fingers"&&fe.pid==="T"&&Ct.has("Tb")&&(Te=0,it=!1),Fe.behind&&(Te=0),xr.setFromMatrixColumn(_e.matrixWorld,0);let Et=In(cn.clone().addScaledVector(xr,He.size||4)),Dt=Math.hypot(Et.x-Fe.x,Et.y-Fe.y),Gt,vn;if(tt>.5&&Dt>1.15*fe.w)Gt=Fe.x-fe.w/2,vn=Fe.y-fe.h/2;else{let ct=Ie.x-Fe.x,sn=Ie.y-Fe.y-Dt*tt,Ln=Math.hypot(ct,sn)||1;ct/=Ln,sn/=Ln;let kt=10+fe.h/2+Dt*tt+.4*Math.hypot(Ie.x-Fe.x,Ie.y-Fe.y);Gt=Fe.x+ct*kt-fe.w/2,vn=Fe.y+sn*kt-fe.h/2}Object.assign(fe,{lx:Gt,ly:vn,la:Te,down:Ze,behindNow:it})}let be=Ne.slice().sort((fe,He)=>fe.behindNow-He.behindNow||fe.prio-He.prio);for(let fe of be){let He=fe.la,Ze=fe.lx,Te=fe.ly;if(He>.05){for(let Fe of le)if(Ze<Fe.x+Fe.w+2&&Ze+fe.w+2>Fe.x&&Te<Fe.y+Fe.h+1&&Te+fe.h+1>Fe.y){He=0;break}}He>.05&&le.push({x:Ze,y:Te,w:fe.w,h:fe.h}),fe.el.style.transform=`translate(${Ze.toFixed(1)}px,${Te.toFixed(1)}px)`,fe.el.style.opacity=He.toFixed(2),fe.el.classList.toggle("on",fe.down&&M==="fingers"),fe.el.classList.toggle("behind",fe.behindNow)}return}if(M!=="parts"||!Ce.length)return;let k=0;for(let le of Ce){let be=In(ce(cn.copy(le.pos)));le.ax=be.x,le.ay=be.y;let fe=be.behind?0:1;le.out&&(ln.copy(_e.position).sub(le.pos).normalize(),fe*=Pe(-.25,.12,ln.dot(le.out))),(be.x<-20||be.x>A+20||be.y<-20||be.y>C+20)&&(fe=0),fe>0&&yr(ce(cn.copy(le.pos)),"plate")&&(fe=0),le.a=fe}k=In($).y;let ye=Ce.filter(le=>le.a>.01),he=1/0,Se=-1/0;for(let le of ye)he=Math.min(he,le.ax),Se=Math.max(Se,le.ax);if(ye.length){let le=Se-he;le<.4*A?vi=!0:le>.5*A&&(vi=!1)}if(vi){let le=(he+Se)/2;for(let be of ye){let fe=be.ax-le;be.col?fe*be.col<-24&&(be.col=-be.col):be.col=fe<0?-1:1}for(let be of[-1,1]){let fe=ye.filter(Te=>Te.col===be).sort((Te,Fe)=>Te.ay-Fe.ay);if(!fe.length)continue;let He=be<0?Math.max(6,he-70):Math.min(A-6,Se+70);for(let Te of fe)Te.x=be<0?Math.max(6,He-Te.w):Math.min(A-Te.w-6,He),Te.y=Te.ay-Te.h/2;let Ze=8;for(let Te of fe)Te.y=Math.max(Te.y,Ze),Ze=Te.y+Te.h+5;Ze=C-40;for(let Te=fe.length-1;Te>=0;Te--){let Fe=fe[Te];Fe.y=Math.min(Fe.y,Ze-Fe.h),Ze=Fe.y-5}for(let Te of fe)Te.lx=be<0?Te.x+Te.w:Te.x,Te.ly=Te.y+Te.h/2}}else{for(let le of Ce){let be=le.ay-k;le.side?be*le.side<-16&&(le.side=-le.side):le.side=be<0?-1:1}for(let le of[-1,1]){let be=ye.filter(Te=>Te.side===le).sort((Te,Fe)=>Te.ax-Fe.ax);if(!be.length)continue;let fe=be.reduce((Te,Fe)=>Te+Fe.w+8,0),He=fe>A-20||be.length>6?2:1,Ze=le<0?8:C-40;for(let Te=0;Te<He;Te++){let Fe=be.filter((Ie,tt)=>tt%He===Te);for(let Ie of Fe)Ie.x=vt(Ie.ax-Ie.w/2,6,A-Ie.w-6),Ie.y=le<0?Ze+Te*(Ie.h+6):Ze-Ie.h-Te*(Ie.h+6);for(let Ie=0;Ie<8;Ie++){for(let tt=1;tt<Fe.length;tt++){let it=Fe[tt-1],Et=Fe[tt],Dt=it.x+it.w+8-Et.x;Dt>0&&(it.x-=Dt/2,Et.x+=Dt/2)}for(let tt of Fe)tt.x=vt(tt.x,6,A-tt.w-6)}}}for(let le of ye)le.lx=vt(le.ax,le.x+8,le.x+le.w-8),le.ly=le.side<0?le.y+le.h:le.y}for(let le of Ce)le.el.style.transform=`translate(${(le.x||0).toFixed(1)}px,${(le.y||0).toFixed(1)}px)`,le.el.style.opacity=le.a.toFixed(2),le.line.setAttribute("x1",(le.lx||0).toFixed(1)),le.line.setAttribute("y1",(le.ly||0).toFixed(1)),le.line.setAttribute("x2",le.ax.toFixed(1)),le.line.setAttribute("y2",le.ay.toFixed(1)),le.dot.setAttribute("cx",le.ax.toFixed(1)),le.dot.setAttribute("cy",le.ay.toFixed(1)),le.line.style.opacity=le.dot.style.opacity=le.a.toFixed(2)}function At(){!V&&!W&&(V=requestAnimationFrame(Fi))}function Fi(k){if(V=0,W)return;let ae=Re(k);!xe&&y.update()&&(ae=!0),y.autoRotate&&(ae=!0);let ye=y.target;if(!X.containsPoint(ye)){let Se=X.clampPoint(ye,re()),le=Se.sub(ye);ye.add(le),_e.position.add(le)}let he=Math.asin(vt((_e.position.y-ge)/_e.position.distanceTo(re(ye.x,ge,ye.z)),-1,1));if(pe.plane.material.uniforms.k.value=.3*Pe(.02,.22,he),pe.plane.visible=he>.02,o.environmentRotation.y=-Math.atan2(_e.position.x-ye.x,_e.position.z-ye.z),_==="high"&&(o.updateMatrixWorld(),_e.updateMatrixWorld(),T()),n.render(o,_e),z&&_!=="plain"&&(N("plain"),ae=!0),ae&&!t.shot&&(!D||_==="high")){let Se=k-R;Se<400&&(P=P?P*.85+Se*.15:Se,L=P>42?L+1:Math.max(0,L-1),L>20&&(D?_==="high"&&N("low"):(D=!0,St()),L=0,P=0))}R=k,ns(),Pt(k)&&(ae=!0),ae?At():st=0}y.addEventListener("change",At),y.addEventListener("start",()=>{xe=null,S=null,r.classList.add("vp3d-drag");for(let k of E)try{k()}catch(ae){console.error(ae)}}),y.addEventListener("end",()=>r.classList.remove("vp3d-drag"));let Bi=0,_i=0,Mr=0,br=0,I=0,K=0,ie=0,de=k=>{k.preventDefault(),clearTimeout(ie),at&&(at.el.remove(),at=null),ke.resetView()},ee=k=>{br=k.clientX,I=k.clientY,K=performance.now()},ve=null,we=0,De=0,Be=0,Ve=new Map;for(let k of u)for(let ae of k.meshes)Ve.set(ae,k);let je=[...Ve.keys()],ze=k=>{if(k.pointerType!=="mouse"||k.buttons){ve&&(ve=null,r.style.cursor="",At());return}De=k.clientX,Be=k.clientY,!we&&(we=requestAnimationFrame(()=>{we=0;let ae=r.getBoundingClientRect();if(!ae.width)return;j.set((De-ae.left)/ae.width*2-1,-(Be-ae.top)/ae.height*2+1),rn.setFromCamera(j,_e);let ye=rn.intersectObjects(je,!1)[0],he=ye?Ve.get(ye.object):null;he!==ve&&(ve=he,r.style.cursor=he?"pointer":"",At())}))},$e=()=>{ve&&(ve=null,r.style.cursor="",At())},gt=k=>{let ae=performance.now();if(ae-K>260||Math.hypot(k.clientX-br,k.clientY-I)>12)return;clearTimeout(ie);let ye=k.clientX,he=k.clientY;ie=setTimeout(()=>Qr(ye,he),260),k.pointerType==="touch"&&(ae-Bi<330&&Math.hypot(k.clientX-_i,k.clientY-Mr)<40?(Bi=0,clearTimeout(ie),ke.resetView()):(Bi=ae,_i=k.clientX,Mr=k.clientY))},lt=k=>k.preventDefault();r.addEventListener("dblclick",de),r.addEventListener("pointerdown",ee),r.addEventListener("pointerup",gt),r.addEventListener("contextmenu",lt),r.addEventListener("pointermove",ze),r.addEventListener("pointerleave",$e),r.tabIndex=0;let bt=k=>{let ae={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[k.key];if(ae){k.preventDefault(),Me(),S=null;for(let ye of E)try{ye()}catch(he){console.error(he)}Ue(te.az+ae[0],vt(te.el+ae[1],-85,85),te.dist,te.target,260);return}if(k.key==="PageUp"||k.key==="PageDown"){k.preventDefault(),Me(),Ue(te.az,te.el,vt(te.dist*(k.key==="PageUp"?.8:1.25),y.minDistance,y.maxDistance),te.target,220);return}k.key==="Home"&&(k.preventDefault(),ke.resetView())};r.addEventListener("keydown",bt);let ut=k=>{k.preventDefault()},et=()=>{pe.bake(),At()};r.addEventListener("webglcontextlost",ut),r.addEventListener("webglcontextrestored",et);function Rt(k,ae){let ye=Oi[k]||Oi.front,he=Q(ye.az,ye.el,ye.x);Ue(ye.az,ye.el,he.dist,he.target,ae)}function St(){if(W)return;let k=Math.max(2,i.clientWidth),ae=Math.max(2,i.clientHeight),ye=i.getBoundingClientRect();F=ye.width>0&&k>0?ye.width/k:1;let he=Math.min((window.devicePixelRatio||1)*F,D?1:2.5);he=Math.max(he,D?.6:.75);let Se=k*ae*he*he;Se>4e6&&(he*=Math.sqrt(4e6/Se));let le=k!==A||ae!==C;if((le||Math.abs(he-n.getPixelRatio())>.01)&&(n.setPixelRatio(he),n.setSize(k,ae,!1)),A=k,C=ae,_e.aspect=k/ae,se(),_e.updateProjectionMatrix(),y.rotateSpeed=.9/F,y.panSpeed=1/F,Ae(),le&&S&&Rt(S,0),Ce.length)for(let be of Ce)be.w=be.el.offsetWidth,be.h=be.el.offsetHeight;if(Ne.length)for(let be of Ne)be.w=be.el.offsetWidth,be.h=be.el.offsetHeight;At()}let Ge=typeof ResizeObserver<"u"?new ResizeObserver(()=>St()):null;Ge&&Ge.observe(i);let ke={setKeys(k,ae,ye){let he=k instanceof Set?k:new Set(k||[]),Se=ot.linkage(he),le=ae?new Xe(ae):null,be=ye?new Xe(ye):le;Ct=new Set;for(let fe of u){let He;if(fe.cup){let Ze=Se.has(fe.id);fe.to=(fe.shut0,Ze?0:1),He=Ze&&!fe.shut0}else fe.follow?(fe.to=Se.has(fe.follow)?0:1,He=he.has(fe.id)):(He=he.has(fe.id),fe.to=He?1:0);He&&Ct.add(fe.id),He&&le?(fe.colTo.copy(le).lerp(be,vt((fe.xMid-104)/146,0,1)),fe.paintTo=1):fe.paintTo=0}At()},setLabels(k){if(k=k==="fingers"||k==="names"||k==="parts"?k:"off",k===M)return;let ae=M;M=k,es(),(ae==="parts"!=(k==="parts")||ae==="off"!=(k==="off"))&&(se(),_e.updateProjectionMatrix(),S&&Rt(S,350)),At()},setView(k,ae){S=Oi[k]?k:"front",se(),_e.updateProjectionMatrix(),Rt(S,ae??700)},resetView(){ke.setView("front")},setCamera(k,ae,ye,he=0){S=null;let Se=Q(k,ae);Ue(k,ae,Se.dist*(ye||1),Se.target,he)},lookAt(k,ae,ye,he,Se,le,be=0){S=null,Ue(he,Se,le,re(k,ae,ye),be)},setApart(k){oe=k?1:0,S&&Rt(S,800),At()},get apart(){return oe===1},setQuality(k){N(k),L=0,At()},get quality(){return _},setAutoRotate(k){y.autoRotate=!!k,y.autoRotateSpeed=1.6,At()},onViewChange(k){return typeof k=="function"&&E.push(k),()=>{let ae=E.indexOf(k);ae>=0&&E.splice(ae,1)}},resize:St,render:At,views:Object.keys(Oi),get view(){return S},get labels(){return M},scene:o,camera:_e,renderer:n,controls:y,piccolo:h.root,materials:h.M,parts:h.parts,info(){let k=0;for(let ae of h.meshes)k+=ae.geometry.index.count/3;return{triangles:k,meshes:h.meshes.length,calls:n.info.render.calls,pixelRatio:n.getPixelRatio(),size:[A,C],cssScale:F,reflections:_,parts:u.length,lowRes:D}},dispose(){if(!W){W=!0,V&&cancelAnimationFrame(V),clearTimeout(ie),at&&at.el.remove(),Ge&&Ge.disconnect(),r.removeEventListener("dblclick",de),r.removeEventListener("pointerdown",ee),r.removeEventListener("pointerup",gt),r.removeEventListener("contextmenu",lt),r.removeEventListener("pointermove",ze),r.removeEventListener("pointerleave",$e),we&&cancelAnimationFrame(we),r.removeEventListener("keydown",bt),r.removeEventListener("webglcontextlost",ut),r.removeEventListener("webglcontextrestored",et),y.dispose(),Ye(),pe.dispose();for(let k of h.meshes)k.geometry.dispose();for(let k of Object.values(h.M))k.dispose();for(let k of u)k.mat.dispose();c.dispose(),n.dispose(),r.remove(),s.remove(),i.classList.remove("vp3d-root"),E.length=0}}};return St(),M="off",ke.setLabels(t.labels),S=Oi[t.view]?t.view:"front",se(),_e.updateProjectionMatrix(),Rt(S,0),At(),ke}return Oh(nf);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
Piccolo3D.builtFrom=133405;Piccolo3D.shapeFrom=17501;
